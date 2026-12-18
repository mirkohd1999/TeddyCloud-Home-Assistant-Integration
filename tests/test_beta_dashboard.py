# SPDX-FileCopyrightText: 2026 Mirko HD 1999 (https://github.com/mirkohd1999)
# SPDX-License-Identifier: GPL-2.0-only
"""Lifecycle and role checks for the opt-in Beta panel, without a live HA instance."""
import ast
import asyncio
import logging
from pathlib import Path
from types import SimpleNamespace
import unittest
from unittest.mock import AsyncMock, Mock

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "custom_components/teddycloud_homeassistant/dashboard_panel.py"

class TestBetaDashboard(unittest.IsolatedAsyncioTestCase):
    def setUp(self):
        tree = ast.parse(SOURCE.read_text())
        nodes = [node for node in tree.body if isinstance(node, (ast.ClassDef, ast.FunctionDef, ast.AsyncFunctionDef))
                 or (isinstance(node, ast.Assign) and all(isinstance(t, ast.Name) and t.id.isupper() for t in node.targets))]
        # Home Assistant's decorators are not needed to test the command body.
        for node in nodes:
            if isinstance(node, (ast.FunctionDef, ast.AsyncFunctionDef)):
                node.decorator_list = []
        self.saved = None
        self.panels = {}
        self.store = SimpleNamespace(async_load=AsyncMock(side_effect=lambda: self.saved),
                                     async_save=AsyncMock(side_effect=self.save),
                                     async_remove=AsyncMock(side_effect=self.remove_store))
        self.frontend = SimpleNamespace(async_panel_exists=lambda hass, path: path in self.panels,
                                        async_remove_panel=Mock(side_effect=lambda hass, path, **kw: self.panels.pop(path, None)))
        self.register = AsyncMock(side_effect=self.register_panel)
        self.signal = Mock()
        self.ns = dict(__file__=str(SOURCE), __name__=__name__, DOMAIN="teddycloud_homeassistant",
                       asyncio=asyncio, logging=logging, _LOGGER=logging.getLogger(__name__), Path=Path,
                       Store=lambda *args: self.store, frontend=self.frontend,
                       panel_custom=SimpleNamespace(async_register_panel=self.register),
                       registered_card_url=lambda hass: "/teddycloud-homeassistant/card-v073.js?v=0.7.3&build=123456789abc",
                       card_build=lambda path: "123456789abc",
                       StaticPathConfig=lambda *args: args, async_dispatcher_send=self.signal)
        exec(compile(ast.Module(body=nodes, type_ignores=[]), str(SOURCE), 'exec'), self.ns)
        async def executor(fn, *args): return fn(*args)
        self.hass = SimpleNamespace(data={}, http=SimpleNamespace(async_register_static_paths=AsyncMock()), async_add_executor_job=executor)
        self.ctrl = self.ns["get_dashboard_controller"](self.hass)
        self.path = self.ns["PANEL_PATH"]
        self.admin = SimpleNamespace(is_admin=True)
        self.user = SimpleNamespace(is_admin=False)

    def save(self, data): self.saved = dict(data)
    def remove_store(self): self.saved = None
    async def register_panel(self, hass, **kw):
        path = kw["frontend_url_path"]
        if path in self.panels: raise ValueError("occupied")
        self.panels[path] = kw

    async def test_old_install_default_disabled_no_panel_or_static_route(self):
        await self.ctrl.async_entry_added("box1")
        self.assertEqual(await self.ctrl.async_get_settings(), {"enabled": False, "visibility": "admins"})
        self.register.assert_not_awaited()
        self.hass.http.async_register_static_paths.assert_not_awaited()
        self.assertFalse(self.ctrl.is_allowed(self.admin))
        self.assertFalse(self.ctrl.is_allowed(self.user))

    async def test_enable_admin_only_then_all_then_disable(self):
        await self.ctrl.async_entry_added("box1")
        await self.ctrl.async_set_settings(True, "admins")
        self.assertTrue(self.panels[self.path]["require_admin"])
        self.assertEqual(self.panels[self.path]["sidebar_title"], "TeddyCloud")
        self.assertTrue(self.ctrl.is_allowed(self.admin))
        self.assertFalse(self.ctrl.is_allowed(self.user))
        await self.ctrl.async_set_settings(True, "all")
        self.assertFalse(self.panels[self.path]["require_admin"])
        self.assertTrue(self.ctrl.is_allowed(self.user))
        self.assertFalse(self.ctrl.is_allowed(None))
        await self.ctrl.async_set_settings(False, "all")
        self.assertNotIn(self.path, self.panels)
        self.assertFalse(self.ctrl.is_allowed(self.admin))
        self.assertEqual(self.saved, {"enabled": False, "visibility": "all"})
        self.hass.http.async_register_static_paths.assert_awaited_once()

    async def test_persisted_opt_in_and_multi_box_unload(self):
        self.saved = {"enabled": True, "visibility": "admins"}
        await asyncio.gather(self.ctrl.async_entry_added("box1"), self.ctrl.async_entry_added("box2"))
        self.register.assert_awaited_once()
        await self.ctrl.async_entry_removed("box1")
        self.assertIn(self.path, self.panels)
        await self.ctrl.async_entry_removed("box2")
        self.assertNotIn(self.path, self.panels)
        await self.ctrl.async_entry_added("box1")
        self.assertIn(self.path, self.panels)
        await self.ctrl.async_remove()
        self.assertIsNone(self.saved)
        self.assertNotIn(self.path, self.panels)
        await self.ctrl.async_entry_added("box3")
        self.assertNotIn(self.path, self.panels)
        self.hass.http.async_register_static_paths.assert_awaited_once()

    async def test_conflict_does_not_remove_foreign_panel_or_enable(self):
        self.panels[self.path] = {"foreign": True}
        await self.ctrl.async_entry_added("box1")
        with self.assertRaises(ValueError):
            await self.ctrl.async_set_settings(True, "all")
        self.assertEqual(self.panels[self.path], {"foreign": True})
        self.assertFalse(self.ctrl.settings["enabled"])
        self.frontend.async_remove_panel.assert_not_called()

    async def test_invalid_store_fails_closed(self):
        self.saved = {"enabled": True, "visibility": "invalid"}
        await self.ctrl.async_entry_added("box1")
        self.assertFalse(self.ctrl.settings["enabled"])
        self.register.assert_not_awaited()

    async def test_save_failure_rolls_back(self):
        await self.ctrl.async_entry_added("box1")
        self.store.async_save.side_effect = [OSError("disk"), None]
        with self.assertRaises(OSError):
            await self.ctrl.async_set_settings(True, "all")
        self.assertNotIn(self.path, self.panels)
        self.assertFalse(self.ctrl.settings["enabled"])

if __name__ == "__main__":
    unittest.main()
