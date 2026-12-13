<!-- source-sha256: c79fd779113236affd11ff5add07c6698944832d840e54b2c079a46cf8866e1f; generator-sha256: f09f1186c228b86dce177b41a9cb5f90b277ebb0c4857002a32fbdca4b55fe77 -->
<!-- readme-languages:start -->
[Deutsch](README.md) · [English](README.en.md) · [Français](README.fr.md) · [Español](README.es.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Português](README.pt.md) · [Čeština](README.cs.md) · [Dansk](README.da.md) · [Svenska](README.sv.md) · [Norsk](README.nb.md) · [Suomi](README.fi.md) · [Türkçe](README.tr.md)
<!-- readme-languages:end -->

> Machine translation. [Original German README](README.md).

# 🧸 TeddyCloud Home Assistant Integration

**Din Tonieboxen og Deres TonieIndsamling direkte i Home Assistant.**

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
- [Self- form](#selbst-gestalten)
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
| Tonieboxen | Automatisk over MQTT Genkend eller tilføj manuelt; Håndtering af flere felter |
| Reproduktion | Vis titel, figur billede, afspilningsstatus og estimeret runtime |
| Offline-status | Genkender manglende boks aktivitet og overveje aktuelle radio spil baseret på deres køretid |
| Mængde | Læs nuværende volumen og sæt højttaler og hovedtelefon grænser |
| LED | Lysstyrke tændt, dæmpet eller på steder |
| Lys | Aktivere og dæmpe lygter i instrumentbrættet; valgfrit TonieFarve og anvendt sensor følge |
| Status | Vis ladestationens status og ørenøglebegivenheder |
| Dashboard | Otte skabeloner, live preview og frit designerbare byggesten |
| Bibliotek | Tonies automatisk indsamle, søge, sortere og administrere sammen |
| Lytteprøver | Start og stop tilgængelige lytteprøver direkte i instrumentbrættet |
| Sprog | Vis instrumentbrætkort automatisk på 14 sprog |

**Grænseværdier:** Spil / Pause og det aktuelle volumen af Toniebox kan ikke fjernstyres. En pålidelig batteriprocent og en rigtig afspilningsposition er ikke tilgængelig. De angivne fremskridt anslås. En rapporteret ladestationsstatus bekræfter ikke en aktiv ladeproces. volumengrænser, og LED-Indstillinger kan kun gøres næste *Frihedskontrol* i Toniebox blive effektiv.

## Installation

> **Note til: Home Assistant:** Siden version **2026.11** er: HACS som [Markedsplads (Markedsplads)](https://www.home-assistant.io/integrations/marketplace/) direkte i Home Assistant integreret. Du vil finde ham under **Opsætning → Marketplace**. Til og med version 2026.10 gælder de tidligere versioner HACS- Instruktioner. Allerede over HACS Installerede udvidelser vedtages automatisk, når der skiftes. Den HACS- Button over virker stadig.

<a name="voraussetzungen"></a>

### Betingelser

- Home Assistant Med møbleret [MQTTIntegration](https://www.home-assistant.io/integrations/mqtt/)
- En [TeddyCloudServere](https://github.com/toniebox-reverse-engineering/teddycloud), som TonieboxData om MQTTBroker sender
- [Markedet](https://www.home-assistant.io/integrations/marketplace/) af Home Assistant 2026.11 eller [HACS](https://www.hacs.xyz/) til ældre hjemmeassisterende versioner til den anbefalede installation
- Internetadgang, hvis billeder, køretider og lytteprøver skal indlæses fra onlinekataloget

Integrationen bruger de eksisterende MQTT-tilslutning af Home Assistant. Yderligere MQTT-Adgangsdata er ikke påkrævet. Hun vil være som **Integration** installeret, ikke som en add-on.

<a name="direkt-über-den-marktplatz-ab-home-assistant-202611"></a>

### Direkte via markedspladsen (off) Home Assistant 2026.11)

1. Åbning **Opsætning → Marketplace** Eller bruge det til at bruge det. HACS- Button over.
2. Søg efter **TeddyCloud Home Assistant Integration**Åbn hittet og vælg **Installation**.
3. Følg opsætningsdialogen. Vælg **Søg automatisk** eller **Tilføj manuelt** og sæt kasse navn og box farve. Hvis der ikke vises opsætningsdialog, åbnes **Opsætning → Enheder og tjenester → Tilføj integration**. Take-off Home Assistant nye om nødvendigt.

<a name="direkt-über-hacs-bis-home-assistant-202610"></a>

### Direkte over HACS (i alt) Home Assistant 2026.10)

1. Klik på **Åbn HACS Repositorier**- Knap på toppen eller åben HACS og søge efter **TeddyCloud Home Assistant Integration**.
2. Åbn hittet og download den seneste publicerede version.
3. **Take-off Home Assistant nyt.**
4. Åbning **Opsætning → Enheder og tjenester → Tilføj integration**.
5. Søg efter **TeddyCloud Home Assistant Integration**.
6. Vælg **Søg automatisk** eller **Tilføj manuelt** og sæt kasse navn og box farve.

Skift Toniebox til automatisk søgning eller opsætning af et tal. Uden MQTTEn lydboks kan ikke detekteres pålideligt. Alternativt kan du indtaste feltet ID manuelt.

<a name="alternative-benutzerdefiniertes-repository"></a>

### Alternativ: Brugervalgt arkiv

Hvis integrationen ikke vises i søgningen, tilføjes lageret manuelt.

**Fra Home Assistant 2026.11:** Åbning **Opsætning → Marketplace → Tilføjelse via link** (Engelsk: Tilføj fra link), giv nedenstående GitHub- Adresse og bekræftelse. Inviter dig selv når du ringer GitHub- Konto. Vælg om nødvendigt typen **Integration** Så installere indgangen.

**Op til Home Assistant 2026.10:**

1. Åbning **HACS → → Brugerdefinerede datalagre**.
2. Indtast denne adresse:

   ```text
   https://github.com/mirkohd1999/TeddyCloud-Home-Assistant-Integration
   ```

3. Vælg type **Integration** Tilføj lageret.
4. Søg i HACS efter **TeddyCloud Home Assistant Integration** Download den seneste publicerede version.
5. Take-off Home Assistant Genopretning og genetablering af integrationen **Opsætning → Enheder og tjenester** En.

<a name="manuell-ohne-marktplatz-oder-hacs"></a>

### Manuel uden markedsplads, eller HACS

1. Angrib tjenestemanden [Installationspakke `teddycloud_homeassistant.zip`](https://github.com/mirkohd1999/TeddyCloud-Home-Assistant-Integration/releases/latest/download/teddycloud_homeassistant.zip) Ned.
2. Pak indholdet af ZIP pakken ud umiddelbart efter `/config/custom_components/teddycloud_homeassistant/`. Opret mappen om nødvendigt. Filen `manifest.json` Skal være direkte i denne mappe.
3. Take-off Home Assistant Ombygning og integration **Opsætning → Enheder og tjenester** Desuden.

## Dashboard

Integrationen automatisk integrerer deres kort ressource i opbevaring dashboards når det er muligt.

1. Åbn et instrumentbræt og vælg **Redigér → Tilføj kort**.
2. Vælg **TeddyCloud Home Assistant Integration**.
3. Vælg Toniebox og indsendelse. Med blot ét matchende felt vælges det normalt automatisk.
4. Tjek forhåndsvisningen og gemme kortet.

| Indgivelse | Indhold |
| --- | --- |
| **Alt** | Spiller og TonieboxIndstillinger |
| **Musik** | TonieBillede og titel |
| **Kompakt** | Rumbesparende bånd |
| **Stort billede** | Billede, titel og varighed |
| **Fliser** | Billede, titel og status som fliser |
| **Status** | Afspilning, opladning station, volumen og øre knapper |
| **Afvikling** | højttaler grænse, hovedtelefon grænse og LED |
| **Self- form** | Egen byggesten, orden og bredder |

<a name="einblicke"></a>

### Visninger

| Musik | Self- form | Afvikling |
| :---: | :---: | :---: |
| <img src="docs/images/dashboard-player.png" alt="Musikansicht mit Toniebox und Wiedergabestatus" width="280"> | <img src="docs/images/dashboard-custom.png" alt="Eigene Zusammenstellung mit Bild, Titel und Laufzeit" width="280"> | <img src="docs/images/dashboard-settings.png" alt="Lautsprecherlimit, Kopfhörerlimit und LED-Helligkeit" width="280"> |

Visning navn, kasse farve, billede display og en manuel enhed ID kan findes i korteditoren under **Yderligere indstillinger (valgfrit)**.

Spillerkortet der TonieBibliotek og kort redaktører følger sproget i Home Assistant brugerprofil. Der ydes støtte til tysk, engelsk, fransk, spansk, italiensk, nederlandsk, polsk, portugisisk, tjekkisk, dansk, svensk, norsk, finsk og tyrkisk. Et ikke-understøttet sprog bruger engelsk. Radio play titler, tegnnavne og endda tildelt box navne er ikke oversat.

<a name="licht"></a>

## Lys

1. Åbning **Opsætning → Enheder & Tjenester → TeddyCloud Home Assistant Integration → Indstilling**.
2. Vælg under **Lys** En eller flere eksisterende hjem assistent lamper og gemme dem.
3. Åbn dit instrumentbræt og vælg **Redigering → Tilføjelse af kort → TeddyCloud Lys**.
4. Vælg det tilknyttede Toniebox Væk. Det separate lyskort tilbyder tænd / sluk-knap, lysstyrkeregulering og kontakten til TonieAutomatisk belysning.

Den lette kontrol er udelukkende på dette eget kort. Den TonieboxKort indeholder ikke lys kontrol. Dæmperen styrer kun lamper med lysstyrkefunktion; ved 0% slukkes de.

Automaten er ude i starten. Aktivere dem med **Automatisk tænding**; deres tilstand opretholdes efter genstart. Den bruger de eksisterende sensorer **Tonie Udstedt** og **TonieFarve**: En overlejret figur tænder lyset. Ved fjernelse eller udløb af den anslåede spilletid slukker lyset. Dette gælder også, så snart feltet er rapporteret som offline; Normal offline forsinkelse forbliver.

De eksisterende TonieFarve sensor foretrækker en klart farvet punkt af figuren. Single-farve billede baggrunde på billedet kant er maskeret ud i denne lys farve anerkendelse. For eksempel, Benjamin bruger en farve af hans tøj i stedet for at repræsentere grå som en hvid lampe lys. Kortet viser den brugte lysfarve og den automatiske status. I figurer uden farvede overflader, kan lysfarven stadig være neutral.

Den TonieFarvesensor og dens attribut `rgb_color` give den samme forbedrede farve, som lyset også bruger. Der kræves ingen anden sensor. I tilfælde af farveændringer opretholdes lygtens lysstyrke.

Uden en gyldig figur farve, den tidligere lys farve opretholdes. Lygter uden farvefunktion kan stadig tændes / slukkes og, hvis understøttet, dæmpes. Manuel belysning virker også, når rapporteret offline Toniebox. Kontrol med automatisk slukket Tonie- Skift ikke lyset.

<a name="selbst-gestalten"></a>

## Self- form

Vælg i korteditoren **Self- form**. Aktiver de ønskede byggesten og sortere dem med **↑ / ↓**.

Tilgængeligt billede /Toniebox, titel og kasse navn, afspilningsstatus, opladning station, runtime / fremskridt, aktuelle volumen, højttaler grænse, hovedtelefon grænse, LED- Lysstyrke og øreknapper.

For forskellige bredder:

1. Vælg under **Arrangement** Tilvalget **Fliser**.
2. Indtast det samlede antal **Kolonner** 1, 2 eller 3.
3. Vælg for hvert aktivt modul **Kolonne 1**, **2 kolonner** eller **Fuld bredde**.
4. Tjek forhåndsvisningen og gemme kortet.

På smalle skærme arrangeres brikkerne automatisk indbyrdes.

<details>
<summary>Valgfrit YAMLEksempel</summary>

Den visuelle editor opretter automatisk konfigurationen. For en manuel anordning:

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

Erstat eksempelenheden med dit faktiske ID under **Opsætning → Enheder & Tjenester → Enheder**Yderligere modulidentifikatorer er `progress`, `volume`, `speaker`, `headphone` og `ears`.

</details>

<a name="tonie-bibliothek"></a>

## Tonie- Bibliotek

**Din Tonies - automatisk opsamles og klargøres ét sted.**

![Tonie-Bibliothek mit Figuren, Hörproben-Buttons und farbiger Markierung der zuletzt gehörten Figur](docs/images/tonie-bibliothek.png?v=3e78dd449471)

Biblioteket er sit eget instrumentbræt kort. Lagret Tonies forbliver synlig, også hvis Toniebox er tændt.

<a name="einrichten"></a>

### Oprettelse

A Dashboard Administrator Åbner **Redigér → Tilføj kort**, vælg **TeddyCloud Tonie- Bibliotek** og gemme kortet.

For et manuelt kort:

```yaml
type: custom:teddycloud-tonie-library-card
```

<a name="sammeln-und-verwalten"></a>

### Indsamling og forvaltning

- **Automatisk indsamling:** Når en ny lyd-id fra en Toniebox Det vil blive modtaget, Tonie opbevares.
- **Skjul systemlyde:** Genkendte start jingles og systemmeddelelser ikke vises i samlingen.
- **Sortering:** Ofte hørt Tonies over. Nummeret er baseret på nye detektioner eller lister.
- **Søg:** Søgefeltet filtrerer den fælles samling efter titel.
- **Forarbejdning:** Administratorer kan tilpasse titlen, runtime, og billede. Støtte til billedadresser og JPG-, PNG- og WebP- Uploader op til 2 MB.
- **Tilføj manuelt:** Administratorer kan Tonies Tilføj et lyd- id.
- **Slet:** Registrerede brugere kan fjerne indgange efter bekræftelse.

Lyd- ID 'et vises ikke på brikkerne. Administratorer finde dem, når redigering under **Tekniske detaljer**Når det tilføjes manuelt, er det et obligatorisk felt.

<a name="hörproben-direkt-im-dashboard"></a>

### Lytter direkte til instrumentbrættet

I Tonies Udseende med tilgængelig øreprøve **Lytteprøve** lige ved siden af de andre handlinger af flise. Ved start ændres knappen **■ Stop**. Lytteprøven spilles på den enhed, hvor instrumentbrættet er åbent. Der er ingen ekstra spiller, statuslinje, tid eller afspilningsmenu. Når du starter en anden lytteprøve eller forlader instrumentbrættet, slutter den aktuelle afspilning. Ingen ekstern hjemmeside vil blive åbnet.

Den eneste kilde er [tonies- json katalog](https://github.com/toniebox-reverse-engineering/tonies-json). Audio-ID bestemmer lytteprøven og dermed indholdet version og sprog. Uden et klart katalog hit og gemt lytteprøve link, ingen knap vises.

Kataloget ajourføres regelmæssigt. Med **Opdatering af høreprøver** Sammenligningen af den eksisterende samling kan desuden startes manuelt. Integrationen gemmer kun forbindelsen til lytteprøven. Lydfiler er hverken downloadet eller i Home Assistant eller TeddyCloud opbevares. Browseren indlæser kun prøven direkte via HTTPS, når du spiller.

Lytteprøver er tilgængelige for administratorer og normal logged- i brugere. Du vil ikke være på Toniebox spillet tilbage og ændre hverken hyppigheden eller mærkningen af den sidste hørt tal.

<a name="häufigkeit-letzte-figur-und-doppelte-einträge"></a>

### Hyppighed, sidste tal og duplikater

Den hyppigst anerkendte Tonies over. Midlertidig opbevaring MQTTMeddelelser øger ikke måleren.

Den sidste kendte Tonie Hvert felt modtager en ramme i den indstillede felt farve. Flere kasser bruger det samme Tonie Endelig vises flere farveringe. Systemlyde erstatter ikke en rigtig figur.

Audio-id 'er, at kataloget entydigt tildeler det samme indhold præsenteres som et kort. Tællere kombineres, og deres egne data foretrækkes. Samme titler alene er ikke nok til at bringe sammen, så forskellige episoder forbliver adskilt.

<a name="bibliothek-sichern-und-wiederherstellen"></a>

### Gem og gendan biblioteket

Administratorer kan findes i bunden af biblioteket kort **Gem og gendan biblioteket**.

- **Download sikkerhed** Opretter en ZIP-fil med tegn, egne titler, runtimes, farver, bekræftede lyd-ID opgaver, tællere, og gemte tegn billeder. Eksterne billedadresser og hørprøver forbliver links; lydfiler gemmes ikke. Box-id 'er og aktuelle afspilningstilstande overføres ikke.
- **Import af sikkerhed** Markér filen og vis først antallet af nye og eksisterende indgange, billeder og konflikter. Indtil da vil biblioteket ikke blive ændret.
- **Anvend import nu** Som standard, det tilføjer nye poster og manglende oplysninger. Eksisterende egne oplysninger bevares. Erstatningen skal være: **Eksisterende oplysninger tilsidesætter eksplicit med backup** være aktiveret. Anerkendelsestællere tilføjes ikke ved gentagen import.

Forhåndsvisningen er gyldig i ti minutter og er bundet til administratorsessionen og den markerede biblioteksstatus. For mellemliggende ændringer bedes De **Tjek igen** Afstemning. Højst 32 MB ZIP, 64 MB udpakkede data og 5.000 indgange er understøttet. Gemte billeder overføres til den private billedhukommelse, når de importeres. ZIP format er en bærbar bibliotek backup og supplerer Home Assistant komplette system backup.

<a name="berechtigungen"></a>

### Ratings

| Handling | Administratorer | Normale registrerede brugere |
| --- | :---: | :---: |
| Vis og søg i samlingen | ✓ | ✓ |
| Spil lytteprøver i instrumentbrættet | ✓ | ✓ |
| Tonies Slet | ✓ | ✓ |
| Tonies Tilføj manuelt | ✓ | — |
| Eksport- og importbibliotek | ✓ | — |
| Redigér titel, runtime og billeder | ✓ | — |

Alle registrerede brugere ser den samme fælles samling. Ændringer gælder for hele hjemmet assistent system. behandlingsrettigheder kontrolleres på serversiden; anonyme brugere har ikke adgang.

Indsamlingen stammer fra de modtagne anerkendelsesdata. En komplet tidligere brugshistorik for Toniebox kan ikke læses ind senere. Du kan indstille manglende tal igen eller manuelt tilføje dem som en administrator. Egne oplysninger overskrives ikke af katalogdata.

<a name="mqtt-und-ohrtasten"></a>

## MQTT og øreknapper

Den Toniebox indberette deres data om: TeddyCloud og MQTT- Broker til Home AssistantEmnerne følger denne ordning:

```text
<MQTT-Präfix>/box/<Box-ID>/<Feld>
```

Eksempel: `teddyCloud/box/DEINE_BOX_ID/Playback`Præfikset detekteres under søgningen eller indstilles manuelt; standarden er: `teddyCloud`.

Pro Box giver integration af en læsning medieafspiller, indstillinger for højttaler grænse, hovedtelefon grænse og LED samt sensorer til den aktuelle volumen og begge øreknapper klar. Navn og farve kan bruges under **Opsætning → Enheder & Tjenester → TeddyCloud Home Assistant Integration → Indstilling** Forandring.

| Øreknap | MQTTFelt |
| --- | --- |
| Store øre | `VolUp` |
| Lille øre | `VolDown` |

Øreknappens sensorer ændres kort efter en detekteret aktivering `pressed` og efter et sekund `released`. Gemte gemte breve udløser ikke et tastetryk. Displayet bruger ikke tællere eller tidsstempler. Sensorerne rapporterer operationen på kassen. Deres nuværende volumen kan ikke fjernstyres.

<a name="bilder-und-laufzeit"></a>

## Billeder og varighed

Integrationen søger efter billeder, køretider og lytteprøver i lyd- ID [ToniesKatalog](https://github.com/toniebox-reverse-engineering/tonies-json). Hvis et klart hit mangler, et erstatningsbillede eller **Varighed ukendt**. Administratorer kan supplere oplysningerne i biblioteket.

<a name="geschützte-bildspeicherung"></a>

### Beskyttet billedlagring

Figur billeder og egne bibliotek uploads er under `/config/.storage/teddycloud_homeassistant/images/` og ikke er offentligt `/local/` givet. Integrationen leverer dem via et godkendt hjem assistent endpoint. Dashboardkortene bruger kortlivede underskrevne billedadresser og fornyer dem automatisk.

Billedsøgningen efter MQTT og statusindikatorer fungerer med et hukommelsesindeks. Filadgang køre i hjemmet assistent executor, så langsomme lagringsmedier ikke blokere hjem assistent begivenhed loop.

Bevidst gemt eksterne billedadresser og egne `/local/`Filer uden for integrationsmapper forbliver under din kontrol og vil ikke blive ændret.

Hvis TeddyCloud utilgængelige billedadresser såsom `http://localhost/...` Rapport, tjek integrationsmulighederne **TeddyCloudAdresse til omslag**.

<a name="fehlerbehebung"></a>

## Fejlkorrektion

<a name="verbindung-prüfen-und-diagnose-herunterladen"></a>

### Tjek forbindelse og download diagnose

Åbning **Opsætning → Enheder & Tjenester → TeddyCloud → Indstil → Check- forbindelse**Testen viser den aktuelle MQTT- Tilslutning tilstand, friske boks meddelelser, katalog status og tilgængeligheden af den gemte figur billede separat. En soveboks behandles ikke som en mæglerfejl. Eksterne billedadresser markeres som ukontrollerede og downloades ikke på forsøgsbasis.

Til fejlfinding også **Download en diagnose** tilgængelig i menuen i integreringsposten. Diagnosen omfatter versionsnumre, tekniske statusværdier og biblioteksstørrelser. Det indeholder ikke boksnavne, lyd-id 'er, radio-afspilningstitler, server-adresser, MQTT-Emner, adgangsdata eller underskrevne billedadresser.

De normale indstillinger kan findes under **Indstilling → Toniebox og indstille lyset**.

<a name="erkennung-beim-figurenwechsel"></a>

### Anerkendelse af ændringer i tallene

Title og billede meddelelser indsamles kort, så ankommer til forskellige hastigheder MQTTMeddelelser behandles sammen. Under vægttab, den aktuelle opgave er tømt; Lagrede tegn forbliver i biblioteket. Egen titel og klart katalog hits har prioritet. Uklar eller selvmodsigende MQTTMeddelelser overskriver ikke kendte opgaver.

Hvis et lyd- ID ikke er entydigt genkendt, kan det vises midlertidigt uden en titel eller et billede. Samme titler alene fører ikke til sammenfletning eller sletning af indgange.

### Toniebox offline

Offline anerkendelse bruger TeddyCloud Dato **Lastlakes**. Gentagne meddelelser med samme gamle tid ikke holde boksen online. Hvis der mangler en gyldig LastSet værdi, serverer receptionen frisk MQTT- Anmeldelser som erstatning.

Under en nyligt anerkendt afspilning start, boksen forbliver med en kendt Tonie- Varighed indtil **estimeret ende plus 2 minutters buffer** online. Gentagne "spil" -meddelelser genstarter ikke denne periode. Under fjernelse af figuren eller under en stopmeddelelse slutter køretidsbeskyttelsen.

Den normale ventetid er **5 minutter** og kan placeres pr. kasse under **Opsætning → Enheder & Tjenester → TeddyCloud Home Assistant Integration → Indstil → Offline efter manglende kasse aktivitet** den **1 til 120 minutter** Ansættelse. Så viser kortet **Toniebox offline**Den valgte feltfarve gemmes i offline-visningen.

Displayet er et skøn. Hvis feltet er slukket under et radiospil, kan det vises som online indtil den anslåede ende. Uden en kendt term, kun den fastsatte aktivitetsperiode finder anvendelse.

<a name="toniebox-wird-nicht-gefunden"></a>

### Toniebox ikke fundet

Tænd for boksen eller sæt en figur op. Tjek det: MQTT- Beskeder ankommer under det relevante præfiks og det korrekte felt ID. Om nødvendigt kan du tilføje feltet ID manuelt.

<a name="karte-fehlt-oder-wird-nicht-geladen"></a>

### Kort mangler eller ikke indlæst

Take-off Home Assistant Genindlæs efter installation og genindlæs instrumentbrættet. Med lagerdashboards administrerer integrationen automatisk sin kortressource. I YAMLAdministrerede ressourcer skal manuelt indtaste JavaScript- modulets adresse, som integrationen giver.

For biblioteket er korttypen `custom:teddycloud-tonie-library-card`, for hvilke Toniebox `custom:teddycloud-homeassistant-card`.

<a name="bibliothek-bleibt-leer"></a>

### Bibliotek forbliver tomt

Placer en figur på en slået til Toniebox. Test i **Udvikler værktøjer → Betingelser**hvorvidt mediespilleren enhed er en `content_audio_id` modtager. Uden anerkendelsesdata kan integrationen ikke Tonie automatisk record.

<a name="bild-titel-oder-laufzeit-fehlen"></a>

### Billede, titel eller varighed mangler

Tjek mediespillerens attributter `content_audio_id`, `catalog_status`, `catalog_match`, `cover_url`, `media_duration` og `duration_source`Yderligere oplysninger findes på: **Opsætning → System → Protokoller**"Sæt tilstand" erstatter ikke modtaget MQTTdata.

<a name="einstellungen-werden-nicht-sofort-übernommen"></a>

### Indstillinger er ikke umiddelbart vedtaget

Kontrollørerne ændrer volumengrænser og LED- Lysstyrke. Kommandoer kan ikke gives før den næste *Frihedskontrol* blive effektiv. Den feedback fra boksen bekræfter ændringen.

<a name="updates-und-support"></a>

## Opdateringer og support

**Tilgængelige versioner (fra december 12, 2026):**

| Version | Status |
| --- | --- |
| [v0, 7, 0](https://github.com/mirkohd1999/TeddyCloud-Home-Assistant-Integration/releases/tag/v0.7.0) | Nuværende stabile version af nævnte status |
| [v0.6.11](https://github.com/mirkohd1999/TeddyCloud-Home-Assistant-Integration/releases/tag/v0.6.11) | Fallback version |
| v0.6.10 og ældre | Ikke længere tilgængelig som udgivelses- eller versionsmærke |

Den seneste stabile version kan findes under [Løbende publikation](https://github.com/mirkohd1999/TeddyCloud-Home-Assistant-Integration/releases/latest)Når du vender tilbage til en ældre version, anbefales en hjemmeassistent backup på forhånd. Allerede installerede ældre versioner er ikke automatisk afinstalleret ved at fjerne udgivelserne.

**Opdatering:** Fra Home Assistant 2026.11 du vil finde opdateringer på **Opsætning → Opdateringer**. For ældre versioner, installere opdateringen over HACS. Take-off Home Assistant derefter genindlæse instrumentbrættet på de brugte enheder.

**Fjern fuldstændigt:** Som administrator skal TeddyCloudIntegration **Opsætning → Enheder og tjenester** og derefter afinstallere dem på markedet (fra 2026.11) eller i HACS (indtil 2026.10). Når du fjerner den sidst konfigurerede boks, biblioteket, egne titler, uploads, figur arkiv, integration metadata, og automatisk forvaltes TeddyCloud- Kortressourcer slettet. Løbende baggrundsopgaver afsluttes på forhånd. Hvis der oprettes yderligere kasser, forbliver de data, der kræves i fællesskab.

Personligt oprettede instrumentbrætkonfigurationer og manual YAMLRessourcer ændres ikke automatisk. Udenlandske billeder og ressourcer bevares.

**Spørgsmål og fejl:** [GitHubÅbning - udgave](https://github.com/mirkohd1999/TeddyCloud-Home-Assistant-Integration/issues)Hjemmehjælper, TeddyCloud- og integration version samt relevante fejlmeddelelser. Udgiv ikke adgangskoder eller tokens.

<a name="rechtliche-hinweise--disclaimer"></a>

## Juridisk meddelelse / ansvarsfraskrivelse

Dette projekt er en uafhængig, uofficiel open source integration for Home Assistant og TeddyCloud.

Der er ingen forretningsforbindelse til Tonies GmbH eller andre involverede rettighedshavere. Projektet er ikke et officielt produkt af tonier eller TeddyCloud.

Alle mærker, produktnavne, figur billeder og lytteprøver tilhører deres respektive rettighedshavere.

Integrationen tjener til styring og visualisering af Tonieboxen og TonieSamlinger. Det er ikke hensigten at omgå kopibeskyttelsesforanstaltningerne eller at distribuere ophavsretligt beskyttet indhold.

Den GPL-2.0-only-Licens af dette projekt ikke omfatter udenlandske mærker, billeder, lydfiler eller katalog data.

Ældre, oprindeligt under MIT publicerede versioner af projektet er mirkohd1999 yderligere nedenfor GPL-2.0-only forudsat at de nødvendige rettigheder er til rådighed. De allerede bevilgede MIT- Rettigheder forbliver; Til disse ældre versioner, kan den respektive licens vælges. Fjernelse af ældre udgivelser og versionsmærker ændrer ikke disse eksisterende rettigheder. Third-part indhold og dets licensbetingelser forbliver upåvirket. Nærmere oplysninger findes i [Licensmeddelelser](NOTICE).

Rettigheder indehavere kan besvare spørgsmål eller klager over kontaktmulighederne i min GitHubKontakt profiler til mig.

**Ophavsret:** © 2026 [mirkohd1999](https://github.com/mirkohd1999)

**Licence:** [GNU General Public License v2.0 kunGPL-2.0-only)](LICENSE) · [Licensmeddelelser](NOTICE) · **Downloads:** [Løbende publikation](https://github.com/mirkohd1999/TeddyCloud-Home-Assistant-Integration/releases/latest)
