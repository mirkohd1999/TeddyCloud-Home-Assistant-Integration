# SPDX-FileCopyrightText: 2026 mirkohd1999 (https://github.com/mirkohd1999)
# SPDX-License-Identifier: GPL-2.0-only
"""TeddyCloud MQTT media player (read only)."""
import json
import asyncio
import logging
import re
from datetime import datetime, timezone
from urllib.parse import urlsplit, urlunsplit
from homeassistant.components.media_player import MediaPlayerEntity, MediaPlayerEntityFeature, MediaPlayerState
from homeassistant.helpers.entity import DeviceInfo
from homeassistant.helpers.dispatcher import async_dispatcher_connect
from homeassistant.core import callback
from .library import SIGNAL_CHANGED
from .availability import Availability
from homeassistant.helpers.event import async_call_later
from .online_catalog import RETRY
from .artwork_archive import ArtworkArchive
from .image_storage import image_reference
from .const import (DOMAIN, CONF_BOX_NAME, CONF_BOX_COLOR, CONF_CATALOG, CONF_FALLBACK_COVER, DEFAULT_COLOR)

_LOGGER = logging.getLogger(__name__)


def mqtt_text(payload):
    """HA versions and MQTT callbacks may deliver bytes or text."""
    if isinstance(payload, (bytes, bytearray, memoryview)):
        return bytes(payload).decode('utf-8', errors='replace').strip()
    return str(payload).strip()


def usable_title(value):
    return isinstance(value, str) and value.strip().casefold() not in {
        "", "unknown", "unknown tonie", "unbekannt", "unbekannter tonie",
    }


def usable_picture(value):
    if not isinstance(value, str) or not value.strip():
        return False
    try:
        return urlsplit(value).path.rsplit("/", 1)[-1].casefold() not in {
            "img_unknown.png", "unknown-tonie.png",
        }
    except ValueError:
        return False


def resolved_picture(value, server_url):
    """Replace TeddyCloud's container-local `localhost` with a LAN-reachable host."""
    value = mqtt_text(value) if value is not None else ''
    if not value:
        return None
    try:
        original = urlsplit(value)
        if original.scheme not in ('http', 'https'):
            if value.startswith(('/local/', '/api/teddycloud_homeassistant/images/')):
                return value
            if original.scheme or original.netloc or not original.path or '\\' in value:
                return None
            host = urlsplit(server_url.strip().rstrip('/'))
            if host.scheme not in ('http', 'https') or not host.hostname:
                return None
            return urlunsplit((host.scheme, host.netloc, '/' + original.path.lstrip('/'), original.query, ''))
        if not original.hostname or original.username is not None or original.password is not None or '\\' in value:
            return None
        if original.hostname not in ('localhost', '127.0.0.1', '::1'):
            return value
        host = urlsplit(server_url.strip().rstrip('/'))
        if host.scheme not in ('http', 'https') or not host.netloc:
            return None
        return urlunsplit((host.scheme, host.netloc, original.path, original.query, ''))
    except ValueError:
        return None


async def async_setup_entry(hass, entry, async_add_entities):
    async_add_entities([hass.data[DOMAIN][entry.entry_id]])


class BoxPlayer(MediaPlayerEntity):
    _attr_should_poll = False
    _attr_supported_features = MediaPlayerEntityFeature(0)

    def __init__(self, entry, online_catalog):
        self.entry = entry
        self._online_catalog = online_catalog
        self._archive = None
        self._local_artwork = None
        self._online_result = None
        self._online_audio_id = None
        self._lookup_task = None
        self._catalog_status = 'waiting_for_audio_id'
        self._attr_unique_id = f'{entry.entry_id}_player'
        self._attr_name = entry.data[CONF_BOX_NAME]
        self._values = {}
        self._started = None
        self._was_playing = False
        self._figure_present = None
        self._figure_removed_at = None
        self._library = None
        self._availability = Availability(entry.options.get("offline_timeout", 5))
        self._offline_cancel = None
        self._last_message_at = None
        self._figure_generation = 0
        self._pending_metadata = {}
        self._pending_metadata_at = None
        self._placement_at = None
        self._pending_after_id = False
        self._cover_refresh_allowed = False
        self._metadata_cancel = None
        self._metadata_task = None
        self._observation_task = None
        self._pending_tasks = set()
        self._unloading = False
        self._broker_connected = True

    @property
    def device_info(self):
        return DeviceInfo(identifiers={(DOMAIN, self.entry.unique_id)}, name=self.entry.data[CONF_BOX_NAME], manufacturer='TeddyCloud', model='Toniebox (MQTT)')

    @property
    def capability_attributes(self):
        """Keep static box appearance available when HA omits live attributes."""
        return {
            **(super().capability_attributes or {}),
            'box_model': self.entry.options.get('box_model', 'auto'),
            'box_color': self.entry.options.get(CONF_BOX_COLOR, self.entry.data.get(CONF_BOX_COLOR, DEFAULT_COLOR)),
        }

    @property
    def available(self):
        return self._broker_connected and self._availability.online

    @callback
    def mqtt_connection_changed(self, connected):
        if self._unloading or self._broker_connected == connected:
            return
        self._broker_connected = connected
        if not connected:
            self._availability.reset_connection()
            self._clear_figure_metadata()
            self._values.clear()
            self._figure_present = None
            self._started = None
            self._was_playing = False
            self._placement_at = None
            self._cover_refresh_allowed = False
        self._refresh_availability()

    @callback
    def note_message(self, retained=False):
        if retained or self._unloading or not self._broker_connected:
            return
        self._availability.received(last_seen=self._values.get('LastSeen'))
        self._last_message_at = datetime.now(timezone.utc).isoformat()
        if self._started is None and self._availability.playback_started is not None:
            elapsed = self._availability.clock() - self._availability.playback_started
            self._started = datetime.fromtimestamp(datetime.now(timezone.utc).timestamp() - elapsed, timezone.utc)
        self._refresh_availability()

    @callback
    def _refresh_availability(self):
        if self._unloading:
            return
        self._availability.duration = self.media_duration
        if self.on_figure_presence_changed:
            self.on_figure_presence_changed()
        if self.on_figure_artwork_changed:
            self.on_figure_artwork_changed()
        if self.on_figure_title_changed:
            self.on_figure_title_changed()
        if self._offline_cancel:
            self._offline_cancel()
            self._offline_cancel = None
        if self.hass is not None:
            remaining = self._availability.remaining
            if remaining > 0:
                self._offline_cancel = async_call_later(
                    self.hass, remaining, self._mark_offline
                )
            self.async_write_ha_state()

    @callback
    def _mark_offline(self, _now):
        self._offline_cancel = None
        # Re-evaluate the deadline: runtime metadata may have arrived meanwhile.
        # Preserve the last Playback value so repeated ON cannot restart protection.
        self._refresh_availability()

    def _track_task(self, coro):
        task = self.hass.async_create_task(coro)
        self._pending_tasks.add(task)
        task.add_done_callback(self._pending_tasks.discard)
        return task

    def _queue_observation(self, audio_id, retained=False):
        previous = self._observation_task
        library = self._library
        async def record():
            if previous is not None:
                try:
                    await asyncio.shield(previous)
                except Exception:
                    # A failed save must not poison every later figure's queue.
                    _LOGGER.warning('Previous Tonie observation failed; continuing with the next figure')
            if audio_id:
                await library.async_seen(
                    self.entry.entry_id, audio_id, retained=retained,
                    box_color=self.entry.options.get(CONF_BOX_COLOR, self.entry.data.get(CONF_BOX_COLOR, DEFAULT_COLOR)),
                )
            else:
                library.box_cleared(self.entry.entry_id)
        self._observation_task = self._track_task(record())
        return self._observation_task

    def _clear_figure_metadata(self, keep_pending=False):
        self._figure_generation += 1
        self._values['ContentTitle'] = ''
        self._values['ContentPicture'] = ''
        self._online_result = None
        self._online_audio_id = None
        self._local_artwork = None
        if self._lookup_task and not self._lookup_task.done():
            self._lookup_task.cancel()
        if self._metadata_cancel:
            self._metadata_cancel()
            self._metadata_cancel = None
        self._pending_after_id = False
        if not keep_pending:
            self._pending_metadata = {}
            self._pending_metadata_at = None

    def _schedule_metadata(self):
        if self._metadata_cancel:
            self._metadata_cancel()
        if self.hass is not None:
            self._metadata_cancel = async_call_later(self.hass, 1, self._flush_metadata)

    @callback
    def _flush_metadata(self, _now):
        self._metadata_cancel = None
        audio_id = self._values.get('ContentAudioId')
        if (not audio_id or not self._library or self._figure_present is False
                or self._pending_metadata_at is None
                or self._availability.clock() - self._pending_metadata_at > 8):
            return
        generation = self._figure_generation
        pending = dict(self._pending_metadata)
        fresh_placement = (self._cover_refresh_allowed and self._pending_after_id and self._placement_at is not None
                           and 0 <= self._availability.clock() - self._placement_at <= 8)
        observation = self._observation_task
        def is_current():
            return generation == self._figure_generation and self._values.get('ContentAudioId') == audio_id
        async def apply():
            if observation is not None:
                await asyncio.shield(observation)
            await self._library.async_mqtt_metadata(
                audio_id, title=pending.get('ContentTitle'),
                image=resolved_picture(pending.get('ContentPicture'), self.entry.options.get('teddycloud_url', '')),
                is_current=is_current,
                fresh_placement=fresh_placement,
            )
            if is_current():
                self._refresh_availability()
        self._metadata_task = self._track_task(apply())

    def receive(self, field, payload, retained=False):
        if self._unloading or not self._broker_connected:
            return
        if isinstance(payload, (str, bytes, bytearray, memoryview)) and len(payload) > 8192:
            return
        text = mqtt_text(payload)
        if field == 'ContentAudioId' and text and not re.fullmatch(r'[A-Za-z0-9_-]{1,80}', text):
            return
        if field == 'ContentTitle' and len(text) > 200:
            return
        if field == 'ContentPicture' and len(text) > 2048:
            return
        previous = self._values.get(field)
        observation = None
        # Title/picture topics carry no Audio-ID. Buffer a short fresh batch;
        # never assign these directly to the previously active library entry.
        if field in ('ContentTitle', 'ContentPicture'):
            self.note_message(retained)
            if retained:
                # Retained MQTT topics are independent and have no audio ID.
                # Reuse durable ID-linked metadata rather than relabelling a
                # different figure from a stale replay.
                if self._library and self._values.get('ContentAudioId'):
                    self._refresh_availability()
                return
            if text and (usable_title(text) if field == 'ContentTitle' else usable_picture(text)):
                now = self._availability.clock()
                if self._pending_metadata_at is None or now - self._pending_metadata_at > 2:
                    self._pending_metadata = {}
                if field == 'ContentTitle' and self._pending_metadata.get(field) not in (None, text):
                    self._pending_metadata = {}
                self._pending_after_id = bool(self._values.get('ContentAudioId'))
                self._pending_metadata[field] = text
                self._pending_metadata_at = now
                self._schedule_metadata()
            return
        removed = (field == 'ContentAudioId' and not text) or (field == 'TagValid' and text.startswith('-'))
        if removed:
            self._clear_figure_metadata()
            self._values['ContentAudioId'] = ''
            self._catalog_status = 'waiting_for_audio_id'
            self._figure_removed_at = datetime.now(timezone.utc)
        elif field == 'ContentAudioId' and text != previous:
            self._placement_at = None if retained else self._availability.clock()
            self._cover_refresh_allowed = bool(not retained and self._library and self._library.detected_metadata(text).get('image'))
            fresh_pending = self._pending_metadata_at is not None and self._availability.clock() - self._pending_metadata_at <= 2
            if previous:
                old_title = self._known_media_title()
                # Only carry a distinct new title across an unannounced ID switch.
                # Otherwise it may simply be the previous figure's pending batch.
                fresh_pending = fresh_pending and bool(old_title) and bool(self._pending_metadata.get('ContentTitle')) and self._pending_metadata['ContentTitle'] != old_title
            self._clear_figure_metadata(keep_pending=fresh_pending)
        self._values[field] = text
        self.note_message(retained)
        if field == 'TagValid' and text and not text.startswith('-'):
            self._figure_present = True
            self._figure_removed_at = None
        if field == 'ContentAudioId' and text:
            self._figure_present = True
            self._figure_removed_at = None
        if field == 'Playback':
            playing = text.upper() in ('ON', '1', 'TRUE', 'PLAYING') and self._figure_present is not False
            if playing and not self._was_playing and not retained:
                self._availability.start_playback()
                self._started = datetime.now(timezone.utc) if self._availability.playback_started is not None else None
            if not playing:
                self._availability.stop_playback(fresh=self._was_playing and not retained)
                self._started = None
            self._was_playing = playing
        if field == 'ContentAudioId' and previous != text:
            self._online_result = None
            self._local_artwork = self._archive.lookup(text) if self._archive else None
            self._online_audio_id = text
            if text and self._was_playing and not retained:
                self._availability.stop_playback()
                self._availability.start_playback()
                self._started = datetime.now(timezone.utc) if self._availability.playback_started is not None else None
            if text and self.hass is not None:
                self._catalog_status = 'loading'
                if self._lookup_task and not self._lookup_task.done():
                    self._lookup_task.cancel()
        if (field == 'ContentAudioId' and not text) or (field == 'TagValid' and text.startswith('-')):
            self._availability.stop_playback(fresh=self._was_playing and not retained)
            self._was_playing = False
            self._started = None
            self._figure_present = False
        self._refresh_availability()
        if self.hass is not None:
            if self._library:
                if removed:
                    self._queue_observation('')
                elif field == 'ContentAudioId' and text:
                    observation = self._queue_observation(text, retained)
                    if self._pending_metadata:
                        self._schedule_metadata()
            if field == 'ContentAudioId' and previous != text and text:
                self._lookup_task = self._track_task(self._lookup_image(text, observation))
            self.async_write_ha_state()

    async def async_added_to_hass(self):
        await super().async_added_to_hass()
        from homeassistant.components.mqtt import is_connected
        from homeassistant.components.mqtt.const import MQTT_CONNECTION_STATE
        self._broker_connected = is_connected(self.hass)
        self.async_on_remove(async_dispatcher_connect(self.hass, MQTT_CONNECTION_STATE, self.mqtt_connection_changed))
        self._library = self.hass.data.get(DOMAIN, {}).get('library')
        if self._library:
            @callback
            def library_changed(audio_id):
                if audio_id is None or self._values.get('ContentAudioId') == audio_id or self._values.get('ContentAudioId') in self._library._group_ids(audio_id):
                    self._refresh_availability()

            self.async_on_remove(async_dispatcher_connect(self.hass, SIGNAL_CHANGED, library_changed))
        self._archive = self.hass.data.setdefault(DOMAIN, {}).setdefault('artwork_archive', ArtworkArchive(self.hass, self.hass.data[DOMAIN]['images']))
        audio_id = self._values.get('ContentAudioId')
        if audio_id:
            self._online_audio_id = audio_id
            if not self._lookup_task or self._lookup_task.done():
                self._lookup_task = self._track_task(self._lookup_image(audio_id))

    async def async_will_remove_from_hass(self):
        """Stop pending catalog requests when the entity is unloaded."""
        self._unloading = True
        if self._offline_cancel:
            self._offline_cancel()
            self._offline_cancel = None
        if self._metadata_cancel:
            self._metadata_cancel()
            self._metadata_cancel = None
        self._figure_generation += 1
        tasks = tuple(self._pending_tasks)
        for task in tasks:
            task.cancel()
        if tasks:
            await asyncio.gather(*tasks, return_exceptions=True)
        self._pending_tasks.clear()
        await super().async_will_remove_from_hass()

    async def _lookup_image(self, audio_id, observation=None):
        """Wait for collection, then publish metadata before downloading artwork."""
        generation = self._figure_generation
        if observation is not None:
            # A cached catalog hit can finish before async_seen has acquired the
            # library lock. Cancelling a lookup must not cancel collection itself.
            await asyncio.shield(observation)
        while self._online_audio_id == audio_id and generation == self._figure_generation and self.hass is not None:
            try:
                result = await self._online_catalog.find(audio_id)
            except asyncio.CancelledError:
                raise
            except Exception:
                if self._online_audio_id == audio_id:
                    self._catalog_status = 'error'
                    self.async_write_ha_state()
                return

            if self._online_audio_id != audio_id or generation != self._figure_generation:
                return
            if result is None and self._online_catalog.failed_at:
                self._catalog_status = 'unavailable'
                self.async_write_ha_state()
                # find() respects its own retry interval. Wait slightly longer
                # before another attempt to avoid hammering catalog servers.
                await asyncio.sleep(RETRY.total_seconds() + 2)
                continue

            self._catalog_status = 'matched' if result else 'audio_id_not_found'
            self._online_result = result
            cached = self._archive.lookup(audio_id) if self._archive else None
            if self._library and result:
                await self._library.async_metadata(
                    audio_id, title=result.get('catalog_title'),
                    image=cached or result.get('figure'), duration=result.get('duration_seconds'),
                    audio_ids=result.get('audio_ids'), preview_url=result.get('preview_url'),
                    preview_supported=result.get('preview_supported', True),
                )
            if self._online_audio_id != audio_id or generation != self._figure_generation:
                return
            self._refresh_availability()
            if result and result.get('figure') and self._archive and self.entry.options.get('online_images', True):
                cached = await self._archive.store(audio_id, result['figure'])
            if self._online_audio_id == audio_id and generation == self._figure_generation and self.hass is not None:
                self._online_result = result
                self._local_artwork = cached
                if self._library and result:
                    await self._library.async_metadata(
                        audio_id,
                        title=result.get('catalog_title'),
                        image=cached or result.get('figure'),
                        duration=result.get('duration_seconds'),
                        audio_ids=result.get('audio_ids'), preview_url=result.get('preview_url'),
                        preview_supported=result.get('preview_supported', True),
                    )
                self._refresh_availability()
            return

    @property
    def state(self):
        if 'Playback' not in self._values:
            return MediaPlayerState.IDLE
        return MediaPlayerState.PLAYING if self._was_playing else MediaPlayerState.IDLE

    def _metadata(self):
        try:
            catalog = json.loads(self.entry.options.get(CONF_CATALOG, '{}'))
            return catalog.get(self._values.get('ContentAudioId', ''), {})
        except (ValueError, AttributeError, TypeError):
            return {}

    def _known_media_title(self):
        library_title = self._library.custom_metadata(self._values.get('ContentAudioId')) if self._library else {}
        detected = self._library.detected_metadata(self._values.get('ContentAudioId')) if self._library else {}
        # Explicit user titles are authoritative, even if they happen to
        # equal the translated fallback label. Filter only automatic sources.
        manual_title = library_title.get('title') or self._metadata().get('title')
        if isinstance(manual_title, str) and manual_title.strip():
            return manual_title
        candidates = (
            detected.get('title'),
            (self._online_result or {}).get('catalog_title') if self._online_audio_id == self._values.get('ContentAudioId') else None,
        )
        return next((value for value in candidates if usable_title(value)), None) or self._values.get('ContentTitle') or None

    @property
    def media_title(self):
        if self._figure_present is False:
            return 'Keine Figur aufgestellt'
        return self._known_media_title() or 'Unbekannter Tonie'

    @property
    def media_duration(self):
        custom = self._library.custom_metadata(self._values.get('ContentAudioId')) if self._library else {}
        duration = custom.get('duration_seconds')
        if isinstance(duration, (int, float)) and not isinstance(duration, bool) and 0 < duration <= 86400:
            return int(duration)
        duration = self._metadata().get('duration_seconds')
        if isinstance(duration, (int, float)) and not isinstance(duration, bool) and 0 < duration <= 86400:
            return int(duration)
        if self._online_audio_id == self._values.get('ContentAudioId'):
            duration = (self._online_result or {}).get('duration_seconds')
            if isinstance(duration, (int, float)) and not isinstance(duration, bool) and 0 < duration <= 86400:
                return int(duration)
        if self._library:
            duration = self._library.detected_metadata(self._values.get('ContentAudioId')).get('duration_seconds')
            if isinstance(duration, (int, float)) and not isinstance(duration, bool) and 0 < duration <= 86400:
                return int(duration)
        return None

    @property
    def figure_present(self):
        return self._figure_present

    @property
    def figure_generation(self):
        return self._figure_generation

    @property
    def figure_color_override(self):
        if self._library:
            return self._library.custom_metadata(self._values.get("ContentAudioId")).get("color")
        return None

    @property
    def figure_playback_remaining(self):
        started = self._availability.playback_started
        duration = self._availability.duration
        if started is None or duration is None:
            return None
        return started + duration - self._availability.clock()

    on_figure_presence_changed = None
    on_figure_artwork_changed = None
    on_figure_title_changed = None

    def _media_artwork(self):
        """Select the cover and its source together, using the existing priority."""
        if self._figure_present is False:
            return None, 'fallback'
        audio_id = self._values.get('ContentAudioId')
        server_url = self.entry.options.get('teddycloud_url', '')
        images = getattr(self._archive, 'images', None)
        manual = self._library.custom_metadata(audio_id) if self._library else {}
        valid = resolved_picture(manual.get('image'), server_url)
        if usable_picture(valid):
            return (images.private_url(valid) if images else valid), 'manual_figure'
        custom = self._metadata()
        detected = self._library.detected_metadata(audio_id) if self._library else {}
        # User-defined figurine photo overrides catalog; exact Audio-ID match
        # preferred over the book/episode cover reported by TeddyCloud.
        candidates = (
            (custom.get('figure'), 'manual_figure'),
            (self._local_artwork or (self._archive.lookup(audio_id) if self._archive else None), 'local_archive'),
            ((self._online_result or {}).get('figure') if self.entry.options.get('online_images', True) else None, 'online_catalog'),
            (custom.get('cover'), 'manual_figure'),
            (detected.get('image'), self._library.detected_image_source(audio_id) if detected.get('image') else None),
            (self._values.get('ContentPicture'), 'teddycloud_cover'),
            (self.entry.options.get(CONF_FALLBACK_COVER, ''), 'fallback'),
        )
        result, source = None, 'fallback'
        for url, candidate_source in candidates:
            if url:
                result = resolved_picture(url, server_url)
                if usable_picture(result):
                    source = candidate_source
                    break
                result = None
        if self.figure_present and (
            not result and not usable_title(self._known_media_title())
        ):
            return "/teddycloud-homeassistant/unknown-tonie.png", 'fallback'
        return (images.private_url(result) if images else result), (source if result else 'fallback')

    @property
    def media_image_url(self):
        return self._media_artwork()[0]

    async def async_get_media_image(self):
        """Support HA's standard media-image proxy without fetching a private URL."""
        reference = image_reference(self.media_image_url)
        images = self.hass.data.get(DOMAIN, {}).get("images") if self.hass else None
        if reference and images:
            result = await images.async_read(*reference)
            return result if result else (None, None)
        from .safe_image_fetch import fetch_image
        return await fetch_image(self.media_image_url, self.entry.options.get('teddycloud_url', ''))

    @property
    def extra_state_attributes(self):
        cover_url, image_source = self._media_artwork()
        return {
            'room_lights': self.entry.options.get('room_lights', []),
            'room_light_auto_entity': self._room_light_controller.switch_entity_id if getattr(self, '_room_light_controller', None) else None,
            'room_light_color_entity': self._room_light_controller.entity_id('sensor', 'tonie_color') if getattr(self, '_room_light_controller', None) else None,
            'content_audio_id': self._values.get('ContentAudioId'),
            'media_title_is_fallback': self._figure_present is not False and not bool(self._known_media_title()),
            'box_online': self.available,
            'last_message_received': self._last_message_at,
            'offline_timeout_minutes': self._availability.timeout // 60,
            'availability_source': 'last_seen' if self._availability.last_seen is not None else 'mqtt',
            'playback_protection_remaining': round(self._availability.playback_remaining),
            'figure_present': self._figure_present,
            'figure_removed_at': self._figure_removed_at.isoformat() if self._figure_removed_at else None,
            'volume_level_raw': self._values.get('VolumeLevel'),
            'volume_db': self._values.get('VolumedB'),
            'charger': self._values.get('Charger'),
            'tag_valid': self._values.get('TagValid'),
            'last_seen': self._values.get('LastSeen'),
            'cover_url': cover_url,
            'image_generation': getattr(getattr(self._archive, 'images', None), 'generation', None),
            'catalog_match': bool(self._online_result),
            'catalog_status': self._catalog_status,
            'catalog_audio_id': self._online_audio_id,
            'image_source': image_source,
            'estimated_playback_started': self._started.isoformat() if self._started else None,
            'progress_is_estimate': True,
            'duration_source': ('manual' if self._metadata().get('duration_seconds') else 'online_catalog' if self.media_duration else None),
            'playback_control_available': False,
        }
