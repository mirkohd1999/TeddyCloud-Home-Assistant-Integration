# SPDX-FileCopyrightText: 2026 mirkohd1999 (https://github.com/mirkohd1999)
# SPDX-License-Identifier: GPL-2.0-only
"""Local MQTT listener for TeddyCloud box status."""
import asyncio
import logging
from homeassistant.core import callback
from homeassistant.components import mqtt
from homeassistant.core import HomeAssistant
from homeassistant.config_entries import ConfigEntry
from .const import DOMAIN, CONF_PREFIX, CONF_BOX_ID
from .online_catalog import OnlineCatalog, REFRESH, RETRY
from .card_registration import async_register_card
from .cleanup import async_remove_owned_data
from .library import TonieLibrary
from .image_storage import ImageStorage
from .image_view import register_image_view
from .library_websocket import register_library_websockets
from .room_light import RoomLightController
from .backup_view import register_backup_view
from .dashboard_panel import get_dashboard_controller, register_dashboard_websocket

_LOGGER = logging.getLogger(__name__)

FIELDS = {"Playback", "ContentTitle", "ContentAudioId", "VolumeLevel", "VolumedB", "Charger", "TagValid", "LastSeen", "ContentPicture"}
PLATFORMS = ["media_player", "number", "sensor", "binary_sensor", "switch"]

async def async_setup_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    if not await mqtt.async_wait_for_mqtt_client(hass):
        return False
    await async_register_card(hass)
    data = hass.data.setdefault(DOMAIN, {})
    # Multiple boxes can be initialized concurrently. Load the shared
    # library only once so no box can overwrite a different instance.
    async with hass.data.setdefault(f"{DOMAIN}_library_init_lock", asyncio.Lock()):
        if "library" not in data:
            images = ImageStorage(hass)
            await images.async_initialize()
            data["images"] = images
            library = TonieLibrary(hass, images)
            await library.async_load()
            data["library"] = library
    register_image_view(hass)
    register_backup_view(hass)
    register_library_websockets(hass)
    register_dashboard_websocket(hass)
    from .media_player import BoxPlayer
    catalog = data.setdefault("online_catalog", OnlineCatalog(hass))
    if "library_catalog_task" not in data or data["library_catalog_task"].done():
        data["library_catalog_task"] = hass.async_create_background_task(
            _refresh_library_catalog(data["library"], catalog), "TeddyCloud library catalog refresh"
        )
    player = BoxPlayer(entry, catalog)
    player._room_light_controller = RoomLightController(hass, entry)
    hass.data.setdefault(DOMAIN, {})[entry.entry_id] = player
    prefix = entry.data[CONF_PREFIX].strip('/')
    box = entry.data[CONF_BOX_ID].strip('/')
    topic = f"{prefix}/box/{box}/+"

    @callback
    def incoming(message):
        field = message.topic.rsplit('/', 1)[-1]
        if field in FIELDS:
            player.receive(field, message.payload, retained=getattr(message, "retain", False))
        else:
            player.note_message(retained=getattr(message, "retain", False))

    try:
        await hass.config_entries.async_forward_entry_setups(entry, PLATFORMS)
        unsubscribe = await mqtt.async_subscribe(hass, topic, incoming, 0)
    except Exception:
        try:
            await hass.config_entries.async_unload_platforms(entry, PLATFORMS)
        finally:
            hass.data[DOMAIN].pop(entry.entry_id, None)
            await _stop_library_catalog_if_unused(hass.data[DOMAIN])
        raise
    hass.data[DOMAIN][f"{entry.entry_id}_unsubscribe"] = unsubscribe
    player._room_light_controller.async_start()
    player.async_write_ha_state()
    entry.async_on_unload(entry.add_update_listener(_update_options))
    try:
        await get_dashboard_controller(hass).async_entry_added(entry.entry_id)
    except Exception:
        _LOGGER.exception("TeddyCloud Beta dashboard could not be initialized")
    return True

async def _refresh_library_catalog(library, catalog):
    """Refresh the shared catalog only; never request samples or shop pages."""
    while True:
        try:
            await catalog.refresh()
            await library.async_refresh_catalog(catalog)
        except Exception:
            _LOGGER.exception('TeddyCloud catalog refresh failed; retrying')
            await asyncio.sleep(RETRY.total_seconds() + 2)
            continue
        await asyncio.sleep(RETRY.total_seconds() + 2 if catalog.failed_at or getattr(catalog, "loaded_format", None) == "v1" else REFRESH.total_seconds())


async def _stop_library_catalog_if_unused(data):
    """Keep the shared refresh while any box still uses it, including during setup."""
    catalog = data.get("online_catalog")
    if catalog is None or any(getattr(value, "_online_catalog", None) is catalog for value in data.values()):
        return
    task = data.pop("library_catalog_task", None)
    if task:
        task.cancel()
        await asyncio.gather(task, return_exceptions=True)


async def _update_options(hass, entry):
    await hass.config_entries.async_reload(entry.entry_id)

async def async_unload_entry(hass, entry):
    unloaded = await hass.config_entries.async_unload_platforms(entry, PLATFORMS)
    if unloaded:
        unsubscribe = hass.data[DOMAIN].pop(f"{entry.entry_id}_unsubscribe", None)
        if unsubscribe:
            unsubscribe()
        controller = hass.data[DOMAIN][entry.entry_id]._room_light_controller
        tasks = tuple(controller._tasks)
        controller.async_stop()
        if tasks:
            await asyncio.gather(*tasks, return_exceptions=True)
        hass.data[DOMAIN].pop(entry.entry_id, None)
        await _stop_library_catalog_if_unused(hass.data[DOMAIN])
        try:
            await get_dashboard_controller(hass).async_entry_removed(entry.entry_id)
        except Exception:
            _LOGGER.exception("TeddyCloud Beta dashboard could not be unloaded")
    return unloaded


async def async_remove_entry(hass: HomeAssistant, entry: ConfigEntry) -> None:
    """Clean integration-owned resources on removal of the final box."""
    await async_remove_owned_data(hass, entry.entry_id)
