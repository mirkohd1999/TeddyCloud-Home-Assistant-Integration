# SPDX-FileCopyrightText: 2026 mirkohd1999 (https://github.com/mirkohd1999)
# SPDX-License-Identifier: GPL-2.0-only
"""Serve and register the bundled Lovelace card once per Home Assistant runtime."""
import logging
import asyncio
import re
from hashlib import sha256
from pathlib import Path

from homeassistant.components.http import StaticPathConfig
from homeassistant.const import EVENT_HOMEASSISTANT_STARTED
from homeassistant.components.lovelace.const import LOVELACE_DATA
from homeassistant.helpers.storage import Store

_LOGGER = logging.getLogger(__name__)
LEGACY_CARD_PATH = "/teddycloud-homeassistant/card.js"
OLDER_CARD_PATH = "/teddycloud-homeassistant/card-v034.js"
OLDER_V035_PATH = "/teddycloud-homeassistant/card-v035.js"
OLDER_V036_PATH = "/teddycloud-homeassistant/card-v036.js"
OLDER_V037_PATH = "/teddycloud-homeassistant/card-v037.js"
OLDER_V038_PATH = "/teddycloud-homeassistant/card-v038.js"
OLDER_V040_PATH = "/teddycloud-homeassistant/card-v040.js"
PREVIOUS_CARD_PATH = "/teddycloud-homeassistant/card-v050.js"
OLDER_V054_PATH = "/teddycloud-homeassistant/card-v054.js"
OLDER_V056_PATH = "/teddycloud-homeassistant/card-v056.js"
OLDER_V057_PATH = "/teddycloud-homeassistant/card-v057.js"
OLDER_V058_PATH = "/teddycloud-homeassistant/card-v058.js"
OLDER_V059_PATH = "/teddycloud-homeassistant/card-v059.js"
OLDER_V0510_PATH = "/teddycloud-homeassistant/card-v0510.js"
OLDER_V060_PATH = "/teddycloud-homeassistant/card-v060.js"
OLDER_V069_PATH = "/teddycloud-homeassistant/card-v069.js"
OLDER_V0610_PATH = "/teddycloud-homeassistant/card-v0610.js"
OLDER_V0611_PATH = "/teddycloud-homeassistant/card-v0611.js"
OLDER_V070_PATH = "/teddycloud-homeassistant/card-v070.js"
OLDER_V071_PATH = "/teddycloud-homeassistant/card-v071.js"
OLDER_V072_PATH = "/teddycloud-homeassistant/card-v072.js"
OLDER_V073_PATH = "/teddycloud-homeassistant/card-v073.js"
CARD_VERSION = "0.7.4"
CARD_PATH = f"/teddycloud-homeassistant/card-v{CARD_VERSION.replace('.', '')}.js"
CARD_URL = f"{CARD_PATH}?v={CARD_VERSION}"
BRANDING_STORE = "teddycloud_homeassistant.owned_resources"


def card_build(path):
    """Executor-only fingerprint; never read files during module import."""
    return sha256(path.read_bytes()).hexdigest()[:12]


def registered_card_url(hass):
    return hass.data.get("teddycloud_homeassistant_card_url", CARD_URL)



def is_card_resource(url):
    """Recognize only this integration-owned route, regardless of old query strings."""
    return isinstance(url, str) and re.fullmatch(
        r"/?teddycloud-homeassistant/card(?:-v[0-9]+)?\.js",
        url.split("?", 1)[0].split("#", 1)[0],
    ) is not None


async def async_register_card(hass):
    """Register a static card and a Lovelace resource in storage mode.

    Never create an item before the resource storage collection has loaded:
    on some Home Assistant versions that could replace existing resources.
    """
    lock = hass.data.setdefault('teddycloud_homeassistant_card_lock', asyncio.Lock())
    async with lock:
        await _async_register_card_locked(hass)


async def _async_register_card_locked(hass):
    card_file = Path(__file__).parent / "teddycloud-homeassistant-card.js"
    build = await hass.async_add_executor_job(card_build, card_file)
    card_url = f"{CARD_URL}&build={build}"
    hass.data["teddycloud_homeassistant_card_url"] = card_url
    key = "teddycloud_homeassistant_card_registered"
    if not hass.data.get(key):
        await hass.http.async_register_static_paths([
            StaticPathConfig("/teddycloud-homeassistant/boxes", str(card_file.parent / "boxes"), False)
        ])
        await hass.http.async_register_static_paths([
            StaticPathConfig("/teddycloud-homeassistant/unknown-tonie.png",
                             str(card_file.with_name("unknown-tonie.png")), False)
        ])
        # The latest URL is always new, so old browser modules cannot mask
        # new custom elements. Keep legacy paths available for existing cards.
        for path in (
            LEGACY_CARD_PATH, OLDER_CARD_PATH, OLDER_V035_PATH, OLDER_V036_PATH, OLDER_V037_PATH, OLDER_V038_PATH, OLDER_V040_PATH,
            PREVIOUS_CARD_PATH, OLDER_V054_PATH, OLDER_V056_PATH, OLDER_V057_PATH, OLDER_V058_PATH, OLDER_V059_PATH, OLDER_V0510_PATH, "/teddycloud-homeassistant/card-v062.js", "/teddycloud-homeassistant/card-v063.js", "/teddycloud-homeassistant/card-v064.js", "/teddycloud-homeassistant/card-v065.js", "/teddycloud-homeassistant/card-v066.js", "/teddycloud-homeassistant/card-v067.js", "/teddycloud-homeassistant/card-v068.js", OLDER_V060_PATH, "/teddycloud-homeassistant/card-v061.js", OLDER_V069_PATH, OLDER_V0610_PATH, OLDER_V0611_PATH, OLDER_V070_PATH, OLDER_V071_PATH, OLDER_V072_PATH, OLDER_V073_PATH, CARD_PATH,
        ):
            try:
                await hass.http.async_register_static_paths(
                    [StaticPathConfig(path, str(card_file), False)]
                )
            except RuntimeError:
                # HA may keep a static route across config-entry reloads.
                pass
        hass.data[key] = True

    lovelace = hass.data.get(LOVELACE_DATA)
    resources = getattr(lovelace, "resources", None)
    if resources is None:
        # Lovelace sometimes initializes after the integration. Retry the
        # resource registration at HA startup without asking users to add YAML.
        retry_key = "teddycloud_homeassistant_card_retry_scheduled"
        if not hass.is_running and not hass.data.get(retry_key):
            hass.data[retry_key] = True

            async def retry_when_started(_event):
                hass.data.pop(retry_key, None)
                await async_register_card(hass)

            hass.bus.async_listen_once(
                EVENT_HOMEASSISTANT_STARTED, retry_when_started
            )
        return
    if getattr(lovelace, "resource_mode", None) != "storage":
        _LOGGER.info("Card served at %s; manual resource registration required in YAML mode", CARD_PATH)
        return

    try:
        # ResourceStorageCollection is lazily initialized in some HA releases.
        if not getattr(resources, "loaded", False):
            await resources.async_load()
        existing = [
            item for item in resources.async_items()
            if is_card_resource(item.get("url"))
        ]
        if existing:
            # Keep one canonical resource and remove only duplicate TeddyCloud routes.
            keeper = next((item for item in existing if item.get("url") == card_url), existing[0])
            if keeper.get("url") != card_url or keeper.get("res_type") != "module":
                await resources.async_update_item(
                    keeper["id"], {"url": card_url, "res_type": "module"}
                )
            for item in existing:
                if item["id"] != keeper["id"]:
                    await resources.async_delete_item(item["id"])
        else:
            created = await resources.async_create_item({"url": card_url, "res_type": "module"})
            if created and created.get("id"):
                await Store(hass, 1, BRANDING_STORE).async_save({"resource_id": created["id"]})
    except Exception:
        _LOGGER.exception(
            "Automatic card registration failed. Add %s as a module under Dashboard resources.",
            card_url,
        )
