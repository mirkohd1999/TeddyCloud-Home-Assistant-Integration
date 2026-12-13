# SPDX-FileCopyrightText: 2026 mirkohd1999 (https://github.com/mirkohd1999)
# SPDX-License-Identifier: GPL-2.0-only
import importlib.util
from pathlib import Path
import unittest

spec = importlib.util.spec_from_file_location("safe_image_unit", Path(__file__).resolve().parents[1] / "custom_components/teddycloud_homeassistant/safe_image_fetch.py")
module = importlib.util.module_from_spec(spec)
spec.loader.exec_module(module)

class TestSafeImage(unittest.IsolatedAsyncioTestCase):
    async def test_private_addresses_blocked(self):
        for host in ("127.0.0.1", "169.254.169.254", "10.0.0.1", "[::1]", "[::ffff:127.0.0.1]"):
            self.assertEqual(await module.fetch_image("http://" + host + "/image.png"), (None, None))
    def test_origin_and_public_address(self):
        self.assertIsNone(module.origin("http://user:pass@example.com/a"))
        self.assertEqual(module.origin("http://teddy.local:8080/a"), ("http", "teddy.local", 8080))
        self.assertFalse(module.public_ip("224.0.0.1"))
        self.assertTrue(module.public_ip("8.8.8.8"))
