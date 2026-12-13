# SPDX-FileCopyrightText: 2026 mirkohd1999 (https://github.com/mirkohd1999)
# SPDX-License-Identifier: GPL-2.0-only
"""Small persistent artwork archive for recognized Tonies.

Files remain in private storage after a restart. Lookup only reads the in-memory
index; authenticated image reads and writes run in HA's executor.
"""
import asyncio
import logging
import time
from urllib.parse import urlsplit

_LOGGER = logging.getLogger(__name__)
MAX_IMAGE_BYTES = 3 * 1024 * 1024
ALLOWED_TYPES = {"image/png": ".png", "image/jpeg": ".jpg", "image/webp": ".webp"}


class ArtworkArchive:
    def __init__(self, hass, images):
        self.hass = hass
        self.images = images
        self._tasks = {}
        self._refresh_after = {}
        self._download_slots = asyncio.Semaphore(3)

    def lookup(self, audio_id):
        """Return local artwork URL if the ID has a cached image."""
        key = str(audio_id or "").strip()
        if not key.isdecimal():
            return None
        return self.images.lookup("figures", key)

    async def store(self, audio_id, url):
        """Refresh cached artwork at most daily; retain it if fetching fails."""
        key = str(audio_id or "").strip()
        if not key.isdecimal() or not isinstance(url, str):
            return None
        cached = self.lookup(key)
        if time.monotonic() < self._refresh_after.get(key, 0):
            return cached
        if cached and key not in self._refresh_after:
            try:
                stamp = int(urlsplit(cached).query.split('v=', 1)[1]) / 1_000_000_000
                age = time.time() - stamp
                if 0 <= age < 86400:
                    return cached
            except (ValueError, IndexError, OverflowError):
                pass
        try:
            parts = urlsplit(url)
            if parts.username is not None or parts.password is not None:
                return None
        except ValueError:
            return None
        if parts.scheme != "https" or not parts.hostname:
            return None
        # Avoid parallel duplicate downloads for multiple boxes.
        if key in self._tasks:
            return await asyncio.shield(self._tasks[key]) or cached
        if len(self._tasks) >= 32:
            return cached
        task = self.hass.async_create_task(self._download_and_record(key, url))
        self._tasks[key] = task
        def finished(completed):
            if self._tasks.get(key) is completed:
                self._tasks.pop(key, None)
        task.add_done_callback(finished)
        return await asyncio.shield(task) or cached

    async def _download_and_record(self, key, url):
        result = await self._download(key, url)
        if len(self._refresh_after) >= 2048:
            self._refresh_after.pop(next(iter(self._refresh_after)))
        self._refresh_after[key] = time.monotonic() + (86400 if result else 300)
        return result

    async def _download(self, key, url):
        try:
            from .safe_image_fetch import fetch_image
            async with self._download_slots:
                data, mime = await fetch_image(url)
            if not data or mime not in ALLOWED_TYPES:
                return None
            return await self.images.async_write("figures", key, ALLOWED_TYPES[mime], data)
        except Exception as err:
            _LOGGER.debug("Tonie artwork cache unavailable for audio ID %s: %s", key, err)
            return None


    async def async_shutdown(self):
        tasks = list(self._tasks.values())
        for task in tasks:
            task.cancel()
        if tasks:
            await asyncio.gather(*tasks, return_exceptions=True)
        self._tasks.clear()
