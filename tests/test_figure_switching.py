# SPDX-FileCopyrightText: 2026 mirkohd1999 (https://github.com/mirkohd1999)
# SPDX-License-Identifier: GPL-2.0-only
"""MQTT ordering regressions using the real player and real library."""
import asyncio
from types import SimpleNamespace
import unittest
import test_availability
import test_library


class TestFigureSwitching(unittest.IsolatedAsyncioTestCase):
    async def asyncSetUp(self):
        self.player, self.now, self.timers = test_availability.TestAvailability().make_player()
        self.tasks = []
        def create(coro):
            task = asyncio.create_task(coro)
            self.tasks.append(task)
            return task
        async def find(aid):
            return self.catalog.get(aid)
        self.catalog = {}
        self.player.hass = SimpleNamespace(async_create_task=create)
        self.player._online_catalog = SimpleNamespace(find=find, failed_at=None)
        self.lib = test_library.library_module.TonieLibrary(self.player.hass)
        self.player._library = self.lib

    async def settle(self):
        while self.tasks:
            tasks, self.tasks = self.tasks, []
            results = await asyncio.gather(*tasks, return_exceptions=True)
            for result in results:
                if isinstance(result, BaseException) and not isinstance(result, asyncio.CancelledError):
                    raise result

    async def send(self, *events, flush=True):
        for field, value in events:
            self.player.receive(field, value)
            await self.settle()
        if flush:
            self.now[0] += 1
            self.player._flush_metadata(None)
            await self.settle()

    async def rocky(self):
        await self.send(('ContentAudioId', '111'), ('ContentTitle', 'Rocky'),
                        ('ContentPicture', 'https://example.test/rocky.png'))
        self.assertEqual(self.lib.detected_metadata('111')['title'], 'Rocky')

    def titles(self):
        return {e['audio_id']: e['title'] for e in self.lib.public_entries()}

    async def test_a_b_a_id_then_title(self):
        await self.rocky()
        await self.send(('ContentAudioId', ''), ('ContentAudioId', '222'), ('ContentTitle', 'Bibi'))
        await self.send(('ContentAudioId', ''), ('ContentAudioId', '111'), ('ContentTitle', 'Rocky'))
        self.assertEqual(self.titles(), {'111':'Rocky', '222':'Bibi'})
        self.assertEqual({e['audio_id']:e['times_seen'] for e in self.lib.public_entries()}, {'111':2,'222':1})

    async def test_a_b_a_title_before_id_after_removal(self):
        await self.rocky()
        await self.send(('TagValid', '-1'), ('ContentTitle', 'Bibi'), ('ContentAudioId', '222'))
        await self.send(('TagValid', '-1'), ('ContentTitle', 'Rocky'), ('ContentAudioId', '111'))
        self.assertEqual(self.titles(), {'111':'Rocky', '222':'Bibi'})

    async def test_direct_switch_title_before_id(self):
        await self.rocky()
        await self.send(('ContentTitle', 'Bibi'), ('ContentAudioId', '222'))
        await self.send(('ContentTitle', 'Rocky'), ('ContentAudioId', '111'))
        self.assertEqual(self.titles(), {'111':'Rocky', '222':'Bibi'})

    async def test_missing_new_title_does_not_copy_old_figure(self):
        await self.rocky()
        await self.send(('TagValid', '-1'), ('ContentAudioId', '222'))
        self.assertEqual(self.titles(), {'111':'Rocky','222':'Tonie 222'})
        self.assertFalse(self.lib.detected_metadata('222')['image'])
        self.assertEqual(self.player.media_title, 'Unbekannter Tonie')

    async def test_delayed_timer_keeps_current_batch(self):
        await self.send(('ContentAudioId', '222'), ('ContentTitle', 'Delayed'), flush=False)
        self.now[0] += 4
        self.player._flush_metadata(None)
        await self.settle()
        self.assertEqual(self.lib.detected_metadata('222')['title'], 'Delayed')

    async def test_titleless_cover_refresh_after_replacement(self):
        await self.send(('ContentAudioId', '222'), ('ContentPicture', 'https://example.test/old.png'))
        await self.send(('TagValid', '-1'))
        await self.send(('ContentAudioId', '222'), ('ContentPicture', 'https://example.test/new.png'))
        self.assertEqual(self.player.media_image_url, 'https://example.test/new.png')

    async def test_relative_cover_urls(self):
        self.player.entry.options['teddycloud_url'] = 'http://teddy.test:8080'
        for index, picture in enumerate(('/covers/a.png?x=1', 'covers/b.png', 'http://localhost:80/covers/c.png')):
            await self.send(('TagValid', '-1'), ('ContentAudioId', str(800 + index)),
                            ('ContentPicture', picture))
            expected = ('http://teddy.test:8080/covers/a.png?x=1',
                        'http://teddy.test:8080/covers/b.png',
                        'http://teddy.test:8080/covers/c.png')[index]
            self.assertEqual(self.player.media_image_url, expected)

    async def test_unload_drains_all_tracked_tasks(self):
        started = asyncio.Event()
        async def pending():
            started.set()
            await asyncio.sleep(3600)
        first = self.player._track_task(pending())
        second = self.player._track_task(pending())
        await started.wait()
        await self.player.async_will_remove_from_hass()
        self.assertTrue(first.done())
        self.assertTrue(second.done())
        self.assertFalse(self.player._pending_tasks)
        self.player.receive('ContentAudioId', '999')
        self.assertNotEqual(self.player._values.get('ContentAudioId'), '999')

    async def test_custom_tonie_cover_without_title(self):
        cover = 'https://example.test/cover.png'
        self.player.entry.options['fallback_cover'] = 'https://example.test/img_custom.png'
        await self.send(('ContentAudioId', '123456789'), ('ContentTitle', ''),
                        ('ContentPicture', cover))
        self.assertEqual(self.player.media_title, 'Unbekannter Tonie')
        self.assertTrue(self.player.extra_state_attributes['media_title_is_fallback'])
        self.assertEqual(self.lib.detected_metadata('123456789')['image'], cover)
        self.assertEqual(self.lib.public_entries()[0]['image'], cover)
        self.assertEqual(self.player.media_image_url, cover)
        self.assertEqual(self.player.extra_state_attributes['cover_url'], cover)
        self.assertEqual(self.player.extra_state_attributes['image_source'], 'teddycloud_cover')
        self.assertEqual(self.player.extra_state_attributes['catalog_status'], 'audio_id_not_found')

        # The stored image survives removal, replacement and a HA restart.
        await self.send(('TagValid', '-1'))
        self.assertIsNone(self.player.media_image_url)
        await self.send(('ContentAudioId', '123456789'))
        self.assertEqual(self.player.media_image_url, cover)
        restarted, _, _ = test_availability.TestAvailability().make_player()
        restarted.hass = self.player.hass
        restarted._online_catalog = self.player._online_catalog
        reloaded = test_library.library_module.TonieLibrary(restarted.hass)
        await reloaded.async_load()
        restarted._library = reloaded
        restarted.receive('ContentAudioId', '123456789', retained=True)
        await self.settle()
        self.assertEqual(restarted.media_image_url, cover)
        self.assertEqual(restarted.extra_state_attributes['image_source'], 'teddycloud_cover')

    async def test_title_and_picture_can_arrive_independently(self):
        cover = 'https://example.test/custom.png'
        await self.send(('ContentAudioId', '222'), ('ContentTitle', 'Mein Tonie'))
        self.assertEqual(self.player.media_title, 'Mein Tonie')
        await self.send(('ContentPicture', cover))
        self.assertEqual(self.player.media_image_url, cover)
        await self.send(('TagValid', '-1'), ('ContentPicture', 'https://example.test/333.png'),
                        ('ContentAudioId', '333'), ('ContentTitle', ''))
        self.assertEqual(self.player.media_image_url, 'https://example.test/333.png')
        await self.send(('ContentTitle', 'Späterer Titel'))
        self.assertEqual(self.player.media_title, 'Späterer Titel')
        self.assertEqual(self.player.media_image_url, 'https://example.test/333.png')

    async def test_picture_without_title_does_not_copy_previous_figure(self):
        await self.rocky()
        await self.send(('TagValid', '-1'), ('ContentAudioId', '222'),
                        ('ContentTitle', ''), ('ContentPicture', 'https://example.test/rocky.png'))
        self.assertFalse(self.lib.detected_metadata('222')['image'])
        self.assertEqual(self.player.extra_state_attributes['image_source'], 'fallback')
        cover = 'https://example.test/custom.png'
        await self.send(('ContentPicture', cover))
        self.assertEqual(self.player.media_image_url, cover)
        await self.send(('ContentPicture', 'https://example.test/other.png'))
        self.assertEqual(self.player.media_image_url, cover)
        manual = 'https://example.test/manual.png'
        await self.lib.async_edit('222', image=manual)
        self.assertEqual(self.player.media_image_url, manual)
        self.assertEqual(self.player.extra_state_attributes['image_source'], 'manual_figure')

    async def test_picture_without_title_never_overrides_catalog(self):
        figure = 'https://example.test/catalog.png'
        self.catalog['222'] = {'catalog_title': 'Bibi', 'figure': figure, 'audio_ids': ['222']}
        await self.send(('ContentAudioId', '222'), ('ContentTitle', ''),
                        ('ContentPicture', 'https://example.test/mqtt.png'))
        self.assertEqual(self.lib.detected_metadata('222')['image'], figure)
        self.assertEqual(self.player.media_image_url, figure)
        self.assertEqual(self.player.extra_state_attributes['image_source'], 'online_catalog')

    async def test_confirmed_duplicate_reuses_known_figure(self):
        await self.rocky()
        await self.send(('TagValid', '-1'), ('ContentAudioId', '222'))
        await self.lib.async_link_duplicate('222', '111')
        entries = self.lib.public_entries()
        self.assertEqual(len(entries), 1)
        self.assertEqual(entries[0]['times_seen'], 2)
        self.assertEqual(self.player.media_title, 'Rocky')
        self.assertEqual(self.player.media_image_url, 'https://example.test/rocky.png')

    async def test_late_old_title_and_picture_do_not_create_duplicate(self):
        await self.rocky()
        await self.send(('TagValid', '-1'), ('ContentAudioId', '222'),
                        ('ContentTitle','Rocky'), ('ContentPicture','https://example.test/rocky.png'))
        self.assertEqual(self.titles()['222'], 'Tonie 222')
        await self.send(('ContentTitle','Bibi'), ('ContentPicture','https://example.test/bibi.png'))
        self.assertEqual(self.titles()['222'], 'Bibi')
        self.assertEqual(self.lib.detected_metadata('222')['image'], 'https://example.test/bibi.png')

    async def test_delayed_metadata_cannot_rename_known_entry(self):
        await self.rocky()
        await self.send(('ContentTitle','Bibi'))  # ID has not arrived yet.
        self.assertEqual(self.titles()['111'], 'Rocky')
        await self.send(('ContentAudioId','222'))
        self.assertEqual(self.titles(), {'111':'Rocky','222':'Bibi'})

    async def test_catalog_and_custom_title_win_over_late_mqtt(self):
        self.catalog['222']={'catalog_title':'Bibi','figure':'https://example.test/bibi.png','audio_ids':['222']}
        await self.rocky()
        await self.send(('ContentAudioId','222'), ('ContentTitle','Rocky'))
        self.assertEqual(self.titles()['222'], 'Bibi')
        self.assertEqual(self.player.media_title, 'Bibi')
        await self.lib.async_edit('222',title='Mein Bibi-Hörspiel')
        await self.send(('ContentTitle','Falscher Titel'))
        self.assertEqual(self.titles()['222'], 'Mein Bibi-Hörspiel')
        self.assertEqual(self.player.media_title, 'Mein Bibi-Hörspiel')

    async def test_retained_metadata_never_relabels_active_figure(self):
        await self.rocky()
        self.player.receive('ContentTitle','Bibi',retained=True)
        self.player._flush_metadata(None)
        await self.settle()
        self.assertEqual(self.titles()['111'], 'Rocky')

    async def test_rapid_remove_replace_same_id_is_counted_once_per_placement(self):
        # All callbacks run before the queued storage tasks get CPU time.
        for field,value in [('ContentAudioId','111'),('TagValid','-1'),('ContentAudioId','111')]:
            self.player.receive(field,value)
        await self.settle()
        self.assertEqual(len(self.lib.public_entries()),1)
        self.assertEqual(self.lib.public_entries()[0]['times_seen'],2)

    async def test_switch_during_pending_metadata_write_discards_old_batch(self):
        await self.rocky()
        await self.send(('ContentAudioId','222'),('ContentTitle','Bibi'),flush=False)
        await self.lib._lock.acquire()
        self.player._flush_metadata(None)
        await asyncio.sleep(0)
        self.player.receive('TagValid','-1')
        self.player.receive('ContentAudioId','333')
        self.lib._lock.release()
        await self.settle()
        self.assertEqual(self.titles()['222'],'Tonie 222')
        self.assertEqual(self.titles()['333'],'Tonie 333')

    async def test_unload_cancels_metadata_timer(self):
        await self.send(('ContentAudioId','111'),('ContentTitle','Rocky'),flush=False)
        timer = next(t for t in reversed(self.timers) if t['callback'].__name__=='_flush_metadata')
        await self.player.async_will_remove_from_hass()
        self.assertTrue(timer['cancelled'])

    async def test_direct_switch_id_before_title(self):
        await self.rocky()
        await self.send(('ContentAudioId','222'),('ContentTitle','Bibi'))
        await self.send(('ContentAudioId','111'),('ContentTitle','Rocky'))
        self.assertEqual(self.titles(), {'111':'Rocky','222':'Bibi'})

    async def test_catalog_returning_after_switch_cannot_change_active_player(self):
        started, finish = asyncio.Event(), asyncio.Event()
        async def find(aid):
            if aid == '111':
                started.set()
                try:
                    await finish.wait()
                except asyncio.CancelledError:
                    await finish.wait()  # Simulate a source ignoring cancellation.
                return {'catalog_title':'Rocky','audio_ids':['111']}
            return {'catalog_title':'Bibi','audio_ids':['222']}
        self.player._online_catalog.find = find
        self.player.receive('ContentAudioId','111')
        await started.wait()
        self.player.receive('ContentAudioId','222')
        await asyncio.sleep(0)
        finish.set()
        await self.settle()
        self.assertEqual(self.player.media_title,'Bibi')
        self.assertEqual(self.titles()['222'],'Bibi')

    async def test_old_pending_batch_not_carried_to_unidentified_next_figure(self):
        await self.send(('ContentAudioId','111'),('ContentTitle','Rocky'),flush=False)
        await self.send(('ContentAudioId','222'))
        self.assertEqual(self.titles(), {'111':'Tonie 111','222':'Tonie 222'})

    async def test_ten_figures_mixed_order_then_a_b_a_without_wrong_images(self):
        for i in range(10):
            aid=str(100+i);self.catalog[aid]={'catalog_title':f'Figure {i}','figure':f'https://example.test/{aid}.png','audio_ids':[aid]}
        for i in [*range(10),0,1,0]:
            aid=str(100+i)
            events=[('TagValid','-1'),('ContentAudioId',aid),('ContentTitle',f'Figure {i}'),('ContentPicture',f'https://example.test/{aid}.png')]
            if i%2:events[1],events[2]=events[2],events[1]
            await self.send(*events)
            self.assertEqual(self.player.media_title,f'Figure {i}')
            self.assertEqual(self.player.media_image_url,f'https://example.test/{aid}.png')
        self.assertEqual(len(self.lib.public_entries()),10)
        self.assertEqual(self.lib._entries['100']['times_seen'],3)
        self.assertEqual(self.lib._entries['101']['times_seen'],2)

    async def test_two_boxes_can_switch_independently_in_shared_library(self):
        other,_,_=test_availability.TestAvailability().make_player()
        other.entry.entry_id='second-box';other.hass=self.player.hass;other._library=self.lib;other._online_catalog=self.player._online_catalog
        self.catalog.update({'111':{'catalog_title':'Rocky','figure':'https://example.test/rocky.png'},'222':{'catalog_title':'Bibi','figure':'https://example.test/bibi.png'}})
        self.player.receive('ContentAudioId','111');other.receive('ContentAudioId','222')
        await self.settle()
        self.assertEqual(self.player.media_title,'Rocky');self.assertEqual(other.media_title,'Bibi')
        self.player.receive('TagValid','-1');self.player.receive('ContentAudioId','222')
        other.receive('TagValid','-1');other.receive('ContentAudioId','111')
        await self.settle()
        self.assertEqual(self.player.media_title,'Bibi');self.assertEqual(other.media_title,'Rocky')
        self.assertEqual(len(self.lib.public_entries()),2)

    async def test_restart_retained_replay_preserves_titles_and_counts(self):
        await self.rocky();before=self.lib._entries['111']['times_seen']
        restarted,_,_=test_availability.TestAvailability().make_player()
        restarted.hass=self.player.hass;restarted._online_catalog=self.player._online_catalog
        reloaded=test_library.library_module.TonieLibrary(self.player.hass);await reloaded.async_load();restarted._library=reloaded
        restarted.receive('ContentAudioId','111',retained=True)
        restarted.receive('ContentTitle','Stale Bibi',retained=True)
        await self.settle()
        self.assertEqual(restarted.media_title,'Rocky')
        self.assertEqual(reloaded._entries['111']['times_seen'],before)
        restarted.receive('TagValid','-1');restarted.receive('ContentAudioId','111')
        await self.settle()
        self.assertEqual(reloaded._entries['111']['times_seen'],before+1)

    async def test_explicit_unknown_label_is_not_automatic_fallback(self):
        await self.rocky()
        await self.lib.async_edit('111', title='Unbekannter Tonie')
        self.assertEqual(self.player.media_title, 'Unbekannter Tonie')
        self.assertFalse(self.player.extra_state_attributes['media_title_is_fallback'])
        await self.send(('ContentTitle', 'Unknown Tonie'))
        self.assertEqual(self.player.media_title, 'Unbekannter Tonie')
        self.assertFalse(self.player.extra_state_attributes['media_title_is_fallback'])

    async def test_known_metadata_survives_unknown_catalog_and_mqtt(self):
        await self.rocky()
        self.catalog['111'] = {'catalog_title': 'Unbekannter Tonie',
                               'figure': 'https://example.test/img_unknown.png'}
        await self.send(('TagValid', '-1'), ('ContentAudioId', '111'),
                        ('ContentTitle', 'Unknown Tonie'),
                        ('ContentPicture', 'https://example.test/img_unknown.png'))
        self.assertEqual(self.player.media_title, 'Rocky')
        self.assertEqual(self.player.media_image_url, 'https://example.test/rocky.png')
        self.assertEqual(self.titles()['111'], 'Rocky')

    async def test_placeholder_catalog_does_not_block_custom_cover(self):
        self.catalog['222'] = {'catalog_title': 'Unknown',
                               'figure': 'https://example.test/img_unknown.png'}
        await self.send(('ContentAudioId', '222'), ('ContentTitle', 'Custom Story'),
                        ('ContentPicture', 'https://example.test/custom.png'))
        self.assertEqual(self.player.media_title, 'Custom Story')
        self.assertEqual(self.player.media_image_url, 'https://example.test/custom.png')

    async def test_shared_cover_with_confirmed_current_title(self):
        await self.rocky()
        await self.send(('TagValid', '-1'), ('ContentAudioId', '222'),
                        ('ContentTitle', 'Other story'))
        await self.send(('ContentPicture', 'https://example.test/rocky.png'))
        self.assertEqual(self.player.media_title, 'Other story')
        self.assertEqual(self.player.media_image_url, 'https://example.test/rocky.png')

    async def test_failed_observation_does_not_block_future_figure(self):
        real=self.lib.async_seen
        async def seen(box,aid,**kwargs):
            if aid=='111':raise OSError('simulated failed write')
            await real(box,aid,**kwargs)
        self.lib.async_seen=seen
        self.player.receive('ContentAudioId','111')
        tasks,self.tasks=self.tasks,[]
        results=await asyncio.gather(*tasks,return_exceptions=True)
        self.assertTrue(any(isinstance(x,OSError) for x in results))
        with self.assertLogs(level='WARNING'):
            self.player.receive('ContentAudioId','222');await self.settle()
        self.assertIn('222',self.lib._entries)
