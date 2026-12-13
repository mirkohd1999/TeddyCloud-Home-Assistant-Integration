<!-- source-sha256: c79fd779113236affd11ff5add07c6698944832d840e54b2c079a46cf8866e1f; generator-sha256: f09f1186c228b86dce177b41a9cb5f90b277ebb0c4857002a32fbdca4b55fe77 -->
<!-- readme-languages:start -->
[Deutsch](README.md) · [English](README.en.md) · [Français](README.fr.md) · [Español](README.es.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Português](README.pt.md) · [Čeština](README.cs.md) · [Dansk](README.da.md) · [Svenska](README.sv.md) · [Norsk](README.nb.md) · [Suomi](README.fi.md) · [Türkçe](README.tr.md)
<!-- readme-languages:end -->

> Machine translation. [Original German README](README.md).

# 🧸 TeddyCloud Home Assistant Integration

**Your Tonieboxen and your TonieCollection directly in Home Assistant.**

Display playback status, character images and runtimes, manage volume limits, and LED-Brightness and design your dashboard with matching cards.

[![Aktuelle Version](https://img.shields.io/github/v/release/mirkohd1999/TeddyCloud-Home-Assistant-Integration?label=Version)](https://github.com/mirkohd1999/TeddyCloud-Home-Assistant-Integration/releases/latest)
[![Lizenz: GPL-2.0-only](https://img.shields.io/badge/Lizenz-GPL--2.0--only-blue)](LICENSE)
[![Downloads gesamt](https://img.shields.io/github/downloads/mirkohd1999/TeddyCloud-Home-Assistant-Integration/total?label=Downloads%20gesamt)](https://github.com/mirkohd1999/TeddyCloud-Home-Assistant-Integration/releases)
[![Downloads aktuelle Version](https://img.shields.io/github/downloads/mirkohd1999/TeddyCloud-Home-Assistant-Integration/latest/total?label=Downloads%20aktuell)](https://github.com/mirkohd1999/TeddyCloud-Home-Assistant-Integration/releases/latest)
![Sprachen](https://img.shields.io/badge/Sprachen-14-blue)

[![Open HACS Repository on My Home Assistant](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=mirkohd1999&repository=TeddyCloud-Home-Assistant-Integration&category=integration)

<a name="inhalt"></a>

## Content

- [Functions](#funktionen)
- [Installation](#installation)
- [Dashboard](#dashboard)
- [Light](#licht)
- [Self-designing](#selbst-gestalten)
- [Tonie- Library](#tonie-bibliothek)
- [MQTT and ear buttons](#mqtt-und-ohrtasten)
- [Images and duration](#bilder-und-laufzeit)
- [Error correction](#fehlerbehebung)
- [Updates and Support](#updates-und-support)
- [Legal notice / disclaimer](#rechtliche-hinweise--disclaimer)

<a name="funktionen"></a>

## Functions

| Area | Possibilities |
| --- | --- |
| Tonieboxen | Automatically over MQTT Recognize or add manually; Managing multiple boxes |
| Reproduction | Show title, figure image, playback status and estimated runtime |
| Offline status | Recognize missing box activity and consider current radio plays based on their running time |
| Volume | Read current volume and set speaker and headphone limits |
| LED | Brightness on off, dimmed or in places |
| Light | Lights on/off and dim in the dashboard; optional TonieColor and applied sensor follow |
| Status | Display charging station status and ear button events |
| Dashboard | Eight templates, live preview and freely designable building blocks |
| Library | Tonies automatically collect, search, sort and manage together |
| Listening samples | Start and stop available listening samples directly in the dashboard |
| Languages | Automatically display dashboard maps in 14 languages |

**Limits:** Play/Pause and the current volume of Toniebox cannot be controlled remotely. A reliable battery percentage and a real playback position are not available. The indicated progress is estimated. A reported charging station status does not confirm an active charging process. volume limits; and LED-Settings can only be made next *Freshness Check* the Toniebox become effective.

## Installation

> **Reference to: Home Assistant:** Since version **2026.11** is: HACS as [Marketplace (Marketplace)](https://www.home-assistant.io/integrations/marketplace/) directly in Home Assistant integrated. You will find him under **Settings → Marketplace**. Up to and including version 2026.10, the previous versions apply HACS-Instructions. Already over HACS Installed extensions are automatically adopted when changing. The HACS-Button above still works.

<a name="voraussetzungen"></a>

### Conditions

- Home Assistant With furnished [MQTTIntegration](https://www.home-assistant.io/integrations/mqtt/)
- One [TeddyCloudServers](https://github.com/toniebox-reverse-engineering/teddycloud), which TonieboxData on the MQTTBroker sends
- [Marketplace](https://www.home-assistant.io/integrations/marketplace/) off Home Assistant 2026.11 or [HACS](https://www.hacs.xyz/) for older home assistant versions for the recommended installation
- Internet access if images, runtimes and listening samples are to be loaded from the online catalogue

The integration uses the existing MQTT-connection of Home Assistant. Additional MQTT-Access data is not required. She will be as **Integration** installed, not as an add-on.

<a name="direkt-über-den-marktplatz-ab-home-assistant-202611"></a>

### Directly via the marketplace (off) Home Assistant 2026.11)

1. Opening **Settings → Marketplace** Or use it to use it. HACS-Button above.
2. Search for **TeddyCloud Home Assistant Integration**Open the hit and choose **Installation**.
3. Follow the setup dialogue. Choose **Automatically search** or **Add manually** and set box name and box color. If no setup dialogue appears, open **Settings → Devices & Services → Add integration**. Take-off Home Assistant new, if necessary.

<a name="direkt-über-hacs-bis-home-assistant-202610"></a>

### Directly over HACS (total) Home Assistant 2026.10)

1. Click on the **Open HACS Repository**-Button on top or open HACS and search for **TeddyCloud Home Assistant Integration**.
2. Open the hit and download the latest published version.
3. **Take-off Home Assistant new.**
4. Opening **Settings → Devices & Services → Add integration**.
5. Search for **TeddyCloud Home Assistant Integration**.
6. Choose **Automatically search** or **Add manually** and set box name and box color.

Switch the Toniebox for automatic search or set up a figure. Without MQTTA silent box cannot be reliably detected. Alternatively, you can enter the box ID manually.

<a name="alternative-benutzerdefiniertes-repository"></a>

### Alternative: Custom repository

If the integration does not appear in the search, add the repository manually.

**Off Home Assistant 2026.11:** Opening **Settings → Marketplace → Adding via link** (English: Add from link), give the below mentioned GitHub-Address and confirm. Invite them to your request. GitHub-Account. If necessary, select the type **Integration** Then install the entry.

**Up to Home Assistant 2026.10:**

1. Opening **HACS → ⋮ → Custom repositories**.
2. Enter this address:

   ```text
   https://github.com/mirkohd1999/TeddyCloud-Home-Assistant-Integration
   ```

3. Choose the type **Integration** Add the repository.
4. Search in HACS after **TeddyCloud Home Assistant Integration** Download the latest published version.
5. Take-off Home Assistant Renew and realign the integration **Settings → Devices & Services** one.

<a name="manuell-ohne-marktplatz-oder-hacs"></a>

### Manually without marketplace, or HACS

1. Charge the official [Installation package `teddycloud_homeassistant.zip`](https://github.com/mirkohd1999/TeddyCloud-Home-Assistant-Integration/releases/latest/download/teddycloud_homeassistant.zip) down.
2. Unpack the contents of the ZIP package directly after `/config/custom_components/teddycloud_homeassistant/`. Create the folder if necessary. The file `manifest.json` Must be directly in this folder.
3. Take-off Home Assistant Renew and incorporate the integration **Settings → Devices & Services** in addition.

## Dashboard

The integration automatically integrates their card resource into storage dashboards whenever possible.

1. Open a dashboard and choose **Editing → Adding map**.
2. Choose **TeddyCloud Home Assistant Integration**.
3. Choose Toniebox and submission. With just one matching box, it is usually selected automatically.
4. Check the preview and save the card.

| Submission | Content |
| --- | --- |
| **Everything** | Player and TonieboxSettings |
| **Music** | TonieImage and title |
| **Compact** | Space-saving strip |
| **Big picture** | Image, title and duration |
| **Tiles** | Image, title and status as tiles |
| **Status** | Playback, charging station, volume and ear buttons |
| **Settlements** | speaker limit, headphone limit and LED |
| **Self-designing** | Own building blocks, order and widths |

<a name="einblicke"></a>

### Views

| Music | Self-designing | Settlements |
| :---: | :---: | :---: |
| <img src="docs/images/dashboard-player.png" alt="Musikansicht mit Toniebox und Wiedergabestatus" width="280"> | <img src="docs/images/dashboard-custom.png" alt="Eigene Zusammenstellung mit Bild, Titel und Laufzeit" width="280"> | <img src="docs/images/dashboard-settings.png" alt="Lautsprecherlimit, Kopfhörerlimit und LED-Helligkeit" width="280"> |

Display name, box color, image display and a manual entity ID can be found in the card editor under **Further settings (optional)**.

The player card that TonieLibrary and card editors follow the language of the Home Assistant user profile. Support is provided for German, English, French, Spanish, Italian, Dutch, Polish, Portuguese, Czech, Danish, Swedish, Norwegian (Bokmål), Finnish and Turkish. An unsupported language uses English. Radio play titles, character names and even awarded box names are not translated.

<a name="licht"></a>

## Light

1. Opening **Settings → Devices & Services → TeddyCloud Home Assistant Integration → Configuration**.
2. Select under **Light** One or more existing home assistant lamps and save them.
3. Open your dashboard and choose **Editing → Adding Map → TeddyCloud Light**.
4. Choose the associated Toniebox Off. The separate light card offers on/off button, brightness control and the switch for the TonieAutomatic lighting.

The light control is exclusively on this own card. The TonieboxCards do not contain light control. The dimmer controls only lamps with brightness function; at 0% they are switched off.

The automatic is out at first. Activate them with **Automatic switching on**; their condition is maintained after restarts. It uses the existing sensors **Tonie Issued** and **TonieColour**: A superimposed figure switches on the light. Upon removal or expiration of the estimated play time, the light switches off. This also applies as soon as the box is reported as offline; Normal offline delay remains.

The existing TonieColor sensor prefers a clearly colored point of the figure. Single-color image backgrounds at the image edge are masked out in this light color recognition. For example, Benjamin uses a color of his clothes instead of depicting gray as a white lamp light. The card shows the used light color and the automatic status. In figures without colored surfaces, the light color can still be neutral.

The TonieColor sensor and its attribute `rgb_color` provide the same improved color that light also uses. No other sensor is required. During color changes, the lamp brightness is maintained.

Without valid figure color, the previous light color is retained. Lamps without color function can still be switched on/off and, if supported, dimmed. Manual lighting also works when reported offline Toniebox. Control with automatic switched off Tonie-Don't change the light.

<a name="selbst-gestalten"></a>

## Self-designing

Select in the card editor **Self-designing**. Activate the desired building blocks and sort them with **↑ / ↓**.

Available image/Toniebox, title and box name, playback status, charging station, runtime/progress, current volume, speaker limit, headphone limit, LED-Brightness and ear buttons.

For different widths:

1. Select under **Arrangement** The option **Tiles**.
2. Enter the total number of **Columns** 1, 2 or 3.
3. Select for each active module **Column 1**, **2 columns** or **Full width**.
4. Check the preview and save the card.

On narrow screens, the tiles are automatically arranged among each other.

<details>
<summary>Optional YAMLExample</summary>

The visual editor creates the configuration automatically. For a manual device:

```yaml
type: custom:teddycloud-homeassistant-card
entity: media_player.meine_toniebox
mode: custom
layout: grid
columns: 2
sections:
  - artwork
  - title
  - playback
  - charger
  - led
section_widths:
  artwork: 2
  title: 1
  playback: 1
  charger: 1
  led: 2
```

Replace the example entity with your actual ID under **Settings → Devices & Services → Entities**. Further module identifiers are `progress`, `volume`, `speaker`, `headphone` and `ears`.

</details>

<a name="tonie-bibliothek"></a>

## Tonie- Library

**Your Tonies – automatically collected and clearly arranged in one place.**

![Tonie-Bibliothek mit Figuren, Hörproben-Buttons und farbiger Markierung der zuletzt gehörten Figur](docs/images/tonie-bibliothek.png?v=3e78dd449471)

The library is its own dashboard card. Stored Tonies remain visible even if no Toniebox is switched on.

<a name="einrichten"></a>

### Setting up

A Dashboard Administrator Opens **Editing → Adding map**, choose **TeddyCloud Tonie- Library** And save the card.

For a manual card:

```yaml
type: custom:teddycloud-tonie-library-card
```

<a name="sammeln-und-verwalten"></a>

### Collecting and managing

- **Automatically collecting:** Once a new audio ID from a Toniebox It will be received, the Tonie stored.
- **Hide system sounds:** Recognized start jingles and system announcements do not appear in the collection.
- **Sorting:** Frequently heard Tonies above. The number is based on new detections or listings.
- **Search:** The search field filters the common collection by title.
- **Processing:** Administrators can customize the title, runtime, and image. Image addresses and JPG-, PNG- and WebP-Uploads up to 2 MB.
- **Add manually:** Administrators can Tonies Add an audio ID.
- **Delete:** Registered users can remove entries after confirmation.

The audio ID is not displayed on the tiles. Administrators find them when editing under **Technical details**. When added manually, it is a mandatory field.

<a name="hörproben-direkt-im-dashboard"></a>

### Listening samples directly in the dashboard

In Tonies Appears with available ear sample **▶ Listening test** right next to the other actions of the tile. At start, the button changes **■ Stop**. The listening test is played on the device where the dashboard is open. There is no additional player, progress bar, time or playback menu. When starting another listening test or leaving the dashboard, the current playback ends. No external website will be opened.

The only source is the [tonies-json catalogue](https://github.com/toniebox-reverse-engineering/tonies-json). The audio ID determines the listening sample and thus the content version and language. Without a clear catalogue hit and stored listening sample link, no button appears.

The catalogue data shall be regularly updated. With **Updating hearing samples** The comparison for the existing collection can additionally be started manually. The integration stores only the link to the listening sample. Audio files are neither downloaded nor in Home Assistant or TeddyCloud stored. The browser only loads the sample directly via HTTPS when playing.

Listening samples are available to administrators and normal logged-in users. You will not be on the Toniebox played back and change neither the frequency nor the marking of the last heard figure.

<a name="häufigkeit-letzte-figur-und-doppelte-einträge"></a>

### Frequency, last figure and duplicate entries

The most frequently recognized Tonies above. Temporary storage MQTTMessages do not increase the meter.

The Last Known Tonie Each box receives a frame in the set box color. Multiple boxes use the same Tonie Lastly, several color rings are displayed. System sounds do not replace a real figure.

Audio IDs that the catalog uniquely assigns to the same content are presented as a map. Counters are combined and their own data are preferred. Same titles alone are not enough to bring together so that different episodes remain separate.

<a name="bibliothek-sichern-und-wiederherstellen"></a>

### Save and restore the library

Administrators can be found at the bottom of the library card **Save and restore the library**.

- **Download security** Creates a ZIP file with characters, own titles, runtimes, colors, confirmed audio ID assignments, counters, and stored character images. External image addresses and auditory samples remain links; Audio files are not stored. Box IDs and current playback states are not transmitted.
- **Importing security** Checks the file and first shows the number of new and existing entries, images and conflicts. Until then, the library will not be changed.
- **Apply import now** By default, it adds new entries and missing information. Existing own data are retained. The replacement shall be: **Existing information explicitly override with the backup** be activated. Recognition counters are not added upon repeated import.

The preview is valid for ten minutes and is bound to the administrator session and the checked library status. For interim changes please **Check again** Voting. A maximum of 32 MB ZIP, 64 MB unpacked data and 5,000 entries are supported. Saved images are transferred to the private image memory when imported. The ZIP format is a portable library backup and complements Home Assistant’s complete system backup.

<a name="berechtigungen"></a>

### Ratings

| Action | Administrators | Normal registered users |
| --- | :---: | :---: |
| View and search collection | ✓ | ✓ |
| Play listening samples in the dashboard | ✓ | ✓ |
| Tonies Delete | ✓ | ✓ |
| Tonies Add manually | ✓ | — |
| Export and import library | ✓ | — |
| Edit title, runtime and images | ✓ | — |

All registered users see the same common collection. Changes apply to the entire home assistant system. processing rights are checked on the server side; Anonymous users have no access.

The collection arises from the received recognition data. A complete previous usage history of the Toniebox cannot be read in subsequently. You can set up missing figures again or manually add them as an administrator. Own information is not overwritten by catalogue data.

<a name="mqtt-und-ohrtasten"></a>

## MQTT and ear buttons

The Toniebox report their data on: TeddyCloud and the MQTT- Broker to Home Assistant. The topics follow this scheme:

```text
<MQTT-Präfix>/box/<Box-ID>/<Feld>
```

Example: `teddyCloud/box/DEINE_BOX_ID/Playback`. The prefix is detected during the search or set manually; standard is: `teddyCloud`.

Pro Box provides the integration of a reading media player, settings for speaker limit, headphone limit and LED as well as sensors for the current volume and both ear buttons ready. Name and color can be used under **Settings → Devices & Services → TeddyCloud Home Assistant Integration → Configuration** change.

| Ear button | MQTTField |
| --- | --- |
| Big ear | `VolUp` |
| Small ear | `VolDown` |

The ear button sensors change briefly upon a detected actuation `pressed` and after a second `released`. Stored retained messages do not trigger a keystroke. The display does not use counters or timestamps. The sensors report the operation on the box; Their current volume cannot be controlled remotely.

<a name="bilder-und-laufzeit"></a>

## Images and duration

The integration searches for images, runtimes and listening samples in the audio ID [ToniesCatalogue](https://github.com/toniebox-reverse-engineering/tonies-json). If a clear hit is missing, a replacement image or **Duration unknown**. Administrators can supplement the information in the library.

<a name="geschützte-bildspeicherung"></a>

### Protected image storage

Figure pictures and own library uploads are under `/config/.storage/teddycloud_homeassistant/images/` and are not publicly `/local/` provided. The integration delivers them via an authenticated home assistant endpoint. The dashboard cards use short-lived signed image addresses and automatically renew them.

The image search for MQTT and status indicators work with a memory index. File accesses run in the Home Assistant executor so that slow storage media do not block the Home Assistant event loop.

Consciously stored external image addresses and own `/local/`Files outside the integration directories remain under your control and will not be changed.

If TeddyCloud unreachable image addresses such as `http://localhost/...` Report, check the integration options **TeddyCloudAddress for cover images**.

<a name="fehlerbehebung"></a>

## Error correction

<a name="verbindung-prüfen-und-diagnose-herunterladen"></a>

### Check connection and download diagnosis

Opening **Settings → Devices & Services → TeddyCloud → Configure → Check connection**. The test shows the current MQTT- Connection state, fresh box messages, catalog status and the availability of the stored figure image separately. A sleeping box is not treated as a broker error. External image addresses are marked as unchecked and not downloaded on a trial basis.

For troubleshooting also **Download a diagnosis** available in the menu of the integration entry. The diagnosis includes version numbers, technical status values and library sizes. It does not contain box names, audio IDs, radio play titles, server addresses, MQTT-Topics, access data or signed image addresses.

The normal settings can be found under **Configuration → Toniebox and set the light**.

<a name="erkennung-beim-figurenwechsel"></a>

### Recognition in the change of figures

Title and image messages are collected briefly so that arriving at different speeds MQTTmessages are processed together. During weight loss, the current assignment is emptied; Stored characters remain in the library. Own titles and clear catalogue hits have priority. Unclear or contradictory MQTTMessages do not overwrite known assignments.

If an audio ID is not uniquely recognized, it may appear temporarily without a title or image. Same titles alone do not lead to merging or deleting entries.

### Toniebox offline

Offline recognition uses the TeddyCloud Date reported **Lastlakes**. Repeated messages with the same old time do not keep the box online. If a valid LastSeen value is missing, the reception serves fresh MQTT-Notifications as a replacement.

During a newly recognized playback start, the box remains with a known Tonie- Duration until the **estimated end plus 2 minutes buffer** online. Repeated “plays” messages do not restart this period. During removal of the figure or during a stop message, the runtime protection ends.

The normal waiting time is **5 minutes** and can be placed per box under **Settings → Devices & Services → TeddyCloud Home Assistant Integration → Configure → Offline after missing box activity** on **1 to 120 minutes** hiring. Then the map shows **Toniebox offline**. The selected box color is retained in the offline display.

The display is an estimate. If the box is turned off during a radio play, it can appear as online until the estimated end. Without a known term, only the set activity period applies.

<a name="toniebox-wird-nicht-gefunden"></a>

### Toniebox is not found

Turn the box on or set up a figure. Check that: MQTT-Messages arrive under the appropriate prefix and the correct box ID. If necessary, you can add the box ID manually.

<a name="karte-fehlt-oder-wird-nicht-geladen"></a>

### Card missing or not loaded

Take-off Home Assistant Reload after installation and reload the dashboard. With storage dashboards, the integration manages its card resource automatically. In YAMLManaged resources must manually enter the JavaScript module address provided by the integration.

For the library, the card type is `custom:teddycloud-tonie-library-card`, for which Toniebox `custom:teddycloud-homeassistant-card`.

<a name="bibliothek-bleibt-leer"></a>

### Library remains empty

Place a figure on a turned on Toniebox. Test in **Developer Tools → Conditions**whether the media player entity is a `content_audio_id` receives. Without recognition data, the integration cannot Tonie automatically record.

<a name="bild-titel-oder-laufzeit-fehlen"></a>

### Image, title or duration missing

Check the media player attributes `content_audio_id`, `catalog_status`, `catalog_match`, `cover_url`, `media_duration` and `duration_source`. Further information is provided under **Settings → System → Protocols**. “Set state” does not replace received MQTTdata.

<a name="einstellungen-werden-nicht-sofort-übernommen"></a>

### Settings are not immediately adopted

The controllers change volume limits and LED-Brightness. Commands can only be given at the next *Freshness Check* become effective. The feedback from the box confirms the change.

<a name="updates-und-support"></a>

## Updates and Support

**Available versions (as of December 12, 2026):**

| Version | Status |
| --- | --- |
| [v0.7.0](https://github.com/mirkohd1999/TeddyCloud-Home-Assistant-Integration/releases/tag/v0.7.0) | Current stable version of the mentioned status |
| [v0.6.11](https://github.com/mirkohd1999/TeddyCloud-Home-Assistant-Integration/releases/tag/v0.6.11) | Fallback version |
| v0.6.10 and older | No longer available as a release or version tag |

The latest stable version can be found under [Current publication](https://github.com/mirkohd1999/TeddyCloud-Home-Assistant-Integration/releases/latest). When returning to an older version, a home assistant backup is recommended in advance. Already installed older versions are not automatically uninstalled by removing the releases.

**Update:** Off Home Assistant 2026.11 you will find updates at **Settings → Updates**. For older versions, install the update over HACS. Take-off Home Assistant then reload the dashboard on the used devices.

**Remove completely:** As an administrator, remove the TeddyCloud- Integration under **Settings → Devices & Services** and uninstall them in the marketplace (from 2026.11) or in HACS (until 2026.10). When removing the last configured box, the library, own titles, uploads, figurine archive, integration metadata, and automatically managed TeddyCloud-Card resources deleted. Ongoing background tasks are terminated beforehand. If further boxes are set up, the jointly required data remains.

Personally created dashboard configurations and manual YAMLResources are not automatically changed. Foreign images and resources are preserved.

**Questions and errors:** [GitHubOpening - Issue](https://github.com/mirkohd1999/TeddyCloud-Home-Assistant-Integration/issues). Please Home Assistant, TeddyCloud- and integration version as well as relevant error messages. Do not publish passwords or tokens.

<a name="rechtliche-hinweise--disclaimer"></a>

## Legal notice / disclaimer

This project is an independent, unofficial open source integration for Home Assistant and TeddyCloud.

There is no business connection to tonies GmbH or other involved rights holders. The project is not an official product of tonies or TeddyCloud.

All brands, product names, figure pictures and listening samples belong to their respective rights holders.

The integration serves the management and visualization of Tonieboxen and TonieCollections. It is not intended to circumvent copy protection measures or to distribute copyright-protected content.

The GPL-2.0-onlyLicense of this project does not extend to foreign brands, images, audio files or catalogue data.

Older, originally under MIT published versions of the project are mirkohd1999 in addition below GPL-2.0-only provided that the necessary rights are available. Those already granted MIT- Rights remain; For these older versions, the respective license can be selected. Removing older releases and version tags does not change these existing rights. Third-party content and its license conditions remain unaffected. Details are given in the [Licence notices](NOTICE).

Rights holders may ask questions or complaints about the contact possibilities of my GitHubContact profiles to me.

**Copyright:** © 2026 [mirkohd1999](https://github.com/mirkohd1999)

**Licence:** [GNU General Public License v2.0 onlyGPL-2.0-only)](LICENSE) · [Licence notices](NOTICE) · **Downloads:** [Current publication](https://github.com/mirkohd1999/TeddyCloud-Home-Assistant-Integration/releases/latest)
