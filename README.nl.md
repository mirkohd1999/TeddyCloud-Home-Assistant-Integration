<!-- source-sha256: 46588dd24a43a955858ea3ca1805d0a96f52c5d80d6ec9574a0113b81c01fa4d; generator-sha256: 5f37c7a5e53b40c968f838edda43430415023d1926dc92e96269d70211b892be -->
<!-- readme-languages:start -->
[Deutsch](README.md) · [English](README.en.md) · [Français](README.fr.md) · [Español](README.es.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Português](README.pt.md) · [Čeština](README.cs.md) · [Dansk](README.da.md) · [Svenska](README.sv.md) · [Norsk](README.nb.md) · [Suomi](README.fi.md) · [Türkçe](README.tr.md)
<!-- readme-languages:end -->

> Machine translation. [Original German README](README.md).

<a name="-teddycloud-home-assistant-integration"></a>

# 🧸 TeddyCloud Home Assistant Integratie

**Uw Tonieboxen en uw TonieRechtstreeks inzamelen Home Assistant.**

Afspeelstatus, afbeeldingen en runtimes weergeven, volumelimieten beheren, en LEDHelderheid en ontwerp je dashboard met bijpassende kaarten.

[![Aktuelle Version](https://img.shields.io/github/v/release/mirkohd1999/TeddyCloud-Home-Assistant-Integration?label=Version)](https://github.com/mirkohd1999/TeddyCloud-Home-Assistant-Integration/releases/latest)
[![Lizenz: GPL-2.0-only](https://img.shields.io/badge/Lizenz-GPL--2.0--only-blue)](LICENSE)
[![Downloads gesamt](https://img.shields.io/github/downloads/mirkohd1999/TeddyCloud-Home-Assistant-Integration/total?label=Downloads%20gesamt)](https://github.com/mirkohd1999/TeddyCloud-Home-Assistant-Integration/releases)
[![Downloads aktuelle Version](https://img.shields.io/github/downloads/mirkohd1999/TeddyCloud-Home-Assistant-Integration/latest/total?label=Downloads%20aktuell)](https://github.com/mirkohd1999/TeddyCloud-Home-Assistant-Integration/releases/latest)
![Sprachen](https://img.shields.io/badge/Sprachen-14-blue)

[![Open HACS Repository on My Home Assistant](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=mirkohd1999&repository=TeddyCloud-Home-Assistant-Integration&category=integration)

<a name="inhalt"></a>

## Inhoud

- [Functies](#funktionen)
- [Installatie](#installation)
- [Dashboard](#dashboard)
- [Licht](#licht)
- [Zelfvorm](#selbst-gestalten)
- [Tonie- Bibliotheek](#tonie-bibliothek)
- [MQTT en oorknoppen](#mqtt-und-ohrtasten)
- [Afbeeldingen en duur](#bilder-und-laufzeit)
- [Foutcorrectie](#fehlerbehebung)
- [Updates en ondersteuning](#updates-und-support)
- [Juridische kennisgeving / disclaimer](#rechtliche-hinweise--disclaimer)

<a name="funktionen"></a>

## Functies

| Gebied | Kansen |
| --- | --- |
| Tonieboxen | Automatisch over MQTT Herkennen of handmatig toevoegen; meerdere vakjes beheren |
| Reproductie | Titel, afbeelding, afspeelstatus en geschatte runtime tonen |
| Offline status | Herken ontbrekende doos activiteit en overwegen de huidige radio speelt op basis van hun looptijd |
| Volume | Lees het huidige volume en stel speaker- en hoofdtelefoonlimieten in |
| LED | Helderheid aan, gedimd of op plaatsen |
| Licht | Activeer en dim lampen in het dashboard; optioneel TonieKleur en toegepaste sensor volgen |
| Status | Oplaadstationstatus en oor sleutel gebeurtenissen weergeven |
| Dashboard | Acht sjablonen, live preview en vrij vormbare bouwstenen |
| Bibliotheek | Tonies automatisch samen verzamelen, zoeken, sorteren en beheren |
| Luistermonsters | De beschikbare luistermonsters direct in het dashboard starten en stoppen |
| Talen | Automatisch kaarten in 14 talen weergeven |

**Grenswaarden:** Afspelen/pauzeren en het huidige volume van Toniebox kan niet op afstand worden bediend. Een betrouwbaar batterijpercentage en een echte afspeelpositie zijn niet beschikbaar. De aangegeven vooruitgang wordt geraamd. Een gerapporteerde laadstationstatus bevestigt geen actief laadproces. volumelimieten; en LED-Instellingen kunnen alleen bij de volgende. *Versheidscontrole* de Toniebox worden effectief.

<a name="installation"></a>

## Installatie

<a name="voraussetzungen"></a>

### Voorwaarden

- Home Assistant met meubels [MQTTIntegratie](https://www.home-assistant.io/integrations/mqtt/)
- Eén [TeddyCloudServers](https://github.com/toniebox-reverse-engineering/teddycloud), die TonieboxGegevens MQTTBroker stuurt
- [HACS](https://www.hacs.xyz/) Voor de aanbevolen installatie
- Internettoegang indien afbeeldingen, runtimes en luistermonsters uit de online catalogus worden geladen

De integratie maakt gebruik van de bestaande MQTTaansluiting van Home Assistant. Aanvullende MQTT-Toegangsgegevens zijn niet vereist. Ze zal zijn als **Integratie** geïnstalleerd, niet als add-on.

<a name="direkt-über-hacs"></a>

### Direct over HACS

1. Klik op de **Open HACS Repository**- Knoop boven of open HACS en zoeken **TeddyCloud Home Assistant Integratie**.
2. Open de hit en download de nieuwste gepubliceerde versie.
3. **Start Home Assistant Nieuw.**
4. Opening **Instellingen → Apparaten en diensten → Integratie toevoegen**.
5. Zoeken **TeddyCloud Home Assistant Integratie**.
6. Kies **Automatisch zoeken** of **Handmatig toevoegen** en set box naam en box kleur.

Schakel de Toniebox voor automatisch zoeken of instellen van een figuur. Zonder MQTTEen stille doos kan niet betrouwbaar worden gedetecteerd. Als alternatief kunt u het vakje ID handmatig invoeren.

<a name="alternative-benutzerdefiniertes-repository"></a>

### Alternatief: aangepaste repository

Als de integratie in uw HACS-Zoeken komt niet voor:

1. Opening **HACS → Aangepaste repositories**.
2. Vul dit adres in:

   ```text
   https://github.com/mirkohd1999/TeddyCloud-Home-Assistant-Integration
   ```

3. Kies het type **Integratie** De repository toevoegen.
4. Zoek in HACS na **TeddyCloud Home Assistant Integratie** Download de laatste gepubliceerde versie.
5. Start Home Assistant Vernieuwen en herijken van de integratie **Instellingen → Apparaten en diensten** Eén.

<a name="manuell-ohne-hacs"></a>

### Handmatig zonder HACS

1. Laad de broncode van de [Huidige publikatie](https://github.com/mirkohd1999/TeddyCloud-Home-Assistant-Integration/releases/latest) Omlaag.
2. Kopieën `custom_components/teddycloud_homeassistant` na `/config/custom_components/`.
3. Start Home Assistant Vernieuwen en integreren van de integratie **Instellingen → Apparaten en diensten** Bovendien.

## Dashboard

De integratie integreert automatisch hun kaartbron in opslag dashboards waar mogelijk.

1. Open een dashboard en kies **Bewerken → Kaart toevoegen**.
2. Kies **TeddyCloud Home Assistant Integratie**.
3. Kies Toniebox en onderwerping. Met slechts één bijpassende doos wordt deze meestal automatisch geselecteerd.
4. Controleer het voorbeeld en sla de kaart op.

| Indiening | Inhoud |
| --- | --- |
| **Alles** | Speler en TonieboxInstellingen |
| **Muziek** | TonieAfbeelding en titel |
| **Compact** | Ruimtebesparende band |
| **Grote afbeelding** | Afbeelding, titel en duur |
| **Tegels** | Afbeelding, titel en status als tegels |
| **Status** | Afspelen, laadstation, volume en oorknoppen |
| **Afwikkelingen** | speaker limiet, hoofdtelefoon limiet en LED |
| **Zelfvorm** | Eigen bouwstenen, orde en breedte |

<a name="einblicke"></a>

### Weergaven

| Muziek | Zelfvorm | Afwikkelingen |
| :---: | :---: | :---: |
| <img src="docs/images/dashboard-player.png" alt="Musikansicht mit Toniebox und Wiedergabestatus" width="280"> | <img src="docs/images/dashboard-custom.png" alt="Eigene Zusammenstellung mit Bild, Titel und Laufzeit" width="280"> | <img src="docs/images/dashboard-settings.png" alt="Lautsprecherlimit, Kopfhörerlimit und LED-Helligkeit" width="280"> |

Toon naam, dooskleur, beeldweergave en een handmatige entiteit ID kan worden gevonden in de kaart-editor onder **Verdere instellingen (facultatief)**.

De speler kaart die TonieBibliotheek en kaartredacteuren volgen de taal van het Home Assistant gebruikersprofiel. Er wordt steun verleend voor Duits, Engels, Frans, Spaans, Italiaans, Nederlands, Pools, Portugees, Tsjechisch, Deens, Zweeds, Noors (Bokmål), Fins en Turks. Een niet-ondersteunde taal gebruikt Engels. Radio play titels, karakter namen en zelfs bekroonde box namen worden niet vertaald.

## Licht

1. Opening **Instellingen → Apparaten en diensten → TeddyCloud Home Assistant Integratie → configuratie**.
2. Selecteer onder **Licht** Een of meer bestaande home assistent lampen en sla ze op.
3. Open je dashboard en kies **Bewerken → Kaart toevoegen → TeddyCloud Licht**.
4. Kies de bijbehorende Toniebox Uit. De aparte lichtkaart biedt aan/uit knop, helderheidsregeling en de schakelaar voor de TonieAutomatische verlichting.

De lichte bediening is uitsluitend op deze eigen kaart. De TonieboxKaarten bevatten geen lichtcontrole. De dimmer regelt alleen lampen met helderheidsfunctie; bij 0% worden ze uitgeschakeld.

De automatische is uit in het begin. Activeer ze met **Automatisch inschakelen**; hun toestand wordt gehandhaafd na herstart. Het gebruikt de bestaande sensoren **Tonie Afgegeven** en **TonieKleur**: Een bovenstaand figuur schakelt het licht aan. Bij verwijdering of het verstrijken van de geschatte speeltijd, schakelt het licht uit. Dit geldt ook zodra het vak wordt gerapporteerd als offline; normale offline vertraging blijft.

De bestaande TonieKleursensor geeft de voorkeur aan een duidelijk gekleurd punt van de figuur. Single-color afbeelding achtergronden aan de rand van de afbeelding worden gemaskerd in deze lichte kleur herkenning. Benjamin bijvoorbeeld gebruikt een kleur van zijn kleren in plaats van grijs als wit lampje. De kaart toont de gebruikte lichtkleur en de automatische status. In figuren zonder gekleurde oppervlakken kan de lichtkleur nog steeds neutraal zijn.

De TonieKleursensor en het kenmerk `rgb_color` bieden dezelfde verbeterde kleur die licht ook gebruikt. Er is geen andere sensor nodig. Bij kleurveranderingen wordt de helderheid van de lamp gehandhaafd.

Zonder een geldige figuurkleur wordt de vorige lichtkleur behouden. Lampen zonder kleurfunctie kunnen nog steeds worden ingeschakeld/uitgeschakeld en, indien ondersteund, gedimd. Handmatige verlichting werkt ook wanneer gemeld offline Toniebox. Controle met automatisch uitgeschakeld Tonie- Verander het licht niet.

<a name="selbst-gestalten"></a>

## Zelfvorm

Selecteer in de kaartbewerker **Zelfvorm**. Activeer de gewenste bouwstenen en sorteer ze met **↑ / ↓**.

Beschikbare afbeelding/Toniebox, titel en doosnaam, afspeelstatus, laadstation, runtime/progress, huidig volume, luidsprekerlimiet, hoofdtelefoonlimiet, LED- Helderheid en oorknopjes.

Voor verschillende breedtes:

1. Selecteer onder **Regeling** De optie **Tegels**.
2. Voer het totale aantal in **Kolommen** 1, 2 of 3.
3. Selecteer voor elke actieve module **Kolom 1**, **2 kolommen** of **Volledige breedte**.
4. Controleer het voorbeeld en sla de kaart op.

Op smalle schermen worden de tegels automatisch onder elkaar gerangschikt.

<details>
<summary>Facultatief YAMLVoorbeeld</summary>

De visuele editor maakt automatisch de configuratie aan. Voor een handmatig apparaat:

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

Vervang de voorbeeld entiteit door uw werkelijke ID onder **Instellingen → Apparaten en diensten → Entiteiten**. Verdere module-identificaties zijn `progress`, `volume`, `speaker`, `headphone` en `ears`.

</details>

<a name="tonie-bibliothek"></a>

## Tonie- Bibliotheek

**Uw Tonies automatisch verzameld en duidelijk gerangschikt op één plaats.**

![Tonie-Bibliothek mit Figuren, Hörproben-Buttons und farbiger Markierung der zuletzt gehörten Figur](docs/images/tonie-bibliothek.png?v=3e78dd449471)

De bibliotheek is een eigen dashboardkaart. Opgeslagen Tonies blijven zichtbaar, zelfs als geen Toniebox is ingeschakeld.

<a name="einrichten"></a>

### Instelling

Een dashboardbeheerder opent **Bewerken → Kaart toevoegen**, kies **TeddyCloud Tonie- Bibliotheek** En bewaar de kaart.

Voor een handmatige kaart:

```yaml
type: custom:teddycloud-tonie-library-card
```

<a name="sammeln-und-verwalten"></a>

### Verzamelen en beheren

- **Automatisch verzamelen:** Eens een nieuwe audio ID van een Toniebox Het zal worden ontvangen, de Tonie opgeslagen.
- **Systeemgeluiden verbergen:** Erkende start jingles en systeem aankondigingen verschijnen niet in de collectie.
- **Sorteren:** Vaak gehoord Tonies Boven. Het nummer is gebaseerd op nieuwe detecties of lijsten.
- **Zoeken:** Het zoekveld filtert de gemeenschappelijke collectie op titel.
- **Verwerking:** Beheerders kunnen de titel, runtime en afbeelding aanpassen. Ondersteuning voor afbeeldingsadressen en JPG-, PNG- en WebP- Uploadt tot 2 MB.
- **Handmatig toevoegen:** Beheerders kunnen Tonies Voeg een audio-ID toe.
- **Verwijderen:** Geregistreerde gebruikers kunnen items verwijderen na bevestiging.

De audio-ID wordt niet weergegeven op de tegels. Beheerders vinden ze bij het bewerken onder **Technische gegevens**. Wanneer handmatig toegevoegd, is het een verplicht veld.

<a name="hörproben-direkt-im-dashboard"></a>

### Luistermonsters direct in het dashboard

In Tonies Verschijnt met beschikbaar oormonster **Een luistertest** naast de andere acties van de tegel. Bij het begin verandert de knop **■ Stoppen**. De luistertest wordt afgespeeld op het apparaat waar het dashboard geopend is. Er is geen extra speler, voortgangsbalk, tijd of afspeelmenu. Bij het starten van een andere luistertest of het verlaten van het dashboard, eindigt het huidige afspelen. Er wordt geen externe website geopend.

De enige bron is de [tonies-json catalogus](https://github.com/toniebox-reverse-engineering/tonies-json). De audio-ID bepaalt het luistermonster en dus de inhoud versie en taal. Zonder een duidelijke catalogus hit en opgeslagen luistervoorbeeld link, geen knop verschijnt.

De catalogusgegevens worden regelmatig bijgewerkt. Met **Bijwerken van hoormonsters** Daarnaast kan de vergelijking voor de bestaande collectie handmatig worden gestart. De integratie slaat alleen de link naar het luistermonster op. Audiobestanden zijn niet gedownload noch in Home Assistant of TeddyCloud opgeslagen. De browser laadt het monster alleen direct via HTTPS bij het afspelen.

Luistermonsters zijn beschikbaar voor beheerders en normale ingelogde gebruikers. U zult niet op de Toniebox gespeeld en veranderen noch de frequentie noch de markering van de laatst gehoorde figuur.

<a name="häufigkeit-letzte-figur-und-doppelte-einträge"></a>

### Frequentie, laatste cijfer en dubbele vermeldingen

De meest bekende Tonies Boven. Tijdelijke opslag MQTTBerichten verhogen de meter niet.

De laatste bekende Tonie Elke doos ontvangt een frame in de set box kleur. Meerdere dozen gebruiken hetzelfde Tonie Ten slotte worden verschillende kleurringen weergegeven. Systeemgeluiden vervangen geen echt figuur.

Audio-ID's die de catalogus uniek toewijst aan dezelfde inhoud worden gepresenteerd als een kaart. Tellers worden gecombineerd en hun eigen gegevens hebben de voorkeur. Dezelfde titels alleen zijn niet genoeg om samen te brengen, zodat verschillende afleveringen gescheiden blijven.

<a name="bibliothek-sichern-und-wiederherstellen"></a>

### De bibliotheek opslaan en herstellen

Beheerders staan onderaan de bibliotheekkaart **De bibliotheek opslaan en herstellen**.

- **Beveiliging downloaden** Maakt een ZIP-bestand met karakters, eigen titels, runtimes, kleuren, bevestigde audio ID-toewijzingen, tellers en opgeslagen karakterafbeeldingen. Externe beeldadressen en auditieve samples blijven links; Audiobestanden worden niet opgeslagen. Vak-ID's en huidige afspeeltoestanden worden niet verzonden.
- **Beveiliging importeren** Controleert het bestand en toont eerst het aantal nieuwe en bestaande items, afbeeldingen en conflicten. Tot dan zal de bibliotheek niet veranderd worden.
- **Importeren nu toepassen** Standaard voegt het nieuwe items en ontbrekende informatie toe. Bestaande eigen informatie wordt bewaard. De vervanging is: **Bestaande informatie expliciet overschrijven met de back-up** worden geactiveerd. Erkenningstellers worden niet toegevoegd bij herhaalde invoer.

Het voorbeeld is tien minuten geldig en is gebonden aan de beheerdersessie en de aangevinkte bibliotheekstatus. Voor tussentijdse wijzigingen graag **Opnieuw controleren** Stemmen. Maximaal 32 MB ZIP, 64 MB uitgepakte gegevens en 5.000 inzendingen worden ondersteund. Opgeslagen afbeeldingen worden overgebracht naar het privé-imagegeheugen bij het importeren. Het ZIP-formaat is een draagbare bibliotheek back-up en vult Home Assistant.

<a name="berechtigungen"></a>

### Waarderingen

| Actie | Beheerders | Normale geregistreerde gebruikers |
| --- | :---: | :---: |
| Beeld en zoekverzameling | ✓ | ✓ |
| Afluistermonsters afspelen in het dashboard | ✓ | ✓ |
| Tonies Verwijderen | ✓ | ✓ |
| Tonies Handmatig toevoegen | ✓ | — |
| Bibliotheek exporteren en importeren | ✓ | — |
| Titel, runtime en afbeeldingen bewerken | ✓ | — |

Alle geregistreerde gebruikers zien dezelfde gemeenschappelijke collectie. Wijzigingen gelden voor het hele thuishulpsysteem. verwerkingsrechten worden gecontroleerd aan de serverzijde; Anonieme gebruikers hebben geen toegang.

De verzameling komt voort uit de ontvangen herkenningsgegevens. Een volledige vorige gebruiksgeschiedenis van de Toniebox kan daarna niet worden ingelezen. U kunt ontbrekende cijfers opnieuw instellen of ze handmatig toevoegen als beheerder. Eigen informatie wordt niet overschreven door catalogusgegevens.

<a name="mqtt-und-ohrtasten"></a>

## MQTT en oorknoppen

De Toniebox rapporteren hun gegevens over: TeddyCloud en de MQTT- Broker aan Home Assistant. De onderwerpen volgen dit schema:

```text
<MQTT-Präfix>/box/<Box-ID>/<Feld>
```

Voorbeeld: `teddyCloud/box/DEINE_BOX_ID/Playback`. Het voorvoegsel wordt tijdens het zoeken of handmatig ingesteld; standaard is: `teddyCloud`.

Pro Box biedt de integratie van een leesmediaspeler, instellingen voor speaker limiet, hoofdtelefoon limiet en LED evenals sensoren voor het huidige volume en beide oorknoppen klaar. Naam en kleur kunnen worden gebruikt onder **Instellingen → Apparaten en diensten → TeddyCloud Home Assistant Integratie → configuratie** Verandering.

| Oorknop | MQTTVeld |
| --- | --- |
| Groot oor | `VolUp` |
| Klein oor | `VolDown` |

De oorknopsensoren veranderen kort bij een gedetecteerde werking `pressed` en na een seconde `released`. Opgeslagen bewaarde berichten leiden niet tot een toetsaanslag. Het display gebruikt geen tellers of tijdstempels. De sensoren melden de werking op de doos; Hun huidige volume kan niet op afstand worden bediend.

<a name="bilder-und-laufzeit"></a>

## Afbeeldingen en duur

De integratie zoekt naar beelden, runtimes en luistervoorbeelden in de [ToniesCatalogus](https://github.com/toniebox-reverse-engineering/tonies-json). Als een duidelijke hit ontbreekt, een vervangende afbeelding of **Duur onbekend**. Beheerders kunnen de informatie in de bibliotheek aanvullen.

<a name="geschützte-bildspeicherung"></a>

### Beschermde beeldopslag

Figuur foto's en eigen bibliotheek uploads onder `/config/.storage/teddycloud_homeassistant/images/` en zijn niet openbaar `/local/` verstrekt. De integratie levert hen via een geauthentiseerde thuisassistent eindpunt. De dashboardkaarten gebruiken kortstondige gesigneerde afbeeldingsadressen en vernieuwen ze automatisch.

Het zoeken naar afbeelding MQTT en status indicatoren werken met een geheugen index. Bestandstoegangen draaien in de Home Assistant uitvoerder, zodat trage opslagmedia de Home Assistant event loop niet blokkeren.

Bewust opgeslagen externe afbeelding adressen en eigen `/local/`Bestanden buiten de integratiemappen blijven onder uw controle en zullen niet worden gewijzigd.

Als TeddyCloud onbereikbare afbeeldingsadressen zoals `http://localhost/...` Rapporteer, controleer de integratieopties **TeddyCloudAdres van de afbeeldingen**.

<a name="fehlerbehebung"></a>

## Foutcorrectie

<a name="verbindung-prüfen-und-diagnose-herunterladen"></a>

### Controleer verbinding en download diagnose

Opening **Instellingen → Apparaten en diensten → TeddyCloud → Configure → Controleer verbinding**. De test toont de stroom MQTT- Verbindingstoestand, verse boxberichten, catalogusstatus en de beschikbaarheid van de opgeslagen afbeelding afzonderlijk. Een slaapbox wordt niet behandeld als een makelaar fout. Externe afbeeldingsadressen worden gemarkeerd als niet aangevinkt en niet gedownload op proefbasis.

Ook voor het oplossen van problemen **Een diagnose downloaden** beschikbaar in het menu van het integratie-item. De diagnose omvat versienummers, technische statuswaarden en bibliotheekgroottes. Het bevat geen boxnamen, audio-ID's, radio afspeeltitels, serveradressen, MQTT-Topics, toegang tot gegevens of gesigneerde afbeelding adressen.

De normale instellingen zijn te vinden onder **Configuratie → Toniebox en zet het licht**.

<a name="erkennung-beim-figurenwechsel"></a>

### Erkenning van de verandering van cijfers

Titel- en beeldberichten worden kort verzameld zodat het bereiken van verschillende snelheden MQTTBerichten worden samen verwerkt. Tijdens gewichtsverlies wordt de huidige opdracht geleegd; opgeslagen tekens blijven in de bibliotheek. Eigen titels en duidelijke catalogus hits hebben prioriteit. Onduidelijk of tegenstrijdig MQTTBerichten overschrijven bekende opdrachten niet.

Als een audio-ID niet uniek wordt herkend, kan het tijdelijk verschijnen zonder een titel of afbeelding. Dezelfde titels alleen leiden niet tot het samenvoegen of verwijderen van items.

### Toniebox offline

Offline erkenning maakt gebruik van de TeddyCloud Datum gemeld **Lastlak**. Herhaalde berichten met dezelfde oude tijd houden de doos niet online. Als een geldige LastSen waarde ontbreekt, dient de receptie vers MQTTBerichten als vervanging.

Bij een nieuw erkende afspeelstart blijft de doos met een bekende Tonie- Duur tot de **geraamd einde plus 2 minuten buffer** online. Herhaalde afspelende berichten herstarten deze periode niet. Tijdens het verwijderen van de figuur of tijdens een stopbericht eindigt de runtime bescherming.

De normale wachttijd is **5 minuten** en kan worden geplaatst per doos onder **Instellingen → Apparaten en diensten → TeddyCloud Home Assistant Integratie → Configureren → Offline na ontbrekende box activiteit** op **1 tot 120 minuten** Inhuren. Dan toont de kaart **Toniebox offline**. De kleur van de geselecteerde doos wordt behouden in het offline scherm.

Het display is een schatting. Als de doos is uitgeschakeld tijdens een radiospel, kan het verschijnen als online tot het geschatte einde. Zonder een bekende term is alleen de vastgestelde activiteitsperiode van toepassing.

<a name="toniebox-wird-nicht-gefunden"></a>

### Toniebox is niet gevonden

Zet de doos aan of zet een figuur op. Controleer dat: MQTT-Berichten komen onder de juiste voorvoegsel en de juiste vak ID. Indien nodig kunt u het vakje ID handmatig toevoegen.

<a name="karte-fehlt-oder-wird-nicht-geladen"></a>

### Kaart ontbreekt of is niet geladen

Start Home Assistant Herladen na installatie en herladen van het dashboard. Met opslagdashboards beheert de integratie automatisch de kaartbron. In YAMLManaged resources moet handmatig het JavaScript module adres invoeren dat door de integratie wordt opgegeven.

Voor de bibliotheek is het kaarttype `custom:teddycloud-tonie-library-card`, waarvoor Toniebox `custom:teddycloud-homeassistant-card`.

<a name="bibliothek-bleibt-leer"></a>

### Bibliotheek blijft leeg

Plaats een figuur op een ingeschakelde Toniebox. Test in **Ontwikkelaarsgereedschap → Voorwaarden**of de entiteit van de mediaspeler een `content_audio_id` ontvangt. Zonder herkenningsgegevens kan de integratie niet Tonie automatisch opnemen.

<a name="bild-titel-oder-laufzeit-fehlen"></a>

### Afbeelding, titel of duur ontbreekt

De eigenschappen van de mediaspeler controleren `content_audio_id`, `catalog_status`, `catalog_match`, `cover_url`, `media_duration` en `duration_source`. Meer informatie wordt verstrekt onder **Instellingen → Systeem → Protocollen**De status van de set vervangt ontvangen niet MQTTgegevens.

<a name="einstellungen-werden-nicht-sofort-übernommen"></a>

### Instellingen worden niet onmiddellijk goedgekeurd

De controllers veranderen volumelimieten en LED- Helderheid. Opdrachten kunnen niet worden gegeven tot de volgende *Versheidscontrole* worden effectief. De feedback uit de doos bevestigt de verandering.

<a name="updates-und-support"></a>

## Updates en ondersteuning

**Update:** Installeer de aangeboden versie via HACS, start Home Assistant Herlaad het dashboard op de gebruikte apparaten.

**Volledig verwijderen:** Als beheerder, verwijder de TeddyCloud- Integratie onder **Instellingen → Apparaten en diensten** Verwijder ze dan in HACS. Bij het verwijderen van de laatst geconfigureerde box, de bibliotheek, eigen titels, uploads, beeldarchief, integratie metadata, en automatisch beheerd TeddyCloud-Card resources verwijderd. De lopende achtergrondtaken worden vooraf beëindigd. Als er nog meer dozen worden opgezet, blijven de gezamenlijk vereiste gegevens over.

Persoonlijk gemaakte dashboard configuraties en handleiding YAMLHulpbronnen worden niet automatisch gewijzigd. Buitenlandse beelden en middelen worden bewaard.

**Vragen en fouten:** [GitHubOpening - Onderwerp](https://github.com/mirkohd1999/TeddyCloud-Home-Assistant-Integration/issues)Home Assistant, TeddyCloud- en integratieversie en relevante foutmeldingen. Publiceer geen wachtwoorden of tokens.

<a name="rechtliche-hinweise--disclaimer"></a>

## Juridische kennisgeving / disclaimer

Dit project is een onafhankelijke, onofficiële open source integratie voor Home Assistant en TeddyCloud.

Er is geen zakelijke connectie met tonies GmbH of andere betrokken rechthebbenden. Het project is geen officieel product van tonies of TeddyCloud.

Alle merken, productnamen, afbeeldingen en luistermonsters behoren tot hun respectieve rechthebbenden.

De integratie dient om te beheren en visualiseren Tonieboxen en TonieVerzamelingen. Het is niet bedoeld om kopieerbeschermingsmaatregelen te omzeilen of auteursrechtelijke inhoud te verspreiden.

De GPL-2.0-onlyDe licentie van dit project strekt zich niet uit tot buitenlandse merken, afbeeldingen, audiobestanden of catalogusgegevens.

Ouder, oorspronkelijk onder MIT gepubliceerde versies van het project zijn mirkohd1999 bovendien hieronder GPL-2.0-only mits de nodige rechten beschikbaar zijn. De reeds toegekende MIT-Rechts blijven; Voor deze oudere versies kan de betreffende licentie worden geselecteerd. Inhoud van derden en de licentievoorwaarden blijven ongewijzigd. Details worden gegeven in de [Kennisgevingen van vergunningen](NOTICE).

Rechtenhouders kunnen vragen of klachten stellen over de contactmogelijkheden van mijn GitHubContact profiel voor mij.

**Auteursrecht:** © 2026 [mirkohd1999](https://github.com/mirkohd1999)

**Vergunning:** [Alleen GNU General Public License v2.0GPL-2.0-only)](LICENSE) · [Kennisgevingen van vergunningen](NOTICE) · **Downloads:** [Huidige publikatie](https://github.com/mirkohd1999/TeddyCloud-Home-Assistant-Integration/releases/latest)

