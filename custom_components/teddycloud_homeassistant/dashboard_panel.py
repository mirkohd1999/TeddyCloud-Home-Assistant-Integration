# SPDX-FileCopyrightText: 2026 Mirko HD 1999 (https://github.com/mirkohd1999)
# SPDX-License-Identifier: GPL-2.0-only
"""Opt-in, integration-owned Beta panel shared by all TeddyCloud boxes."""
import asyncio
import logging
from pathlib import Path

import voluptuous as vol
from homeassistant.components import frontend, panel_custom, websocket_api
from homeassistant.components.http import StaticPathConfig
from homeassistant.core import callback
from homeassistant.helpers.dispatcher import async_dispatcher_connect, async_dispatcher_send
from homeassistant.helpers.storage import Store

from .card_registration import card_build, registered_card_url
from .const import DOMAIN

_LOGGER = logging.getLogger(__name__)
STORE_KEY = f"{DOMAIN}.beta_dashboard"
CONTROLLER_KEY = f"{DOMAIN}_beta_dashboard_controller"
WS_KEY = f"{DOMAIN}_beta_dashboard_websocket"
SIGNAL = f"{DOMAIN}_beta_dashboard_changed"
PANEL_PATH = "teddycloud-beta"
PANEL_ELEMENT = "teddycloud-beta-panel"
PANEL_JS = "/teddycloud-homeassistant/dashboard-beta.js"
DEFAULT_SETTINGS = {"enabled": False, "visibility": "admins"}
VISIBILITIES = ("admins", "all")


def normalize_settings(value):
    """Missing or invalid storage must never expose an experimental panel."""
    if not isinstance(value, dict):
        return dict(DEFAULT_SETTINGS)
    visibility = value.get("visibility")
    if visibility not in VISIBILITIES:
        return dict(DEFAULT_SETTINGS)
    return {"enabled": value.get("enabled") is True, "visibility": visibility}


class DashboardController:
    def __init__(self, hass):
        self.hass = hass
        self.store = Store(hass, 1, STORE_KEY)
        self.lock = asyncio.Lock()
        self.settings = dict(DEFAULT_SETTINGS)
        self.entries = set()
        self.loaded = False
        self.registered = None
        self.module_url = None

    async def _load(self):
        if not self.loaded:
            self.settings = normalize_settings(await self.store.async_load())
            self.loaded = True

    async def async_get_settings(self):
        async with self.lock:
            await self._load()
            return dict(self.settings)

    def is_allowed(self, user):
        return bool(user and self.registered and self.entries and self.settings["enabled"]
                    and (self.settings["visibility"] == "all" or user.is_admin))

    async def _ensure_static_path(self):
        if self.module_url is None:
            file = Path(__file__).with_name("teddycloud-dashboard-beta.js")
            build = await self.hass.async_add_executor_job(card_build, file)
            await self.hass.http.async_register_static_paths([StaticPathConfig(PANEL_JS, str(file), False)])
            self.module_url = f"{PANEL_JS}?build={build}"

    def _remove_owned_panel(self):
        if self.registered:
            frontend.async_remove_panel(self.hass, PANEL_PATH, warn_if_unknown=False)
            self.registered = None

    async def _sync_panel(self):
        if not self.entries or not self.settings["enabled"]:
            self._remove_owned_panel()
            return
        require_admin = self.settings["visibility"] == "admins"
        await self._ensure_static_path()
        config = {"card_url": registered_card_url(self.hass)}
        registration = (require_admin, config["card_url"])
        if self.registered == registration:
            return
        # Never overwrite a separately created panel. Only remove our own registration.
        self._remove_owned_panel()
        if frontend.async_panel_exists(self.hass, PANEL_PATH):
            raise ValueError("TeddyCloud Beta panel path is already in use")
        await panel_custom.async_register_panel(
            self.hass, frontend_url_path=PANEL_PATH, webcomponent_name=PANEL_ELEMENT,
            sidebar_title="TeddyCloud", sidebar_icon="mdi:teddy-bear",
            module_url=self.module_url, require_admin=require_admin, config=config,
        )
        self.registered = registration

    async def async_entry_added(self, entry_id):
        async with self.lock:
            await self._load()
            self.entries.add(entry_id)
            try:
                await self._sync_panel()
            finally:
                async_dispatcher_send(self.hass, SIGNAL)

    async def async_entry_removed(self, entry_id):
        async with self.lock:
            self.entries.discard(entry_id)
            await self._sync_panel()
            async_dispatcher_send(self.hass, SIGNAL)

    async def async_set_settings(self, enabled, visibility):
        if type(enabled) is not bool or visibility not in VISIBILITIES:
            raise ValueError("Invalid dashboard settings")
        async with self.lock:
            await self._load()
            old = dict(self.settings)
            new = {"enabled": enabled, "visibility": visibility}
            self.settings = new
            try:
                await self._sync_panel()
                await self.store.async_save(new)
            except Exception:
                self.settings = old
                try:
                    await self._sync_panel()
                    await self.store.async_save(old)
                except Exception:
                    _LOGGER.exception("Unable to restore previous TeddyCloud Beta settings")
                raise
            finally:
                async_dispatcher_send(self.hass, SIGNAL)

    async def async_remove(self):
        """Remove only our own panel and settings when the final hub is deleted."""
        async with self.lock:
            self.entries.clear()
            self._remove_owned_panel()
            await self.store.async_remove()
            self.settings = dict(DEFAULT_SETTINGS)
            self.loaded = True
            async_dispatcher_send(self.hass, SIGNAL)
            # Retain this runtime object: a static route cannot be unregistered.
            # Re-adding a box must not register the same route twice.


def get_dashboard_controller(hass):
    if CONTROLLER_KEY not in hass.data:
        hass.data[CONTROLLER_KEY] = DashboardController(hass)
    return hass.data[CONTROLLER_KEY]


@websocket_api.ws_require_user()
@websocket_api.websocket_command({vol.Required("type"): f"{DOMAIN}/dashboard/subscribe"})
@callback
def ws_dashboard_subscribe(hass, connection, msg):
    """Enforce visibility server-side even for a stale open panel."""
    controller = get_dashboard_controller(hass)

    @callback
    def changed():
        connection.send_message(websocket_api.event_message(
            msg["id"], {"allowed": controller.is_allowed(connection.user)}
        ))

    connection.subscriptions[msg["id"]] = async_dispatcher_connect(hass, SIGNAL, changed)
    connection.send_result(msg["id"])
    changed()


@callback
def register_dashboard_websocket(hass):
    if not hass.data.get(WS_KEY):
        websocket_api.async_register_command(hass, ws_dashboard_subscribe)
        hass.data[WS_KEY] = True
