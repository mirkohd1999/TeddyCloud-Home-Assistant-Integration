# SPDX-FileCopyrightText: 2026 mirkohd1999 (https://github.com/mirkohd1999)
# SPDX-License-Identifier: GPL-2.0-only
"""Authenticated WebSocket commands for a shared Tonie library.

Only admins may add or edit entries; all signed-in users may read and delete.
All operations require an authenticated Home Assistant session.
"""
from homeassistant.components import websocket_api
from homeassistant.core import callback
from homeassistant.helpers.dispatcher import async_dispatcher_connect
import voluptuous as vol

from .card_registration import registered_card_url, CARD_VERSION
from .const import DOMAIN
from .library import SIGNAL_CHANGED


def get_library(hass):
    return hass.data.get(DOMAIN, {}).get("library")


def library_payload(hass, library):
    """Report whether missing samples are final or still awaiting the catalog."""
    catalog = hass.data.get(DOMAIN, {}).get("online_catalog")
    if catalog is None or (not catalog.fetched_at and not catalog.failed_at):
        status = "loading"
    elif catalog.failed_at or getattr(catalog, "loaded_format", None) == "v1":
        status = "unavailable"
    else:
        status = "ready"
    return {"entries": library.public_entries(), "preview_catalog_status": status,
            "card_url": registered_card_url(hass), "card_version": CARD_VERSION,
            "image_generation": getattr(hass.data.get(DOMAIN, {}).get("images"), "generation", None)}


@websocket_api.ws_require_user()
@websocket_api.websocket_command({
    vol.Required("type"): f"{DOMAIN}/library/list",
})
@websocket_api.async_response
async def ws_library_list(hass, connection, msg):
    library = get_library(hass)
    if library is None:
        connection.send_error(msg["id"], "not_ready", "Tonie-Bibliothek nicht bereit")
        return
    connection.send_result(msg["id"], library_payload(hass, library))


@websocket_api.ws_require_user()
@websocket_api.websocket_command({
    vol.Required("type"): f"{DOMAIN}/library/refresh",
})
@websocket_api.async_response
async def ws_library_refresh(hass, connection, msg):
    """Both roles may request a rate-limited refresh of the one shared catalog."""
    library = get_library(hass)
    catalog = hass.data.get(DOMAIN, {}).get("online_catalog")
    if library is None or catalog is None:
        connection.send_error(msg["id"], "not_ready", "Tonie-Bibliothek nicht bereit")
        return
    lock = getattr(library, '_manual_refresh_lock', None)
    if lock is None:
        import asyncio
        lock = library._manual_refresh_lock = asyncio.Lock()
    if not lock.locked():
        async with lock:
            await catalog.refresh(force=True)
            await library.async_refresh_catalog(catalog)
    connection.send_result(msg["id"], library_payload(hass, library))


@websocket_api.ws_require_user()
@websocket_api.websocket_command({
    vol.Required("type"): f"{DOMAIN}/library/save",
    vol.Required("audio_id"): str,
    vol.Optional("title"): str,
    vol.Optional("image"): str,
    vol.Optional("duration_seconds"): int,
    vol.Optional("image_data"): str,
    vol.Optional("color"): str,
    vol.Optional("duplicate_of"): str,
})
@websocket_api.async_response
async def ws_library_save(hass, connection, msg):
    # Enforce permissions server-side, including direct WebSocket requests
    # from old clients that still display the editing controls.
    if not connection.user or not connection.user.is_admin:
        connection.send_error(msg["id"], "unauthorized", "Nur Administratoren dürfen Tonies hinzufügen oder bearbeiten")
        return
    library = get_library(hass)
    if library is None:
        connection.send_error(msg["id"], "not_ready", "Tonie-Bibliothek nicht bereit")
        return
    try:
        if msg.get("duplicate_of"):
            entry = await library.async_link_duplicate(msg["audio_id"], msg["duplicate_of"])
            connection.send_result(msg["id"], entry)
            return
        entry = await library.async_edit(
            msg["audio_id"],
            title=msg.get("title"),
            image=msg.get("image"),
            duration_seconds=msg.get("duration_seconds"),
            image_data=msg.get("image_data"),
            **({"color": msg["color"]} if "color" in msg else {}),
        )
    except OSError:
        connection.send_error(msg['id'], 'storage_error', 'Storage operation failed')
        return
    except ValueError as err:
        connection.send_error(msg["id"], "invalid", str(err))
        return
    connection.send_result(msg["id"], entry)


@websocket_api.ws_require_user()
@websocket_api.websocket_command({
    vol.Required("type"): f"{DOMAIN}/library/delete",
    vol.Required("audio_id"): str,
})
@websocket_api.async_response
async def ws_library_delete(hass, connection, msg):
    library = get_library(hass)
    if library is None:
        connection.send_error(msg["id"], "not_ready", "Tonie-Bibliothek nicht bereit")
        return
    try:
        await library.async_delete(msg["audio_id"])
    except OSError:
        connection.send_error(msg['id'], 'storage_error', 'Storage operation failed')
        return
    connection.send_result(msg["id"], {"deleted": True})


@websocket_api.ws_require_user()
@websocket_api.websocket_command({
    vol.Required("type"): f"{DOMAIN}/library/subscribe",
})
@callback
def ws_library_subscribe(hass, connection, msg):
    """Push library changes to every signed-in dashboard, including non-admins."""
    library = get_library(hass)
    if library is None:
        connection.send_error(msg["id"], "not_ready", "Tonie-Bibliothek nicht bereit")
        return

    import asyncio
    pending = None
    last_payload = None
    closed = False

    @callback
    def flush():
        nonlocal pending, last_payload
        pending = None
        if closed:
            return
        payload = library_payload(hass, library)
        if payload != last_payload:
            last_payload = payload
            connection.send_message(websocket_api.event_message(msg["id"], payload))

    @callback
    def updated(_audio_id):
        nonlocal pending
        if not closed and pending is None:
            pending = asyncio.get_running_loop().call_later(0.1, flush)

    unsubscribe = async_dispatcher_connect(hass, SIGNAL_CHANGED, updated)

    @callback
    def cleanup():
        nonlocal closed, pending
        closed = True
        unsubscribe()
        if pending is not None:
            pending.cancel()
            pending = None

    connection.subscriptions[msg["id"]] = cleanup
    connection.send_result(msg["id"])
    flush()


@callback
def register_library_websockets(hass):
    """Register websocket endpoints once; they work for all logged-in users."""
    key = f"{DOMAIN}_library_websockets"
    if hass.data.get(key):
        return
    for command in (
        ws_library_list,
        ws_library_refresh,
        ws_library_save,
        ws_library_delete,
        ws_library_subscribe,
    ):
        websocket_api.async_register_command(hass, command)
    hass.data[key] = True

