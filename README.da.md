<!-- source-sha256: 46588dd24a43a955858ea3ca1805d0a96f52c5d80d6ec9574a0113b81c01fa4d; generator-sha256: 5f37c7a5e53b40c968f838edda43430415023d1926dc92e96269d70211b892be -->
<!-- readme-languages:start -->
[Deutsch](README.md) · [English](README.en.md) · [Français](README.fr.md) · [Español](README.es.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Português](README.pt.md) · [Čeština](README.cs.md) · [Dansk](README.da.md) · [Svenska](README.sv.md) · [Norsk](README.nb.md) · [Suomi](README.fi.md) · [Türkçe](README.tr.md)
<!-- readme-languages:end -->

> Machine translation. [Original German README](README.md).

# 🧸 TeddyCloud Home Assistant Integration

**din Tonieboxen og Deres TonieIndsamling direkte i Home Assistant.**

Vis afspilningsstatus, tegnbilleder og køretider, administrér volumengrænser, og LED-Lysstyrke og design dit instrumentbræt med matchende kort.

[![Aktuelle Version](https://img.shields.io/github/v/release/mirkohd1999/TeddyCloud-Home-Assistant-Integration?label=Version)](https://github.com/mirkohd1999/TeddyCloud-Home-Assistant-Integration/releases/latest)
[![Lizenz: GPL-2.0-only](https://img.shields.io/badge/Lizenz-GPL--2.0--only-blue)](LICENSE)
[![Downloads gesamt](https://img.shields.io/github/downloads/mirkohd1999/TeddyCloud-Home-Assistant-Integration/total?label=Downloads%20gesamt)](https://github.com/mirkohd1999/TeddyCloud-Home-Assistant-Integration/releases)
[![Downloads aktuelle Version](https://img.shields.io/github/downloads/mirkohd1999/TeddyCloud-Home-Assistant-Integration/latest/total?label=Downloads%20aktuell)](https://github.com/mirkohd1999/TeddyCloud-Home-Assistant-Integration/releases/latest)
![Sprachen](https://img.shields.io/badge/Sprachen-14-blue)

[![Open HACS Repository on My Home Assistant](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=mirkohd1999&repository=TeddyCloud-Home-Assistant-Integration&category=integration)

<a name="inhalt"></a>

## Indhold

- [Funktioner](#funktionen)
- [Installation](#installation)
- [Dashboard](#dashboard)
- [Lys](#licht)
- [Self-design](#selbst-gestalten)
- [Tonie- Bibliotek](#tonie-bibliothek)
- [MQTT og øreknapper](#mqtt-und-ohrtasten)
- [Billeder og varighed](#bilder-und-laufzeit)
- [Fejlkorrektion](#fehlerbehebung)
- [Opdateringer og support](#updates-und-support)
- [Juridisk meddelelse / ansvarsfraskrivelse](#rechtliche-hinweise--disclaimer)

<a name="funktionen"></a>

## Funktioner

| Område | Muligheder |
| --- | --- |
| Tonieboxen | Automatisk over MQTT Genkender eller tilføje manuelt; Håndtering af flere kasser |
| Reproduktion | Vis titel, figur billede, afspilningsstatus og estimeret runtime |
| Offline status | Genkender manglende kasse aktivitet og overveje aktuelle radio spil baseret på deres køretid |
| Mængde | Læs nuværende volumen og sæt højttaler og hovedtelefon grænser |
| LED | Lysstyrke slukket, dæmpet eller på steder |
| Lys | Lys tændt / slukket og dæmpet i instrumentbrættet; valgfrit TonieFarve og anvendt sensor følge |
| Status | Vis ladestationens status og øreknappens begivenheder |
| Dashboard | Otte skabeloner, live preview og frit designerbare byggesten |
| Bibliotek | Tonies automatisk indsamle, søge, sortere og administrere sammen |
| Lytteprøver | Start og stop tilgængelige lytteprøver direkte i instrumentbrættet |
| Sprog | Vis instrumentbrætkort automatisk på 14 sprog |

**Grænseværdier:** Spil / Pause og det aktuelle volumen af Toniebox kan ikke fjernstyres. En pålidelig batteriprocent og en rigtig afspilningsposition er ikke tilgængelig. De angivne fremskridt er anslået. En rapporteret ladestationsstatus bekræfter ikke en aktiv ladeproces. volumengrænser, og LED-Indstillinger kan kun gøres næste *Frisk kontrol* i Toniebox blive effektive.

## Installation

<a name="voraussetzungen"></a>

### Betingelser

- Home Assistant Med møbleret [MQTTIntegration](https://www.home-assistant.io/integrations/mqtt/)
- 1 [TeddyCloudServere](https://github.com/toniebox-reverse-engineering/teddycloud)som TonieboxData om MQTTBroker sender
- [HACS](https://www.hacs.xyz/) Til den anbefalede installation
- Internetadgang, hvis billeder, køretider og lytteprøver skal indlæses fra onlinekataloget

Integrationen bruger de eksisterende MQTT-tilslutning af Home Assistant. Yderligere MQTT-Adgangsdata er ikke påkrævet. Hun vil være som **Integration** installeret, ikke som en add-on.

<a name="direkt-über-hacs"></a>

### Direkte over HACS

1. Klik på **Åbn HACS Tilbageholdelsestid**- Knap på toppen eller åben HACS og søge efter **TeddyCloud Home Assistant Integration**.
2. Åbn hittet og download den seneste publicerede version.
3. **Take-off Home Assistant ny.**
4. Åbning **Opsætning → Enheder og tjenester → Tilføj integration**.
5. Søg efter **TeddyCloud Home Assistant Integration**.
6. Vælg **Søg automatisk** eller **Tilføj manuelt** og sæt box navn og box farve.

Skift Toniebox til automatisk søgning eller opsætning af et tal. Uden MQTTEn lydboks kan ikke detekteres pålideligt. Alternativt kan du indtaste feltet ID manuelt.

<a name="alternative-benutzerdefiniertes-repository"></a>

### Alternativ: Brugervalgt arkiv

Hvis integrationen i HACS-Søg vises ikke:

1. Åbning **HACS → → Brugerdefinerede datalagre**.
2. Indtast denne adresse:

   ```text
   https://github.com/mirkohd1999/TeddyCloud-Home-Assistant-Integration
   ```

3. Vælg type **Integration** Tilføj lageret.
4. Søg i HACS efter **TeddyCloud Home Assistant Integration** Download den seneste publicerede version.
5. Take-off Home Assistant Genopretning og genoprettelse af integrationen **Indstillinger → Enheder og tjenester** en.

<a name="manuell-ohne-hacs"></a>

### Manuel uden HACS

1. Indlæs kildekoden for [Løbende publikation](https://github.com/mirkohd1999/TeddyCloud-Home-Assistant-Integration/releases/latest) ned.
2. Kopier `custom_components/teddycloud_homeassistant` efter `/config/custom_components/`.
3. Take-off Home Assistant Ombygning og integration **Indstillinger → Enheder og tjenester** Desuden.

## Dashboard

Integrationen automatisk integrerer deres kort ressource i opbevaring dashboards, når det er muligt.

1. Åbn et instrumentbræt og vælg **Redigér → Tilføj kort**.
2. Vælg **TeddyCloud Home Assistant Integration**.
3. Vælg Toniebox og indsendelse. Med blot ét matchende felt vælges det normalt automatisk.
4. Tjek forhåndsvisningen og gem kortet.

| Indgivelse | Indhold |
| --- | --- |
| **Alt** | Spiller og TonieboxIndstillinger |
| **Musik** | TonieBillede og titel |
| **Kompakt** | Rumbesparende bånd |
| **Stort billede** | Billede, titel og varighed |
| **Fliser** | Billede, titel og status som fliser |
| **Status** | Afspilning, opladning station, volumen og øre knapper |
| **Afvikling** | højttaler grænse, hovedtelefon grænse og LED |
| **Self-design** | Egen byggesten, orden og bredder |

<a name="einblicke"></a>

### Visninger

| Musik | Self-design | Afvikling |
| :---: | :---: | :---: |
| <img src="docs/images/dashboard-player.png" alt="Musikansicht mit Toniebox und Wiedergabestatus" width="280"> | <img src="docs/images/dashboard-custom.png" alt="Eigene Zusammenstellung mit Bild, Titel und Laufzeit" width="280"> | <img src="docs/images/dashboard-settings.png" alt="Lautsprecherlimit, Kopfhörerlimit und LED-Helligkeit" width="280"> |

Visning navn, kasse farve, billede display og en manuel enhed ID kan findes i korteditoren under **Yderligere indstillinger (valgfri)**.

Spillerkortet der TonieBibliotek og kort redaktører følger sproget i Home Assistant brugerprofil. Der ydes støtte til tysk, engelsk, fransk, spansk, italiensk, nederlandsk, polsk, portugisisk, tjekkisk, dansk, svensk, norsk (Bokmål), finsk og tyrkisk. Et ikke-understøttet sprog bruger engelsk. Radio play titler, tegnnavne og endda tildelte box navne er ikke oversat.

<a name="licht"></a>

## Lys

1. Åbning **Opsætning → Enheder og tjenester → TeddyCloud Home Assistant Integration → Konfiguration**.
2. Vælg under **Lys** En eller flere eksisterende hjem assistent lamper og gemme dem.
3. Åbn dit instrumentbræt og vælg **Redigering → Tilføjelse af kort → TeddyCloud Lys**.
4. Vælg den tilknyttede Toniebox Væk. Det separate lyskort tilbyder tænd / sluk-knap, lysstyrkeregulering og kontakten til TonieAutomatisk belysning.

Lyset kontrol er udelukkende på dette eget kort. EU TonieboxKort indeholder ikke lys kontrol. Dæmperen styrer kun lamper med lysstyrkefunktion; ved 0% slukkes de.

Automaten er ude i starten. Aktiver dem med **Automatisk tænding**; deres tilstand opretholdes efter genstart. Den bruger de eksisterende sensorer **Tonie Udstedt** og **TonieFarve**: En overlejret figur tænder lyset. Ved fjernelse eller udløb af den anslåede spilletid slukker lyset. Dette gælder også, så snart feltet er rapporteret som offline; Normal offline forsinkelse forbliver.

Det eksisterende TonieFarve sensor foretrækker en klart farvet punkt af figuren. Single-farve billede baggrunde på billedet kant er maskeret ud i denne lys farve anerkendelse. Benjamin bruger for eksempel en farve af sit tøj i stedet for at afbilde grå som en hvid lampe lys. Kortet viser den brugte lysfarve og den automatiske status. I figurer uden farvede overflader, kan lysfarven stadig være neutral.

EU TonieFarvesensor og dens attribut `rgb_color` give den samme forbedrede farve, som lyset også bruger. Der kræves ingen anden sensor. Under farveændringer opretholdes lygtens lysstyrke.

Uden gyldig figur farve, er den tidligere lys farve bevaret. Lygter uden farvefunktion kan stadig tændes / slukkes og, hvis understøttet, dæmpes. Manuel belysning virker også, når rapporteret offline Toniebox. Kontrol med automatisk slukning Tonie- Skift ikke lyset.

<a name="selbst-gestalten"></a>

## Self-design

Vælg i korteditoren **Self-design**. Aktiver de ønskede byggesten og sortere dem med **↑ / ↓**.

Tilgængeligt billede /Toniebox, titel og kasse navn, afspilningsstatus, opladning station, runtime / fremskridt, aktuelle volumen, højttaler grænse, hovedtelefon grænse, LED- Lysstyrke og øreknapper.

For forskellige bredder:

1. Vælg under **Arrangement** Tilvalget **Fliser**.
2. Indtast det samlede antal **Kolonner** 1, 2 eller 3.
3. Vælg for hvert aktivt modul **Kolonne 1**, **2 kolonner** eller **Fuld bredde**.
4. Tjek forhåndsvisningen og gem kortet.

På smalle skærme arrangeres brikkerne automatisk indbyrdes.

<details>
<summary>Valgfrit YAMLEksempel</summary>

Den visuelle editor opretter konfigurationen automatisk. For en manuel anordning:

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

Erstat eksempelenheden med dit faktiske ID under **Opsætning → Enheder & Tjenester → Enheder**. Yderligere modul identifikatorer er `progress`, `volume`, `speaker`, `headphone` og `ears`.

</details>

<a name="tonie-bibliothek"></a>

## Tonie- Bibliotek

**din Tonies - automatisk opsamlet og klart anbragt ét sted.**

![Tonie-Bibliothek mit Figuren, Hörproben-Buttons und farbiger Markierung der zuletzt gehörten Figur](docs/images/tonie-bibliothek.png?v=3e78dd449471)

Biblioteket er sit eget instrumentbræt kort. Lagret Tonies være synlig, også hvis Toniebox er tændt.

<a name="einrichten"></a>

### Opsætning

A Dashboard Administrator Åbner **Redigér → Tilføj kort**, vælg **TeddyCloud Tonie- Bibliotek** Og gem kortet.

For et manuelt kort:

```yaml
type: custom:teddycloud-tonie-library-card
```

<a name="sammeln-und-verwalten"></a>

### Indsamling og forvaltning

- **Automatisk indsamling:** Når en ny lyd-id fra en Toniebox Det vil blive modtaget, Tonie opbevares.
- **Skjul systemlyde:** Anerkendt start jingles og systemmeddelelser ikke vises i samlingen.
- **Sortering:** Ofte hørt Tonies over. Nummeret er baseret på nye detektioner eller lister.
- **Søg:** Søgefeltet filtrerer den fælles samling efter titel.
- **Forarbejdning:** Administratorer kan tilpasse titlen, runtime, og billede. Billedadresser og JPG-, PNG- og WebP- Uploader op til 2 MB.
- **Tilføj manuelt:** Administratorer kan Tonies Tilføj et lyd- ID.
- **Slet:** Registrerede brugere kan fjerne indgange efter bekræftelse.

Lyd- ID 'et vises ikke på brikkerne. Administratorer finde dem, når redigering under **Tekniske detaljer**. Når tilføjet manuelt, er det et obligatorisk felt.

<a name="hörproben-direkt-im-dashboard"></a>

### Lytter prøver direkte i instrumentbrættet

I Tonies Udseende med tilgængelig øreprøve **Lytteprøve** lige ved siden af de andre handlinger af flise. Ved start ændres knappen **■ Stop**. Lytteprøven spilles på den enhed, hvor instrumentbrættet er åbent. Der er ingen ekstra spiller, statuslinje, tid eller afspilning menu. Når du starter en anden lytteprøve eller forlader instrumentbrættet, slutter den aktuelle afspilning. Ingen ekstern hjemmeside vil blive åbnet.

Den eneste kilde er [tonies- json katalog](https://github.com/toniebox-reverse-engineering/tonies-json). Audio-ID bestemmer lytteprøven og dermed indholdet version og sprog. Uden et klart katalog hit og gemt lytte prøve link, ingen knap vises.

Kataloget ajourføres regelmæssigt. med **Opdatering af hørelsesprøver** Sammenligningen af den eksisterende samling kan desuden startes manuelt. Integrationen gemmer kun forbindelsen til lytteprøven. Lydfiler downloades hverken Home Assistant eller TeddyCloud opbevares. Browseren indlæser kun prøven direkte via HTTPS, når du spiller.

Lytteprøver er tilgængelige for administratorer og normale logged- i brugere. Du vil ikke være på Toniebox spillet tilbage og ændre hverken hyppigheden eller mærkningen af den sidste hørt tal.

<a name="häufigkeit-letzte-figur-und-doppelte-einträge"></a>

### Hyppighed, sidste tal og duplikerede indgange

De hyppigst anerkendte Tonies over. Midlertidig opbevaring MQTTMeddelelser øger ikke måleren.

Den sidste kendte Tonie Hvert felt modtager en ramme i den indstillede felt farve. Flere kasser bruger det samme Tonie Endelig vises flere farveringe. Systemlyde erstatter ikke en rigtig figur.

Audio-id 'er, at kataloget entydigt tildeler det samme indhold præsenteres som et kort. Tællere kombineres, og deres egne data foretrækkes. Samme titler alene er ikke nok til at bringe sammen, så forskellige episoder forbliver adskilt.

<a name="bibliothek-sichern-und-wiederherstellen"></a>

### Gem og gendan biblioteket

Administratorer kan findes i bunden af biblioteket kort **Gem og gendan biblioteket**.

- **Download sikkerhed** Opretter en ZIP-fil med tegn, egne titler, runtimes, farver, bekræftede lyd-ID opgaver, tællere, og gemte tegn billeder. Eksterne billedadresser og hørprøver forbliver links; lydfiler gemmes ikke. Box-id 'er og aktuelle afspilningstilstande overføres ikke.
- **Import af sikkerhed** Kontrollerer filen og viser først antallet af nye og eksisterende indgange, billeder og konflikter. Indtil da vil biblioteket ikke blive ændret.
- **Anvend import nu** Som standard, det tilføjer nye poster og manglende oplysninger. Eksisterende egne data lagres. Erstatningen skal være: **Eksisterende oplysninger tilsidesætter eksplicit med backup** være aktiveret. Anerkendelsestællere tilføjes ikke ved gentagen import.

Forhåndsvisningen er gyldig i ti minutter og er bundet til administratorsessionen og den markerede biblioteksstatus. For mellemliggende ændringer bedes De **Tjek igen** Afstemning. Højst 32 MB ZIP, 64 MB udpakkede data og 5.000 indgange er understøttet. Gemte billeder overføres til den private billedhukommelse, når de importeres. ZIP-format er en bærbar bibliotek backup og supplerer Home Assistant komplette system backup.

<a name="berechtigungen"></a>

### Bedømmelser

| Handling | Administratorer | Normale registrerede brugere |
| --- | :---: | :---: |
| Vis og søg samling | ✓ | ✓ |
| Spil lytteprøver i instrumentbrættet | ✓ | ✓ |
| Tonies Slet | ✓ | ✓ |
| Tonies Tilføj manuelt | ✓ | — |
| Eksport- og importbibliotek | ✓ | — |
| Redigér titel, runtime og billeder | ✓ | — |

Alle registrerede brugere ser den samme fælles samling. Ændringer gælder for hele hjemmet assistent system. processorrettigheder kontrolleres på serversiden; anonyme brugere har ingen adgang.

Indsamlingen stammer fra de modtagne anerkendelsesdata. En komplet tidligere brugshistorik for Toniebox kan ikke læses ind senere. Du kan indstille manglende tal igen eller manuelt tilføje dem som administrator. Egen information overskrives ikke af katalogdata.

<a name="mqtt-und-ohrtasten"></a>

## MQTT og øreknapper

EU Toniebox rapportere deres data om: TeddyCloud og MQTT- Broker til Home AssistantEmnerne følger denne ordning:

```text
<MQTT-Präfix>/box/<Box-ID>/<Feld>
```

Eksempel: `teddyCloud/box/DEINE_BOX_ID/Playback`Præfikset detekteres under søgningen eller indstilles manuelt; standarden er: `teddyCloud`.

Pro Box giver integration af en læsning medieafspiller, indstillinger for højttaler grænse, hovedtelefon grænse og LED samt sensorer til den aktuelle volumen og begge øreknapper klar. Navn og farve kan bruges under **Opsætning → Enheder og tjenester → TeddyCloud Home Assistant Integration → Konfiguration** Forandring.

| Øreknap | MQTTFelt |
| --- | --- |
| Store øre | `VolUp` |
| Lille øre | `VolDown` |

Øreknappens sensorer ændres kort efter en detekteret aktivering `pressed` og efter et sekund `released`. Gemte gemte breve udløser ikke et tastetryk. Displayet bruger ikke tællere eller tidsstempler. Sensorerne indberetter operationen på kassen. Deres nuværende volumen kan ikke fjernstyres.

<a name="bilder-und-laufzeit"></a>

## Billeder og varighed

Integrationen søger efter billeder, køretider og lytteprøver i lyd- ID [ToniesKatalog](https://github.com/toniebox-reverse-engineering/tonies-json). Hvis et klart hit mangler, et erstatningsbillede eller **Varighed ukendt**. Administratorer kan supplere oplysningerne i biblioteket.

<a name="geschützte-bildspeicherung"></a>

### Beskyttet billedlagring

Figur billeder og egne bibliotek uploads er under `/config/.storage/teddycloud_homeassistant/images/` og er ikke offentligt `/local/` givet. Integrationen leverer dem via et godkendt hjem assistent endpoint. Dashboardkortene bruger kortlivede underskrevne billedadresser og fornyer dem automatisk.

Billedsøgningen efter MQTT og statusindikatorer fungerer med et hukommelsesindeks. File adgang køre i Home Assistant executor, så langsomme lagringsmedier ikke blokere Home Assistant begivenhed loop.

Bevidst gemt eksterne billedadresser og egne `/local/`Filer uden for integrationsmapper forbliver under din kontrol og vil ikke blive ændret.

Hvis TeddyCloud utilgængelige billedadresser såsom `http://localhost/...` Rapport, tjek integrationsmulighederne **TeddyCloudAdresse til omslag**.

<a name="fehlerbehebung"></a>

## Fejlkorrektion

<a name="verbindung-prüfen-und-diagnose-herunterladen"></a>

### Tjek forbindelse og download diagnose

Åbning **Opsætning → Enheder og tjenester → TeddyCloud → Indstil → Tjek forbindelse**Testen viser den aktuelle MQTT- Forbindelse tilstand, friske boks meddelelser, katalog status og tilgængeligheden af den gemte figur billede separat. En soveboks behandles ikke som en mæglerfejl. Eksterne billedadresser markeres som ukontrollerede og downloades ikke på forsøgsbasis.

Til fejlfinding også **Download en diagnose** er tilgængelig i menuen i integreringsposten. Diagnosen omfatter versionsnumre, tekniske statusværdier og biblioteksstørrelser. Det indeholder ikke boxnavne, lyd-id 'er, radioafspilningstitler, serveradresser, MQTT-Emner, adgangsdata eller underskrevne billedadresser.

De normale indstillinger kan findes under **Indstilling → Toniebox og indstille lyset**.

<a name="erkennung-beim-figurenwechsel"></a>

### Anerkendelse af ændringer i tallene

Title og billede meddelelser indsamles kort, så ankommer til forskellige hastigheder MQTTMeddelelser behandles sammen. Under vægttab, er den aktuelle opgave tømt; Lagrede tegn forbliver i biblioteket. egne titler og klare kataloghits har prioritet. Uklar eller selvmodsigende MQTTMeddelelser overskriver ikke kendte opgaver.

Hvis et lyd- ID ikke er entydigt anerkendt, kan det vises midlertidigt uden en titel eller billede. Samme titler alene fører ikke til sammenfletning eller sletning af indgange.

### Toniebox offline

Offline anerkendelse bruger TeddyCloud Dato **Lastlakes**. Gentagne beskeder med samme gamle tid ikke holde boksen online. Hvis der mangler en gyldig LastSet værdi, serverer receptionen frisk MQTT- Anmeldelser som erstatning.

Under en nyligt anerkendt afspilning start, boksen forbliver med en kendt Tonie- Varighed indtil **estimeret ende plus 2 minutters buffer** online. Gentagne "spil" -meddelelser genstarter ikke denne periode. Under fjernelse af figuren eller under en stopmeddelelse slutter køretidsbeskyttelsen.

Den normale ventetid er **5 minutter** og kan placeres pr. kasse under **Opsætning → Enheder og tjenester → TeddyCloud Home Assistant Integration → Indstil → Offline efter manglende box aktivitet** om **1 til 120 minutter** Ansættelse. Så viser kortet **Toniebox offline**. Den valgte feltfarve gemmes i offline-visningen.

Displayet er et skøn. Hvis feltet er slukket under et radiospil, kan det vises som online indtil den anslåede ende. Uden en kendt term, gælder kun den fastsatte aktivitetsperiode.

<a name="toniebox-wird-nicht-gefunden"></a>

### Toniebox er ikke fundet

Tænd for boksen eller sæt en figur op. Tjek det: MQTT- Beskeder ankommer under det relevante præfiks og det korrekte felt ID. Om nødvendigt kan du tilføje feltet ID manuelt.

<a name="karte-fehlt-oder-wird-nicht-geladen"></a>

### Kort mangler eller ikke indlæst

Take-off Home Assistant Genindlæs efter installation og genindlæs instrumentbrættet. Med lagerdashboards administrerer integrationen automatisk sin kortressource. I YAMLAdministrerede ressourcer skal manuelt indtaste JavaScript- modulets adresse, som integrationen giver.

For biblioteket er korttypen `custom:teddycloud-tonie-library-card`, for hvilke Toniebox `custom:teddycloud-homeassistant-card`.

<a name="bibliothek-bleibt-leer"></a>

### Bibliotek forbliver tomt

Placer en figur på en slået til Toniebox. Test i **Udvikler værktøjer → Betingelser**om mediespilleren enhed er en `content_audio_id` modtager. Uden anerkendelsesdata kan integrationen ikke Tonie automatisk record.

<a name="bild-titel-oder-laufzeit-fehlen"></a>

### Billede, titel eller varighed mangler

Tjek mediespillerens attributter `content_audio_id`, `catalog_status`, `catalog_match`, `cover_url`, `media_duration` og `duration_source`. Yderligere oplysninger findes på: **Opsætning → System → Protokoller**. "Sæt tilstand" erstatter ikke modtaget MQTTdata.

<a name="einstellungen-werden-nicht-sofort-übernommen"></a>

### Indstillinger er ikke umiddelbart vedtaget

Kontrollørerne ændrer volumengrænser og LED- Lysstyrke. Kommandoer kan kun gives i det næste *Frisk kontrol* blive effektive. Den feedback fra boksen bekræfter ændringen.

<a name="updates-und-support"></a>

## Opdateringer og support

**Opdatering:** Installer den tilbudte version via HACS, start Home Assistant Genindlæs instrumentbrættet på de anvendte enheder.

**Fjern fuldstændigt:** Som administrator skal TeddyCloud- Integration under **Indstillinger → Enheder og tjenester** Derefter afinstallere dem i HACS. Når du fjerner den sidste konfigurerede boks, biblioteket, egne titler, uploads, figur arkiv, integration metadata, og automatisk forvaltes TeddyCloud- Kortressourcer slettet. Løbende baggrundsopgaver afsluttes på forhånd. Hvis der oprettes yderligere kasser, forbliver de data, der kræves i fællesskab.

Personligt oprettede instrumentbrætkonfigurationer og manual YAMLRessourcer ændres ikke automatisk. Udenlandske billeder og ressourcer bevares.

**Spørgsmål og fejl:** [GitHubÅbning - udgave](https://github.com/mirkohd1999/TeddyCloud-Home-Assistant-Integration/issues)Please Home Assistant, TeddyCloud- og integration version samt relevante fejlmeddelelser. Udgiv ikke adgangskoder eller tokens.

<a name="rechtliche-hinweise--disclaimer"></a>

## Juridisk meddelelse / ansvarsfraskrivelse

Dette projekt er en uafhængig, uofficiel open source integration for Home Assistant og TeddyCloud.

Der er ingen forretningsforbindelse til Tonies GmbH eller andre involverede rettighedshavere. Projektet er ikke et officielt produkt af tonier eller TeddyCloud.

Alle mærker, produktnavne, billedbilleder og lytteprøver tilhører deres respektive rettighedshavere.

Integrationen tjener til styring og visualisering af Tonieboxen og TonieSamlinger. Formålet er ikke at omgå kopibeskyttelsesforanstaltningerne eller at distribuere ophavsretligt beskyttet indhold.

EU GPL-2.0-onlyLicens til dette projekt omfatter ikke udenlandske mærker, billeder, lydfiler eller katalogdata.

Ældre, oprindeligt under MIT publicerede versioner af projektet er mirkohd1999 yderligere nedenfor GPL-2.0-only forudsat at de nødvendige rettigheder er til rådighed. De allerede bevilgede MIT- Rettigheder tilbage; For disse ældre versioner, kan den respektive licens vælges. Third-part indhold og dets licensbetingelser forbliver upåvirket. Nærmere oplysninger findes i [Licensmeddelelser](NOTICE).

Rettigheder indehavere kan stille spørgsmål eller klager over kontaktmulighederne i min GitHubKontakt profiler til mig.

**Ophavsret:** © 2026 [mirkohd1999](https://github.com/mirkohd1999)

**Licens:** [GNU General Public License v2.0 kunGPL-2.0-only)](LICENSE) · [Licensmeddelelser](NOTICE) · **Downloads:** [Løbende publikation](https://github.com/mirkohd1999/TeddyCloud-Home-Assistant-Integration/releases/latest)

