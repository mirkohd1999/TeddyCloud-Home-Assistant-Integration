// SPDX-FileCopyrightText: 2026 mirkohd1999 (https://github.com/mirkohd1999)
// SPDX-License-Identifier: GPL-2.0-only
/* Simple card/editor regression checks without a browser or Home Assistant. */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const paths = require('node:path');

class FakeElement {
  attachShadow() {
    const root = {
      innerHTML: '',
      listeners: {},
      addEventListener(type, handler) { (this.listeners[type] ||= []).push(handler); },
      getElementById() { return {addEventListener() {}}; },
      querySelectorAll() { return []; }
    };
    this.shadowRoot = root;
    return root;
  }
  dispatchEvent(event) { this._lastEvent = event; }
}
const components = new Map();
const context = {
  HTMLElement: FakeElement,
  customElements: {
    get(name) { return components.get(name); },
    define(name, value) { components.set(name, value); }
  },
  window: {customCards: []},
  setInterval: () => 1,
  clearInterval() {},
  console,
  Date,
  Event: class {},
  CustomEvent: class { constructor(name, options) {this.type=name;this.detail=options.detail;} }
};
vm.runInNewContext(
  fs.readFileSync(paths.join(__dirname, '../www/teddycloud-homeassistant-card.js'), 'utf8'),
  context
);
// Validate all dashboard dictionaries, including generated section labels and backup errors.
const translationCoverage = vm.runInContext(
  "Object.entries(TEDDY_LOCALIZED).map(([lang, dictionary]) => ({lang, missing: [...Object.keys(TEDDY_EN), ...Object.keys(TEDDY_BACKUP_ERRORS)].filter(key => !Object.hasOwn(dictionary, key) || typeof dictionary[key] !== 'string' || !dictionary[key].trim())}))",
  context
);
assert.equal(translationCoverage.length, 12);
for (const {lang, missing} of translationCoverage) assert.equal(missing.length, 0, lang + ': ' + missing.join(', '));
assert.equal(vm.runInContext("teddyLanguage({locale:{language:'fr-CA'}})", context), 'fr');
assert.equal(vm.runInContext("teddyLanguage({locale:{language:'no'}})", context), 'nb');
assert.equal(vm.runInContext("teddyLanguage({locale:{language:'ja'}})", context), 'en');
const Card = components.get('teddycloud-homeassistant-card');
const Editor = components.get('teddycloud-homeassistant-card-editor');
assert.ok(Card);
assert.ok(Editor);
const hass = {states: {
  'media_player.test': {
    state: 'playing',
    attributes: {
      friendly_name: 'Kinderzimmer',
      media_title: 'Mein Tonie',
      media_duration: 600,
      estimated_playback_started: new Date().toISOString(),
      box_color: '#aabbcc', volume_level_raw: 8,
      charger: 'ON', figure_present: true, entity_picture: '/local/tonie.png'
    }
  },
  'sensor.gross': {state:'pressed', attributes:{friendly_name:'Kinderzimmer Großes Ohr (lauter)', press_count:2}},
  'sensor.klein': {state:'double-pressed', attributes:{friendly_name:'Kinderzimmer Kleines Ohr (leiser)', press_count:1}}
}};
for (const mode of ['compact','artwork','status','tiles','custom','player','settings','all']) {
  const card = new Card();
  card.setConfig({entity:'media_player.test', mode});
  card.hass = hass;
  const html = card.shadowRoot.innerHTML;
  assert.ok(html.includes('ha-card'), 'missing HA card in ' + mode);
  assert.ok(html.includes('Mein Tonie') || mode === 'settings', 'missing title in ' + mode);
  if (mode === 'compact') assert.ok(html.includes('small-art'));
  if (mode === 'status') assert.ok(html.includes('Großes Ohr'));
  if (mode === 'tiles') assert.ok(html.includes('grid'));
  if (mode === 'all') assert.ok(html.includes('Toniebox-Einstellungen'));
}
const custom = new Card();
custom.setConfig({entity:'media_player.test', mode:'custom',
  layout:'grid', columns:3, sections:['title','ears','volume','progress']});
custom.hass = hass;
const html = custom.shadowRoot.innerHTML;
assert.ok(html.includes('--board-cols:3'));
assert.ok(html.indexOf('Mein Tonie') < html.indexOf('Großes Ohr'));
assert.ok(html.includes('Gedrückt') && html.includes('Nicht gedrückt'));
assert.ok(!html.includes('Toniebox-Einstellungen'));
const empty = new Card();
empty.setConfig({entity:'media_player.test',mode:'custom',sections:[]});
empty.hass = hass;
assert.ok(empty.shadowRoot.innerHTML.includes('Keine Bausteine ausgewählt'));
const editor = new Editor();
editor.setConfig({entity:'media_player.test',mode:'custom',sections:['title','charger','ears']});
editor.hass = hass;
assert.ok(editor.shadowRoot.innerHTML.includes('3. Deine Bausteine'));
assert.ok(editor.shadowRoot.innerHTML.includes('TeddyCloud Karteneditor'));
assert.ok(editor.shadowRoot.innerHTML.includes('Selbst gestalten'));
assert.ok(editor.shadowRoot.innerHTML.includes('Weitere Einstellungen (optional)'));
editor.moveSection('ears',-1);
assert.equal(editor._config.sections.join(','),'title,ears,charger');
editor.changeSections('volume',true);
assert.equal(editor._config.sections.join(','),'title,ears,charger,volume');
editor.changeSections('title',false);
assert.equal(editor._config.sections.join(','),'ears,charger,volume');
editor.changeSections('not-a-section',true);
assert.equal(editor._config.sections.join(','),'ears,charger,volume');
// One-tap presets switch the preview without typing YAML or configuring MQTT.
editor.choosePreset('compact');
assert.equal(editor._config.mode, 'compact');
assert.equal(editor._lastEvent.type,'config-changed');
assert.ok(editor.shadowRoot.innerHTML.includes("class='preset selected'"));
editor.choosePreset('custom');
assert.equal(editor._config.sections.join(','),'ears,charger,volume');
editor.choosePreset('does-not-exist');
assert.equal(editor._config.mode, 'custom');

// A new self-built dashboard starts small rather than exposing all ten blocks.
const firstTime = new Editor();
firstTime.setConfig({entity:'media_player.test',mode:'all'});
firstTime.hass = hass;
assert.ok(firstTime.shadowRoot.innerHTML.includes('So soll deine Karte aussehen'));
assert.ok(firstTime.shadowRoot.innerHTML.includes('Selbst gestalten'));
assert.ok(firstTime.shadowRoot.innerHTML.includes('3. Deine Bausteine'));
firstTime.choosePreset('custom');
assert.equal(firstTime._config.sections.join(','),'artwork,title,playback,charger,volume');
assert.equal(firstTime._config.layout,'grid');
assert.equal(firstTime._config.columns,2);
assert.ok(firstTime.shadowRoot.innerHTML.includes('3. Deine Bausteine'));
firstTime.change('name',"<script>alert(1)</script>");
assert.ok(!firstTime.shadowRoot.innerHTML.includes('<script>'));

// Pick the only Toniebox automatically, but never replace a deliberate choice.
const auto = new Editor();
auto.setConfig({entity:''});
auto.hass = hass;
assert.equal(auto._config.entity,'media_player.test');
assert.equal(auto._lastEvent.type,'config-changed');
const unrelated = new Editor();
unrelated.setConfig({entity:''});
unrelated.hass = {states:{'media_player.radio':{state:'playing',attributes:{friendly_name:'Radio'}}}};
assert.equal(unrelated._config.entity,'');
const manual = new Editor();
manual.setConfig({entity:'media_player.explicit'});
manual.hass = hass;
assert.equal(manual._config.entity,'media_player.explicit');
const oldPlaceholder = new Editor();
oldPlaceholder.setConfig({entity:'media_player.meine_toniebox_now_playing'});
oldPlaceholder.hass = hass;
assert.equal(oldPlaceholder._config.entity,'media_player.test');

// The artwork caption is no longer rendered; it used to push the actual
// picture out of its tile in artwork, tiles, and custom modes.
for (const mode of ['artwork','tiles','custom']) {
  const c = new Card();
  c.setConfig({entity:'media_player.test',mode});
  c.hass = hass;
  assert.ok(!c.shadowRoot.innerHTML.includes('Tonie-Bild oder Toniebox'),
    'artwork label must not appear in ' + mode);
  assert.ok(c.shadowRoot.innerHTML.includes('board-artwork-media'));
}

// Width spans can be configured independently for every section. Both HTML
// output and the editing preview use the same saved values.
const sized = new Card();
sized.setConfig({entity:'media_player.test',mode:'custom',layout:'grid',columns:3,
  sections:['artwork','title','led','volume'],section_widths:{artwork:3,title:2,led:1,volume:3}});
sized.hass = hass;
const output = sized.shadowRoot.innerHTML;
for (const [id,span] of [['artwork',3],['title',2],['led',1],['volume',3]]) {
  assert.ok(output.includes('board-' + id + '" style="--section-span:' + span + '"'),
    'wrong span for ' + id);
}
assert.ok(!output.includes('Tonie-Bild oder Toniebox'));

// Invalid, oversized or hostile values must not become inline CSS.
const oversized = new Card();
oversized.setConfig({entity:'media_player.test',mode:'custom',layout:'grid',columns:2,
  sections:['title','artwork','volume'],
  section_widths:{title:99,artwork:'0; color:red',volume:-1}});
oversized.hass = hass;
const safeOutput = oversized.shadowRoot.innerHTML;
assert.ok(safeOutput.includes('board-title" style="--section-span:2"'));
assert.ok(safeOutput.includes('board-artwork" style="--section-span:1"'));
assert.ok(safeOutput.includes('board-volume" style="--section-span:1"'));
assert.ok(!safeOutput.includes('color:red'));

// A list layout ignores saved grid widths, but keeps them for future changes.
const stacked = new Card();
stacked.setConfig({entity:'media_player.test',mode:'custom',layout:'stack',
  sections:['artwork','title'],section_widths:{artwork:3}});
stacked.hass = hass;
assert.ok(!stacked.shadowRoot.innerHTML.includes('--section-span:'));

const widthEditor = new Editor();
widthEditor.setConfig({entity:'media_player.test',mode:'custom',layout:'grid',
  columns:3,sections:['artwork','title','ears'],section_widths:{artwork:2}});
widthEditor.hass = hass;
assert.ok(widthEditor.shadowRoot.innerHTML.includes("data-width='artwork'"));
assert.ok(widthEditor.shadowRoot.innerHTML.includes('Volle Breite'));
widthEditor.changeSectionWidth('title',3);
assert.equal(widthEditor._config.section_widths.title,3);
assert.equal(widthEditor._config.section_widths.artwork,2);
assert.equal(widthEditor._lastEvent.type,'config-changed');
widthEditor.changeSectionWidth('title',0);
widthEditor.changeSectionWidth('title',10);
widthEditor.changeSectionWidth('unknown',2);
assert.equal(widthEditor._config.section_widths.title,3);
widthEditor.change('columns',2);
assert.ok(!widthEditor.shadowRoot.innerHTML.includes('3 Spalten'));
assert.ok(widthEditor.shadowRoot.innerHTML.includes("data-width='title'"));
widthEditor.change('layout','stack');
assert.ok(!widthEditor.shadowRoot.innerHTML.includes("data-width='title'"));
assert.equal(widthEditor._config.section_widths.title,3);

// Library controls respect Home Assistant admin roles.
const LibraryCard = components.get('teddycloud-tonie-library-card');
assert.ok(LibraryCard, 'Tonie library card must be registered');
const libraryCard = new LibraryCard();
libraryCard.setConfig({});
assert.ok(libraryCard.shadowRoot.innerHTML.includes('Meine Tonie-Bibliothek'));
assert.ok(libraryCard.shadowRoot.innerHTML.includes('Bibliothek wird geladen'));
const libraryData = [
  {audio_id:'12345',title:'Der kleine Tonie',image:'https://example.org/tonie.jpg',
    duration_seconds:3600, custom:{},times_seen:2},
  {audio_id:'67890',title:'Ein anderes Hörspiel',image:'',duration_seconds:1800, custom:{}}
];
libraryCard._entries = libraryData;
libraryCard.render();
assert.ok(libraryCard.shadowRoot.innerHTML.includes('Der kleine Tonie'));
assert.ok(libraryCard.shadowRoot.innerHTML.includes('60 Min.'));
assert.ok(!libraryCard.shadowRoot.innerHTML.includes('Tonie hinzufügen'));
assert.ok(libraryCard.shadowRoot.innerHTML.includes('<p class="subtitle">Deine Figuren – automatisch gesammelt</p>'));
assert.ok(!libraryCard.shadowRoot.innerHTML.includes('data-action="edit"'));
assert.ok(libraryCard.shadowRoot.innerHTML.includes('data-action="delete"'));
assert.ok(!libraryCard.shadowRoot.innerHTML.includes('Audio-ID:'));
libraryCard._openEdit('12345');
assert.equal(libraryCard._edit, null);
assert.ok(libraryCard.shadowRoot.innerHTML.includes('<p class="subtitle">Deine Figuren – automatisch gesammelt</p>'));
libraryCard._hass = {user:{is_admin:true}};
libraryCard.render();
assert.ok(libraryCard.shadowRoot.innerHTML.includes('Tonie hinzufügen'));
assert.ok(libraryCard.shadowRoot.innerHTML.includes('<p class="subtitle">Deine Figuren – automatisch gesammelt – Bearbeiten möglich</p>'));
assert.ok(libraryCard.shadowRoot.innerHTML.includes('data-action="edit"'));
libraryCard._openEdit('12345');
assert.ok(libraryCard.shadowRoot.innerHTML.includes('Hörspiellänge in Minuten'));
assert.ok(libraryCard.shadowRoot.innerHTML.includes('Bild direkt vom Gerät'));
assert.ok(libraryCard.shadowRoot.innerHTML.includes('Änderungen speichern'));
assert.ok(libraryCard.shadowRoot.innerHTML.includes('<details class="technical">'));
libraryCard._subscribe = () => {};
libraryCard.hass = {user:{is_admin:false}};
assert.equal(libraryCard._edit, null);
assert.ok(!libraryCard.shadowRoot.innerHTML.includes('data-action="edit"'));
libraryCard._edit = null;
libraryCard._deleteId = '12345';
libraryCard.render();
assert.ok(libraryCard.shadowRoot.innerHTML.includes('Ja, löschen'));
assert.equal(libraryCard._safeImage('javascript:alert(1)'), '');
assert.equal(libraryCard._safeImage('data:text/html,evil'), '');
assert.equal(libraryCard._safeImage('/local/teddycloud_homeassistant/library/12345.png'), '/local/teddycloud_homeassistant/library/12345.png');
libraryCard._entries = [{audio_id:'888',title:'<script>evil</script>',
  image:'javascript:alert(1)',duration_seconds:null,custom:{}}];
libraryCard._deleteId = null;
libraryCard.render();
assert.ok(!libraryCard.shadowRoot.innerHTML.includes('<script>'));
assert.ok(!libraryCard.shadowRoot.innerHTML.includes('src="javascript'));
assert.ok(components.has('teddycloud-tonie-library-editor'));

// Reproduce a user who still has a *previous* TeddyCloud card resource
// registered: its main card is already defined, but the new library is not.
// The freshly loaded resource must still define the library successfully.
const assetCode = fs.readFileSync(
  paths.join(__dirname, '../www/teddycloud-homeassistant-card.js'), 'utf8'
);
const priorRegistry = new Map([
  ['teddycloud-homeassistant-card', Card],
  ['teddycloud-homeassistant-card-editor', Editor]
]);
const mockedCustomElements = {
  get(name) { return priorRegistry.get(name); },
  define(name, definition) {
    if (priorRegistry.has(name)) throw new Error('Duplicate custom element: ' + name);
    priorRegistry.set(name, definition);
  }
};
const sameWindow = {
  customCards: [{type:'teddycloud-homeassistant-card',name:'Previously installed player'}]
};
const freshContext = () => ({
  HTMLElement: FakeElement,
  customElements: mockedCustomElements,
  window: sameWindow,
  setInterval: () => 1,
  clearInterval() {},
  console,
  Date,
  Event: class {},
  CustomEvent: context.CustomEvent,
});
vm.runInNewContext(assetCode, freshContext());
assert.ok(priorRegistry.get('teddycloud-tonie-library-card'),
  'library must register even if the old player custom element already exists');
assert.ok(priorRegistry.get('teddycloud-tonie-library-editor'));
assert.equal(sameWindow.customCards.filter(x => x.type === 'teddycloud-tonie-library-card').length,1);
assert.equal(sameWindow.customCards.filter(x => x.type === 'teddycloud-homeassistant-card').length,1);
// A second resource import should also be safe and not duplicate the picker.
vm.runInNewContext(assetCode, freshContext());
assert.equal(sameWindow.customCards.filter(x => x.type === 'teddycloud-tonie-library-card').length,1);
console.log('Dashboard layout, editor and Tonie library tests passed.');

// Offline state is clear in every player layout, not stale "playing" text.
for (const mode of ['all','player','compact','artwork','tiles','status','custom']) {
  const offlineCard = new Card();
  offlineCard.setConfig({entity:'media_player.test',mode});
  const previous = hass.states['media_player.test'];
  offlineCard.hass = {states:{...hass.states,'media_player.test':{
    ...previous,state:'unavailable',attributes:{...previous.attributes,box_online:false}
  }}};
  assert.ok(offlineCard.shadowRoot.innerHTML.includes('Toniebox offline'),mode);
  assert.ok(!offlineCard.shadowRoot.innerHTML.includes('Wiedergabe gemeldet'),mode);
  offlineCard.hass = hass;
  assert.ok(!offlineCard.shadowRoot.innerHTML.includes('Toniebox offline'),mode);
}
const highlighted = new LibraryCard();
highlighted.setConfig({});
highlighted._entries = [{audio_id:'1',title:'Recent',times_seen:3,last_heard_boxes:[
  {name:'Bedroom',color:'#D82F38'}, {name:'Kitchen',color:'#78C9E5'},
  {name:'Bad',color:'red; background:url(bad)'}
]}];
highlighted.render();
assert.ok(highlighted.shadowRoot.innerHTML.includes('0 0 0 3px #D82F38,0 0 0 6px #78C9E5'));
assert.ok(highlighted.shadowRoot.innerHTML.includes('Zuletzt gehört: Bedroom, Kitchen'));
assert.ok(!highlighted.shadowRoot.innerHTML.includes('background:url(bad)'));
console.log('Offline layouts and multi-box highlights passed.');

// Each card follows its own HA session, not the browser or another user's locale.
const enHass = {...hass, language:'en', locale:{language:'en-GB'}};
for (const mode of ['all','player','settings','compact','artwork','tiles','status','custom']) {
  const card = new Card();
  card.setConfig({entity:'media_player.test',mode});
  card.hass = enHass;
  const output = card.shadowRoot.innerHTML;
  assert.ok(!/Aktuelle Lautstärke|Laufzeit|Wiedergabe|Ladestation|Lautsprecher-Limit|Kopfhörer-Limit|Ohrtasten/.test(output), mode);
  assert.ok(output.includes('Mein Tonie') || mode === 'settings', 'User title must be unchanged');
  card.hass = {...enHass,states:{...hass.states,'media_player.test':{state:'unavailable',attributes:{box_color:'#D82F38'}}}};
  if (mode !== 'settings') assert.ok(card.shadowRoot.innerHTML.includes('Toniebox offline'));
  card.hass = {...enHass,language:'de',locale:{language:'de'}};
  assert.ok(card.shadowRoot.innerHTML.includes('Lautsprecher-Limit') || mode==='compact' || mode==='artwork' || mode==='status' || mode==='tiles');
}
const englishEditor = new Editor();
englishEditor.setConfig({entity:'media_player.test',mode:'custom',layout:'grid'});
englishEditor.hass = enHass;
assert.ok(englishEditor.shadowRoot.innerHTML.includes('Your Toniebox'));
assert.ok(englishEditor.shadowRoot.innerHTML.includes('Full width'));
assert.ok(!/Bausteine|Einstellungen|Breite|Spalten|Kacheln/.test(englishEditor.shadowRoot.innerHTML));
englishEditor.hass = {...enHass,locale:{language:'de'}};
assert.ok(englishEditor.shadowRoot.innerHTML.includes('Deine Toniebox'), 'Same entity list must rerender on locale change');
const englishLibrary = new LibraryCard();
englishLibrary.setConfig({});
englishLibrary._subscribe = () => {};
englishLibrary._entries = [{audio_id:'42',title:'Meine Tonie-Bibliothek',duration_seconds:75,times_seen:2,last_seen:'2026-10-26T12:00:00Z',last_heard_boxes:[{name:'Kinderzimmer',color:'#D82F38'}]}];
englishLibrary.hass = {...enHass,user:{is_admin:true}};
assert.ok(englishLibrary.shadowRoot.innerHTML.includes('My Tonie library'));
assert.ok(englishLibrary.shadowRoot.innerHTML.includes('Meine Tonie-Bibliothek'), 'Never translate real titles');
assert.ok(englishLibrary.shadowRoot.innerHTML.includes('Editing available'));
assert.ok(englishLibrary.shadowRoot.innerHTML.includes('Last played: Kinderzimmer'));
assert.ok(englishLibrary.shadowRoot.innerHTML.includes('1.3 min'));
englishLibrary._openEdit('42');
assert.ok(englishLibrary.shadowRoot.innerHTML.includes('Technical details'));
assert.ok(englishLibrary.shadowRoot.innerHTML.includes('Save changes'));
englishLibrary.hass = {...enHass,user:{is_admin:false}};
assert.ok(!englishLibrary.shadowRoot.innerHTML.includes('Editing available'));
assert.ok(!englishLibrary.shadowRoot.innerHTML.includes('data-action="edit"'));
assert.ok(englishLibrary.shadowRoot.innerHTML.includes('Delete'));
englishLibrary._deleteId = '42';englishLibrary.render();
assert.ok(englishLibrary.shadowRoot.innerHTML.includes('Yes, delete'));
englishLibrary.hass = {...enHass,locale:{language:'de'},user:{is_admin:false}};
assert.ok(englishLibrary.shadowRoot.innerHTML.includes('Ja, löschen'));
assert.ok(englishLibrary.shadowRoot.innerHTML.includes('1,3 Min.'));
englishLibrary.hass = {...enHass,locale:{language:'fr'},user:{is_admin:false}};
assert.ok(englishLibrary.shadowRoot.innerHTML.includes('Oui, supprimer'), 'French HA uses French cards');
englishLibrary.hass = {...enHass,locale:{language:'ja'},user:{is_admin:false}};
assert.ok(englishLibrary.shadowRoot.innerHTML.includes('Yes, delete'), 'Unsupported locale falls back to English');
const LibraryEditor = components.get('teddycloud-tonie-library-editor');
const helpEditor = new LibraryEditor();helpEditor.style={};helpEditor.setConfig();helpEditor.hass=enHass;
assert.ok(helpEditor.textContent.includes('Manage your Tonie library'));
helpEditor.hass={language:'de'};
assert.ok(helpEditor.textContent.includes('Die Tonie-Bibliothek'));
console.log('English/German session language, editors, permissions, user content and formatting tests passed.');
const unknownCard = new Card();unknownCard.setConfig({entity:'media_player.test'});
unknownCard.hass = {...enHass,states:{'media_player.test':{state:'idle',attributes:{media_title:'Unbekannter Tonie',media_title_is_fallback:true}}}};
assert.ok(unknownCard.shadowRoot.innerHTML.includes('Unknown Tonie'));
unknownCard.hass = {...enHass,states:{'media_player.test':{state:'idle',attributes:{media_title:'Unbekannter Tonie',media_title_is_fallback:false}}}};
assert.ok(unknownCard.shadowRoot.innerHTML.includes('Unbekannter Tonie'), 'An identical custom title remains untouched');
// Error handlers render immediately after assigning an error. Japanese and English
// resolve to the same effective locale, so switching between them need not render.
englishLibrary._error = 'Titel darf maximal 200 Zeichen haben';
englishLibrary.render();
assert.ok(englishLibrary.shadowRoot.innerHTML.includes('Title must not exceed 200 characters'), 'Unsupported locale uses English error text');
englishLibrary.hass = {...enHass,user:{is_admin:false}};
assert.ok(englishLibrary.shadowRoot.innerHTML.includes('Title must not exceed 200 characters'));
englishLibrary.hass = {...enHass,locale:{language:'fr'},user:{is_admin:false}};
assert.ok(englishLibrary.shadowRoot.innerHTML.includes('Le titre ne doit pas dépasser 200 caractères'));
englishLibrary.hass = {...enHass,locale:{language:'de'},user:{is_admin:false}};
assert.ok(englishLibrary.shadowRoot.innerHTML.includes('Titel darf maximal 200 Zeichen haben'));
const controlsEn = new Card();controlsEn.setConfig({entity:'media_player.test',mode:'settings'});
controlsEn.hass = {...enHass,states:{...hass.states,'number.speaker':{state:'50',attributes:{friendly_name:'Kinderzimmer Lautsprecher-Lautstärkelimit'}}}};
assert.ok(controlsEn.shadowRoot.innerHTML.includes('data-entity="number.speaker"'));
assert.ok(controlsEn.shadowRoot.innerHTML.includes('Speaker limit'));

// Room controls use the configured lights even when the Toniebox is offline.
(async () => {
  const RoomCard = components.get('teddycloud-room-light-card');
  assert.ok(RoomCard);
  assert.ok(components.get('teddycloud-room-light-editor'));
  const room = new RoomCard();
  const calls = [];
  const roomHass = {language:'de',callService:async (...args) => calls.push(args),states:{
    'media_player.test':{state:'unavailable',attributes:{room_lights:['light.rgb','light.simple','light.missing'],room_light_auto_entity:'switch.auto',room_light_color_entity:'sensor.color'}},
    'sensor.color':{state:'#c02030',attributes:{rgb_color:[192,32,48]}},
    'light.rgb':{state:'on',attributes:{supported_color_modes:['rgb'],brightness:128}},
    'light.simple':{state:'off',attributes:{supported_color_modes:['onoff']}},
    'switch.auto':{state:'off',attributes:{}}
  }};
  room.setConfig({entity:'media_player.test'});room.hass=roomHass;
  // A resource update must also install handlers on an already-open old card.
  const upgradedRoom = new RoomCard();
  upgradedRoom.attachShadow();upgradedRoom._controlListenerInstalled=true;
  upgradedRoom.config={entity:'media_player.test'};upgradedRoom.hass=roomHass;
  assert.equal(upgradedRoom.shadowRoot.listeners.click.length,1);
  upgradedRoom.shadowRoot.listeners.click[0]({target:{closest:()=>({dataset:{roomAction:'toggle'}})}});
  await Promise.resolve();
  assert.equal(calls.pop()[1],'turn_off');
  upgradedRoom.shadowRoot.listeners.change[0]({target:{matches:()=>true,value:'42'}});
  await Promise.resolve();
  assert.equal(calls.pop()[2].brightness_pct,42);
  assert.ok(room.shadowRoot.innerHTML.includes('Licht ausschalten'));
  assert.ok(room.shadowRoot.innerHTML.includes('data-room-brightness'));
  assert.ok(room.shadowRoot.innerHTML.includes('Automatik einschalten'));
  assert.ok(room.shadowRoot.innerHTML.includes('Automatik ist aus'));
  assert.ok(room.shadowRoot.innerHTML.includes('#C02030'));
  await room._roomLightAction('toggle');
  assert.equal(JSON.stringify(calls.pop()),JSON.stringify(['light','turn_off',{entity_id:['light.rgb','light.simple']}]));
  await room._roomLightAction('brightness',25);
  assert.equal(JSON.stringify(calls.pop()),JSON.stringify(['light','turn_on',{entity_id:['light.rgb'],brightness_pct:25}]));
  await room._roomLightAction('brightness',0);
  assert.equal(calls.pop()[1],'turn_off');
  await room._roomLightAction('brightness',101);
  assert.equal(calls.length,0);
  await room._roomLightAction('auto');
  assert.equal(JSON.stringify(calls.pop()),JSON.stringify(['switch','turn_on',{entity_id:'switch.auto'}]));
  for (const mode of ['all','player','settings','compact','artwork','status','tiles','custom']) {
    const player = new Card();player.setConfig({entity:'media_player.test',mode});player.hass=roomHass;
    assert.ok(!player.shadowRoot.innerHTML.includes('data-room-action="toggle"'),mode);
  }
  room.hass={...roomHass,language:'en'};
  assert.ok(room.shadowRoot.innerHTML.includes('Turn light off'));
  assert.ok(room.shadowRoot.innerHTML.includes('Automatic lighting is off'));
  assert.ok(!room.shadowRoot.innerHTML.includes('Helligkeit'));
  room.hass=roomHass;
  assert.ok(room.shadowRoot.innerHTML.includes('data-room-brightness'));
  room.hass={...roomHass,states:{...roomHass.states,'light.rgb':{state:'unavailable',attributes:{}}}};
  assert.ok(room.shadowRoot.innerHTML.includes('data-room-brightness'));
  assert.ok(room.shadowRoot.innerHTML.match(/data-room-brightness[^>]+disabled/));
  room.setConfig({entity:'media_player.test'});room.hass={states:{'media_player.test':{state:'idle',attributes:{}}}};
  assert.ok(!room.shadowRoot.innerHTML.includes('data-room-action="toggle"'));
  assert.ok(room.shadowRoot.innerHTML.includes('Licht in den Integrationseinstellungen auswählen'));
  console.log('Separate room-light card: toggle, dimming, color/status diagnostics, offline box, unavailable lamps and English labels passed.');
})().catch(err => {console.error(err);process.exitCode=1;});

// Preset visibility is saved independently and all controls use box color.
const presetEditor = new Editor();
presetEditor.setConfig({entity:'media_player.test',mode:'all'});
presetEditor.hass = hass;
presetEditor.changeSections('charger',false);
assert.ok(!presetEditor._config.preset_sections.all.includes('charger'));
presetEditor.choosePreset('player');
presetEditor.changeSections('progress',false);
assert.ok(!presetEditor._config.preset_sections.player.includes('progress'));
assert.ok(!presetEditor._config.preset_sections.all.includes('charger'));
const presetCard = new Card();
presetCard.setConfig({entity:'media_player.test',mode:'all',preset_sections:{all:['title','speaker','led']}});
presetCard.hass = hass;
assert.ok(presetCard.shadowRoot.innerHTML.includes('board-title'));
assert.ok(!presetCard.shadowRoot.innerHTML.includes('<section class="board-section board-charger"'));
assert.ok(presetCard.shadowRoot.innerHTML.includes('--tc-color:#aabbcc'));
assert.ok(presetCard.shadowRoot.innerHTML.includes('data-control="led_entity"'));
