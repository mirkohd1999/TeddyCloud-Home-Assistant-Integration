# SPDX-FileCopyrightText: 2026 mirkohd1999 (https://github.com/mirkohd1999)
# SPDX-License-Identifier: GPL-2.0-only
"""Persistent Tonie collection shared by all boxes and signed-in HA users.

A figure is collected only after a fresh ContentAudioId transition. Deleting
an entry does not automatically re-add it from asynchronous artwork lookups;
placing the figure again after removal will collect it again.
"""
import asyncio
import base64
import binascii
from copy import deepcopy
from uuid import uuid4
from datetime import datetime, timezone
import re
from urllib.parse import urlsplit

from homeassistant.helpers.storage import Store
from homeassistant.helpers.dispatcher import async_dispatcher_send

from .const import DOMAIN, CONF_BOX_COLOR, CONF_BOX_NAME, DEFAULT_COLOR
from .image_storage import image_reference, IMAGE_PREFIX

STORE_KEY = "teddycloud_homeassistant.tonie_library"
SIGNAL_CHANGED = f"{DOMAIN}_library_changed"
AUDIO_ID_RE = re.compile(r"^[A-Za-z0-9_-]{1,80}$")
MAX_UPLOAD = 2 * 1024 * 1024
IMAGE_TYPES = {"image/jpeg": ".jpg", "image/png": ".png", "image/webp": ".webp"}
SYSTEM_SOUND_TITLE_RE = re.compile(
    r"^system\s+sounds?(?:\s+[a-z]{2}[-_][a-z]{2})?(?:\s*[-–:]\s*|\s*$)",
    re.IGNORECASE,
)


def is_system_sound_entry(item):
    """Recognize TeddyCloud system labels, not generic words like 'Startup'.

    Inspect detected metadata even when an admin renamed the entry. Keep raw
    records internally: MQTT titles and audio IDs can arrive out of order, so
    later real figure metadata must be able to correct the classification.
    This also filters existing stored sounds without deleting user data.
    """
    title = item.get("title")
    return isinstance(title, str) and bool(SYSTEM_SOUND_TITLE_RE.match(title.strip()))


def known_title(value):
    """Exclude machine-generated unknown labels from detected metadata."""
    return isinstance(value, str) and value.strip().casefold() not in {
        "", "unknown", "unknown tonie", "unbekannt", "unbekannter tonie",
    }


def known_image(value):
    """Placeholder artwork must not mask real metadata."""
    if not isinstance(value, str) or not value.strip():
        return False
    try:
        return urlsplit(value).path.rsplit("/", 1)[-1].casefold() not in {
            "img_unknown.png", "unknown-tonie.png",
        }
    except ValueError:
        return False


def valid_audio_id(value):
    """Only accepted audio IDs may be used as file names or collection keys."""
    return isinstance(value, str) and AUDIO_ID_RE.fullmatch(value) is not None


def validate_upload(data_url):
    """Decode only small raster image data URLs; never accept SVG/HTML."""
    if not isinstance(data_url, str) or len(data_url) > 3_000_000:
        raise ValueError("Bild zu groß (maximal 2 MB)")
    match = re.fullmatch(r"data:(image/(?:jpeg|png|webp));base64,([A-Za-z0-9+/=]+)", data_url)
    if not match:
        raise ValueError("Bitte ein JPG-, PNG- oder WebP-Bild auswählen")
    mime = match.group(1)
    try:
        body = base64.b64decode(match.group(2), validate=True)
    except (ValueError, binascii.Error) as err:
        raise ValueError("Bilddatei konnte nicht gelesen werden") from err
    if len(body) > MAX_UPLOAD or len(body) < 12:
        raise ValueError("Bild muss kleiner als 2 MB sein")
    if not (
        (mime == "image/png" and body.startswith(b"\x89PNG\r\n\x1a\n"))
        or (mime == "image/jpeg" and body.startswith(b"\xff\xd8\xff"))
        or (mime == "image/webp" and body[:4] == b"RIFF" and body[8:12] == b"WEBP")
    ):
        raise ValueError("Ungültige Bilddatei")
    return body, IMAGE_TYPES[mime]


class TonieLibrary:
    """Track once-seen figures, with manual edits persisted in HA storage."""

    def __init__(self, hass, images=None):
        self.hass = hass
        self._images = images
        self._store = Store(hass, 1, STORE_KEY)
        self._lock = asyncio.Lock()
        self._entries = {}
        self._hidden = set()
        # A box is considered active until ContentAudioId is cleared or changes.
        self._last_ids = {}
        self._removed = False
        self._committed = ({}, set(), {})

    async def async_load(self):
        data = await self._store.async_load() or {}
        if not isinstance(data, dict):
            data = {}
        entries = data.get("entries", {})
        hidden = data.get("hidden", [])
        self._hidden = {key for key in hidden if valid_audio_id(key)} if isinstance(hidden, list) else set()
        if isinstance(entries, dict):
            self._entries = {
                key: value for key, value in entries.items()
                if valid_audio_id(key) and isinstance(value, dict)
            }

        for item in self._entries.values():
            for field in ("title", "image"):
                if not isinstance(item.get(field), str):
                    item[field] = ""
            for field in ("custom", "box_last_seen"):
                if not isinstance(item.get(field), dict):
                    item[field] = {}
            for field in ("catalog_audio_ids", "confirmed_audio_ids"):
                value = item.get(field)
                item[field] = [aid for aid in value if valid_audio_id(aid)] if isinstance(value, list) else []
            item['box_last_seen'] = {key: value for key, value in item['box_last_seen'].items() if isinstance(key, str) and isinstance(value, dict) and isinstance(value.get('at'), str)}
            for field in ('title', 'image', 'color'):
                if field in item['custom'] and not isinstance(item['custom'][field], str):
                    item['custom'].pop(field)
            if not isinstance(item.get('last_seen'), str):
                item['last_seen'] = None
            if type(item.get("times_seen")) is not int or item["times_seen"] < 0:
                item["times_seen"] = 0
        self._committed = (deepcopy(self._entries), set(self._hidden), dict(self._last_ids))
        if self._images:
            changed = False
            for item in self._entries.values():
                for record in (item, item.get("custom", {})):
                    old = record.get("image")
                    new = self._images.private_url(old)
                    if new != old:
                        record["image"] = new
                        changed = True
            if changed:
                await self._save_locked()

    async def _save_locked(self):
        """Keep the last durable metadata if a store write fails."""
        snapshot = (deepcopy(self._entries), set(self._hidden), dict(self._last_ids))
        try:
            await self._store.async_save({"entries": snapshot[0], "hidden": sorted(snapshot[1])})
        except Exception:
            self._entries, self._hidden, self._last_ids = deepcopy(self._committed)
            raise
        self._committed = snapshot

    def entries(self):
        return sorted(
            (dict({"audio_id": key}, **item) for key, item in self._entries.items()
             if not is_system_sound_entry(item)),
            key=lambda item: (item.get("title") or item.get("audio_id") or "").casefold(),
        )

    def custom_metadata(self, audio_id):
        result = {}
        for ident in self._group_ids(audio_id):
            for field, value in self._entries[ident].get("custom", {}).items():
                if value and not result.get(field):
                    result[field] = value
        return result

    def detected_metadata(self, audio_id):
        """Metadata for the ID and its explicitly linked aliases."""
        candidates = [audio_id, *self._group_ids(audio_id)]
        return {
            field: next((self._entries.get(key, {}).get(field) for key in candidates
                         if (known_title if field == "title" else known_image if field == "image" else bool)(self._entries.get(key, {}).get(field))), None)
            for field in ("title", "image", "duration_seconds")
        }

    def detected_image_source(self, audio_id):
        """Return the source of the detected image, including linked aliases."""
        for key in [audio_id, *self._group_ids(audio_id)]:
            item = self._entries.get(key, {})
            if known_image(item.get('image')):
                return 'online_catalog' if item.get('metadata_source') == 'catalog' else 'teddycloud_cover'
        return None

    async def async_mqtt_metadata(self, audio_id, title=None, image=None, is_current=None, fresh_placement=False):
        """Fill missing fields; refresh covers only on a fresh matching placement."""
        title = title if known_title(title) else None
        image = image if known_image(image) else None
        async with self._lock:
            if self._removed or (is_current is not None and not is_current()):
                return
            item = self._entries.get(audio_id)
            if item is None or (not title and not image):
                return
            if title and known_title(item.get('title')) and item['title'] != title:
                return
            aliases = set(self._group_ids(audio_id))
            # Replays of another figure's title/image must not create lookalikes.
            for other_id, other in self._entries.items():
                if other_id in aliases:
                    continue
                same_title = bool(title and other.get('title') == title)
                same_image = bool(image and other.get('image') == image)
                # A matching single field is not identity. Reject a complete
                # replay of another figure, but allow a confirmed current title
                # to acquire its own cover even if the cover is shared.
                if same_title and same_image and not known_title(item.get('title')):
                    return
                if same_image and not title and not known_title(item.get('title')):
                    return
                if same_title and not image and not known_title(item.get('title')):
                    return
            dirty = False
            for key, value in (('title', title), ('image', image)):
                confirmed_update = (key == 'image' and fresh_placement and (title == item.get('title') or (not title and not item.get('title'))))
                if value and value != item.get(key) and (not (known_title if key == 'title' else known_image)(item.get(key)) or (confirmed_update and item.get('metadata_source') != 'catalog')):
                    item[key] = value
                    dirty = True
            if dirty:
                await self._save_locked()
        if dirty:
            self._notify(audio_id)

    def _notify(self, audio_id):
        async_dispatcher_send(self.hass, SIGNAL_CHANGED, audio_id)

    async def async_seen(self, box_id, audio_id, title=None, image=None, duration=None, retained=False, box_color=None):
        """Collect on a NEW placement; ordinary status replays don't resurrect deletions."""
        if not valid_audio_id(audio_id):
            return
        title = title if known_title(title) else None
        image = image if known_image(image) else None
        async with self._lock:
            if self._removed:
                return
            prev = self._last_ids.get(box_id)
            self._last_ids[box_id] = audio_id
            if prev == audio_id:
                return
            # Keep deliberately deleted figures hidden after restarting HA,
            # until a *new* placement is observed after another figure/removal.
            if audio_id in self._hidden:
                if prev is None and retained:
                    return
                self._hidden.discard(audio_id)
            old = self._entries.get(audio_id)
            if old is None:
                old = {"title": title or "", "image": image or "", "duration_seconds": duration,
                       "first_seen": datetime.now(timezone.utc).isoformat(), "custom": {}}
                self._entries[audio_id] = old
            else:
                if title and not known_title(old.get("title")):
                    old["title"] = title
                if image and not known_image(old.get("image")):
                    old["image"] = image
                if duration and not old.get("duration_seconds"):
                    old["duration_seconds"] = duration
            if not retained:
                old["last_seen"] = datetime.now(timezone.utc).isoformat()
                old["times_seen"] = int(old.get("times_seen") or 0) + 1
                old.setdefault("box_last_seen", {})[box_id] = {
                    "at": old["last_seen"], "color": box_color or DEFAULT_COLOR,
                }
            await self._save_locked()
        self._notify(audio_id)

    def needs_observation(self, box_id, audio_id):
        return self._last_ids.get(box_id) != audio_id

    def box_cleared(self, box_id):
        """Allow the same figurine to return after removing it from this box."""
        self._last_ids[box_id] = ""

    async def async_metadata(self, audio_id, title=None, image=None, duration=None, audio_ids=None, preview_url=None, preview_supported=True):
        """Refresh detected metadata only for items still in the collection."""
        async with self._lock:
            if self._removed:
                return
            item = self._entries.get(audio_id)
            if item is None:
                return
            title = title if known_title(title) else None
            image = image if known_image(image) else None
            dirty = bool(title or image) and item.get('metadata_source') != 'catalog'
            if title or image:
                item['metadata_source'] = 'catalog'
            if preview_supported and item.get('preview_url') != preview_url:
                item['preview_url'] = preview_url
                dirty = True
            if audio_ids:
                known = sorted({str(value) for value in audio_ids if valid_audio_id(str(value))})
                if audio_id in known and known != item.get("catalog_audio_ids"):
                    item["catalog_audio_ids"] = known
                    dirty = True
            for field, value in (("title", title), ("image", image), ("duration_seconds", duration)):
                if value and value != item.get(field):
                    item[field] = value
                    dirty = True
            if not dirty:
                return
            await self._save_locked()
        self._notify(audio_id)

    async def async_edit(self, audio_id, title=None, image=None, duration_seconds=None, image_data=None, color=None):
        if color is not None and color != "" and not re.fullmatch(r"#[0-9a-fA-F]{6}", color):
            raise ValueError("Farbe muss ein Hexwert wie #808080 sein")
        """Save an explicit manual override, including browser-uploaded pictures."""
        if not valid_audio_id(audio_id):
            raise ValueError("Ungültige Audio-ID")
        if title is not None and (not isinstance(title, str) or len(title.strip()) > 200):
            raise ValueError("Titel darf maximal 200 Zeichen haben")
        if image is not None and (
            not isinstance(image, str) or len(image) > 2048 or
            (image.strip() and not (
                image.strip().startswith(("https://", "http://", "/local/")) or
                (image.strip().startswith(IMAGE_PREFIX) and image_reference(image.strip()))
            ))
        ):
            raise ValueError("Bildadresse muss http(s) oder /local/ verwenden")
        if duration_seconds is not None and (
            type(duration_seconds) is not int or not 0 <= duration_seconds <= 86400
        ):
            raise ValueError("Laufzeit muss zwischen 0 und 86400 Sekunden liegen")
        # Decode before taking the store lock; never fetch remote URLs on server.
        upload = validate_upload(image_data) if image_data else None
        async with self._lock:
            if self._removed:
                raise ValueError("Tonie-Bibliothek nicht bereit")
            uploaded_url = None
            upload_key = None
            previous_image = image_reference(self._entries.get(audio_id, {}).get('custom', {}).get('image'))
            if upload:
                if self._images is None:
                    raise ValueError("Bildspeicher nicht bereit")
                body, suffix = upload
                upload_key = audio_id
                if self._images.lookup("library", audio_id) or previous_image:
                    upload_key = "restore_" + uuid4().hex
                uploaded_url = await self._images.async_write("library", upload_key, suffix, body)
            item = self._entries.get(audio_id)
            if item is None:
                item = {
                    "title": "", "image": "", "duration_seconds": None,
                    "first_seen": datetime.now(timezone.utc).isoformat(),
                    "last_seen": None, "times_seen": 0, "custom": {},
                }
                self._entries[audio_id] = item
            self._hidden.discard(audio_id)
            custom = item.setdefault("custom", {})
            if color is not None:
                custom["color"] = color.upper()
            if title is not None:
                custom["title"] = title.strip()
            if image is not None:
                custom["image"] = self._images.private_url(image.strip()) if self._images else image.strip()
            if duration_seconds is not None:
                custom["duration_seconds"] = duration_seconds or None
            if uploaded_url:
                custom["image"] = uploaded_url
            for alias in self._group_ids(audio_id):
                if alias != audio_id:
                    self._entries[alias].setdefault("custom", {}).update(custom)
            try:
                await self._save_locked()
            except Exception:
                if upload_key:
                    await self._images.async_delete("library", upload_key)
                raise
            if uploaded_url and previous_image and previous_image[0] == "library":
                references = {image_reference(record.get("image")) for entry in self._entries.values()
                              for record in (entry, entry.get("custom", {}))}
                old_key = previous_image[1].rsplit(".", 1)[0]
                if previous_image not in references and (old_key == audio_id or old_key.startswith("restore_")):
                    try:
                        await self._images.async_delete("library", old_key)
                    except OSError:
                        pass  # The committed replacement remains valid.
        for alias in self._group_ids(audio_id):
            self._notify(alias)
        return self._public_entry(audio_id)

    def _public_entry(self, audio_id):
        entry = self._entries[audio_id]
        custom = entry.get("custom", {})
        return {
            "audio_id": audio_id,
            "title": custom.get("title") or (entry.get("title") if known_title(entry.get("title")) else None) or f"Tonie {audio_id}",
            "image": custom.get("image") or (entry.get("image") if known_image(entry.get("image")) else ""),
            "duration_seconds": custom.get("duration_seconds") or entry.get("duration_seconds"),
            "preview_url": entry.get("preview_url"),
            "first_seen": entry.get("first_seen"),
            "last_seen": entry.get("last_seen"),
            "times_seen": entry.get("times_seen", 0),
            "custom": dict(custom),
        }

    async def async_link_duplicate(self, audio_id, target_id):
        """Link two existing records after an administrator confirms identity."""
        async with self._lock:
            if self._removed or audio_id not in self._entries or target_id not in self._entries:
                raise ValueError("Beide Tonies müssen in der Bibliothek vorhanden sein")
            if audio_id != target_id and target_id not in self._group_ids(audio_id):
                links = self._entries[audio_id].setdefault("confirmed_audio_ids", [])
                links.append(target_id)
                await self._save_locked()
        self._notify(audio_id)
        self._notify(target_id)
        return self._public_entry(target_id)

    def _groups(self):
        parents = {key: key for key in self._entries}

        def find(key):
            while parents[key] != key:
                parents[key] = parents[parents[key]]
                key = parents[key]
            return key

        for key, item in self._entries.items():
            for alias in [*item.get("catalog_audio_ids", []), *item.get("confirmed_audio_ids", [])]:
                if alias in parents:
                    a, b = find(key), find(alias)
                    parents[max(a, b)] = min(a, b)
        groups = {}
        for key in parents:
            groups.setdefault(find(key), []).append(key)
        return [sorted(ids) for ids in groups.values()]

    def _group_ids(self, audio_id):
        return next((ids for ids in self._groups() if audio_id in ids), [])

    async def async_refresh_catalog(self, catalog):
        """Resolve existing duplicates without requiring every figure to be replayed."""
        for audio_id in list(self._entries):
            result = await catalog.find(audio_id)
            if result:
                await self.async_metadata(
                    audio_id, title=result.get("catalog_title"),
                    image=(self._images.lookup("figures", audio_id) if self._images else None) or result.get("figure"), duration=result.get("duration_seconds"),
                    audio_ids=result.get("audio_ids"), preview_url=result.get("preview_url"),
                    preview_supported=result.get("preview_supported", True),
                )

        # Even an empty/no-match refresh must update the dashboard status.
        self._notify(None)

    def public_entries(self):
        combined = []
        latest_by_box = {}
        config_entries = getattr(self.hass, "config_entries", None)
        configs = {entry.entry_id: entry for entry in config_entries.async_entries(DOMAIN)} if config_entries else {}
        for ids in self._groups():
            visible = [key for key in ids if not is_system_sound_entry(self._entries[key])]
            if not visible:
                continue
            # Prefer fields explicitly edited by the user; retain all source records.
            item = self._public_entry(visible[0])
            item["audio_ids"] = ids
            item["times_seen"] = sum(int(self._entries[key].get("times_seen") or 0) for key in visible)
            item["last_seen"] = max((self._entries[key].get("last_seen") or "" for key in visible), default="") or None
            custom = {}
            for key in visible:
                other = self._public_entry(key)
                if not known_title(self._entries[visible[0]].get("title")) and known_title(self._entries[key].get("title")):
                    item["title"] = self._entries[key]["title"]
                for field in ("image", "duration_seconds", "preview_url"):
                    if not item.get(field) and other.get(field):
                        item[field] = other[field]
                for field, value in other["custom"].items():
                    if value and not custom.get(field):
                        custom[field] = value
                for box_id, observation in self._entries[key].get("box_last_seen", {}).items():
                    if observation.get("at", "") > latest_by_box.get(box_id, {}).get("at", ""):
                        latest_by_box[box_id] = dict(observation, audio_id=item["audio_id"])
            item["custom"] = custom
            item.update(custom)
            combined.append(item)
        for item in combined:
            item["last_heard_boxes"] = []
            for box_id, observation in sorted(latest_by_box.items()):
                if observation["audio_id"] != item["audio_id"]:
                    continue
                entry = configs.get(box_id)
                color = entry.options.get(CONF_BOX_COLOR, entry.data.get(CONF_BOX_COLOR, DEFAULT_COLOR)) if entry else observation.get("color", DEFAULT_COLOR)
                name = entry.data.get(CONF_BOX_NAME, "Toniebox") if entry else "Toniebox"
                item["last_heard_boxes"].append({"box_id": box_id, "name": name, "color": color})
        return sorted(combined, key=lambda item: (-item["times_seen"], item["title"].casefold(), item["audio_id"]))

    async def async_delete(self, audio_id):
        for alias in self._group_ids(audio_id):
            await self._async_delete_one(alias)

    async def _async_delete_one(self, audio_id):
        async with self._lock:
            if audio_id not in self._entries:
                return
            old = self._entries.pop(audio_id)
            self._hidden.add(audio_id)
            # Delete only an upload belonging to this exact entry, never an
            # arbitrary /local URL or another figure's manually linked image.
            await self._save_locked()
            reference = image_reference(old.get("custom", {}).get("image", ""))
            remaining_refs = {image_reference(record.get("image")) for item in self._entries.values()
                              for record in (item, item.get("custom", {}))}
            if self._images and reference and reference not in remaining_refs and reference[0] == "library" and reference[1] in {
                f"{audio_id}{suffix}" for suffix in IMAGE_TYPES.values()
            }:
                await self._images.async_delete("library", audio_id)
            # Imported images use fresh immutable filenames and may be shared.
            if self._images:
                references = {image_reference(record.get('image')) for item in self._entries.values()
                              for record in (item, item.get('custom', {}))}
                for record in (old, old.get('custom', {})):
                    imported = image_reference(record.get('image'))
                    if imported and imported[0] == 'library' and imported[1].startswith('restore_') and imported not in references:
                        await self._images.async_delete('library', imported[1].rsplit('.', 1)[0])
        self._notify(audio_id)

    async def async_remove(self):
        """Final integration removal only; prevent late callbacks restoring data."""
        async with self._lock:
            self._removed = True
            await self._store.async_remove()
            self._entries.clear()
            self._hidden.clear()
            self._last_ids.clear()
