<!-- source-sha256: c79fd779113236affd11ff5add07c6698944832d840e54b2c079a46cf8866e1f; generator-sha256: f09f1186c228b86dce177b41a9cb5f90b277ebb0c4857002a32fbdca4b55fe77 -->
<!-- readme-languages:start -->
[Deutsch](README.md) · [English](README.en.md) · [Français](README.fr.md) · [Español](README.es.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Português](README.pt.md) · [Čeština](README.cs.md) · [Dansk](README.da.md) · [Svenska](README.sv.md) · [Norsk](README.nb.md) · [Suomi](README.fi.md) · [Türkçe](README.tr.md)
<!-- readme-languages:end -->

> Machine translation. [Original German README](README.md).

<a name="-teddycloud-home-assistant-integration"></a>

# 🧸 TeddyCloud Home Assistant Integrasjon

**Din Tonieboxen og din TonieSamling direkte i Home Assistant.**

Vis avspillingsstatus, tegnbilder og kjøretider, administrere volumgrenser, og LEDLysstyrke og design dashboard med matchende kort.

[![Aktuelle Version](https://img.shields.io/github/v/release/mirkohd1999/TeddyCloud-Home-Assistant-Integration?label=Version)](https://github.com/mirkohd1999/TeddyCloud-Home-Assistant-Integration/releases/latest)
[![Lizenz: GPL-2.0-only](https://img.shields.io/badge/Lizenz-GPL--2.0--only-blue)](LICENSE)
[![Downloads gesamt](https://img.shields.io/github/downloads/mirkohd1999/TeddyCloud-Home-Assistant-Integration/total?label=Downloads%20gesamt)](https://github.com/mirkohd1999/TeddyCloud-Home-Assistant-Integration/releases)
[![Downloads aktuelle Version](https://img.shields.io/github/downloads/mirkohd1999/TeddyCloud-Home-Assistant-Integration/latest/total?label=Downloads%20aktuell)](https://github.com/mirkohd1999/TeddyCloud-Home-Assistant-Integration/releases/latest)
![Sprachen](https://img.shields.io/badge/Sprachen-14-blue)

[![Open HACS Repository on My Home Assistant](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=mirkohd1999&repository=TeddyCloud-Home-Assistant-Integration&category=integration)

<a name="inhalt"></a>

## Innhold

- [Funksjoner](#funktionen)
- [Installasjon](#installation)
- [Dashboard](#dashboard)
- [Lys](#licht)
- [Selvformig](#selbst-gestalten)
- [Tonie- Bibliotek](#tonie-bibliothek)
- [MQTT øreknapper](#mqtt-und-ohrtasten)
- [Bilder og varighet](#bilder-und-laufzeit)
- [Feilretting](#fehlerbehebung)
- [Oppdateringer og støtte](#updates-und-support)
- [Juridisk melding / ansvarsfraskrivelse](#rechtliche-hinweise--disclaimer)

<a name="funktionen"></a>

## Funksjoner

| Område | Muligheter |
| --- | --- |
| Tonieboxen | Automatisk over MQTT Kjenn eller legg til manuelt; Administrere flere bokser |
| Reproduksjon | Vis tittel, figurbilde, avspillingsstatus og estimert kjøretid |
| Frakoblet status | Kjenne manglende boksaktivitet og vurdere gjeldende radiospill basert på deres kjøretid |
| Volum | Les gjeldende volum og sett høyttaler og hodetelefongrenser |
| LED | Lysstyrke på av, dimmt eller på steder |
| Lys | Aktiver og dimm lampe i dashboard; valgfri TonieFarge og påført sensor følger |
| Status | Vis status for ladestasjonen og øretastene |
| Dashboard | Åtte maler, live forhåndsvisning og fritt designbare byggeblokker |
| Bibliotek | Tonies samle, søke, sortere og administrere sammen |
| Lytteprøver | Start og stopp tilgjengelige lytteprøver direkte i instrumentbordet |
| Språk | Vis automatisk dashboard-kart på 14 språk |

**Grenser:** Spill/pause og gjeldende volum Toniebox Kan ikke styres eksternt. En pålitelig batteriprosent og en ekte avspillingsposisjon er ikke tilgjengelig. De angitte fremskrittene er estimert. En rapportert ladestasjonsstatus bekrefter ikke en aktiv ladeprosess. volumgrenser; og LED- Innstillinger kan bare gjøres ved neste *Nyhetsbrev* den Toniebox bli effektiv.

<a name="installation"></a>

## Installasjon

> **Merk til: Home Assistant:** Siden versjon **2026.11** er: HACS som [Marketplace (Marketplace)](https://www.home-assistant.io/integrations/marketplace/) Direkte i Home Assistant integrert. Du finner ham under **Innstillinger → Markedsplass**. Opp til og med versjon 2026.10 gjelder tidligere versjoner HACS-Instruksjoner. Allerede over HACS Installerte utvidelser blir automatisk vedtatt ved endring. Den HACS-Bort over fungerer.

<a name="voraussetzungen"></a>

### Betingelser

- Home Assistant Med møblert [MQTTIntegrasjon](https://www.home-assistant.io/integrations/mqtt/)
- En [TeddyCloudServere](https://github.com/toniebox-reverse-engineering/teddycloud)som TonieboxData om MQTTBroker sender
- [Markedsplass](https://www.home-assistant.io/integrations/marketplace/) av Home Assistant 2026.11 eller [HACS](https://www.hacs.xyz/) for eldre hjem assistent versjoner for anbefalt installasjon
- Internett-tilgang dersom bilder, kjøretider og lytteprøver skal lastes fra nettkatalogen

Integrasjonen bruker eksisterende MQTTtilkobling av Home Assistant. Tillegg MQTT-Tilgangsdata er ikke nødvendig. Hun blir som **Integrasjon** installert, ikke som et tillegg.

<a name="direkt-über-den-marktplatz-ab-home-assistant-202611"></a>

### Direkte via markedet (av) Home Assistant 2026.11)

1. Åpning **Innstillinger → Markedsplass** Eller bruk den til å bruke den. HACS- Button over.
2. Søk etter **TeddyCloud Home Assistant Integrasjon**Åpne hitten og velg **Installasjon**.
3. Følg oppsettsdialogen. Velg **Søk automatisk** eller **Legg til manuelt** Velg boksnavn og boksfarge. Hvis ingen innstillingsdialog vises, åpnes **Innstillinger → Enheter og tjenester → Legg til integrasjon**Take-off Home Assistant Ny om nødvendig.

<a name="direkt-über-hacs-bis-home-assistant-202610"></a>

### Direkte over HACS (totalt) Home Assistant 2026.10)

1. Klikk på **Åpne HACS Lager**-Butle på toppen eller åpen HACS Søk etter **TeddyCloud Home Assistant Integrasjon**.
2. Åpne hitten og laste ned den nyeste publiserte versjonen.
3. **Ta av Home Assistant Ny.**
4. Åpning **Innstillinger → Enheter og tjenester → Legg til integrasjon**.
5. Søk etter **TeddyCloud Home Assistant Integrasjon**.
6. Velg **Søk automatisk** eller **Legg til manuelt** Velg boksnavn og boksfarge.

Bytt Toniebox for automatisk søk eller sett opp en figur. Uten MQTTEn stille boks kan ikke oppdages på en pålitelig måte. Alternativt kan du skrive inn boks-ID manuelt.

<a name="alternative-benutzerdefiniertes-repository"></a>

### Alternativ: Egendefinert arkiv

Hvis integrasjonen ikke vises i søket, legg til lageret manuelt.

**Av Home Assistant 2026.11:** Åpning **Innstillinger → Markedsplass → Legge til via lenke** (Engelsk: Legg til fra lenken), gi følgende GitHub-Adresse og bekreft. Inviter deg selv når du ringer GitHub-Konto. Velg type om nødvendig **Integrasjon** Deretter installere oppføringen.

**Opp til Home Assistant 2026.10:**

1. Åpning **HACS → → Tilpassede arkiver**.
2. Skriv inn denne adressen:

   ```text
   https://github.com/mirkohd1999/TeddyCloud-Home-Assistant-Integration
   ```

3. Velg type **Integrasjon** Legg til lageret.
4. Søk i HACS etter **TeddyCloud Home Assistant Integrasjon** Last ned den siste publiserte versjonen.
5. Ta av Home Assistant Forny og omjuster integrasjonen **Innstillinger → Enheter og tjenester** En.

<a name="manuell-ohne-marktplatz-oder-hacs"></a>

### Manuelt uten markedsplass, eller HACS

1. Betal den offisielle [Installasjonspakke `teddycloud_homeassistant.zip`](https://github.com/mirkohd1999/TeddyCloud-Home-Assistant-Integration/releases/latest/download/teddycloud_homeassistant.zip) Ned.
2. Pakk ut innholdet i ZIP-pakken direkte etter `/config/custom_components/teddycloud_homeassistant/`Opprett mappen om nødvendig. Filen `manifest.json` Må være direkte i denne mappen.
3. Ta av Home Assistant Forny og inkorporer integrasjonen **Innstillinger → Enheter og tjenester** i tillegg.

## Dashboard

Integrasjonen integrerer automatisk kortressursen i lagringspanelene når det er mulig.

1. Åpne et dashboard og velg **Rediger → Legg til kart**.
2. Velg **TeddyCloud Home Assistant Integrasjon**.
3. Velg Toniebox og innlevering. Med bare én matchingsboks er det vanligvis valgt automatisk.
4. Sjekk forhåndsvisningen og lagre kortet.

| Innsending | Innhold |
| --- | --- |
| **Alt** | Spiller og TonieboxInnstillinger |
| **Musikk** | TonieBilde og tittel |
| **Kompakt** | Rombesparende stripe |
| **Stort bilde** | Bilde, tittel og varighet |
| **Fliser** | Bilde, tittel og status som fliser |
| **Status** | Avspilling, ladestasjon, volum og øreknapper |
| **Oppgjør** | høyttalergrense, hodetelefongrense og LED |
| **Selvformig** | Egne byggeblokker, rekkefølge og bredder |

<a name="einblicke"></a>

### Visninger

| Musikk | Selvformig | Oppgjør |
| :---: | :---: | :---: |
| <img src="docs/images/dashboard-player.png" alt="Musikansicht mit Toniebox und Wiedergabestatus" width="280"> | <img src="docs/images/dashboard-custom.png" alt="Eigene Zusammenstellung mit Bild, Titel und Laufzeit" width="280"> | <img src="docs/images/dashboard-settings.png" alt="Lautsprecherlimit, Kopfhörerlimit und LED-Helligkeit" width="280"> |

Vis navn, boksfarge, bildevisning og en manuell enhets-ID finnes i kortredigeringsredigeringen under **Ytterligere innstillinger (valgfritt)**.

Spillerkortet som TonieBibliotek og kortredaktører følger språket til brukerprofilen Home Assistant. Støtte til tysk, engelsk, fransk, spansk, italiensk, nederlandsk, polsk, portugisisk, tsjekkisk, dansk, svensk, norsk (Bokmål), finsk og tyrkisk. Et språk som ikke støttes bruker Engelsk. Radiospilltitler, tegnnavn og til og med tildelt boksnavn er ikke oversatt.

<a name="licht"></a>

## Lys

1. Åpning **Innstillinger → Enheter og tjenester → TeddyCloud Home Assistant Integrasjon → Konfigurasjon**.
2. Velg under **Lys** En eller flere eksisterende hjemmeassistentlamper og spar dem.
3. Åpne dashboard og velg **Redigering → Legg til kart TeddyCloud Lys**.
4. Velg den tilknyttede Toniebox Av. Det separate lyskortet tilbyr på/av-knappen, lysstyrkekontroll og bryteren for TonieAutomatisk belysning.

Lyskontrollen er utelukkende på dette kortet. Den TonieboxKort inneholder ikke lyskontroll. Dimmeren styrer bare lamper med lysstyrkefunksjon; ved 0% er de slått av.

Automaten er ute i starten. Aktiver dem med **Slå på automatisk**deres tilstand opprettholdes etter omstart. Den bruker eksisterende sensorer **Tonie Utgitt** og **TonieFarge**En oversatt figur slår på lyset. Ved fjerning eller utløp av den estimerte spilletiden, slukkes lyset. Dette gjelder også så snart boksen er rapportert som offline; Normal offline forsinkelse forblir.

Den eksisterende TonieFargesensoren foretrekker et klart farget punkt på figuren. Enfarget bildebakgrunn i bildekanten maskeres ut i denne lysfargegjenkjenningen. Benjamin bruker for eksempel en farge på klærne i stedet for å vise grå som et hvitt lampelys. Kortet viser den brukte lysfargen og automatisk status. I figurer uten fargede overflater kan lysfargen fortsatt være nøytral.

Den TonieFargesensor og dens attributt `rgb_color` Gi den samme forbedrede fargen som lyset også bruker. Ingen annen sensor kreves. Når det gjelder fargeendringer, opprettholdes lysstyrken.

Uten en gyldig figurfarge opprettholdes den tidligere lysfargen. Lamper uten fargefunksjon kan fortsatt slås på/av og, hvis det støttes, dimmes. Manuell belysning fungerer også når det rapporteres offline Toniebox. Kontroll med automatisk slått av Tonie- Ikke endre lyset.

<a name="selbst-gestalten"></a>

## Selvformig

Velg i kortredigeringsprogrammet **Selvformig**Aktiver de ønskede byggesteinene og sorter dem med **↑ / ↓**.

Tilgjengelig bilde/Toniebox, tittel- og boksnavn, avspillingsstatus, ladestasjon, kjøretid/progress, gjeldende volum, høyttalergrense, hodetelefongrense LED- Hydrolyse og øreknapper.

For ulike bredder:

1. Velg under **Ordning** Alternativet **Fliser**.
2. Skriv inn det totale antallet **Kolonner** 1, 2 eller 3.
3. Velg for hver aktiv modul **Kolonne 1**, **2 kolonner** eller **Full bredde**.
4. Sjekk forhåndsvisningen og lagre kortet.

På smale skjermer er fliser automatisk anordnet mellom hverandre.

<details>
<summary>Valgfritt YAMLEksempel</summary>

Den visuelle redigeringen oppretter konfigurasjonen automatisk. For en manuell enhet:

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

Bytt ut eksempelenheten med din faktiske ID under **Innstillinger → Enheter og tjenester → Enheter**. Ytterligere modulidentifikatorer er `progress`, `volume`, `speaker`, `headphone` og `ears`.

</details>

<a name="tonie-bibliothek"></a>

## Tonie- Bibliotek

**Din Tonies automatically automatisk samlet og klart arrangert på ett sted.**

![Tonie-Bibliothek mit Figuren, Hörproben-Buttons und farbiger Markierung der zuletzt gehörten Figur](docs/images/tonie-bibliothek.png?v=3e78dd449471)

Biblioteket er eget dashboard-kort. Lagret Tonies være synlig selv om ikke Toniebox er slått på.

<a name="einrichten"></a>

### Sette opp

En Dashboard Administrator åpner **Rediger → Legg til kart**Velg **TeddyCloud Tonie- Bibliotek** og spar kortet.

For et manuell kort:

```yaml
type: custom:teddycloud-tonie-library-card
```

<a name="sammeln-und-verwalten"></a>

### Samle og administrere

- **Innsamling automatisk:** En gang et nytt lyd-ID fra en Toniebox Det vil bli mottatt, Tonie lagret.
- **Skjul systemlyder:** Anerkjent start jingles og system kunngjøringer vises ikke i samlingen.
- **Sortering:** Ofte hørt Tonies Over. Antallet er basert på nye deteksjoner eller lister.
- **Søk:** Søkefeltet filtrerer den felles samlingen etter tittel.
- **Bearbeiding:** Administratorer kan tilpasse tittelen, kjøretiden og bildet. Støtte til bildeadresser og JPG-, PNG- og WebPLaster opp til 2 MB.
- **Legg til manuelt:** Administratorer kan Tonies Legg til lyd-ID.
- **Slett:** Registrerte brukere kan fjerne oppføringer etter bekreftelse.

Lyd-ID vises ikke på fliser. Administratorer finner dem når du redigerer under **Tekniske detaljer**Når det legges til manuelt, er det et obligatorisk felt.

<a name="hörproben-direkt-im-dashboard"></a>

### Lytteprøver direkte i dashboard

I Tonies Viser seg med tilgjengelig øreprøve **▶ Lytteprøve** like ved siden av de andre handlingene i flisen. I starten endres knappen **■ Stopp**. Lytteprøven spilles på enheten der instrumentbordet er åpent. Det er ingen ekstra spiller, fremdriftslinje, tid eller spillemeny. Når du starter en annen lyttetest eller forlater instrumentbordet, avsluttes den aktuelle avspillingen. Ingen ekstern hjemmeside åpnes.

Den eneste kilden er [Tonies-json katalog](https://github.com/toniebox-reverse-engineering/tonies-json). Lyd-ID bestemmer lytteprøven og dermed innholdsversjonen og språket. Uten en klar katalog slått og lagret lytteprøvelenke, vises ingen knapp.

Katalogdataene skal jevnlig oppdateres. Med **Oppdaterer høreprøver** I tillegg kan sammenligningen for eksisterende samling startes manuelt. Integrasjonen lagrer bare linken til lytteprøven. Lydfiler er verken lastet ned eller i Home Assistant eller TeddyCloud lagret. Nettleseren laster bare prøven direkte via HTTPS når du spiller.

Lyttende prøver er tilgjengelige for administratorer og normale påloggede brukere. Du vil ikke være på Toniebox spilles tilbake og endrer verken frekvens eller merking av den siste hørte figuren.

<a name="häufigkeit-letzte-figur-und-doppelte-einträge"></a>

### Frekvens, siste figur og duplikatoppføringer

Den mest anerkjente Tonies Over. Midlertidig lagring MQTTMeldingene øker ikke måleren.

Den siste kjente Tonie Hver boks mottar en ramme i settboksens farge. Flere bokser bruker det samme Tonie Til slutt vises det flere farger. Systemlyder erstatter ikke en ekte figur.

Lyd-ID-er som katalogen unikt tilordner til det samme innholdet presenteres som et kart. Tellere kombineres og deres egne data foretrekkes. De samme titlene alene er ikke nok til å samle sammen slik at ulike episoder forblir separate.

<a name="bibliothek-sichern-und-wiederherstellen"></a>

### Lagre og gjenopprette biblioteket

Administratorer kan finnes nederst på biblioteket **Lagre og gjenopprette biblioteket**.

- **Last ned sikkerhet** Oppretter en ZIP-fil med tegn, egne titler, løptider, farger, bekreftede lyd-ID-oppdrag, disker og lagrede tegnbilder. Eksterne bildeadresser og hørselsprøver forblir lenker; Lydfiler lagres ikke. Boks-ID og gjeldende avspillingstilstander overføres ikke.
- **Importere sikkerhet** Sjekker filen og viser først antall nye og eksisterende oppføringer, bilder og konflikter. Før da vil biblioteket ikke bli endret.
- **Bruk import nå** Som standard legger det til nye oppføringer og manglende informasjon. Eksisterende egen informasjon lagres. Utskiftingen skal være: **Eksisterende informasjon tilsidesettes eksplisitt med sikkerhetskopien** bli aktivert. Ved gjentatt import legges ikke gjenkjenningsteller.

Forhåndsvisningen er gyldig i ti minutter og er bundet til administratorøkten og den sjekkede biblioteksstatusen. For midlertidige endringer vennligst **Sjekk igjen** Stemning. Maksimalt 32 MB ZIP, 64 MB pakkede data og 5000 oppføringer støttes. Lagrede bilder overføres til det private bildeminnet ved import. ZIP-formatet er en bærbar bibliotek backup og supplerer Home Assistants komplette systemsikkerhetskopi.

<a name="berechtigungen"></a>

### Vurderinger

| Handling | Administratorer | Vanlige registrerte brukere |
| --- | :---: | :---: |
| Vis og søk samling | ✓ | ✓ |
| Spille lytteprøver i instrumentbordet | ✓ | ✓ |
| Tonies Slett | ✓ | ✓ |
| Tonies Legg til manuelt | ✓ | — |
| Eksportere og importere bibliotek | ✓ | — |
| Rediger tittel, kjøretid og bilder | ✓ | — |

Alle registrerte brukere ser samme felles samling. Endringer gjelder for hele hjemmeassistentsystemet. Behandlingsrettigheter kontrolleres på serversiden; Anonyme brukere har ingen tilgang.

Innsamlingen kommer fra de mottatte gjenkjennelsesdataene. En fullstendig tidligere brukshistorie for Toniebox Kan ikke leses senere. Du kan konfigurere manglende figurer igjen eller manuelt legge dem til som administrator. Egen informasjon overskrives ikke av katalogdata.

<a name="mqtt-und-ohrtasten"></a>

## MQTT øreknapper

Den Toniebox rapportere sine opplysninger om: TeddyCloud og MQTT- Broker til Home Assistant. Temaene følger denne ordningen:

```text
<MQTT-Präfix>/box/<Box-ID>/<Feld>
```

Eksempel: `teddyCloud/box/DEINE_BOX_ID/Playback`. Prefikset oppdages under søk eller angi manuelt; standard er: `teddyCloud`.

Pro Box tilbyr integrasjon av en lesemediespiller, innstillinger for høyttalergrense, hodetelefongrense og LED i tillegg til sensorer for det aktuelle volumet og begge øreknappene klare. Navn og farge kan brukes under **Innstillinger → Enheter og tjenester → TeddyCloud Home Assistant Integrasjon → Konfigurasjon** Endre.

| Øreknapp | MQTTFelt |
| --- | --- |
| Stort øre | `VolUp` |
| Små ører | `VolDown` |

Øreknappens sensorer endres kort ved en detektert aktuasjon `pressed` etter ett sekund `released`. lagrede beholdte meldinger utløser ikke en tastetakt. Skjermen bruker ikke tellere eller tidsstempler. Sensorene rapporterer operasjonen på boksen; Deres nåværende volum kan ikke styres fjernt.

<a name="bilder-und-laufzeit"></a>

## Bilder og varighet

Integrasjonen søker etter bilder, kjøretider og lytteprøver i [ToniesKatalog](https://github.com/toniebox-reverse-engineering/tonies-json). Hvis en klar hit mangler, et erstatningsbilde eller **Varighet ukjent**Administratorer kan supplere informasjonen i biblioteket.

<a name="geschützte-bildspeicherung"></a>

### Beskyttet bildelagring

Bilde og eget bibliotek er under `/config/.storage/teddycloud_homeassistant/images/` og ikke offentlig `/local/` gitt. Integrasjonen gir dem via et autentisert hjem assistent sluttpunkt. Dashboard-kortene bruker kortlivede signerte bildeadresser og fornyer dem automatisk.

Bildesøket etter MQTT og statusindikatorer fungerer med en minneindeks. Filtilgang kjører i Home Assistant Executor slik at langsom lagringsmediene ikke blokkerer Home Assistant-hendelsessløyfen.

Bevisst lagret eksterne bildeadresser og egen `/local/`Filer utenfor integrasjonsmappene forblir under din kontroll og vil ikke bli endret.

Hvis TeddyCloud Utførlige bildeadresser som `http://localhost/...` Sjekk integrasjonsalternativene **TeddyCloudAdresse for coverbilder**.

<a name="fehlerbehebung"></a>

## Feilretting

<a name="verbindung-prüfen-und-diagnose-herunterladen"></a>

### Sjekk tilkobling og laste ned diagnose

Åpning **Innstillinger → Enheter og tjenester → TeddyCloud → Konfigurer → Sjekk tilkobling**. Testen viser gjeldende MQTT- Tilkoblingstilstand, nye boksmeldinger, katalogstatus og tilgjengeligheten av det lagrede figurbildet separat. En sovekasse behandles ikke som en meglerfeil. Eksterne bildeadresser er merket som ukontrollerte og ikke lastet ned på prøvebasis.

For feilsøking også **Last ned en diagnose** tilgjengelig på menyen for integrasjonsoppføringen. Diagnosen inkluderer versjonsnummer, tekniske statusverdier og biblioteksstørrelser. Den inneholder ikke boksnavn, lyd-ID-er, radiospilltitler, serveradresser, MQTT-Topics, tilgang til data eller signerte bildeadresser.

De normale innstillingene kan bli funnet under **Konfigurasjon → Toniebox og sette lyset**.

<a name="erkennung-beim-figurenwechsel"></a>

### Anerkjennelse i endring av tall

Tittel- og bildemeldinger samles inn kort slik at de kommer i forskjellige hastigheter MQTTMeldingene behandles sammen. Under vekttap tømmes den nåværende oppgaven; lagrede tegn forblir i biblioteket. Egne titler og klare katalog hits har prioritet. Onkel eller motstridende MQTTMeldinger overskriver ikke kjente oppgaver.

Hvis en lyd-ID ikke er unikt anerkjent, kan det vises midlertidig uten tittel eller bilde. Same titler alene fører ikke til sammenslåing eller sletting av oppføringer.

### Toniebox offline

Frakoblet gjenkjenning bruker TeddyCloud Dato rapportert **Lastlakes**. Gjentatt meldinger med samme gamle tid ikke holde boksen på nettet. Hvis en gyldig LastSeen-verdi mangler, serverer mottaket friskt MQTT-Varsler som erstatning.

Ved en nykjent avspilling start, boksen forblir med en kjent Tonie- Varighet til **estimert slutt pluss 2 minutters buffer** På nett. Gjentatt \\"spill\\" meldinger starter ikke denne perioden. Under fjerning av figuren eller under en stoppmelding, avsluttes løpsbeskyttelsen.

Den normale ventetiden er **5 minutter** og kan plasseres per boks under **Innstillinger → Enheter og tjenester → TeddyCloud Home Assistant Integrasjon → Konfigurer → Frakoblet etter manglende boksaktivitet** på **1 til 120 minutter** Leie. Deretter viser kartet **Toniebox offline**. Den valgte boksfargen holdes i den offline visningen.

Skjermen er et estimat. Hvis boksen er slått av under et radiospill, kan den vises som online til den estimerte slutten. Uten et kjent uttrykk gjelder kun den angitte aktivitetsperioden.

<a name="toniebox-wird-nicht-gefunden"></a>

### Toniebox er ikke funnet

Slå på boksen eller sett opp en figur. Sjekk det: MQTT- Meldinger kommer under riktig prefiks og riktig boks-ID. Hvis nødvendig kan du legge til boks-ID manuelt.

<a name="karte-fehlt-oder-wird-nicht-geladen"></a>

### Kort mangler eller ikke lastet

Ta av Home Assistant Last på nytt etter installasjon og last instrumentpanelet på nytt. Med lagrings dashboards administrerer integrasjonen sin kortressurs automatisk. I YAMLAdministrerte ressurser må manuelt skrive inn JavaScript-moduladressen som leveres av integreringen.

For biblioteket er korttypen `custom:teddycloud-tonie-library-card`, som Toniebox `custom:teddycloud-homeassistant-card`.

<a name="bibliothek-bleibt-leer"></a>

### Biblioteket forblir tomt

Legg en figur på en slått på Toniebox. Test inn **Utviklerverktøy → Betingelser**om mediespillerenheten er en `content_audio_id` mottar. Uten gjenkjennelsesdata kan integrasjonen ikke Tonie Registrer automatisk.

<a name="bild-titel-oder-laufzeit-fehlen"></a>

### Bilde, tittel eller varighet mangler

Sjekk mediespillerens attributter `content_audio_id`, `catalog_status`, `catalog_match`, `cover_url`, `media_duration` og `duration_source`Ytterligere opplysninger er gitt under **Innstillinger → System → Protokoller**«Sett tilstand» erstatter ikke mottatt MQTTData.

<a name="einstellungen-werden-nicht-sofort-übernommen"></a>

### Innstillinger er ikke umiddelbart vedtatt

Styrerne endrer volumgrenser og LED- Hypromellose. Kommandoer kan ikke gis før neste *Nyhetsbrev* bli effektiv. Tilbakemeldingen fra boksen bekrefter endringen.

<a name="updates-und-support"></a>

## Oppdateringer og støtte

**Tilgjengelige versjoner (fra 12. desember 2026):**

| Utgave | Status |
| --- | --- |
| [v0.7.0](https://github.com/mirkohd1999/TeddyCloud-Home-Assistant-Integration/releases/tag/v0.7.0) | Nåværende stabile versjon av den nevnte status |
| [v0.6.11](https://github.com/mirkohd1999/TeddyCloud-Home-Assistant-Integration/releases/tag/v0.6.11) | Fallback versjon |
| v0.6.10 og eldre | Ikke lenger tilgjengelig som utgivelses- eller versjonsmerke |

Den siste stabile versjonen finnes under [Nåværende publikasjon](https://github.com/mirkohd1999/TeddyCloud-Home-Assistant-Integration/releases/latest). Når du vender tilbake til en eldre versjon, anbefales en hjemmeassistent backup på forhånd. Allerede installerte eldre versjoner er ikke automatisk avinstallert ved å fjerne utgivelsene.

**Oppdatering:** Av Home Assistant 2026.11 finner du oppdateringer på **Innstillinger → Oppdateringer**. For eldre versjoner, installer oppdateringen over HACSTake-off Home Assistant Last deretter instrumentbordet på de brukte enhetene.

**Fjern helt:** Som administrator fjerner du TeddyCloud- Integrasjon under **Innstillinger → Enheter og tjenester** og deretter avinstallere dem på markedet (fra 2026,11) eller i HACS (til 2026.10). Når du fjerner den siste konfigurerte boksen, biblioteket, egne titler, opplastinger, figurinarkiv, integreringsmetadata og administreres automatisk TeddyCloud-Kortressurser slettet. Igangværende bakgrunnsoppgaver avsluttes på forhånd. Hvis det opprettes ytterligere bokser, gjenstår de felles nødvendige dataene.

Personlig opprettet dashboard konfigurasjoner og manuell YAMLRessursene endres ikke automatisk. Utenlandske bilder og ressurser er bevart.

**Spørsmål og feil:** [GitHubÅpning - Problem](https://github.com/mirkohd1999/TeddyCloud-Home-Assistant-Integration/issues). Vennligst hjem assistent, TeddyCloud- og integrasjonsversjon samt relevante feilmeldinger. Ikke publiser passord eller symboler.

<a name="rechtliche-hinweise--disclaimer"></a>

## Juridisk melding / ansvarsfraskrivelse

Dette prosjektet er en uavhengig, uoffisiell open source integrasjon for Home Assistant og TeddyCloud.

Det er ingen forretningsforbindelse til Tunies GmbH eller andre involverte rettighetshavere. Prosjektet er ikke et offisielt produkt av tonier eller TeddyCloud.

Alle merker, produktnavn, figurbilder og lytteprøver tilhører deres respektive rettighetshavere.

Integrasjonen tjener til å administrere og visualisere Tonieboxen og TonieSamlinger. Det er ikke ment å omgå kopibeskyttelsestiltak eller distribuere opphavsrettsbeskyttet innhold.

Den GPL-2.0-onlyLisensen til dette prosjektet strekker seg ikke til utenlandske merker, bilder, lydfiler eller katalogdata.

Eldre, opprinnelig under MIT publiserte versjoner av prosjektet er mirkohd1999 I tillegg nedenfor GPL-2.0-only forutsatt at de nødvendige rettigheter er tilgjengelige. De som allerede er gitt MIT-Rettigheter forblir; For disse eldre versjonene kan den respektive lisensen velges. Fjerning av eldre utgivelser og versjonsmerker endrer ikke disse eksisterende rettigheter. Tredjepartsinnhold og dens lisensbetingelser forblir upåvirket. Detaljer er gitt i [Lisensmeldinger](NOTICE).

Rettighetshavere kan stille spørsmål eller klager om kontaktmulighetene til min GitHubKontaktprofiler til meg.

**Copyright:** © 2026 [mirkohd1999](https://github.com/mirkohd1999)

**Lisens:** [GNU General Public License v2.0 kunGPL-2.0-only)](LICENSE) · [Lisensmeldinger](NOTICE) · **Nedlastinger:** [Nåværende publikasjon](https://github.com/mirkohd1999/TeddyCloud-Home-Assistant-Integration/releases/latest)
