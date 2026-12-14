# SPDX-FileCopyrightText: 2026 mirkohd1999 (https://github.com/mirkohd1999)
# SPDX-License-Identifier: GPL-2.0-only
import asyncio
from pathlib import Path
from playwright.async_api import async_playwright

SOURCE = (Path(__file__).resolve().parents[1] / 'www/teddycloud-homeassistant-card.js').read_text()

async def run():
    async with async_playwright() as p:
        browser = await p.chromium.launch()
        for width in (390, 768, 1100):
            for dark in (True, False):
                page = await browser.new_page(viewport={'width': width, 'height': 850})
                errors = []
                page.on('pageerror', lambda error: errors.append(str(error)))
                fg, bg = ('#eee', '#24272d') if dark else ('#222', '#fff')
                await page.set_content(f'<style>body{{margin:8px;font:14px system-ui;color:{fg};background:{bg};--primary-text-color:{fg};--secondary-text-color:{fg};--card-background-color:{bg};--primary-color:#7b9b22}}teddycloud-homeassistant-card,teddycloud-tonie-library-card{{display:block;max-width:640px;margin:auto}}</style>')
                await page.add_script_tag(content=SOURCE)
                await page.evaluate("""() => {
                  customElements.define('ha-card',class extends HTMLElement{constructor(){super();this.style.display='block';}});
                  const player=document.createElement('teddycloud-homeassistant-card');
                  player.setConfig({entity:'media_player.test',mode:'all'});
                  player.hass={language:'de',states:{'media_player.test':{state:'unavailable',attributes:{friendly_name:'Kinderzimmer',box_color:'#e53935'}},'number.speaker':{state:'75',attributes:{friendly_name:'Kinderzimmer Lautsprecher-Lautstärkelimit'}}}};
                  document.body.append(player);
                  const library=document.createElement('teddycloud-tonie-library-card');
                  library.setConfig({});
                  library._hass={language:'de',user:{is_admin:true}};
                  library._entries=[{audio_id:'1',title:'Test Tonie',duration_seconds:2700,times_seen:3,preview_url:'https://cdn.tonies.de/o/audio_samples/a/one.mp3'},{audio_id:'2',title:'Zweiter Tonie',duration_seconds:1800,times_seen:2}];
                  library.render();document.body.append(library);
                }""")
                assert await page.locator('.status-item').count() == 2
                assert await page.locator('.icon-actions').count() == 2
                assert await page.locator('.icon-actions [data-action=edit]').count() == 2
                assert await page.locator('.icon-actions [data-action=delete]').count() == 2
                assert await page.locator('.icon-actions [data-action=preview]').count() == 1
                assert await page.locator('.icon-actions').first.evaluate("(e)=>getComputedStyle(e).borderTopWidth") == '1px'
                assert await page.locator('.icon-actions').first.evaluate("(e)=>getComputedStyle(e).borderRadius") == '0px'
                assert await page.locator('.tonie-body').first.evaluate("(e)=>getComputedStyle(e).borderRadius") == '0px'
                assert await page.locator('.tonie').first.evaluate("(e)=>getComputedStyle(e).borderRadius") == '12px'
                assert await page.locator('.icon-actions').first.evaluate("(e)=>new Set([...e.querySelectorAll('button')].map(b=>Math.round(b.getBoundingClientRect().top))).size") == 1
                assert await page.locator('.icon-actions button').first.evaluate("(e)=>getComputedStyle(e).fontSize") == '0px'
                assert await page.locator('input[data-control=speaker_entity]').evaluate("(e)=>e.style.getPropertyValue('--tc-color')") == '#e53935'
                assert await page.evaluate('document.documentElement.scrollWidth <= innerWidth')
                await page.screenshot(path=f'design-{width}-{dark}.png',full_page=True)
                if width == 768:
                    await page.locator('teddycloud-tonie-library-card').screenshot(path=f'library-{dark}.png')
                    for mode in ('all','player','settings','compact','artwork','status','tiles','custom'):
                        await page.evaluate("""mode => {
                          const card=document.querySelector('teddycloud-homeassistant-card');
                          card.setConfig({entity:'media_player.test',mode,sections:['artwork','title','playback','charger','volume','speaker','headphone','led'],layout:'grid'});
                        }""",mode)
                        await page.locator('teddycloud-homeassistant-card').screenshot(path=f'player-{mode}-{dark}.png')
                    await page.evaluate("""() => {
                      const player=document.querySelector('teddycloud-homeassistant-card');
                      const room=document.createElement('teddycloud-room-light-card');
                      room.setConfig({entity:'media_player.test'});room.hass=player._hass;
                      document.body.append(room);
                      const editor=document.createElement('teddycloud-homeassistant-card-editor');
                      editor.setConfig({entity:'media_player.test',mode:'custom'});editor.hass=player._hass;
                      document.body.append(editor);
                    }""")
                    await page.locator('teddycloud-room-light-card').screenshot(path=f'room-{dark}.png')
                    await page.locator('teddycloud-homeassistant-card-editor').screenshot(path=f'editor-{dark}.png')
                assert not errors, errors
                await page.close()
        await browser.close()
    print('Design layout assertions passed in light and dark themes at three viewport widths.')

asyncio.run(run())
