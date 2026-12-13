# SPDX-FileCopyrightText: 2026 mirkohd1999 (https://github.com/mirkohd1999)
# SPDX-License-Identifier: GPL-2.0-only
"""Bounded image fetches; DNS answers are checked by the actual connector."""
import asyncio
import ipaddress
from io import BytesIO
from urllib.parse import urlsplit, urljoin
import aiohttp
from aiohttp.abc import AbstractResolver
from aiohttp.resolver import DefaultResolver

MAX_BYTES = 3 * 1024 * 1024
TYPES = {"image/png", "image/jpeg", "image/webp"}

def origin(url):
    if not isinstance(url, str) or any(ord(char) <= 32 or ord(char) == 127 or char == '\\' for char in url):
        return None
    try:
        p = urlsplit(url)
        if p.scheme not in ("http", "https") or not p.hostname or p.username is not None or p.password is not None:
            return None
        return p.scheme, p.hostname.lower(), p.port or (443 if p.scheme == "https" else 80)
    except (ValueError, TypeError):
        return None

def public_ip(value):
    try:
        ip = ipaddress.ip_address(value.split("%")[0])
        if isinstance(ip, ipaddress.IPv6Address) and ip.ipv4_mapped:
            ip = ip.ipv4_mapped
        return ip.is_global and not ip.is_multicast and not ip.is_reserved
    except ValueError:
        return False

class ImageResolver(AbstractResolver):
    def __init__(self, trusted_host=None):
        self._resolver = DefaultResolver()
        self._trusted = trusted_host

    async def resolve(self, host, port=0, family=0):
        answers = await self._resolver.resolve(host, port, family)
        if host.lower() == self._trusted:
            return answers
        answers = [a for a in answers if public_ip(a["host"])]
        if not answers:
            raise OSError("Unsafe image address")
        return answers

    async def close(self):
        await self._resolver.close()

def valid_raster(data, mime):
    from PIL import Image
    try:
        with Image.open(BytesIO(data)) as image:
            if image.format != {"image/png": "PNG", "image/jpeg": "JPEG", "image/webp": "WEBP"}.get(mime) or image.width * image.height > 16_000_000:
                return False
            image.verify()
        return True
    except (OSError, ValueError, Image.DecompressionBombError):
        return False

async def fetch_image(url, configured_server=""):
    try:
        async with asyncio.timeout(15):
            for _ in range(4):
                data, mime, redirect = await _fetch_once(url, configured_server)
                if not redirect:
                    return data, mime
                next_url = urljoin(url, redirect)
                # Never downgrade HTTPS or allow an external redirect into the local server.
                if not origin(next_url) or (origin(url)[0] == 'https' and origin(next_url)[0] != 'https'):
                    return None, None
                if origin(next_url) == origin(configured_server) and origin(url) != origin(configured_server):
                    return None, None
                url = next_url
    except (TimeoutError, ValueError):
        pass
    return None, None

async def _fetch_once(url, configured_server):
    target = origin(url)
    if not target:
        return None, None, None
    trusted = target == origin(configured_server)
    host = target[1]
    if not trusted:
        try:
            ipaddress.ip_address(host.split("%")[0])
        except ValueError:
            pass
        else:
            if not public_ip(host):
                return None, None, None
    resolver = ImageResolver(host if trusted else None)
    try:
        async with aiohttp.ClientSession(connector=aiohttp.TCPConnector(resolver=resolver, use_dns_cache=False), trust_env=False, timeout=aiohttp.ClientTimeout(total=15)) as session:
            async with session.get(url, allow_redirects=False) as response:
                if response.status in (301, 302, 303, 307, 308):
                    return None, None, response.headers.get('Location')
                mime = response.headers.get("Content-Type", "").split(";")[0].lower().strip()
                if response.status != 200 or mime not in TYPES or (response.content_length and response.content_length > MAX_BYTES):
                    return None, None, None
                body = bytearray()
                async for chunk in response.content.iter_chunked(32768):
                    body.extend(chunk)
                    if len(body) > MAX_BYTES:
                        return None, None, None
                data = bytes(body)
                return (data, mime, None) if data and await asyncio.to_thread(valid_raster, data, mime) else (None, None, None)
    except (aiohttp.ClientError, OSError, ValueError, asyncio.TimeoutError):
        return None, None, None
    finally:
        await resolver.close()
