<!-- readme-languages:start -->
[Deutsch](README.md) · [English](README.en.md) · [Français](README.fr.md) · [Español](README.es.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Português](README.pt.md) · [Čeština](README.cs.md) · [Dansk](README.da.md) · [Svenska](README.sv.md) · [Norsk](README.nb.md) · [Suomi](README.fi.md) · [Türkçe](README.tr.md)
<!-- readme-languages:end -->

# 🧸 TeddyCloud Home Assistant Integration

**Deine Tonieboxen und deine Tonie-Sammlung direkt in Home Assistant.**

Zeige Wiedergabestatus, Figurenbilder und Laufzeiten an, verwalte Lautstärkelimits und LED-Helligkeit und gestalte dein Dashboard mit passenden Karten.

[![Aktuelle Version](https://img.shields.io/github/v/release/mirkohd1999/TeddyCloud-Home-Assistant-Integration?label=Version)](https://github.com/mirkohd1999/TeddyCloud-Home-Assistant-Integration/releases/latest)
[![Lizenz: GPL-2.0-only](https://img.shields.io/badge/Lizenz-GPL--2.0--only-blue)](LICENSE)
[![Downloads gesamt](https://img.shields.io/github/downloads/mirkohd1999/TeddyCloud-Home-Assistant-Integration/total?label=Downloads%20gesamt)](https://github.com/mirkohd1999/TeddyCloud-Home-Assistant-Integration/releases)
[![Downloads aktuelle Version](https://img.shields.io/github/downloads/mirkohd1999/TeddyCloud-Home-Assistant-Integration/latest/total?label=Downloads%20aktuell)](https://github.com/mirkohd1999/TeddyCloud-Home-Assistant-Integration/releases/latest)
![Sprachen](https://img.shields.io/badge/Sprachen-14-blue)

[![Open HACS Repository on My Home Assistant](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=mirkohd1999&repository=TeddyCloud-Home-Assistant-Integration&category=integration)

## Inhalt

- [Funktionen](#funktionen)
- [Installation](#installation)
- [Dashboard](#dashboard)
- [Licht](#licht)
- [Selbst gestalten](#selbst-gestalten)
- [Tonie-Bibliothek](#tonie-bibliothek)
- [MQTT und Ohrtasten](#mqtt-und-ohrtasten)
- [Bilder und Laufzeit](#bilder-und-laufzeit)
- [Fehlerbehebung](#fehlerbehebung)
- [Updates und Support](#updates-und-support)
- [Rechtliche Hinweise / Disclaimer](#rechtliche-hinweise--disclaimer)

## Funktionen

| Bereich | Möglichkeiten |
| --- | --- |
| Tonieboxen | Automatisch über MQTT erkennen oder manuell hinzufügen; mehrere Boxen verwalten |
| Wiedergabe | Titel, Figurenbild, Wiedergabestatus und geschätzte Laufzeit anzeigen |
| Offline-Status | Ausbleibende Box-Aktivität erkennen und laufende Hörspiele anhand ihrer Laufzeit berücksichtigen |
| Lautstärke | Aktuelle Lautstärke ablesen sowie Lautsprecher- und Kopfhörerlimits einstellen |
| LED | Helligkeit auf aus, gedimmt oder an stellen |
| Licht | Lampen im Dashboard ein-/ausschalten und dimmen; optional Tonie-Farbe und Aufgelegt-Sensor folgen |
| Status | Ladestationsstatus und Ohrtasten-Ereignisse anzeigen |
| Dashboard | Acht Vorlagen, Live-Vorschau und frei gestaltbare Bausteine |
| Bibliothek | Tonies automatisch sammeln, durchsuchen, sortieren und gemeinsam verwalten |
| Hörproben | Verfügbare Hörproben direkt im Dashboard starten und stoppen |
| Sprachen | Dashboard-Karten automatisch in 14 Sprachen anzeigen |

**Grenzen:** Play/Pause und die aktuelle Lautstärke der Toniebox lassen sich nicht fernsteuern. Ein verlässlicher Akku-Prozentstand und eine echte Abspielposition stehen nicht zur Verfügung. Der angezeigte Fortschritt ist geschätzt. Ein gemeldeter Ladestationsstatus bestätigt keinen aktiven Ladevorgang. Lautstärkelimits und LED-Einstellungen können erst beim nächsten *Freshness Check* der Toniebox wirksam werden.

## Installation

> **Hinweis zu Home Assistant:** Seit Version **2026.11** ist HACS als [Marktplatz (Marketplace)](https://www.home-assistant.io/integrations/marketplace/) direkt in Home Assistant integriert. Du findest ihn unter **Einstellungen → Marktplatz**. Bis einschließlich Version 2026.10 gelten die bisherigen HACS-Anleitungen. Bereits über HACS installierte Erweiterungen werden beim Wechsel automatisch übernommen. Der HACS-Button oben funktioniert weiterhin.

### Voraussetzungen

- Home Assistant mit eingerichteter [MQTT-Integration](https://www.home-assistant.io/integrations/mqtt/)
- Ein [TeddyCloud-Server](https://github.com/toniebox-reverse-engineering/teddycloud), der Toniebox-Daten an den MQTT-Broker sendet
- [Marktplatz](https://www.home-assistant.io/integrations/marketplace/) ab Home Assistant 2026.11 bzw. [HACS](https://www.hacs.xyz/) bei älteren Home-Assistant-Versionen für die empfohlene Installation
- Internetzugriff, wenn Bilder, Laufzeiten und Hörproben aus dem Online-Katalog geladen werden sollen

Die Integration verwendet die vorhandene MQTT-Anbindung von Home Assistant. Zusätzliche MQTT-Zugangsdaten sind nicht erforderlich. Sie wird als **Integration** installiert, nicht als Add-on.

### Direkt über den Marktplatz (ab Home Assistant 2026.11)

1. Öffne **Einstellungen → Marktplatz** oder verwende den HACS-Button oben.
2. Suche nach **TeddyCloud Home Assistant Integration**, öffne den Treffer und wähle **Installieren**.
3. Folge dem Einrichtungsdialog. Wähle **Automatisch suchen** oder **Manuell hinzufügen** und lege Boxname und Boxfarbe fest. Falls kein Einrichtungsdialog erscheint, öffne **Einstellungen → Geräte & Dienste → Integration hinzufügen**. Starte Home Assistant neu, falls dies erforderlich ist.

### Direkt über HACS (bis Home Assistant 2026.10)

1. Klicke auf den **Open HACS Repository**-Button oben oder öffne HACS und suche nach **TeddyCloud Home Assistant Integration**.
2. Öffne den Treffer und lade die neueste veröffentlichte Version herunter.
3. **Starte Home Assistant neu.**
4. Öffne **Einstellungen → Geräte & Dienste → Integration hinzufügen**.
5. Suche nach **TeddyCloud Home Assistant Integration**.
6. Wähle **Automatisch suchen** oder **Manuell hinzufügen** und lege Boxname und Boxfarbe fest.

Schalte die Toniebox für die automatische Suche ein oder stelle eine Figur auf. Ohne MQTT-Meldung kann eine stille Box nicht zuverlässig erkannt werden. Alternativ kannst du die Box-ID manuell eintragen.

### Alternative: Benutzerdefiniertes Repository

Falls die Integration nicht in der Suche erscheint, füge das Repository manuell hinzu.

**Ab Home Assistant 2026.11:** Öffne **Einstellungen → Marktplatz → Über Link hinzufügen** (englisch: Add from link), gib die unten genannte GitHub-Adresse ein und bestätige. Verbinde bei Aufforderung dein GitHub-Konto. Wähle bei Bedarf den Typ **Integration** und installiere anschließend den Eintrag.

**Bis Home Assistant 2026.10:**

1. Öffne **HACS → ⋮ → Benutzerdefinierte Repositories**.
2. Trage diese Adresse ein:

   ```text
   https://github.com/mirkohd1999/TeddyCloud-Home-Assistant-Integration
   ```

3. Wähle den Typ **Integration** und füge das Repository hinzu.
4. Suche in HACS nach **TeddyCloud Home Assistant Integration** und lade die neueste veröffentlichte Version herunter.
5. Starte Home Assistant neu und richte die Integration unter **Einstellungen → Geräte & Dienste** ein.

### Manuell ohne Marktplatz oder HACS

1. Lade das offizielle [Installationspaket `teddycloud_homeassistant.zip`](https://github.com/mirkohd1999/TeddyCloud-Home-Assistant-Integration/releases/latest/download/teddycloud_homeassistant.zip) herunter.
2. Entpacke den Inhalt des ZIP-Pakets direkt nach `/config/custom_components/teddycloud_homeassistant/`. Erstelle den Ordner bei Bedarf. Die Datei `manifest.json` muss direkt in diesem Ordner liegen.
3. Starte Home Assistant neu und füge die Integration unter **Einstellungen → Geräte & Dienste** hinzu.

## Dashboard

Die Integration bindet ihre Kartenressource bei Storage-Dashboards nach Möglichkeit automatisch ein.

1. Öffne ein Dashboard und wähle **Bearbeiten → Karte hinzufügen**.
2. Wähle **TeddyCloud Home Assistant Integration**.
3. Wähle Toniebox und Vorlage. Bei genau einer passenden Box wird sie normalerweise automatisch ausgewählt.
4. Prüfe die Vorschau und speichere die Karte.

| Vorlage | Inhalt |
| --- | --- |
| **Alles** | Player und Toniebox-Einstellungen |
| **Musik** | Tonie-Bild und Titel |
| **Kompakt** | Platzsparende Leiste |
| **Großes Bild** | Bild, Titel und Laufzeit |
| **Kacheln** | Bild, Titel und Status als Kacheln |
| **Status** | Wiedergabe, Ladestation, Lautstärke und Ohrtasten |
| **Einstellungen** | Lautsprecherlimit, Kopfhörerlimit und LED |
| **Selbst gestalten** | Eigene Bausteine, Reihenfolge und Breiten |

### Einblicke

| Musik | Selbst gestalten | Einstellungen |
| :---: | :---: | :---: |
| <img src="docs/images/dashboard-player.png" alt="Musikansicht mit Toniebox und Wiedergabestatus" width="280"> | <img src="docs/images/dashboard-custom.png" alt="Eigene Zusammenstellung mit Bild, Titel und Laufzeit" width="280"> | <img src="docs/images/dashboard-settings.png" alt="Lautsprecherlimit, Kopfhörerlimit und LED-Helligkeit" width="280"> |

Anzeigename, Boxfarbe, Bilddarstellung und eine manuelle Entitäts-ID findest du im Karteneditor unter **Weitere Einstellungen (optional)**.

Die Player-Karte, die Tonie-Bibliothek und die Karteneditoren folgen der Sprache des Home-Assistant-Benutzerprofils. Unterstützt werden Deutsch, Englisch, Französisch, Spanisch, Italienisch, Niederländisch, Polnisch, Portugiesisch, Tschechisch, Dänisch, Schwedisch, Norwegisch (Bokmål), Finnisch und Türkisch. Bei einer nicht unterstützten Sprache wird Englisch verwendet. Hörspieltitel, Figurennamen und selbst vergebene Boxnamen werden nicht übersetzt.

## Licht

1. Öffne **Einstellungen → Geräte & Dienste → TeddyCloud Home Assistant Integration → Konfigurieren**.
2. Wähle unter **Licht** eine oder mehrere vorhandene Home-Assistant-Lampen aus und speichere.
3. Öffne dein Dashboard und wähle **Bearbeiten → Karte hinzufügen → TeddyCloud Licht**.
4. Wähle die zugehörige Toniebox aus. Die separate Lichtkarte bietet Ein-/Aus-Button, Helligkeitsregler und den Schalter für die Tonie-Lichtautomatik.

Die Lichtbedienung befindet sich ausschließlich auf dieser eigenen Karte. Die Toniebox-Karten enthalten keine Lichtsteuerung. Der Dimmer steuert nur Lampen mit Helligkeitsfunktion; bei 0 % werden sie ausgeschaltet.

Die Automatik ist zunächst aus. Aktiviere sie mit **Automatik einschalten**; ihr Zustand bleibt nach Neustarts erhalten. Sie nutzt die bestehenden Sensoren **Tonie aufgelegt** und **Tonie-Farbe**: Eine aufgelegte Figur schaltet das Licht ein. Beim Abnehmen oder Ablauf der geschätzten Spielzeit schaltet das Licht aus. Das gilt auch, sobald die Box als offline gemeldet wird; die normale Offline-Verzögerung bleibt bestehen.

Der vorhandene Tonie-Farbe-Sensor bevorzugt eine deutlich farbige Stelle der Figur. Einfarbige Bildhintergründe am Bildrand werden bei dieser Lichtfarberkennung ausgeblendet. So wird beispielsweise bei Benjamin eine Farbe seiner Kleidung verwendet, statt Grau als weißes Lampenlicht darzustellen. Die Karte zeigt die verwendete Lichtfarbe und den Automatik-Status. Bei Figuren ohne farbige Flächen kann die Lichtfarbe weiterhin neutral sein.

Der Tonie-Farbe-Sensor und sein Attribut `rgb_color` liefern dieselbe verbesserte Farbe, die auch das Licht verwendet. Es ist kein weiterer Sensor erforderlich. Bei Farbwechseln bleibt die Lampenhelligkeit erhalten.

Ohne gültige Figurenfarbe wird die bisherige Lichtfarbe beibehalten. Lampen ohne Farbfunktion können weiterhin ein-/ausgeschaltet und, sofern unterstützt, gedimmt werden. Manuelle Lichtbedienung funktioniert auch bei offline gemeldeter Toniebox. Bei ausgeschalteter Automatik steuern Tonie-Wechsel das Licht nicht.

## Selbst gestalten

Wähle im Karteneditor **Selbst gestalten**. Aktiviere die gewünschten Bausteine und sortiere sie mit **↑ / ↓**.

Verfügbar sind Bild/Toniebox, Titel und Boxname, Wiedergabestatus, Ladestation, Laufzeit/Fortschritt, aktuelle Lautstärke, Lautsprecherlimit, Kopfhörerlimit, LED-Helligkeit und Ohrtasten.

Für unterschiedliche Breiten:

1. Wähle unter **Anordnung** die Option **Kacheln**.
2. Stelle die Gesamtzahl der **Spalten** auf 1, 2 oder 3.
3. Wähle bei jedem aktiven Baustein **1 Spalte**, **2 Spalten** oder **Volle Breite**.
4. Prüfe die Vorschau und speichere die Karte.

Auf schmalen Bildschirmen werden die Kacheln automatisch untereinander angeordnet.

<details>
<summary>Optionales YAML-Beispiel</summary>

Der visuelle Editor erstellt die Konfiguration automatisch. Für eine manuelle Einrichtung:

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

Ersetze die Beispiel-Entität durch deine tatsächliche ID unter **Einstellungen → Geräte & Dienste → Entitäten**. Weitere Baustein-Kennungen sind `progress`, `volume`, `speaker`, `headphone` und `ears`.

</details>

## Tonie-Bibliothek

**Deine Tonies – automatisch gesammelt und übersichtlich an einem Ort.**

![Tonie-Bibliothek mit Figuren, Hörproben-Buttons und farbiger Markierung der zuletzt gehörten Figur](docs/images/tonie-bibliothek.png?v=3e78dd449471)

Die Bibliothek ist eine eigene Dashboard-Karte. Gespeicherte Tonies bleiben sichtbar, auch wenn keine Toniebox eingeschaltet ist.

### Einrichten

Ein Dashboard-Administrator öffnet **Bearbeiten → Karte hinzufügen**, wählt **TeddyCloud Tonie-Bibliothek** und speichert die Karte.

Für eine manuelle Karte genügt:

```yaml
type: custom:teddycloud-tonie-library-card
```

### Sammeln und verwalten

- **Automatisch sammeln:** Sobald eine neue Audio-ID von einer Toniebox empfangen wird, wird der Tonie gespeichert.
- **System-Sounds ausblenden:** Erkannte Start-Jingles und Systemansagen erscheinen nicht in der Sammlung.
- **Sortieren:** Häufig gehörte Tonies stehen oben. Die Zahl basiert auf neuen Erkennungen beziehungsweise Aufstellungen.
- **Suchen:** Das Suchfeld filtert die gemeinsame Sammlung nach Titel.
- **Bearbeiten:** Administratoren können Titel, Laufzeit und Bild anpassen. Unterstützt werden Bildadressen sowie JPG-, PNG- und WebP-Uploads bis 2 MB.
- **Manuell hinzufügen:** Administratoren können Tonies mit einer Audio-ID ergänzen.
- **Löschen:** Angemeldete Nutzer können Einträge nach Bestätigung entfernen.

Die Audio-ID wird nicht auf den Kacheln angezeigt. Administratoren finden sie beim Bearbeiten unter **Technische Details**. Beim manuellen Hinzufügen ist sie ein Pflichtfeld.

### Hörproben direkt im Dashboard

Bei Tonies mit verfügbarer Hörprobe erscheint **▶ Hörprobe** direkt neben den anderen Aktionen der Kachel. Beim Start wechselt der Button zu **■ Stop**. Die Hörprobe wird auf dem Gerät abgespielt, auf dem das Dashboard geöffnet ist. Es gibt keinen zusätzlichen Player, Fortschrittsbalken, Zeitangaben oder ein Wiedergabemenü. Beim Start einer anderen Hörprobe oder beim Verlassen des Dashboards endet die aktuelle Wiedergabe. Es wird keine externe Webseite geöffnet.

Als einzige Quelle dient der [tonies-json-Katalog](https://github.com/toniebox-reverse-engineering/tonies-json). Die Audio-ID bestimmt die Hörprobe und damit Inhaltsfassung und Sprache. Ohne eindeutigen Katalogtreffer und hinterlegten Hörproben-Link erscheint kein Button.

Die Katalogdaten werden regelmäßig aktualisiert. Mit **Hörproben aktualisieren** kann der Abgleich für die vorhandene Sammlung zusätzlich manuell gestartet werden. Die Integration speichert nur den Link zur Hörprobe. Audiodateien werden weder heruntergeladen noch in Home Assistant oder TeddyCloud gespeichert. Der Browser lädt die Probe erst beim Abspielen direkt über HTTPS.

Hörproben stehen Administratoren und normalen angemeldeten Nutzern zur Verfügung. Sie werden nicht auf der Toniebox abgespielt und verändern weder die Häufigkeit noch die Markierung der zuletzt gehörten Figur.

### Häufigkeit, letzte Figur und doppelte Einträge

Die am häufigsten erkannten Tonies stehen oben. Zwischengespeicherte MQTT-Meldungen erhöhen den Zähler nicht.

Der zuletzt erkannte Tonie jeder Box erhält einen Rahmen in der eingestellten Boxfarbe. Nutzen mehrere Boxen denselben Tonie zuletzt, werden mehrere Farbringe angezeigt. System-Sounds ersetzen dabei keine echte Figur.

Audio-IDs, die der Katalog eindeutig demselben Inhalt zuordnet, werden als eine Karte dargestellt. Zähler werden zusammengeführt und eigene Angaben bevorzugt. Gleiche Titel allein reichen nicht zum Zusammenführen, damit unterschiedliche Folgen getrennt bleiben.

### Bibliothek sichern und wiederherstellen

Administratoren finden unten in der Bibliothekskarte **Bibliothek sichern und wiederherstellen**.

- **Sicherung herunterladen** erstellt eine ZIP-Datei mit Figuren, eigenen Titeln, Laufzeiten, Farben, bestätigten Audio-ID-Zuordnungen, Zählern und gespeicherten Figurenbildern. Externe Bildadressen und Hörproben bleiben Links; Audiodateien werden nicht gespeichert. Box-IDs und aktuelle Wiedergabezustände werden nicht übertragen.
- **Sicherung importieren** prüft die Datei und zeigt zuerst die Zahl neuer und vorhandener Einträge, Bilder und Konflikte. Bis dahin wird die Bibliothek nicht verändert.
- **Import jetzt anwenden** ergänzt standardmäßig neue Einträge und fehlende Angaben. Vorhandene eigene Angaben bleiben erhalten. Zum Ersetzen muss **Vorhandene Angaben ausdrücklich mit der Sicherung überschreiben** aktiviert werden. Erkennungszähler werden beim wiederholten Import nicht addiert.

Die Vorschau gilt zehn Minuten und ist an die Administrator-Sitzung sowie den geprüften Bibliotheksstand gebunden. Bei zwischenzeitlichen Änderungen bitte **Erneut prüfen** wählen. Maximal unterstützt werden 32 MB ZIP, 64 MB entpackte Daten und 5.000 Einträge. Gespeicherte Bilder werden beim Import in den privaten Bildspeicher übernommen. Das ZIP-Format ist eine portable Bibliothekssicherung und ergänzt Home Assistants vollständige Systemsicherung.

### Berechtigungen

| Aktion | Administratoren | Normale angemeldete Nutzer |
| --- | :---: | :---: |
| Sammlung ansehen und durchsuchen | ✓ | ✓ |
| Hörproben im Dashboard abspielen | ✓ | ✓ |
| Tonies löschen | ✓ | ✓ |
| Tonies manuell hinzufügen | ✓ | — |
| Bibliothek exportieren und importieren | ✓ | — |
| Titel, Laufzeit und Bilder bearbeiten | ✓ | — |

Alle angemeldeten Nutzer sehen dieselbe gemeinsame Sammlung. Änderungen gelten für das gesamte Home-Assistant-System. Bearbeitungsrechte werden serverseitig geprüft; anonyme Nutzer haben keinen Zugriff.

Die Sammlung entsteht aus den empfangenen Erkennungsdaten. Eine vollständige frühere Nutzungshistorie der Toniebox kann nicht nachträglich eingelesen werden. Fehlende Figuren kannst du erneut aufstellen oder als Administrator manuell ergänzen. Eigene Angaben werden nicht durch Katalogdaten überschrieben.

## MQTT und Ohrtasten

Die Toniebox meldet ihre Daten über TeddyCloud und den MQTT-Broker an Home Assistant. Die Topics folgen diesem Schema:

```text
<MQTT-Präfix>/box/<Box-ID>/<Feld>
```

Beispiel: `teddyCloud/box/DEINE_BOX_ID/Playback`. Das Präfix wird bei der Suche erkannt oder manuell eingestellt; Standard ist `teddyCloud`.

Pro Box stellt die Integration einen lesenden Media-Player, Einstellungen für Lautsprecherlimit, Kopfhörerlimit und LED sowie Sensoren für die aktuelle Lautstärke und beide Ohrtasten bereit. Name und Farbe lassen sich unter **Einstellungen → Geräte & Dienste → TeddyCloud Home Assistant Integration → Konfigurieren** ändern.

| Ohrtaste | MQTT-Feld |
| --- | --- |
| Großes Ohr | `VolUp` |
| Kleines Ohr | `VolDown` |

Die Ohrtasten-Sensoren wechseln bei einer erkannten Betätigung kurz auf `pressed` und nach einer Sekunde auf `released`. Gespeicherte Retained-Meldungen lösen keinen Tastendruck aus. Die Anzeige verwendet keine Zähler oder Zeitstempel. Die Sensoren melden die Bedienung an der Box; ihre aktuelle Lautstärke lässt sich damit nicht fernsteuern.

## Bilder und Laufzeit

Die Integration sucht anhand der Audio-ID nach Bildern, Laufzeiten und Hörproben im [Tonies-Katalog](https://github.com/toniebox-reverse-engineering/tonies-json). Fehlt ein eindeutiger Treffer, erscheint ein Ersatzbild oder **Laufzeit unbekannt**. Administratoren können die Angaben in der Bibliothek ergänzen.

### Geschützte Bildspeicherung

Figurenbilder und eigene Bibliotheks-Uploads liegen unter `/config/.storage/teddycloud_homeassistant/images/` und werden nicht öffentlich über `/local/` bereitgestellt. Die Integration liefert sie über einen authentifizierten Home-Assistant-Endpunkt aus. Die Dashboard-Karten verwenden kurzlebige signierte Bildadressen und erneuern diese automatisch.

Die Bildsuche für MQTT und Statusanzeigen arbeitet mit einem Speicherindex. Dateizugriffe laufen im Home-Assistant-Executor, damit langsame Speichermedien den Home-Assistant-Ereignisloop nicht blockieren.

Bewusst hinterlegte externe Bildadressen und eigene `/local/`-Dateien außerhalb der Integrationsverzeichnisse bleiben unter deiner Kontrolle und werden nicht verändert.

Wenn TeddyCloud nicht erreichbare Bildadressen wie `http://localhost/...` meldet, prüfe in den Integrationsoptionen die **TeddyCloud-Adresse für Coverbilder**.

## Fehlerbehebung

### Verbindung prüfen und Diagnose herunterladen

Öffne **Einstellungen → Geräte & Dienste → TeddyCloud → Konfigurieren → Verbindung prüfen**. Die Prüfung zeigt den aktuellen MQTT-Verbindungszustand, frische Boxmeldungen, Katalogstatus und die Verfügbarkeit des gespeicherten Figurenbildes getrennt an. Eine schlafende Box wird nicht als Brokerfehler behandelt. Externe Bildadressen werden als nicht geprüft gekennzeichnet und nicht probeweise heruntergeladen.

Für die Fehlersuche steht außerdem **Diagnose herunterladen** im Menü des Integrationseintrags zur Verfügung. Die Diagnose enthält Versionsnummern, technische Statuswerte und Bibliotheksgrößen. Sie enthält keine Boxnamen, Audio-IDs, Hörspieltitel, Serveradressen, MQTT-Topics, Zugangsdaten oder signierten Bildadressen.

Die normalen Einstellungen findest du unter **Konfigurieren → Toniebox und Licht einstellen**.

### Erkennung beim Figurenwechsel

Titel- und Bildmeldungen werden kurz gesammelt, damit unterschiedlich schnell eintreffende MQTT-Nachrichten gemeinsam verarbeitet werden. Beim Abnehmen wird die aktuelle Zuordnung geleert; gespeicherte Figuren bleiben in der Bibliothek erhalten. Eigene Titel und eindeutige Katalogtreffer haben Vorrang. Unklare oder widersprüchliche MQTT-Meldungen überschreiben keine bekannten Zuordnungen.

Wenn eine Audio-ID nicht eindeutig erkannt wird, kann sie vorübergehend ohne Titel oder Bild erscheinen. Gleiche Titel allein führen nicht zum Zusammenführen oder Löschen von Einträgen.

### Toniebox offline

Die Offline-Erkennung verwendet den von TeddyCloud gemeldeten Zeitpunkt **LastSeen**. Wiederholte Meldungen mit demselben alten Zeitpunkt halten die Box nicht online. Fehlt ein gültiger LastSeen-Wert, dient der Empfang frischer MQTT-Meldungen als Ersatz.

Bei einem neu erkannten Wiedergabestart bleibt die Box mit bekannter Tonie-Laufzeit bis zum **geschätzten Ende plus 2 Minuten Puffer** online. Wiederholte „spielt“-Meldungen starten diese Frist nicht neu. Beim Abnehmen der Figur oder bei einer Stop-Meldung endet der Laufzeitschutz.

Die normale Wartezeit beträgt **5 Minuten** und lässt sich pro Box unter **Einstellungen → Geräte & Dienste → TeddyCloud Home Assistant Integration → Konfigurieren → Offline nach ausbleibender Box-Aktivität** auf **1 bis 120 Minuten** einstellen. Danach zeigt die Karte **Toniebox offline**. Die gewählte Boxfarbe bleibt in der Offline-Anzeige erhalten.

Die Anzeige ist eine Schätzung. Wird die Box während eines Hörspiels ausgeschaltet, kann sie bis zum geschätzten Ende als online erscheinen. Ohne bekannte Laufzeit gilt nur die eingestellte Aktivitätsfrist.

### Toniebox wird nicht gefunden

Schalte die Box ein oder stelle eine Figur auf. Prüfe, ob MQTT-Meldungen unter dem passenden Präfix und der richtigen Box-ID eintreffen. Bei Bedarf kannst du die Box-ID manuell hinzufügen.

### Karte fehlt oder wird nicht geladen

Starte Home Assistant nach der Installation neu und lade das Dashboard neu. Bei Storage-Dashboards verwaltet die Integration ihre Kartenressource automatisch. Bei YAML-verwalteten Ressourcen muss die von der Integration bereitgestellte JavaScript-Modul-Adresse manuell eingetragen werden.

Für die Bibliothek lautet der Kartentyp `custom:teddycloud-tonie-library-card`, für die Toniebox `custom:teddycloud-homeassistant-card`.

### Bibliothek bleibt leer

Stelle eine Figur auf eine eingeschaltete Toniebox. Prüfe in **Entwicklerwerkzeuge → Zustände**, ob die Media-Player-Entität eine `content_audio_id` empfängt. Ohne Erkennungsdaten kann die Integration keinen Tonie automatisch aufnehmen.

### Bild, Titel oder Laufzeit fehlen

Prüfe die Media-Player-Attribute `content_audio_id`, `catalog_status`, `catalog_match`, `cover_url`, `media_duration` und `duration_source`. Weitere Hinweise stehen unter **Einstellungen → System → Protokolle**. „Zustand setzen“ ersetzt keine empfangenen MQTT-Daten.

### Einstellungen werden nicht sofort übernommen

Die Regler ändern Lautstärkelimits und LED-Helligkeit. Befehle können erst beim nächsten *Freshness Check* wirksam werden. Die Rückmeldung der Box bestätigt die Änderung.

## Updates und Support

**Verfügbare Versionen (Stand: 12. Dezember 2026):**

| Version | Status |
| --- | --- |
| [v0.7.0](https://github.com/mirkohd1999/TeddyCloud-Home-Assistant-Integration/releases/tag/v0.7.0) | Aktuelle stabile Version zum genannten Stand |
| [v0.6.11](https://github.com/mirkohd1999/TeddyCloud-Home-Assistant-Integration/releases/tag/v0.6.11) | Rückfallversion |
| v0.6.10 und älter | Nicht mehr als Release oder Versions-Tag verfügbar |

Die jeweils neueste stabile Version findest du unter [Aktuelle Veröffentlichung](https://github.com/mirkohd1999/TeddyCloud-Home-Assistant-Integration/releases/latest). Bei einer Rückkehr zu einer älteren Version empfiehlt sich vorher eine Home-Assistant-Sicherung. Bereits installierte ältere Versionen werden durch die Entfernung der Releases nicht automatisch deinstalliert.

**Aktualisieren:** Ab Home Assistant 2026.11 findest du Updates unter **Einstellungen → Updates**. Bei älteren Versionen installierst du das Update über HACS. Starte Home Assistant anschließend neu und lade das Dashboard auf den verwendeten Geräten neu.

**Vollständig entfernen:** Entferne als Administrator zuerst die TeddyCloud-Integration unter **Einstellungen → Geräte & Dienste** und deinstalliere sie anschließend im Marktplatz (ab 2026.11) beziehungsweise in HACS (bis 2026.10). Beim Entfernen der letzten konfigurierten Box werden Bibliothek, eigene Titel, Uploads, Figurenarchiv, Integrations-Metadaten und automatisch verwaltete TeddyCloud-Kartenressourcen gelöscht. Laufende Hintergrundaufgaben werden vorher beendet. Sind weitere Boxen eingerichtet, bleiben die gemeinsam benötigten Daten bestehen.

Persönlich erstellte Dashboard-Konfigurationen und manuelle YAML-Ressourcen werden nicht automatisch verändert. Fremde Bilder und Ressourcen bleiben erhalten.

**Fragen und Fehler:** [GitHub-Issue öffnen](https://github.com/mirkohd1999/TeddyCloud-Home-Assistant-Integration/issues). Bitte Home-Assistant-, TeddyCloud- und Integrationsversion sowie relevante Fehlermeldungen nennen. Veröffentliche keine Passwörter oder Tokens.

## Rechtliche Hinweise / Disclaimer

Dieses Projekt ist eine unabhängige, inoffizielle Open-Source-Integration für Home Assistant und TeddyCloud.

Es besteht keine geschäftliche Verbindung zur tonies GmbH oder anderen beteiligten Rechteinhabern. Das Projekt ist kein offizielles Produkt von tonies oder TeddyCloud.

Alle Marken, Produktnamen, Figurenbilder und Hörproben gehören ihren jeweiligen Rechteinhabern.

Die Integration dient der Verwaltung und Visualisierung von Tonieboxen und Tonie-Sammlungen. Sie ist nicht zur Umgehung von Kopierschutzmaßnahmen oder zur unerlaubten Verbreitung urheberrechtlich geschützter Inhalte bestimmt.

Die GPL-2.0-only-Lizenz dieses Projekts erstreckt sich nicht auf fremde Marken, Bilder, Audiodateien oder Katalogdaten.

Ältere, ursprünglich unter MIT veröffentlichte Projektversionen werden von mirkohd1999 zusätzlich unter GPL-2.0-only angeboten, soweit die dafür erforderlichen Rechte vorliegen. Die bereits gewährten MIT-Rechte bleiben bestehen; für diese älteren Versionen kann die jeweilige Lizenz gewählt werden. Die Entfernung älterer Releases und Versions-Tags ändert diese bestehenden Rechte nicht. Fremde Inhalte und deren Lizenzbedingungen bleiben unberührt. Einzelheiten stehen in den [Lizenzhinweisen](NOTICE).

Rechteinhaber können sich bei Fragen oder Beanstandungen über die Kontaktmöglichkeiten meines GitHub-Profils an mich wenden.

**Copyright:** © 2026 [mirkohd1999](https://github.com/mirkohd1999)

**Lizenz:** [GNU General Public License v2.0 only (GPL-2.0-only)](LICENSE) · [Lizenzhinweise](NOTICE) · **Downloads:** [Aktuelle Veröffentlichung](https://github.com/mirkohd1999/TeddyCloud-Home-Assistant-Integration/releases/latest)
