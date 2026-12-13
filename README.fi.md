<!-- source-sha256: c79fd779113236affd11ff5add07c6698944832d840e54b2c079a46cf8866e1f; generator-sha256: f09f1186c228b86dce177b41a9cb5f90b277ebb0c4857002a32fbdca4b55fe77 -->
<!-- readme-languages:start -->
[Deutsch](README.md) · [English](README.en.md) · [Français](README.fr.md) · [Español](README.es.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Português](README.pt.md) · [Čeština](README.cs.md) · [Dansk](README.da.md) · [Svenska](README.sv.md) · [Norsk](README.nb.md) · [Suomi](README.fi.md) · [Türkçe](README.tr.md)
<!-- readme-languages:end -->

> Machine translation. [Original German README](README.md).

<a name="-teddycloud-home-assistant-integration"></a>

# 🧸 TeddyCloud Home Assistant Kotouttaminen

**Sinun Tonieboxen ja TonieKeräys suoraan Home Assistant.**

Näytä toiston tila, merkkikuvat ja ajoajat, hallitse äänenvoimakkuutta ja LEDKirkkaus ja suunnitella kojelauta yhteensopivat kortit.

[![Aktuelle Version](https://img.shields.io/github/v/release/mirkohd1999/TeddyCloud-Home-Assistant-Integration?label=Version)](https://github.com/mirkohd1999/TeddyCloud-Home-Assistant-Integration/releases/latest)
[![Lizenz: GPL-2.0-only](https://img.shields.io/badge/Lizenz-GPL--2.0--only-blue)](LICENSE)
[![Downloads gesamt](https://img.shields.io/github/downloads/mirkohd1999/TeddyCloud-Home-Assistant-Integration/total?label=Downloads%20gesamt)](https://github.com/mirkohd1999/TeddyCloud-Home-Assistant-Integration/releases)
[![Downloads aktuelle Version](https://img.shields.io/github/downloads/mirkohd1999/TeddyCloud-Home-Assistant-Integration/latest/total?label=Downloads%20aktuell)](https://github.com/mirkohd1999/TeddyCloud-Home-Assistant-Integration/releases/latest)
![Sprachen](https://img.shields.io/badge/Sprachen-14-blue)

[![Open HACS Repository on My Home Assistant](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=mirkohd1999&repository=TeddyCloud-Home-Assistant-Integration&category=integration)

<a name="inhalt"></a>

## Sisältö

- [Toiminnot](#funktionen)
- [Asennus](#installation)
- [Levy](#dashboard)
- [Valo](#licht)
- [Itsemuoto](#selbst-gestalten)
- [Tonie- Kirjasto](#tonie-bibliothek)
- [MQTT ja korvanapit](#mqtt-und-ohrtasten)
- [Kuvat ja kesto](#bilder-und-laufzeit)
- [Virheen korjaus](#fehlerbehebung)
- [Päivitykset ja tuki](#updates-und-support)
- [Oikeudellinen huomautus / vastuuvapauslauseke](#rechtliche-hinweise--disclaimer)

<a name="funktionen"></a>

## Toiminnot

| Alue | Mahdollisuudet |
| --- | --- |
| Tonieboxen | Automaattisesti ohi MQTT Tunnista tai lisää manuaalisesti; Useiden laatikoiden hallinta |
| Lisääntyminen | Näytä otsikko, kuvakuva, toiston tila ja arvioitu ajoaika |
| Offline- tila | Tunnista puuttuvat laatikko toimintaa ja harkita nykyisiä radio näytelmiä perustuu niiden juoksuaikaan |
| Määrä | Lue nykyinen äänenvoimakkuus ja aseta kaiuttimen ja kuulokkeen rajat |
| LED | Kirkkaus pois päältä, himmennetty tai paikoissa |
| Valo | Aktivoi kojelaudan valaisimet ja hämärät valaisimet; valinnainen TonieVäri ja sovellettu anturi seuraa |
| Tila | Näytä latausaseman tila ja korvan avaintapahtumat |
| Levy | Kahdeksan mallia, live esikatselu ja vapaasti suunniteltu rakennuspalikat |
| Kirjasto | Tonies automaattisesti kerätä, etsiä, lajitella ja hallita yhdessä |
| Kuuntele näytteitä | Käynnistä ja pysäytä käytettävissä olevat kuuntelunäytteet suoraan kojelautaan |
| Kielet | Näytä kojelautakartat automaattisesti 14 kielellä |

**Raja-arvot:** Toista/tauko ja nykyinen tilavuus Toniebox Ei voida ohjata kauko-ohjauksella. Luotettava akun prosenttiosuus ja todellinen toiston sijainti eivät ole saatavilla. Ilmoitettua edistystä arvioidaan. Ilmoitettu latausaseman tila ei vahvista aktiivista latausprosessia. tilavuusrajat; ja LED- Asetukset voidaan tehdä vain seuraavassa *Tuoreustarkastus* a Toniebox Tule voimaan.

<a name="installation"></a>

## Asennus

> **Huomautus Home Assistant:** Versiosta lähtien **2026.11** on: HACS kuten [Markkinat (Markkina)](https://www.home-assistant.io/integrations/marketplace/) suoraan Home Assistant integroitu. Löydät hänet. **Asetukset → Markkinapaikka**. Edelliset versiot ovat voimassa aina versioon 2026.10 asti. HACS- Ohjeita. Se on jo ohi HACS Asennetut laajennukset hyväksytään automaattisesti muutettaessa. • HACS- Nappi toimii yhä.

<a name="voraussetzungen"></a>

### Edellytykset

- Home Assistant kalustetut [MQTTKotouttaminen](https://www.home-assistant.io/integrations/mqtt/)
- Yksi [TeddyCloudPalvelimet](https://github.com/toniebox-reverse-engineering/teddycloud), joka TonieboxTiedot MQTTVälittäjä lähettää
- [Markkinat](https://www.home-assistant.io/integrations/marketplace/) pois Home Assistant 2026.11 tai [HACS](https://www.hacs.xyz/) Vanhemmille kotiapulaisversioille suositeltua asennusta varten
- Internet-yhteys, jos kuvat, ajoajat ja kuuntelunäytteet ladataan verkkoluettelosta

Integraatiossa käytetään nykyistä MQTTyhteys Home Assistant. MQTT-Käyttötietoja ei tarvita. Hänestä tulee **Kotouttaminen** asennettu, ei lisäosana.

<a name="direkt-über-den-marktplatz-ab-home-assistant-202611"></a>

### Suoraan markkinoiden kautta (off) Home Assistant 2026.11)

1. Avaaminen **Asetukset → Markkinapaikka** Tai käyttää sitä. HACS- Nappi yllä.
2. Etsi **TeddyCloud Home Assistant Kotouttaminen**Avaa osuma ja valitse **Asennus**.
3. Seurataan keskustelua. Valitse **Etsi automaattisesti** tai **Lisää käsin** ja asettaa ruudun nimi ja laatikko väri. Jos keskustelua ei saada aikaan, **Asetukset → Laitteet ja palvelut → Lisää integrointi**Lentoonlähtö Home Assistant uusi tarvittaessa.

<a name="direkt-über-hacs-bis-home-assistant-202610"></a>

### Suoraan yli HACS (yhteensä) Home Assistant 2026.10)

1. Klikkaa **Avaa HACS Versiovarasto**- Nappi päällä tai auki HACS ja etsiä **TeddyCloud Home Assistant Kotouttaminen**.
2. Avaa osuma ja lataa uusin julkaistu versio.
3. **Lentoonlähtö Home Assistant Uusi.**
4. Avaaminen **Asetukset → Laitteet ja palvelut → Lisää integrointi**.
5. Etsi **TeddyCloud Home Assistant Kotouttaminen**.
6. Valitse **Etsi automaattisesti** tai **Lisää käsin** ja asettaa ruudun nimi ja laatikko väri.

Vaihda Toniebox automaattinen haku tai asettaa luku. Ei MQTTHiljaista laatikkoa ei voida luotettavasti havaita. Vaihtoehtoisesti voit kirjoittaa laatikon tunnisteen käsin.

<a name="alternative-benutzerdefiniertes-repository"></a>

### Vaihtoehto: Oma arkisto

Jos integrointi ei näy haussa, lisää arkisto manuaalisesti.

**Pois Home Assistant 2026.11:** Avaaminen **Asetukset → Marketplace → Lisääminen linkillä** (englanti: Lisää linkistä), anna alla mainittu GitHub- Vahvistakaa. Kutsu itse kun kutsut GitHub- Laske. Valitse tyyppi tarvittaessa **Kotouttaminen** Asenna sitten merkintä.

**Enintään Home Assistant 2026.10:**

1. Avaaminen **HACS →**.
2. Anna tämä osoite:

   ```text
   https://github.com/mirkohd1999/TeddyCloud-Home-Assistant-Integration
   ```

3. Valitse tyyppi **Kotouttaminen** Lisää arkisto.
4. Etsi HACS jälkeen **TeddyCloud Home Assistant Kotouttaminen** Lataa uusin julkaistu versio.
5. Lentoonlähtö Home Assistant Integroinnin uudistaminen ja mukauttaminen **Asetukset → Laitteet ja palvelut** Yksi.

<a name="manuell-ohne-marktplatz-oder-hacs"></a>

### käsin ilman markkinapaikkaa, tai HACS

1. Veloita virkamiehelle [Asennuspaketti `teddycloud_homeassistant.zip`](https://github.com/mirkohd1999/TeddyCloud-Home-Assistant-Integration/releases/latest/download/teddycloud_homeassistant.zip) Alas.
2. Pura ZIP- pakkauksen sisältö heti sen jälkeen `/config/custom_components/teddycloud_homeassistant/`. Luo kansio tarvittaessa. Tiedosto `manifest.json` Sen täytyy olla suoraan tässä kansiossa.
3. Lentoonlähtö Home Assistant Uudistetaan ja sisällytetään integraatio **Asetukset → Laitteet ja palvelut** Lisäksi.

<a name="dashboard"></a>

## Levy

Integrointi yhdistää automaattisesti korttiresurssit tallennuskojeisiin aina kun mahdollista.

1. Avaa kojelauta ja valitse **Muokkaa → Lisää kartta**.
2. Valitse **TeddyCloud Home Assistant Kotouttaminen**.
3. Valitse Toniebox ja alistuminen. Vain yhdellä yhteensopivalla ruudulla se valitaan yleensä automaattisesti.
4. Tarkista esikatselu ja tallenna kortti.

| Toimittaminen | Sisältö |
| --- | --- |
| **Kaikki** | Pelaaja ja TonieboxAsetukset |
| **Musiikki** | TonieKuva ja otsikko |
| **Kompakti** | Avaruutta säästävät nauhat |
| **Kokonaiskuva** | Kuva, otsikko ja kesto |
| **Laatat** | Kuva, otsikko ja tila laatteina |
| **Tila** | Toisto, latausasema, äänenvoimakkuus ja korva-painikkeet |
| **Maksut** | kaiutin, kuulokeraja ja LED |
| **Itsemuoto** | Omat rakennusosat, järjestys ja leveydet |

<a name="einblicke"></a>

### Näkymät

| Musiikki | Itsemuoto | Maksut |
| :---: | :---: | :---: |
| <img src="docs/images/dashboard-player.png" alt="Musikansicht mit Toniebox und Wiedergabestatus" width="280"> | <img src="docs/images/dashboard-custom.png" alt="Eigene Zusammenstellung mit Bild, Titel und Laufzeit" width="280"> | <img src="docs/images/dashboard-settings.png" alt="Lautsprecherlimit, Kopfhörerlimit und LED-Helligkeit" width="280"> |

Näytön nimi, laatikon väri, kuvan näyttö ja manuaalinen entity ID löytyvät kortin editorin alla **Lisäasetukset (valinnainen)**.

Pelaajakortti, että TonieKirjasto- ja korttitoimittajat noudattavat kotiavustajan käyttäjäprofiilin kieltä. Tukea myönnetään Saksan, Englannin, Ranskan, Espanjan, Italian, Alankomaiden, Puolan, Portugalin, Tšekin, Tanskan, Ruotsin, Norjan (Bokmål), Suomen ja Turkin osalta. Tukematon kieli käyttää englantia. Radiosoittonimiä, merkkinimiä ja jopa palkittuja laatikon nimiä ei käännetä.

<a name="licht"></a>

## Valo

1. Avaaminen **Asetukset → Laitteet ja palvelut → TeddyCloud Home Assistant Integrointi → Asetukset**.
2. Valitse alla **Valo** Yksi tai useampi olemassa oleva kodin apulamppu ja tallentaa ne.
3. Avaa kojelauta ja valitse **Muokkaus → Lisätään karttaa → TeddyCloud Valo**.
4. Valitse tähän liittyvä Toniebox Pois. Erillinen valokortti tarjoaa päälle/pois-painiketta, kirkkauden ohjaus ja kytkin TonieAutomaattinen valaistus.

Valonohjaus on yksinomaan tällä kortilla. • TonieboxKorteissa ei ole valonhallintaa. Himmentimellä ohjataan vain kirkkaustoiminnolla varustettuja valaisimia; 0 prosentin kohdalla ne on kytketty pois päältä.

Automaatti on sammunut. Aktivoi ne **Automaattinen kytkeminen päälle**; niiden kunto säilyy uudelleenkäynnistyksen jälkeen. Se käyttää olemassa olevia sensoreita **Tonie Myönnetty** sekä **TonieVäri**: Ylivoimainen luku vaihtaa valoon. Kun arvioitu peliaika poistetaan tai päättyy, valo sammuu. Tämä pätee myös heti, kun laatikko ilmoitetaan offline-tilassa; normaali offline-viivästys pysyy.

Nykyiset TonieVärianturi suosii selvästi värillinen kohta kuva. Yksiväriset kuvataustat kuvan reunalla ovat naamioitu tässä valovärin tunnistamisessa. Esimerkiksi Benjamin käyttää väri hänen vaatteita sen sijaan, että edustaa harmaa kuin valkoinen lampun valoa. Kortissa näkyy käytetty vaalea väri ja automaattinen tila. Luvuissa ilman värillisiä pintoja, vaalea väri voi silti olla neutraali.

• TonieVärianturi ja sen ominaisuus `rgb_color` tarjota sama parannettu väri, että valo käyttää myös. Muita sensoreita ei tarvita. Jos väri muuttuu, lampun kirkkaus säilyy.

Ilman kelvollinen kuvaväri, edellinen vaalea väri säilyy. Valaisimet, joissa ei ole väritoimintoa, voidaan edelleen kytkeä päälle/pois päältä ja himmentää, jos niitä tuetaan. Manuaalinen valaistus toimii myös silloin, kun siitä ilmoitetaan offline-tilassa Toniebox. Ohjaus automaattisesti pois päältä Tonie- Älä vaihda valoa.

<a name="selbst-gestalten"></a>

## Itsemuoto

Valitse kortin muokkaimesta **Itsemuoto**. Aktivoi halutut rakennuspalikat ja lajittele ne **↑ / ↓**.

Saatavilla oleva kuva /Toniebox, otsikko ja ruudun nimi, toiston tila, latausasema, ajoaika/edistyminen, nykyinen tilavuus, kaiutinraja, kuulokkeen raja, LED- Kirkkaus ja korvanappi.

Eri leveydet:

1. Valitse alla **Järjestely** Vaihtoehto **Laatat**.
2. Merkitään kokonaislukumäärä **Sarakkeet** 1, 2 tai 3.
3. Valitse jokaiselle aktiiviselle moduulille **Sarake 1**, **2 saraketta** tai **Täysleveys**.
4. Tarkista esikatselu ja tallenna kortti.

Kapeilla näytöillä laatat ovat automaattisesti keskenään.

<details>
<summary>Valinnainen YAMLEsimerkki</summary>

Visuaalinen editori luo konfiguroinnin automaattisesti. Käsikäyttöinen laite:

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

Korvaa esimerkki entiteetti oikealla tunnisteellasi **Asetukset → Laitteet ja palvelut → Yhteisöt**Muut moduulin tunnisteet ovat `progress`, `volume`, `speaker`, `headphone` sekä `ears`.

</details>

<a name="tonie-bibliothek"></a>

## Tonie- Kirjasto

**Sinun Tonies Automaattisesti kerätty ja selvästi järjestetty yhdessä paikassa.**

![Tonie-Bibliothek mit Figuren, Hörproben-Buttons und farbiger Markierung der zuletzt gehörten Figur](docs/images/tonie-bibliothek.png?v=3e78dd449471)

Kirjasto on oma kojelautakorttinsa. Säilytetty Tonies on näkyvissä, vaikka ei Toniebox Se on päällä.

<a name="einrichten"></a>

### Perustaminen

Dashboard-hallinnoija avaa **Muokkaa → Lisää kartta**, valitse **TeddyCloud Tonie- Kirjasto** Ja säästä kortti.

Käsikäyttöinen kortti:

```yaml
type: custom:teddycloud-tonie-library-card
```

<a name="sammeln-und-verwalten"></a>

### Kerääminen ja hallinta

- **Kerää automaattisesti:** Kerran uusi äänitunniste Toniebox Se otetaan vastaan Tonie varastoitu.
- **Piilota järjestelmän äänet:** Tunnistatut aloituslaulut ja järjestelmän ilmoitukset eivät näy kokoelmassa.
- **Lajittelu:** Usein kuultu Tonies edellä. Numero perustuu uusiin havaintoihin tai luetteloihin.
- **Etsi:** Hakukenttä suodattaa yhteisen kokoelman otsikoittain.
- **Käsittely:** Hallinnoijat voivat muokata otsikkoa, runtime, ja kuva. Tuki kuvaosoitteille ja JPG-, PNG- ja WebP-Lataa jopa 2 Mt.
- **Lisää käsin:** Hallintovirkamiehet voivat Tonies Lisää äänitunniste.
- **Poistetaan.** Rekisteröityneet käyttäjät voivat poistaa merkinnät vahvistuksen jälkeen.

Äänitunnistetta ei näy laatoissa. Hallintovirkamiehet löytävät ne editoidessaan alla **Tekniset tiedot**. Kun lisätään käsin, se on pakollinen kenttä.

<a name="hörproben-direkt-im-dashboard"></a>

### Näytteiden kuuntelu suoraan kojelautaan

In Tonies Näyttää olevan saatavilla korvanäyte **Kuuntelutesti** aivan laatan muiden toimintojen vieressä. Alussa painike muuttuu **■ Lopeta**. Kuuntelutesti pelataan laitteella, jossa kojelauta on auki. Ei ole muita pelaajia, edistyspalkki, aika tai toistovalikko. Kun aloitat toisen kuuntelutestin tai jätät kojelauta, nykyinen toisto päättyy. Ulkoisia verkkosivuja ei ole avattu.

Ainoa lähde on [tonies-json-luettelo](https://github.com/toniebox-reverse-engineering/tonies-json). Äänitunniste määrittää kuuntelunäytteen ja siten sisällön version ja kielen. Ilman selkeää luetteloa osuma ja tallennettu kuuntelu näytelinkki, painiketta ei näy.

Luettelotietoja päivitetään säännöllisesti. Kun **Kuulonäytteiden päivittäminen** Lisäksi olemassa olevan kokoelman vertailu voidaan aloittaa manuaalisesti. Integraatio tallentaa vain linkin kuuntelunäytteeseen. Äänitiedostoja ei ladata eikä ladata Home Assistant tai TeddyCloud varastoitu. Selain lataa näytteen vain suoraan HTTPS:n kautta pelatessaan.

Kuuntelunäytteet ovat hallintoelinten ja normaalien kirjautuneiden käyttäjien saatavilla. Et tule olemaan siellä. Toniebox Soitti takaisin ja muuttaa ei taajuus tai merkintä viimeksi kuullut kuva.

<a name="häufigkeit-letzte-figur-und-doppelte-einträge"></a>

### Taajuus, viimeinen luku ja kaksoiskirjaukset

Useimmin tunnustettu Tonies edellä. Väliaikainen varastointi MQTTViestit eivät lisää mittaria.

Tunnettu viimeksi Tonie Jokainen laatikko saa kehys set box väri. Useissa laatikoissa käytetään samaa Tonie Lopuksi, useita värirenkaita näytetään. Järjestelmääänet eivät korvaa todellista lukua.

Audiotunnisteet, jotka katalogi antaa ainutlaatuisesti samalle sisällölle, esitetään karttana. Laskurit yhdistetään ja niiden omat tiedot asetetaan etusijalle. Samat otsikot eivät yksin riitä yhdistämään toisiaan niin, että eri jaksot pysyvät erillään.

<a name="bibliothek-sichern-und-wiederherstellen"></a>

### Tallenna ja ennallista kirjasto

Hallintovirkamiehet löytyvät kirjastokortin alareunasta **Tallenna ja ennallista kirjasto**.

- **Lataa tietoturva** Luo ZIP-tiedoston, jossa on merkkejä, omia nimikkeitä, runtimeja, värejä, vahvistettuja audio ID-tehtäviä, laskureita ja tallennettuja merkkikuvia. Ulkoiset kuvaosoitteet ja ääninäytteet pysyvät linkeinä; äänitiedostoja ei tallenneta. Laatikkotunnisteita ja nykyisiä toistotiloja ei välitetä.
- **Tuontivakuus** Tarkistaa tiedoston ja ensin näyttää määrä uusia ja olemassa olevia merkintöjä, kuvia ja konflikteja. Siihen asti kirjastoa ei muuteta.
- **Toteuta tuonti nyt** Oletuksena se lisää uusia merkintöjä ja puuttuvia tietoja. Olemassa olevat omat tiedot säilytetään. Korvaaja on **Olemassa olevat tiedot nimenomaisesti ohitetaan varmuuskopioinnilla** Käynnistä. Tunnustuslaskureita ei lisätä toistuvassa tuonnissa.

Esikatselu on voimassa kymmenen minuuttia ja on sidottu ylläpitäjän istuntoon ja valitun kirjaston tilaan. Väliaikaiset muutokset **Tarkista uudelleen** Äänestä. Enintään 32 MB ZIP, 64 MB purkaa tiedot ja 5 000 merkinnät tuetaan. Tallennetut kuvat siirretään henkilökohtaiseen kuvamuistiin tuonnin yhteydessä. ZIP-muoto on kannettava kirjaston varmuuskopio ja täydentää kotiavustajan järjestelmää.

<a name="berechtigungen"></a>

### Arvostelut

| Toiminto | Hallintovirkamiehet | Tavanomaiset rekisteröidyt käyttäjät |
| --- | :---: | :---: |
| Näytä ja etsi kokoelma | ✓ | ✓ |
| Soita kuuntelunäytteitä kojelautaan | ✓ | ✓ |
| Tonies Poista | ✓ | ✓ |
| Tonies Lisää käsin | ✓ | — |
| Vie ja tuo kirjasto | ✓ | — |
| Muokkaa otsikkoa, ajoaikaa ja kuvia | ✓ | — |

Kaikki rekisteröidyt käyttäjät näkevät saman yhteisen kokoelman. Muutokset koskevat koko kotiapulaista. käsittelyoikeudet tarkastetaan palvelimen puolella; Anonyymit käyttäjät eivät pääse.

Keräys perustuu saatuihin tunnustamistietoihin. Täydellinen aiempi käyttöhistoria Toniebox Sitä ei voida lukea myöhemmin. Voit asettaa puuttuvat luvut uudelleen tai lisätä ne manuaalisesti ylläpitäjänä. Omaa tietoa ei korvata luettelotiedoilla.

<a name="mqtt-und-ohrtasten"></a>

## MQTT ja korvanapit

• Toniebox ilmoitettava tiedot seuraavista: TeddyCloud ja MQTT- Välittäjä Home AssistantAiheet ovat seuraavat:

```text
<MQTT-Präfix>/box/<Box-ID>/<Feld>
```

Esimerkki: `teddyCloud/box/DEINE_BOX_ID/Playback`. Etuliite havaitaan etsinnän tai asettaa käsin; standardi on: `teddyCloud`.

Pro Box tarjoaa integroinnin lukumediasoitin, asetukset kaiutinraja, kuulokeraja ja LED sekä anturit nykyisen äänenvoimakkuuden ja molemmat korvanapit valmiina. Nimi ja väri voidaan käyttää alla **Asetukset → Laitteet ja palvelut → TeddyCloud Home Assistant Integrointi → Asetukset** Muutos.

| Korvanappi | MQTTKenttä |
| --- | --- |
| Iso korva | `VolUp` |
| Pieni korva | `VolDown` |

Korvanappi-anturit muuttuvat hetkellisesti havaittua toimintaa `pressed` ja yhden sekunnin kuluttua `released`. Tallennetut säilytetyt viestit eivät laukaise näppäintä. Näytössä ei käytetä laskureita eikä aikaleimaa. Sensorit raportoivat toiminnasta laatikossa; Niiden nykyistä määrää ei voi ohjata kauko-ohjauksella.

<a name="bilder-und-laufzeit"></a>

## Kuvat ja kesto

Integraatio etsii kuvia, ajoaikoja ja kuuntelunäytteitä [ToniesLuettelo](https://github.com/toniebox-reverse-engineering/tonies-json). Jos selvä osuma puuttuu, korvaava kuva tai **Kesto tuntematon**. Hallitsijat voivat täydentää kirjaston tietoja.

<a name="geschützte-bildspeicherung"></a>

### Suojattu kuvan tallennus

Kuvakuvat ja omat kirjastolataukset ovat alla `/config/.storage/teddycloud_homeassistant/images/` ja eivät ole julkisesti `/local/` edellyttäen. Integraatio toimittaa ne aidon kotiapulaisen päätetapahtuman kautta. Kojelautakortit käyttävät lyhyitä allekirjoitettuja kuvaosoitteita ja uudistavat ne automaattisesti.

Kuvan haku MQTT ja tilaindikaattorit toimivat muistiindeksi. Tiedostoyhteydet toimivat kotiassistentin suorittimessa niin, että hitaat tallennusvälineet eivät estä kotiassistentin tapahtumasilmukkaa.

Tietoisesti tallennetut ulkoiset kuvaosoitteet ja omat `/local/`Tiedostot integraatiohakemistojen ulkopuolella pysyvät hallinnassasi, eikä niitä muuteta.

Jos TeddyCloud tavoittamattomat kuvaosoitteet, kuten `http://localhost/...` Raportoi, tarkista integrointivalinnat **TeddyCloudKansikuvien osoite**.

<a name="fehlerbehebung"></a>

## Virheen korjaus

<a name="verbindung-prüfen-und-diagnose-herunterladen"></a>

### Tarkista yhteys ja lataa diagnoosi

Avaaminen **Asetukset → Laitteet ja palvelut → TeddyCloud → Määrittele → Tarkista yhteys**. Testi osoittaa virran MQTT- Kytkentätila, tuoreita laatikon viestejä, luettelointitila ja tallennetun kuvakuvan saatavuus erikseen. Makuulaatikkoa ei pidetä välittäjän virheenä. Ulkoiset kuvaosoitteet on merkitty tarkistamattomiksi eikä niitä ole ladattu kokeiluluontoisesti.

Vianmääritys **Lataa diagnoosi** saatavilla kotoutumistietueen valikossa. Diagnoosi sisältää versionumerot, teknisen tilan arvot ja kirjaston koot. Se ei sisällä laatikoiden nimiä, äänitunnisteita, radiosoittonimiä, palvelinosoitteita, MQTT-Topics, pääsytiedot tai allekirjoitetut kuvaosoitteet.

Normaalit asetukset löytyvät alla **Asetukset → Toniebox Ja sytytä valo**.

<a name="erkennung-beim-figurenwechsel"></a>

### Lukujen muutoksen tunnustaminen

Nimi- ja kuvaviestit kerätään lyhyesti siten, että ne saapuvat eri nopeuksille MQTTviestit käsitellään yhdessä. Painonpudotuksen aikana nykyinen tehtävä tyhjennetään; säilytetyt merkit pysyvät kirjastossa. Omilla nimillä ja selvillä luetteloilla on etusija. Epäselvä tai ristiriitainen MQTTViestit eivät korvaa tunnettuja tehtäviä.

Jos äänitunnusta ei tunnisteta yksilöllisesti, se voi näkyä väliaikaisesti ilman nimeä tai kuvaa. Samat otsikot eivät yksin johda tietueiden yhdistämiseen tai poistamiseen.

### Toniebox offline

Offline-tunnistus käyttää TeddyCloud Päivämäärä **Lastat**. Toistuvia viestejä samaan aikaan eivät pidä laatikko verkossa. Jos LastSeen-arvo puuttuu, vastaanotto on tuore MQTT- Ilmoitus korvaajana.

Vasta tunnustetun toiston alkamisen jälkeen laatikko on edelleen tiedossa Tonie- Kesto kunnes **arvioitu loppu plus 2 minuutin puskuri** verkossa. Toistuvat viestit eivät käynnistä tätä ajanjaksoa uudelleen. Kuvan poistamisen tai pysäytysviestin aikana ajoaikasuojaus päättyy.

Normaali odotusaika on **5 minuuttia** ja voidaan sijoittaa laatikon alle **Asetukset → Laitteet ja palvelut → TeddyCloud Home Assistant Integraatio → Aseta → Offline puuttuvan laatikkotoiminnan jälkeen** 8. **1-120 minuuttia** Palkkaamaan. Sitten kartta näyttää **Toniebox offline**. Valittu ruudun väri säilytetään offline-näytössä.

Näyttö on arvio. Jos laatikko on pois päältä radiosoiton aikana, se voi näkyä verkossa arvioituun loppuun asti. Ilman tunnettua termiä sovelletaan ainoastaan tiettyä toiminta-aikaa.

<a name="toniebox-wird-nicht-gefunden"></a>

### Toniebox ei löytynyt

Laita laatikko päälle tai aseta luku. Tarkista, että: MQTT- Viestit saapuvat oikean etuliitteen ja oikean laatikkotunnisteen alla. Tarvittaessa voit lisätä laatikon tunnisteen käsin.

<a name="karte-fehlt-oder-wird-nicht-geladen"></a>

### Kortti puuttuu tai ei ole ladattu

Lentoonlähtö Home Assistant Lataa uudelleen asennuksen jälkeen ja lataa kojelauta uudelleen. Tallennuskojelauta, integraatio hallinnoi kortin resurssi automaattisesti. In YAMLHallittujen resurssien on syötettävä manuaalisesti integraation JavaScript-moduulin osoite.

Kirjastossa korttityyppi on `custom:teddycloud-tonie-library-card`, jonka osalta Toniebox `custom:teddycloud-homeassistant-card`.

<a name="bibliothek-bleibt-leer"></a>

### Kirjasto pysyy tyhjänä

Aseta luku päälle Toniebox. Testi **Kehittäjän työkalut → Ehdot**onko mediasoitin olento `content_audio_id` Vastaanotamme. Ilman tunnustamistietoja integraatio ei voi Tonie tallennus automaattisesti.

<a name="bild-titel-oder-laufzeit-fehlen"></a>

### Kuva, otsikko tai kesto puuttuu

Tarkista mediasoittimen ominaisuudet `content_audio_id`, `catalog_status`, `catalog_match`, `cover_url`, `media_duration` sekä `duration_source`. Lisätietoja annetaan jäljempänä **Asetukset → Järjestelmä → Protokollat**Set state... ei korvaa vastaanotettua MQTTtiedot.

<a name="einstellungen-werden-nicht-sofort-übernommen"></a>

### Asetusta ei hyväksytä välittömästi

Ohjaimet muuttavat äänenvoimakkuuden rajoja ja LED- Kirkkaus. Komentoja ei voi antaa ennen seuraavaa *Tuoreustarkastus* Tule voimaan. Palaute laatikosta vahvistaa muutoksen.

<a name="updates-und-support"></a>

## Päivitykset ja tuki

**Saatavilla olevat versiot (12. joulukuuta 2026):**

| Versio | Tila |
| --- | --- |
| [v0.7,0](https://github.com/mirkohd1999/TeddyCloud-Home-Assistant-Integration/releases/tag/v0.7.0) | Nykyinen vakaa versio mainitusta asemasta |
| [v0. 6.11](https://github.com/mirkohd1999/TeddyCloud-Home-Assistant-Integration/releases/tag/v0.6.11) | Fallback-versio |
| v0.6.10 ja vanhemmat | Ei enää saatavilla julkaisuna tai versiona |

Uusin vakaa versio löytyy alla [Nykyinen julkaisu](https://github.com/mirkohd1999/TeddyCloud-Home-Assistant-Integration/releases/latest). Palatessaan vanhempi versio, kotiassistentti varmuuskopio suositellaan etukäteen. Jo asennettuja vanhempia versioita ei automaattisesti poisteta poistamalla julkaisut.

**Päivitys:** Pois Home Assistant 2026.11 päivitykset löydät osoitteesta **Asetukset → Päivitykset**. Vanhoille versioille, asenna päivitys yli HACSLentoonlähtö Home Assistant lataa sitten uudelleen käytettyjen laitteiden kojelauta.

**Poista kaikki:** Kuten ylläpitäjä, poista TeddyCloud- Kotouttaminen **Asetukset → Laitteet ja palvelut** ja sitten poistaa ne markkinoilla (2026.11) tai HACS (2026,10:een asti). Poistaessasi viimeisintä konfiguroitua ruutua, kirjastoa, omia nimikkeitä, latauksia, figuuriarkistoa, integraatiometadataa ja automaattisesti ohjattua TeddyCloud- Kortin resurssit on poistettu. Käynnissä olevat taustatehtävät lopetetaan etukäteen. Jos laaditaan lisää laatikoita, yhteisesti vaaditut tiedot jäävät jäljelle.

Henkilökohtaisesti luotu kojelaudan kokoonpanot ja manuaalinen YAMLResurssit eivät muutu automaattisesti. Ulkomaiset kuvat ja resurssit säilyvät.

**Kysymykset ja virheet:** [GitHubAvaaminen - Aihe](https://github.com/mirkohd1999/TeddyCloud-Home-Assistant-Integration/issues)Ole kiltti, kotiapulainen. TeddyCloud- ja integrointiversio sekä asiaankuuluvat virheviestit. Älä julkaise salasanoja tai rahakkeita.

<a name="rechtliche-hinweise--disclaimer"></a>

## Oikeudellinen huomautus / vastuuvapauslauseke

Tämä hanke on riippumaton, epävirallinen avoimen lähdekoodin integrointi Home Assistant sekä TeddyCloud.

Tonies GmbH:lle tai muille asiaan liittyville oikeudenhaltijoille ei ole liikeyhteyttä. Hanke ei ole virallinen tuote tonies tai TeddyCloud.

Kaikki tuotemerkit, tuotenimet, kuvakuvat ja kuuntelunäytteet kuuluvat niiden oikeuksien haltijoille.

Integraatio palvelee hallita ja visualisoida Tonieboxen sekä TonieKokoelmia. Sen tarkoituksena ei ole kiertää kopiointia koskevia suojatoimenpiteitä eikä levittää tekijänoikeudella suojattua sisältöä.

• GPL-2.0-onlyTämän projektin lisenssi ei ulotu ulkomaisiin brändeihin, kuviin, äänitiedostoihin tai luettelotietoihin.

Vanhempi, alun perin alle MIT julkaistut versiot hankkeesta ovat mirkohd1999 lisäksi jäljempänä GPL-2.0-only edellyttäen, että tarvittavat oikeudet ovat käytettävissä. Jo myönnetyt MIT-Oikeudet säilyvät; Vanhempien versioiden osalta voidaan valita vastaava lisenssi. Vanhojen julkaisujen ja versiotunnisteiden poistaminen ei muuta näitä olemassa olevia oikeuksia. Kolmansien osapuolten sisältöön ja lisenssiehtoihin ei edelleenkään vaikuta. Yksityiskohtaiset tiedot on esitetty [Todistusilmoitukset](NOTICE).

Oikeuksien haltijat voivat esittää kysymyksiä tai valituksia yhteysmahdollisuuksista GitHubYhteysprofiilit minulle.

**Tekijänoikeudet:** © 2026 [mirkohd1999](https://github.com/mirkohd1999)

**Lupakirja:** [Vain GNU General Public License v2.0GPL-2.0-only)](LICENSE) · [Todistusilmoitukset](NOTICE) · **Lataukset:** [Nykyinen julkaisu](https://github.com/mirkohd1999/TeddyCloud-Home-Assistant-Integration/releases/latest)
