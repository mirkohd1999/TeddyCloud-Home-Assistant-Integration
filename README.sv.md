<!-- source-sha256: c79fd779113236affd11ff5add07c6698944832d840e54b2c079a46cf8866e1f; generator-sha256: f09f1186c228b86dce177b41a9cb5f90b277ebb0c4857002a32fbdca4b55fe77 -->
<!-- readme-languages:start -->
[Deutsch](README.md) · [English](README.en.md) · [Français](README.fr.md) · [Español](README.es.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Português](README.pt.md) · [Čeština](README.cs.md) · [Dansk](README.da.md) · [Svenska](README.sv.md) · [Norsk](README.nb.md) · [Suomi](README.fi.md) · [Türkçe](README.tr.md)
<!-- readme-languages:end -->

> Machine translation. [Original German README](README.md).

# 🧸 TeddyCloud Home Assistant Integration

**Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Din Din Din Din Din Din Dina Dina Din Dina Dina Dina Dina Dina Dina Dina Dina Din Din Din Din Din Din Din Din Din Din Din Din Din Din Din Din Din Din Din Tonieboxen och din TonieInsamling direkt i Home Assistant.**

Visa uppspelningsstatus, teckenbilder och runtimes, hantera volymgränser och LEDLjus och design din instrumentpanel med matchande kort.

[![Aktuelle Version](https://img.shields.io/github/v/release/mirkohd1999/TeddyCloud-Home-Assistant-Integration?label=Version)](https://github.com/mirkohd1999/TeddyCloud-Home-Assistant-Integration/releases/latest)
[![Lizenz: GPL-2.0-only](https://img.shields.io/badge/Lizenz-GPL--2.0--only-blue)](LICENSE)
[![Downloads gesamt](https://img.shields.io/github/downloads/mirkohd1999/TeddyCloud-Home-Assistant-Integration/total?label=Downloads%20gesamt)](https://github.com/mirkohd1999/TeddyCloud-Home-Assistant-Integration/releases)
[![Downloads aktuelle Version](https://img.shields.io/github/downloads/mirkohd1999/TeddyCloud-Home-Assistant-Integration/latest/total?label=Downloads%20aktuell)](https://github.com/mirkohd1999/TeddyCloud-Home-Assistant-Integration/releases/latest)
![Sprachen](https://img.shields.io/badge/Sprachen-14-blue)

[![Open HACS Repository on My Home Assistant](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=mirkohd1999&repository=TeddyCloud-Home-Assistant-Integration&category=integration)

<a name="inhalt"></a>

## Innehåll

- [Funktioner](#funktionen)
- [Installation](#installation)
- [Dashboard](#dashboard)
- [Ljus ljus](#licht)
- [Självform](#selbst-gestalten)
- [TonieBibliotek](#tonie-bibliothek)
- [MQTT och öronknappar](#mqtt-und-ohrtasten)
- [Bilder och varaktighet](#bilder-und-laufzeit)
- [Felkorrigering](#fehlerbehebung)
- [Uppdateringar och support](#updates-und-support)
- [Juridiskt meddelande / ansvarsfriskrivning](#rechtliche-hinweise--disclaimer)

<a name="funktionen"></a>

## Funktioner

| Område | Möjligheter |
| --- | --- |
| Tonieboxen | Automatiskt över MQTT Känna igen eller lägg till manuellt; Hantera flera lådor |
| Reproduktion | Visa titel, figurbild, uppspelningsstatus och uppskattad runtime |
| Offline status | Känner igen saknad boxaktivitet och överväga aktuella radiospel baserat på deras löptid |
| Volymen | Läs aktuell volym och ställ högtalare och hörlursgränser |
| LED | Ljushet på av, dimmad eller på platser |
| Ljus ljus | Aktivera och dimma lampor i instrumentbrädan; valfri TonieFärg och applicerad sensor följer |
| Status | Visa laddstation status och öron viktiga händelser |
| Dashboard | Åtta mallar, live förhandsvisning och fritt designerbara byggstenar |
| Bibliotek | Tonies automatiskt samla in, söka, sortera och hantera tillsammans |
| Lyssna prover | Starta och stoppa tillgängliga lyssningsprov direkt i instrumentbrädan |
| Språk | Visa automatiskt dashboardkartor på 14 språk |

**Begränsningar:** Play/Pause och den nuvarande volymen Toniebox kan inte styras på distans. En pålitlig batteriprocent och en riktig uppspelningsposition är inte tillgänglig. De framsteg som anges beräknas. En rapporterad laddstationsstatus bekräftar inte en aktiv laddningsprocess. volymgränser; och LEDInställningar kan endast göras vid nästa *Färskhetskontroll* och Toniebox bli effektiv.

## Installation

> **Observera: Home Assistant:** Sedan version **2026.11** är: HACS som [Marknadsplats (Marketplace)](https://www.home-assistant.io/integrations/marketplace/) direkt i Home Assistant integrerad. Du hittar honom under **Inställningar → Marketplace**Upp till och med version 2026.10 gäller de tidigare versionerna HACSInstruktioner. Redan över HACS Installerade tillägg antas automatiskt när de ändras. och HACS-Button ovan fungerar fortfarande.

<a name="voraussetzungen"></a>

### Villkor

- Home Assistant Med möblerad [MQTTIntegration](https://www.home-assistant.io/integrations/mqtt/)
- En [TeddyCloudServrar](https://github.com/toniebox-reverse-engineering/teddycloud)som TonieboxData om MQTTBroker skickar
- [Marketplace](https://www.home-assistant.io/integrations/marketplace/) Off off Home Assistant 2026.11 eller [HACS](https://www.hacs.xyz/) för äldre hem assistent versioner för den rekommenderade installationen
- Internetåtkomst om bilder, runtimes och lyssnande prover ska laddas från onlinekatalogen

Integrationen använder befintliga MQTTAnslutning av Home AssistantYtterligare MQTTTillgångsdata krävs inte. Hon kommer att vara som **Integration** installerad, inte som ett tillägg.

<a name="direkt-über-den-marktplatz-ab-home-assistant-202611"></a>

### Direkt via marknaden (off) Home Assistant 2026.11)

1. Öppna **Inställningar → Marketplace** Eller använd den för att använda den. HACS-Button ovan.
2. Sök efter **TeddyCloud Home Assistant Integration**Öppna hiten och välj **Installation**.
3. Följ installationsdialogen. Välj Välj Välj Välj **Automatiskt söka** eller **Lägg manuellt** och ange box namn och box färg. Om ingen inställningsdialog visas, öppna **Inställningar → Enheter och tjänster → Lägg till integration**Take-off Home Assistant Nytt om det behövs.

<a name="direkt-über-hacs-bis-home-assistant-202610"></a>

### Direkt över HACS (totalt) Home Assistant 2026.10)

1. Klicka på **Öppet Öppet Öppet HACS Repository**-Button på toppen eller öppen HACS Sök efter **TeddyCloud Home Assistant Integration**.
2. Öppna träffen och ladda ner den senaste publicerade versionen.
3. **Take-off Home Assistant Ny.**
4. Öppna **Inställningar → Enheter och tjänster → Lägg till integration**.
5. Sök efter **TeddyCloud Home Assistant Integration**.
6. Välj Välj Välj Välj **Automatiskt söka** eller **Lägg manuellt** och ange box namn och box färg.

Växla Toniebox för automatisk sökning eller skapa en figur. Utan utan utan MQTTEn tyst låda kan inte på ett tillförlitligt sätt upptäckas. Alternativt kan du ange rutan ID manuellt.

<a name="alternative-benutzerdefiniertes-repository"></a>

### Alternativ: Anpassad förvaring

Om integrationen inte visas i sökningen, lägg till förvaret manuellt.

**Off Off Off Home Assistant 2026.11:** Öppna **Inställningar → Marknadsplats → Lägga till via länk** (Engelska: Lägg till från länk), ge nedanstående GitHubAdress och bekräfta. Bjud in dig själv när du ringer GitHub-konto. Välj typ vid behov **Integration** Sedan installera ingången.

**Upp till Home Assistant 2026.10:**

1. Öppna **HACS Custom repositories**.
2. Ange denna adress:

   ```text
   https://github.com/mirkohd1999/TeddyCloud-Home-Assistant-Integration
   ```

3. Välj typ **Integration** Lägg till repository.
4. Sök i HACS Efter **TeddyCloud Home Assistant Integration** Ladda ner den senaste publicerade versionen.
5. Take-off Home Assistant Förnya och förnya integrationen **Inställningar → Enheter och tjänster** Ett.

<a name="manuell-ohne-marktplatz-oder-hacs"></a>

### Manuellt utan marknadsplats, eller HACS

1. Ladda den officiella [Installationspaket `teddycloud_homeassistant.zip`](https://github.com/mirkohd1999/TeddyCloud-Home-Assistant-Integration/releases/latest/download/teddycloud_homeassistant.zip) ner.
2. packa upp innehållet i ZIP-paketet direkt efter `/config/custom_components/teddycloud_homeassistant/`Skapa mappen om det behövs. Filen `manifest.json` Måste vara direkt i denna mapp.
3. Take-off Home Assistant Förnya och införliva integrationen **Inställningar → Enheter och tjänster** Dessutom.

## Dashboard

Integrationen integrerar automatiskt sin kortresurs i lagringsdashboards när det är möjligt.

1. Öppna en instrumentbräda och välj **Edit → Lägg till karta**.
2. Välj Välj Välj Välj **TeddyCloud Home Assistant Integration**.
3. Välj Välj Välj Välj Toniebox och underkastelse. Med bara en matchande ruta väljs den vanligtvis automatiskt.
4. Kontrollera förhandsgranskningen och spara kortet.

| Inlämning | Innehåll |
| --- | --- |
| **Allting Allt** | Spelare och TonieboxInställningar |
| **Musik Musik** | TonieBild och titel |
| **Kompakt** | Space-sparande Strip |
| **Stor bild** | Bild, titel och varaktighet |
| **Tiles** | Bild, titel och status som plattor |
| **Status** | Uppspelning, laddstation, volym och öronknappar |
| **Avvecklingar** | högtalargräns, hörlursgräns och LED |
| **Självform** | Egna byggstenar, order och bredder |

<a name="einblicke"></a>

### Utsikt

| Musik Musik | Självform | Avvecklingar |
| :---: | :---: | :---: |
| <img src="docs/images/dashboard-player.png" alt="Musikansicht mit Toniebox und Wiedergabestatus" width="280"> | <img src="docs/images/dashboard-custom.png" alt="Eigene Zusammenstellung mit Bild, Titel und Laufzeit" width="280"> | <img src="docs/images/dashboard-settings.png" alt="Lautsprecherlimit, Kopfhörerlimit und LED-Helligkeit" width="280"> |

Visa namn, box färg, bildskärm och ett manuellt enhets-ID finns i kortredigeraren under **Ytterligare inställningar (valfritt)**.

Spelarkortet som TonieBibliotek och kort redaktörer följer språket i Home Assistant användarprofil. Stöd tillhandahålls för tyska, engelska, franska, spanska, italienska, holländska, polska, portugisiska, tjeckiska, danska, svenska, norska (Bokmål), finska och turkiska. Ett språk som inte stöds använder engelska. Radiospeltitlar, teckennamn och till och med tilldelade boxnamn översätts inte.

<a name="licht"></a>

## Ljus ljus

1. Öppna **Inställningar → Enheter och tjänster → TeddyCloud Home Assistant Integration → Konfiguration**.
2. Välj under **Ljus ljus** En eller flera befintliga hemassistentlampor och spara dem.
3. Öppna din instrumentbräda och välj **Redigera → Lägga till karta TeddyCloud Ljus ljus**.
4. Välj det associerade Toniebox Av. Det separata ljuskortet erbjuder på/av-knappen, ljusstyrning och omkopplaren för TonieAutomatisk belysning.

Ljuskontrollen är uteslutande på detta eget kort. och TonieboxKort innehåller inte ljuskontroll. Dimmern styr endast lampor med ljusstyrka funktion; vid 0% är de avstängda.

Den automatiska är ute i början. aktivera dem med **Automatisk switchning**deras tillstånd upprätthålls efter omstart. Den använder befintliga sensorer **Tonie Utfärdad** och **TonieFärg**En superposed figur växlar på ljuset. Vid borttagning eller utgång av den uppskattade speltiden stänger ljuset av. Detta gäller också så snart rutan rapporteras som offline; Normal offline försening kvarstår.

befintliga TonieFärgsensor föredrar en tydligt färgad punkt av figuren. Enfärgade bild bakgrunder på bildkanten maskeras ut i denna ljusa färgigenkänning. Till exempel använder Benjamin en färg på sina kläder istället för att representera grått som ett vitt lampljus. Kortet visar den använda ljusfärgen och den automatiska statusen. I figurer utan färgade ytor kan ljusfärgen fortfarande vara neutral.

och TonieFärgsensor och dess attribut `rgb_color` ge samma förbättrade färg som ljuset också använder. Ingen annan sensor krävs. Vid färgförändringar bibehålls lampans ljusstyrka.

Utan en giltig figurfärg bibehålls den tidigare ljusfärgen. Lampor utan färgfunktion kan fortfarande slås på / av och, om de stöds, dimmas. Manuell belysning fungerar också när rapporterad offline TonieboxKontrollera med automatisk avstängning TonieÄndra inte ljuset.

<a name="selbst-gestalten"></a>

## Självform

Välj i kortredigeraren **Självform**Aktivera önskade byggstenar och sortera dem med **↑ / ↓**.

Tillgänglig bild/Toniebox, titel och box namn, uppspelningsstatus, laddstation, runtime/progress, nuvarande volym, högtalargräns, hörlursgräns, LEDLjushet och öronknappar.

För olika bredder:

1. Välj under **Arrangemang** alternativet **Tiles**.
2. Ange det totala antalet **Kolumner** 1, 2 eller 3.
3. Välj för varje aktiv modul **Kolumn 1**, **2 kolumner** eller **Full bredd**.
4. Kontrollera förhandsgranskningen och spara kortet.

På smala skärmar ordnas plattorna automatiskt bland varandra.

<details>
<summary>Valfritt YAMLExempel</summary>

Den visuella redaktören skapar konfigurationen automatiskt. För en manuell enhet:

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

Ersätt exemplet enhet med ditt faktiska ID under **Inställningar → Enheter och tjänster → Enheter**Ytterligare modulidentifierare är `progress`, `volume`, `speaker`, `headphone` och `ears`.

</details>

<a name="tonie-bibliothek"></a>

## TonieBibliotek

**Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Dina Din Din Din Din Din Din Dina Dina Din Dina Dina Dina Dina Dina Dina Dina Dina Din Din Din Din Din Din Din Din Din Din Din Din Din Din Din Din Din Din Din Tonies – automatiskt insamlat och tydligt ordnat på ett ställe.**

![Tonie-Bibliothek mit Figuren, Hörproben-Buttons und farbiger Markierung der zuletzt gehörten Figur](docs/images/tonie-bibliothek.png?v=3e78dd449471)

Biblioteket är ett eget instrumentkort. Förvaring Tonies förbli synlig även om ingen Toniebox Stängs på.

<a name="einrichten"></a>

### Ställa in

En Dashboard Administrator öppnar **Edit → Lägg till karta**Välj, välj **TeddyCloud TonieBibliotek** och spara kortet.

För ett manuellt kort:

```yaml
type: custom:teddycloud-tonie-library-card
```

<a name="sammeln-und-verwalten"></a>

### Samla och hantera

- **Automatiskt insamling:** När ett nytt ljud-ID från ett Toniebox Den kommer att tas emot, Tonie lagras.
- **Dölj systemljud:** Erkända startjinglar och systemmeddelanden visas inte i samlingen.
- **Sortering:** Ofta hörd Tonies ovan. Numret baseras på nya upptäckter eller listor.
- **Sök:** Sökfältet filtrerar den gemensamma samlingen med titel.
- **Bearbetning:** Administratörer kan anpassa titeln, runtime och bild. Stöd för bildadresser och JPG-, PNGoch WebP-Uploads upp till 2 MB.
- **Lägg manuellt:** Administratörer kan Tonies Lägg till ett ljud-ID.
- **Delete:** Registrerade användare kan ta bort poster efter bekräftelse.

Ljud-ID visas inte på plattorna. Administratörer hittar dem när de redigerar under **Tekniska detaljer**När den läggs manuellt är det ett obligatoriskt område.

<a name="hörproben-direkt-im-dashboard"></a>

### Lyssna prover direkt i instrumentbrädan

Inom Tonies Utseende med tillgängliga öronprov **Lyssna på test** precis bredvid de andra åtgärderna i plattan. I början ändras knappen **Sluta**Lyssningstestet spelas på enheten där instrumentbrädan är öppen. Det finns ingen ytterligare spelare, progress bar, tid eller uppspelningsmeny. När du startar ett annat lyssningstest eller lämnar instrumentbrädan slutar den aktuella uppspelningen. Ingen extern webbplats öppnas.

Den enda källan är den [Tonies-json katalog](https://github.com/toniebox-reverse-engineering/tonies-json)Ljud-ID bestämmer lyssningsprovet och därmed innehållsversionen och språket. Utan en tydlig katalogträff och lagrad lyssningsprovslänk visas ingen knapp.

Kataloguppgifterna ska uppdateras regelbundet. Med **Uppdatera hörselprover** Dessutom kan jämförelsen för den befintliga samlingen startas manuellt. Integrationen lagrar bara länken till lyssnarprovet. Ljudfiler hämtas varken eller i Home Assistant eller TeddyCloud lagras. Webbläsaren laddar bara provet direkt via HTTPS när du spelar.

Lyssna prover är tillgängliga för administratörer och normala inloggade användare. Du kommer inte att vara på Toniebox spelas tillbaka och ändrar varken frekvensen eller märkningen av den sista hörda figuren.

<a name="häufigkeit-letzte-figur-und-doppelte-einträge"></a>

### Frekvens, sista figur och dubbla poster

Den mest erkända Tonies ovan. Tillfällig lagring MQTTMeddelanden ökar inte mätaren.

Den sista kända Tonie Varje låda får en ram i den inställda rutan färg. Flera lådor använder samma Tonie Slutligen visas flera färgringar. Systemljud ersätter inte en riktig figur.

Ljud-ID som katalogen unikt tilldelar samma innehåll presenteras som en karta. Räknare kombineras och deras egna data föredras. Samma titlar räcker inte för att sammanföra så att olika episoder förblir separata.

<a name="bibliothek-sichern-und-wiederherstellen"></a>

### Spara och återställa biblioteket

Administratörer finns längst ner på bibliotekskortet **Spara och återställa biblioteket**.

- **Ladda ner säkerhet** Skapar en ZIP-fil med tecken, egna titlar, runtimes, färger, bekräftade ljud-ID-uppdrag, räknare och lagrade teckenbilder. Externa bildadresser och hörselprov förblir länkar; Audio-filer lagras inte. Box-ID och nuvarande uppspelningstillstånd överförs inte.
- **Importera säkerhet** Kontrollera filen och först visar antalet nya och befintliga poster, bilder och konflikter. Fram till dess kommer biblioteket inte att ändras.
- **Applicera import nu** Som standard lägger den till nya poster och saknas information. Befintlig egen information bevaras. Ersättningen ska vara: **Befintlig information överskrider uttryckligen med backup** aktiveras. Erkännande räknare läggs inte till vid upprepad import.

Förhandsgranskningen gäller i tio minuter och är bunden till administratörssessionen och den kontrollerade biblioteksstatusen. För interimsförändringar, vänligen **Kolla igen** Rösta. Maximalt 32 MB ZIP, 64 MB packade data och 5 000 poster stöds. Sparade bilder överförs till det privata bildminnet när de importeras. ZIP-formatet är en bärbar biblioteksbackup och kompletterar Home Assistants kompletta systembackup.

<a name="berechtigungen"></a>

### Betyg

| Action | Administratörer | Normala registrerade användare |
| --- | :---: | :---: |
| View and Search collection | ✓ | ✓ |
| Spela lyssna prover i instrumentbrädan | ✓ | ✓ |
| Tonies Delete | ✓ | ✓ |
| Tonies Lägg manuellt | ✓ | — |
| Export- och importbibliotek | ✓ | — |
| Redigera titel, runtime och bilder | ✓ | — |

Alla registrerade användare ser samma gemensamma samling. Förändringar gäller hela hemassistentsystemet. Bearbetningsrättigheter kontrolleras på serversidan; Anonyma användare har ingen åtkomst.

Insamlingen härrör från de mottagna erkännandeuppgifterna. En fullständig tidigare användningshistoria av Toniebox kan inte läsas senare. Du kan ställa in saknade siffror igen eller manuellt lägga till dem som administratör. Egen information skrivs inte över av katalogdata.

<a name="mqtt-und-ohrtasten"></a>

## MQTT och öronknappar

och Toniebox rapportera sina uppgifter om: TeddyCloud och MQTTBroker till Home Assistantämnena följer detta system:

```text
<MQTT-Präfix>/box/<Box-ID>/<Feld>
```

Exempel: `teddyCloud/box/DEINE_BOX_ID/Playback`Prefixet upptäcks under sökningen eller sätts manuellt; standard är: `teddyCloud`.

Pro Box ger integrationen av en läsare, inställningar för högtalargräns, hörlursgräns och LED samt sensorer för den aktuella volymen och båda öronknapparna redo. Namn och färg kan användas under **Inställningar → Enheter och tjänster → TeddyCloud Home Assistant Integration → Konfiguration** förändring.

| Öra knappen | MQTTFält |
| --- | --- |
| Big Ear | `VolUp` |
| Små öron | `VolDown` |

Öronknappsensorerna ändras kort på en upptäckt aktuation `pressed` och efter en sekund `released`Lagrade behållna meddelanden utlöser inte en tangenttryckning. Displayen använder inte räknare eller timestamps. Sensorerna rapporterar operationen på lådan; Deras nuvarande volym kan inte styras på distans.

<a name="bilder-und-laufzeit"></a>

## Bilder och varaktighet

Integrationen söker efter bilder, runtimes och lyssnande prover i [ToniesKatalogen](https://github.com/toniebox-reverse-engineering/tonies-json)Om en klar träff saknas, en ersättningsbild eller **Varaktighet okänd**Administratörer kan komplettera informationen i biblioteket.

<a name="geschützte-bildspeicherung"></a>

### Skyddad bildlagring

Bildbilder och egna biblioteksuppladdningar är under `/config/.storage/teddycloud_homeassistant/images/` och är inte offentligt `/local/` tillhandahålls. Integrationen levererar dem via en autentiserad hemassistent slutpunkt. Dashboard-korten använder kortlivade signerade bildadresser och förnyar dem automatiskt.

Bilden söker efter MQTT och statusindikatorer arbetar med ett minnesindex. Filåtkomster körs i Home Assistant executor så att långsamma lagringsmedier inte blockerar Home Assistant event loop.

Medvetet lagrade externa bildadresser och egna `/local/`Filer utanför integrationskatalogen förblir under din kontroll och kommer inte att ändras.

Om TeddyCloud oåtkomliga bildadresser som `http://localhost/...` Rapportera, kontrollera integrationsalternativen **TeddyCloudAdress för cover bilder**.

<a name="fehlerbehebung"></a>

## Felkorrigering

<a name="verbindung-prüfen-und-diagnose-herunterladen"></a>

### Kontrollera anslutning och ladda ner diagnos

Öppna **Inställningar → Enheter och tjänster → TeddyCloud Konfigurera → Kontrollera anslutningen**Testet visar strömmen MQTT- Anslutningstillstånd, färska boxmeddelanden, katalogstatus och tillgängligheten av den lagrade figurbilden separat. En sovlåda behandlas inte som ett mäklarefel. Externa bildadresser är markerade som okontrollerade och inte nedladdade på försöksbasis.

För felsökning också **Ladda ner en diagnos** tillgänglig i menyn för integrationsinmatningen. Diagnosen innehåller versionsnummer, tekniska statusvärden och biblioteksstorlekar. Den innehåller inte rutan namn, ljud-ID, radiospeltitlar, serveradresser, MQTT- ämnen, åtkomstdata eller signerade bildadresser.

De normala inställningarna kan hittas under **Konfiguration → Toniebox och sätt ljuset**.

<a name="erkennung-beim-figurenwechsel"></a>

### Erkännande av förändringen av siffror

Titel- och bildmeddelanden samlas in kort så att de anländer med olika hastigheter MQTTmeddelanden behandlas tillsammans. Under viktminskning töms det aktuella uppdraget, lagrade tecken kvar i biblioteket. Egna titlar och tydliga katalogträffar har prioritet. Oklar eller motsägelsefull MQTTMeddelanden överskriver inte kända uppdrag.

Om ett ljud-ID inte är unikt erkänt kan det visas tillfälligt utan titel eller bild. Samma titlar ensam leder inte till sammanslagning eller borttagning av poster.

### Toniebox Offline

Offline erkännande använder TeddyCloud Datum rapporterade **Lastlakes**Upprepa meddelanden med samma gamla tid inte hålla rutan online. Om ett giltigt LastSeen-värde saknas, serverar receptionen färsk MQTTNotifieringar som ersättning.

Vid en nykänd uppspelningsstart, förblir lådan med en känd Tonie- Varaktighet fram till **uppskattad slut plus 2 minuters buffert** online. Upprepade "spel" meddelanden startar inte denna period. Vid borttagning av siffran eller under ett stoppmeddelande slutar runtime-skyddet.

Den normala väntetiden är **5 minuter** och kan placeras per låda under **Inställningar → Enheter och tjänster → TeddyCloud Home Assistant Integration → Konfigurera → Offline efter att ha missat boxaktivitet** på **1 till 120 minuter** Hyra. Sedan visar kartan **Toniebox Offline**Den valda rutan färg behålls i offline displayen.

Skärmen är en uppskattning. Om rutan är avstängd under ett radiospel kan det visas som online tills det uppskattade slutet. Utan en känd term gäller endast den uppsatta aktivitetsperioden.

<a name="toniebox-wird-nicht-gefunden"></a>

### Toniebox Finns inte

Slå på lådan eller skapa en figur. Kontrollera detta: MQTTMeddelanden anländer under lämpligt prefix och rätt ruta-ID. Om det behövs kan du lägga till rutan ID manuellt.

<a name="karte-fehlt-oder-wird-nicht-geladen"></a>

### Kort saknas eller inte laddas

Take-off Home Assistant Reload efter installation och ladda om instrumentbrädan. Med lagring instrumentpaneler hanterar integrationen sin kortresurs automatiskt. Inom YAMLHanterade resurser måste manuellt ange JavaScript-modulens adress som tillhandahålls av integrationen.

För biblioteket är korttypen `custom:teddycloud-tonie-library-card`för vilken Toniebox `custom:teddycloud-homeassistant-card`.

<a name="bibliothek-bleibt-leer"></a>

### Biblioteket är tomt

Placera en figur på en påslagen TonieboxTest i **Utvecklare verktyg**om mediespelarenheten är en `content_audio_id` tar emot. Utan redovisningsdata kan inte integrationen Tonie automatiskt spela in.

<a name="bild-titel-oder-laufzeit-fehlen"></a>

### Bild, titel eller varaktighet saknas

Kontrollera media player attribut `content_audio_id`, `catalog_status`, `catalog_match`, `cover_url`, `media_duration` och `duration_source`Ytterligare information lämnas under **Inställningar → System → protokoll**"Set state" ersätter inte mottagna MQTTdata.

<a name="einstellungen-werden-nicht-sofort-übernommen"></a>

### Inställningar antas inte omedelbart

Kontrollerna ändrar volymgränser och LEDLjushet. Kommandon kan inte ges förrän nästa *Färskhetskontroll* bli effektiv. Återkopplingen från rutan bekräftar förändringen.

<a name="updates-und-support"></a>

## Uppdateringar och support

**Tillgängliga versioner (12 december 2026):**

| Version | Status |
| --- | --- |
| [v0.7.0](https://github.com/mirkohd1999/TeddyCloud-Home-Assistant-Integration/releases/tag/v0.7.0) | Aktuell stabil version av nämnd status |
| [v0.6.11](https://github.com/mirkohd1999/TeddyCloud-Home-Assistant-Integration/releases/tag/v0.6.11) | Fallback version |
| v0.6.10 och äldre | Inte längre tillgänglig som en release eller versionstagg |

Den senaste stabila versionen finns under [Nuvarande publikation](https://github.com/mirkohd1999/TeddyCloud-Home-Assistant-Integration/releases/latest)När du återvänder till en äldre version rekommenderas en hemassistentbackup i förväg. Redan installerade äldre versioner avinstalleras inte automatiskt genom att ta bort releaserna.

**Uppdatering:** Off Off Off Home Assistant 2026.11 Du hittar uppdateringar på **Inställningar → uppdateringar**För äldre versioner, installera uppdateringen över HACSTake-off Home Assistant sedan ladda om instrumentbrädan på de använda enheterna.

**Ta bort helt:** Som administratör, ta bort TeddyCloudIntegration under **Inställningar → Enheter och tjänster** och sedan avinstallera dem på marknaden (från 2026.11) eller HACS (till 2026.10). När du tar bort den sista konfigurerade rutan, biblioteket, egna titlar, uppladdningar, bildar arkiv, integrationsmetadata och hanteras automatiskt. TeddyCloud-Card resurser raderade. Pågående bakgrundsuppgifter avslutas i förväg. Om ytterligare lådor är inställda kvarstår de gemensamt nödvändiga uppgifterna.

Personligen skapade instrumentpanelkonfigurationer och manual YAMLResurser ändras inte automatiskt. Utländska bilder och resurser bevaras.

**Frågor och fel:** [GitHubÖppning - Problem](https://github.com/mirkohd1999/TeddyCloud-Home-Assistant-Integration/issues)Vänligen hem assistent, TeddyCloud- och integrationsversion samt relevanta felmeddelanden. Publicera inte lösenord eller tokens.

<a name="rechtliche-hinweise--disclaimer"></a>

## Juridiskt meddelande / ansvarsfriskrivning

Detta projekt är en oberoende, inofficiell öppen källkod integration för Home Assistant och TeddyCloud.

Det finns ingen affärsförbindelse med tonies GmbH eller andra inblandade rättighetsinnehavare. Projektet är inte en officiell produkt av tonies eller TeddyCloud.

Alla varumärken, produktnamn, figurebilder och lyssningsprover tillhör deras respektive rättighetsinnehavare.

Integrationen tjänar till att hantera och visualisera Tonieboxen och TonieSamlingar. Det är inte avsett att kringgå kopieringsskyddsåtgärder eller att distribuera upphovsrättsskyddat innehåll.

och GPL-2.0-onlyLicensen för detta projekt omfattar inte utländska varumärken, bilder, ljudfiler eller katalogdata.

Äldre, ursprungligen under MIT publicerade versioner av projektet mirkohd1999 förutom nedan GPL-2.0-only förutsatt att nödvändiga rättigheter finns tillgängliga. De som redan beviljats MITFör dessa äldre versioner kan respektive licens väljas. Att ta bort äldre utsläpp och versionstaggar ändrar inte dessa befintliga rättigheter. Innehåll från tredje part och licensvillkoren förblir opåverkade. Detaljer ges i [Licensmeddelanden](NOTICE).

Rättighetshavare kan ställa frågor eller klagomål om mina kontaktmöjligheter GitHubKontaktprofiler till mig.

**Upphovsrätt:** © 2026 [mirkohd1999](https://github.com/mirkohd1999)

**Licens:** [GNU General Public License v2.0 endastGPL-2.0-only)](LICENSE) · [Licensmeddelanden](NOTICE) · **Ladda ner:** [Nuvarande publikation](https://github.com/mirkohd1999/TeddyCloud-Home-Assistant-Integration/releases/latest)
