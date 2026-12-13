<!-- source-sha256: c79fd779113236affd11ff5add07c6698944832d840e54b2c079a46cf8866e1f; generator-sha256: f09f1186c228b86dce177b41a9cb5f90b277ebb0c4857002a32fbdca4b55fe77 -->
<!-- readme-languages:start -->
[Deutsch](README.md) · [English](README.en.md) · [Français](README.fr.md) · [Español](README.es.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Português](README.pt.md) · [Čeština](README.cs.md) · [Dansk](README.da.md) · [Svenska](README.sv.md) · [Norsk](README.nb.md) · [Suomi](README.fi.md) · [Türkçe](README.tr.md)
<!-- readme-languages:end -->

> Machine translation. [Original German README](README.md).

<a name="-teddycloud-home-assistant-integration"></a>

# 🧸 TeddyCloud Home Assistant Integrace

**Vaše Tonieboxen a TonieSbírka přímo v Home Assistant.**

Zobrazovat stav přehrávání, obrázky znaků a runtimes, spravovat limity hlasitosti a LEDJasnost a design palubní desky s odpovídajícími kartami.

[![Aktuelle Version](https://img.shields.io/github/v/release/mirkohd1999/TeddyCloud-Home-Assistant-Integration?label=Version)](https://github.com/mirkohd1999/TeddyCloud-Home-Assistant-Integration/releases/latest)
[![Lizenz: GPL-2.0-only](https://img.shields.io/badge/Lizenz-GPL--2.0--only-blue)](LICENSE)
[![Downloads gesamt](https://img.shields.io/github/downloads/mirkohd1999/TeddyCloud-Home-Assistant-Integration/total?label=Downloads%20gesamt)](https://github.com/mirkohd1999/TeddyCloud-Home-Assistant-Integration/releases)
[![Downloads aktuelle Version](https://img.shields.io/github/downloads/mirkohd1999/TeddyCloud-Home-Assistant-Integration/latest/total?label=Downloads%20aktuell)](https://github.com/mirkohd1999/TeddyCloud-Home-Assistant-Integration/releases/latest)
![Sprachen](https://img.shields.io/badge/Sprachen-14-blue)

[![Open HACS Repository on My Home Assistant](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=mirkohd1999&repository=TeddyCloud-Home-Assistant-Integration&category=integration)

<a name="inhalt"></a>

## Obsah

- [Funkce](#funktionen)
- [Instalace](#installation)
- [Přístrojová deska](#dashboard)
- [Světlo](#licht)
- [Self- tvar](#selbst-gestalten)
- [Tonie- Knihovna](#tonie-bibliothek)
- [MQTT a ušní knoflíky](#mqtt-und-ohrtasten)
- [Obrázky a doba trvání](#bilder-und-laufzeit)
- [Oprava chyb](#fehlerbehebung)
- [Aktualizace a podpora](#updates-und-support)
- [Právní upozornění / zamítnutí](#rechtliche-hinweise--disclaimer)

<a name="funktionen"></a>

## Funkce

| Oblast | Příležitosti |
| --- | --- |
| Tonieboxen | Automaticky přes MQTT Rozpoznávat nebo přidávat ručně; Správa více krabic |
| Reproduction | Zobrazit název, obrázek obrázku, stav přehrávání a odhadovaný runtime |
| Stav offline | Rozpoznávat chybějící činnost boxu a zvážit současné rozhlasové hry na základě jejich doby provozu |
| Objem | Čtěte aktuální hlasitost a nastavte reproduktor a limity sluchátek |
| LED | Osvětlení vypnuto, tlumeno nebo na místech |
| Světlo | Aktivovat a ztlumit lampy v přístrojové desce; nepovinné TonieBarevný a aplikovaný senzor sledovat |
| Stav | Zobrazit stav nabíjecí stanice a události s uchem |
| Přístrojová deska | Osm šablon, živý náhled a volně určitelné stavební bloky |
| Knihovna | Tonies automaticky sbírat, hledat, třídit a spravovat společně |
| Vzorky pro poslech | Spustit a zastavit dostupné odposlouchávací vzorky přímo na palubní desce |
| Jazyky | Automaticky zobrazit mapy přístrojové desky ve 14 jazycích |

**Omezení:** Přehrát / Pauza a aktuální objem Toniebox nelze ovládat na dálku. Spolehlivé procento baterií a skutečná poloha přehrávání nejsou k dispozici. Uvedený pokrok se odhaduje. Hlášený stav nabíjecí stanice nepotvrzuje aktivní proces nabíjení. omezení objemu a LED-Nastavení lze provést pouze na následující *Kontrola čerstvosti* s Toniebox být účinné.

<a name="installation"></a>

## Instalace

> **Poznámka k: Home Assistant:** Od verze **2026.11** je: HACS jako [Marketplace (Marketplace)](https://www.home-assistant.io/integrations/marketplace/) přímo v Home Assistant integrovaný. Najdete ho pod **Nastavení → Obchodní místo**. Až do verze 2026.10 včetně platí předchozí verze HACS- Návod. Už je konec. HACS Při změně se automaticky přijímají nainstalovaná rozšíření. • HACS- Tlačítko nahoře pořád funguje.

<a name="voraussetzungen"></a>

### Podmínky

- Home Assistant S nábytkem [MQTTIntegrace](https://www.home-assistant.io/integrations/mqtt/)
- Jedna. [TeddyCloudServery](https://github.com/toniebox-reverse-engineering/teddycloud), které TonieboxÚdaje o MQTTBroker posílá
- [Marketplace](https://www.home-assistant.io/integrations/marketplace/) vypnuto Home Assistant 2026.11 nebo [HACS](https://www.hacs.xyz/) pro starší verze domácí asistentky pro doporučenou instalaci
- Přístup k internetu, pokud mají být obrázky, runtimes a odposlouchávací vzorky načteny z online katalogu

Integrace využívá stávající MQTTpřipojení Home Assistant. Dodatečné MQTT-Přístup data není vyžadován. Bude jako **Integrace** instalován, ne jako add- on.

<a name="direkt-über-den-marktplatz-ab-home-assistant-202611"></a>

### Přímo přes trh (off) Home Assistant 2026.11)

1. Otevírání **Nastavení → Obchodní místo** Nebo ji použít. HACS- Tlačítko nahoře.
2. Hledat **TeddyCloud Home Assistant Integrace**Otevřít hit a vybrat **Instalace**.
3. Sledujte dialog o nastavení. Vyberte **Automatické vyhledávání** nebo **Přidat ručně** a nastavit název a barvu rámečku. Pokud se neobjeví dialog o nastavení, otevřete **Nastavení → Zařízení a služby → Přidat integraci**Vypnout Home Assistant nové v případě potřeby.

<a name="direkt-über-hacs-bis-home-assistant-202610"></a>

### Přímo nad HACS (celkem) Home Assistant 2026.10)

1. Klikněte na **Otevřít HACS Úložiště**-Tlačítko nahoře nebo otevřené HACS a hledat **TeddyCloud Home Assistant Integrace**.
2. Otevřít hit a stáhnout nejnovější publikovanou verzi.
3. **Ukončit Home Assistant nové.**
4. Otevírání **Nastavení → Zařízení a služby → Přidat integraci**.
5. Hledat **TeddyCloud Home Assistant Integrace**.
6. Vyberte **Automatické vyhledávání** nebo **Přidat ručně** a nastavit název a barvu rámečku.

Přepnout Toniebox pro automatické vyhledávání nebo nastavení obrázku. Bez MQTTTichá skříňka nemůže být spolehlivě zjištěna. Případně můžete zadávat ID rámečku ručně.

<a name="alternative-benutzerdefiniertes-repository"></a>

### Alternativa: Vlastní úložiště

Pokud se integrace v hledání neobjeví, přidejte úložiště ručně.

**Vypnout Home Assistant 2026.11:** Otevírání **Nastavení → Obchodní místo → Přidání přes odkaz** (anglicky: Přidat z odkazu), uveďte níže uvedené GitHub- Adresa a potvrzení. Pozvěte se, když se zavoláte. GitHub- Účet. V případě potřeby vyberte typ **Integrace** Pak nainstalujte záznam.

**Do Home Assistant 2026.10:**

1. Otevírání **HACS → → Vlastní úložiště**.
2. Zadejte tuto adresu:

   ```text
   https://github.com/mirkohd1999/TeddyCloud-Home-Assistant-Integration
   ```

3. Vyberte typ **Integrace** Přidat úložiště.
4. Hledat HACS po **TeddyCloud Home Assistant Integrace** Stáhněte si nejnovější publikovanou verzi.
5. Ukončit Home Assistant Obnovit a přehodnotit integraci **Nastavení → Zařízení a služby** Jedna.

<a name="manuell-ohne-marktplatz-oder-hacs"></a>

### ručně bez trhu nebo HACS

1. Obviňte úředníka [Instalační balíček `teddycloud_homeassistant.zip`](https://github.com/mirkohd1999/TeddyCloud-Home-Assistant-Integration/releases/latest/download/teddycloud_homeassistant.zip) Dolů.
2. Vybalte obsah balení ZIP přímo po `/config/custom_components/teddycloud_homeassistant/`. Vytvořit složku v případě potřeby. Soubor `manifest.json` Musí být přímo v této složce.
3. Ukončit Home Assistant Obnovit a začlenit integraci **Nastavení → Zařízení a služby** kromě toho.

<a name="dashboard"></a>

## Přístrojová deska

Integrace automaticky integruje jejich zdroj karet do úložiště palubní desky, kdykoli je to možné.

1. Otevřít palubní desku a vybrat **Upravit → Přidat mapu**.
2. Vyberte **TeddyCloud Home Assistant Integrace**.
3. Vyberte Toniebox a podřízení. S jedním shodným políčkem se obvykle vybírá automaticky.
4. Zkontrolujte náhled a uložte kartu.

| Podání | Obsah |
| --- | --- |
| **Všechno** | Hráč a TonieboxNastavení |
| **Hudba** | TonieObrázek a název |
| **Kompaktní** | Space-saving strip |
| **Velký obrázek** | Obrázek, název a doba trvání |
| **Dlaždice** | Obrázek, název a status jako dlaždice |
| **Stav** | Přehrávání, nabíjecí stanice, hlasitost a ušní tlačítka |
| **VÝDAJE** | limit reproduktoru, limit sluchátek a LED |
| **Self- tvar** | Vlastní stavební kameny, objednávky a šířky |

<a name="einblicke"></a>

### Náhledy

| Hudba | Self- tvar | VÝDAJE |
| :---: | :---: | :---: |
| <img src="docs/images/dashboard-player.png" alt="Musikansicht mit Toniebox und Wiedergabestatus" width="280"> | <img src="docs/images/dashboard-custom.png" alt="Eigene Zusammenstellung mit Bild, Titel und Laufzeit" width="280"> | <img src="docs/images/dashboard-settings.png" alt="Lautsprecherlimit, Kopfhörerlimit und LED-Helligkeit" width="280"> |

Název displeje, barva rámečku, zobrazení obrázku a ID manuální jednotky naleznete v editoru karty pod **Další nastavení (nepovinné)**.

Hráčská karta, která TonieKnihovní editoři a editoři karet se řídí jazykem uživatelského profilu Domácí asistent. Podpora je poskytována pro německé, anglické, francouzské, španělské, italské, nizozemské, polské, portugalské, české, dánské, švédské, norské (Bokmål), finské a turecké. Nepodporovaný jazyk používá angličtinu. Názvy rozhlasových her, jména znaků a dokonce i jména v krabicích nejsou přeloženy.

<a name="licht"></a>

## Světlo

1. Otevírání **Nastavení → Zařízení a služby → TeddyCloud Home Assistant Integrace → Konfigurace**.
2. Vybrat pod **Světlo** Jedna nebo více stávajících lamp domácí asistentky a zachránit je.
3. Otevřete palubní desku a vyberte si **Editace → Přidání mapy → TeddyCloud Světlo**.
4. Vyberte přidružené Toniebox Vypnout. Samostatná světelná karta nabízí tlačítko zapnuto / vypnuto, ovládání jasu a vypínač pro TonieAutomatické osvětlení.

Ovládání světla je výhradně na této vlastní kartě. • TonieboxKarty neobsahují ovládání světla. Stmívač ovládá pouze světelné zdroje s funkcí jasu; při 0% jsou vypnuty.

Automat je ze začátku vypnutý. Aktivujte je **Automatické zapínání**; jejich stav je udržován po restartování. Používá stávající senzory. **Tonie Vydáno** a **TonieBarva**: Supposed figura přepne na světlo. Po odstranění nebo uplynutí předpokládané doby přehrávání se světlo vypne. To platí také, jakmile je pole nahlášeno jako offline; zůstává normální offline zpoždění.

Stávající TonieBarevný senzor preferuje jasně barevný bod postavy. Jednobarevné pozadí obrazu na okraji obrázku jsou maskovány v tomto světle rozpoznávání barev. Například, Benjamin používá barvu svého oblečení místo reprezentace šedé jako bílé světlo lampy. Karta ukazuje použitou barvu světla a automatický stav. V obrázcích bez barevných povrchů, barva světla může být stále neutrální.

• TonieBarevný senzor a jeho atribut `rgb_color` poskytují stejnou lepší barvu, že světlo také používá. Žádný jiný senzor není nutný. V případě změny barvy je jas lampy zachován.

Bez platné barvy obrázku je zachována předchozí barva světla. Světlomety bez barevné funkce mohou být stále zapnuty / vypnuty a pokud jsou podporovány, ztlumeny. Ruční osvětlení funguje také, když je hlášené offline Toniebox. Ovládání s automatickým vypnutím Tonie-Neměň světlo.

<a name="selbst-gestalten"></a>

## Self- tvar

Vybrat v editoru karet **Self- tvar**. Aktivovat požadované stavební bloky a třídit je s **↑ / ↓**.

Dostupný obrázek /Toniebox, název a název boxu, stav přehrávání, nabíjecí stanice, runtime / progress, aktuální objem, limit reproduktoru, limit sluchátek, LED-Jasnost a ušní knoflíky.

Pro různé šířky:

1. Vybrat pod **Uspořádání** Volba **Dlaždice**.
2. Zadejte celkový počet **Sloupce** 1,2 nebo3.
3. Vyberte pro každý aktivní modul **Sloupec 1**, **2 sloupce** nebo **Celá šířka**.
4. Zkontrolujte náhled a uložte kartu.

Na úzkých obrazovkách jsou dlaždice automaticky uspořádány mezi sebou.

<details>
<summary>Nepovinné YAMLPříklad</summary>

Vizuální editor vytváří konfiguraci automaticky. Pro ruční zařízení:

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

Nahradit ukázkový subjekt se skutečným ID pod **Nastavení → Zařízení a služby → Subjekty**Další identifikátory modulu jsou: `progress`, `volume`, `speaker`, `headphone` a `ears`.

</details>

<a name="tonie-bibliothek"></a>

## Tonie- Knihovna

**Vaše Tonies - automaticky shromažďovány a jasně uspořádány na jednom místě.**

![Tonie-Bibliothek mit Figuren, Hörproben-Buttons und farbiger Markierung der zuletzt gehörten Figur](docs/images/tonie-bibliothek.png?v=3e78dd449471)

Knihovna je vlastní palubní karta. Uloženo Tonies zůstat viditelné, i když ne Toniebox je zapnutý.

<a name="einrichten"></a>

### Nastavení

Správce přístrojové desky otevře **Upravit → Přidat mapu**, vybrat **TeddyCloud Tonie- Knihovna** a uložit kartu.

Pro ruční kartu:

```yaml
type: custom:teddycloud-tonie-library-card
```

<a name="sammeln-und-verwalten"></a>

### Sběr a řízení

- **Automatické shromažďování:** Jednou nové audio ID z Toniebox Bude přijato, Tonie uchovávány.
- **Skrýt systémové zvuky:** Uznané startovní znělky a systémová hlášení se ve sbírce neobjevují.
- **Třídění:** Často slyšet Tonies nahoře. Číslo je založeno na nových detekcích nebo seznamech.
- **Hledat:** Vyhledávací pole filtruje společnou sbírku podle názvu.
- **Zpracování:** Administrátoři mohou přizpůsobit název, runtime a image. Podpora adres obrázků a JPG-, PNG- a WebP-Nahrává až 2 MB.
- **Přidat ručně:** Správce může Tonies Přidejte audio ID.
- **Smazat:** Registrovaní uživatelé mohou odebrat záznamy po potvrzení.

Audio ID není zobrazeno na dlaždicích. Administrátoři je najdou při editaci pod **Technické podrobnosti**. Při manuálním přidání se jedná o povinné pole.

<a name="hörproben-direkt-im-dashboard"></a>

### Poslouchání vzorků přímo v palubní desce

V Tonies Vzhled s dostupným vzorkem ucha **▶ Zkouška poslouchání** hned vedle ostatních akcí dlaždice. Na začátku se tlačítko změní **■ Přestaňte**. Test poslechu se hraje na zařízení, kde je palubní deska otevřena. Neexistuje žádný další hráč, progress bar, čas nebo přehrávání menu. Při spuštění dalšího testu poslechu nebo opuštění palubní desky končí aktuální přehrávání. Žádné externí webové stránky nejsou otevřeny.

Jediný zdroj je [Tonies- json katalog](https://github.com/toniebox-reverse-engineering/tonies-json). Audio ID určuje odposlouchávací vzorek a tím i verzi obsahu a jazyk. Bez jasného katalogového záznamu a uloženého odposlouchávacího odkazu se neobjeví žádné tlačítko.

Údaje z katalogu se pravidelně aktualizují. S **Aktualizace vzorků sluchu** Kromě toho lze srovnání stávající kolekce spustit ručně. Integrace ukládá pouze odkaz na odposlouchávací vzorek. Audio soubory nejsou staženy ani v Home Assistant nebo TeddyCloud uchovávány. Prohlížeč načte vzorek přímo přes HTTPS pouze při přehrávání.

Pro administrátory a běžné uživatele jsou k dispozici vzorky pro poslech. Nebudeš na Toniebox přehrál a nezměnil frekvenci ani označení posledního slyšeného čísla.

<a name="häufigkeit-letzte-figur-und-doppelte-einträge"></a>

### Frekvence, poslední číslice a duplicitní položky

Nejčastěji uznávané Tonies nahoře. Dočasné skladování MQTTZprávy nezvyšují měřič.

Poslední známý Tonie Každý box obdrží rámeček v nastavené barvě pole. Vícenásobné krabice používají stejné Tonie Nakonec se zobrazí několik barevných kroužků. Zvuky systému nenahrazují skutečnou postavu.

Audio ID, že katalog jednoznačně přiřazuje ke stejnému obsahu jsou prezentovány jako mapa. Čítače se kombinují a upřednostňují vlastní data. Samotné tituly nestačí k tomu, aby se daly dohromady, takže různé epizody zůstávají oddělené.

<a name="bibliothek-sichern-und-wiederherstellen"></a>

### Uložit a obnovit knihovnu

Administrátoři naleznete v dolní části karty knihovny **Uložit a obnovit knihovnu**.

- **Bezpečnost stahování** Vytvoří soubor ZIP s postavami, vlastními tituly, runtimes, barvami, potvrzenými funkcemi audio ID, čítači a uloženými obrázky znaků. Externí adresy obrazu a zvukové vzorky zůstávají odkazy; Audio soubory nejsou uloženy. ID rámečku a aktuální stavy přehrávání se nepředávají.
- **Dovážející jistota** Zkontroluje soubor a nejprve zobrazí počet nových a stávajících záznamů, obrázků a konfliktů. Do té doby se knihovna nezmění.
- **Aplikujte import nyní** Ve výchozím nastavení přidává nové položky a chybějící informace. Stávající vlastní informace jsou uchovávány. Náhrada je: **Stávající informace explicitně přepínají se zálohou** být aktivován. Čítače uznání se při opakovaném dovozu nepřidávají.

Náhled je platný po dobu deseti minut a je vázán na administrátorský relaci a stav zaškrtnuté knihovny. Pro dočasné změny prosím **Zkontrolujte znovu** Hlasování. Podporovány jsou maximálně 32 MB ZIP, 64 MB vyložená data a 5000 vstupů. Uložené obrázky se při dovozu přenášejí do soukromé paměti obrazu. Formát ZIP je přenosná záloha knihovny a doplňuje kompletní zálohování systému Home Assistant.

<a name="berechtigungen"></a>

### Hodnocení

| Akce | Správce | Běžní registrovaní uživatelé |
| --- | :---: | :---: |
| Zobrazit a hledat sbírku | ✓ | ✓ |
| Přehrát vzorky poslechu v palubní desce | ✓ | ✓ |
| Tonies Smazat | ✓ | ✓ |
| Tonies Přidat ručně | ✓ | — |
| Exportní a importní knihovna | ✓ | — |
| Upravit název, runtime a obrázky | ✓ | — |

Všichni registrovaní uživatelé vidí stejnou běžnou sbírku. Změny platí pro celý systém asistentů. práva na zpracování jsou kontrolována na straně serveru; anonymní uživatelé nemají přístup.

Sběr vychází z obdržených údajů o uznání. Kompletní předchozí historie použití Toniebox nelze následně číst. Můžete znovu nastavit chybějící čísla nebo je ručně přidat jako administrátor. Vlastní informace nejsou přepsány katalogovými údaji.

<a name="mqtt-und-ohrtasten"></a>

## MQTT a ušní knoflíky

• Toniebox hlásit jejich údaje o: TeddyCloud a MQTT- Broker Home Assistant. Témata se vztahují na tento režim:

```text
<MQTT-Präfix>/box/<Box-ID>/<Feld>
```

Příklad: `teddyCloud/box/DEINE_BOX_ID/Playback`. Předpona je detekována při hledání nebo nastavena ručně; standard je: `teddyCloud`.

Pro Box poskytuje integraci přehrávače čtecích médií, nastavení pro limit reproduktoru, limit sluchátek a LED stejně jako senzory pro aktuální hlasitost a obě ušní tlačítka připravena. Název a barva lze použít pod **Nastavení → Zařízení a služby → TeddyCloud Home Assistant Integrace → Konfigurace** Změna.

| Ušní tlačítko | MQTTPole |
| --- | --- |
| Velké ucho | `VolUp` |
| Malé ucho | `VolDown` |

Senzory uší se krátce mění při detekci aktivace `pressed` a po jedné sekundě `released`. Uložené uchovávané zprávy nespouští stisknutí klávesy. Displej nepoužívá pulty ani časové razítka. Senzory hlásí provoz na krabici; Jejich aktuální objem nelze ovládat na dálku.

<a name="bilder-und-laufzeit"></a>

## Obrázky a doba trvání

Integrace hledá obrázky, runtimes a odposlouchávání vzorků v [ToniesKatalog](https://github.com/toniebox-reverse-engineering/tonies-json). Pokud chybí jasný hit, náhradní obrázek nebo **Neznámá doba trvání**. Administrátoři mohou doplnit informace v knihovně.

<a name="geschützte-bildspeicherung"></a>

### Chráněné úložiště obrazu

Obrázek obrázky a vlastní knihovny nahrávání jsou pod `/config/.storage/teddycloud_homeassistant/images/` a nejsou veřejně `/local/` poskytnuté. Integrace je přináší prostřednictvím ověřeného cílového parametru domácí asistentky. Karty na palubní desce používají krátké podepsané adresy a automaticky je obnovují.

Hledání obrázku MQTT a indikátory stavu pracují s indexem paměti. Přístupy souborů běží v Home Assistant executor tak, že pomalé paměťové média neblokují smyčku Home Assistant event.

Vědomě uložené externí adresy obrazu a vlastní `/local/`Soubory mimo adresáře integrace zůstávají pod vaší kontrolou a nebudou změněny.

Pokud TeddyCloud nedosažitelné adresy obrázků, jako například `http://localhost/...` Zpráva, zkontrolujte možnosti integrace **TeddyCloudAdresa pro obrázky na obalu**.

<a name="fehlerbehebung"></a>

## Oprava chyb

<a name="verbindung-prüfen-und-diagnose-herunterladen"></a>

### Zkontrolujte spojení a diagnózu stahování

Otevírání **Nastavení → Zařízení a služby → TeddyCloud → Nastavit → Kontrola spojení**. Test ukazuje proud MQTT- Stav připojení, čerstvé zprávy, stav katalogu a dostupnost uloženého obrázku samostatně. Spící box není považován za chybu makléře. Externí adresy obrazu jsou označeny jako nekontrolované a nejsou staženy na základě pokusů.

Pro řešení problémů také **Stáhnout diagnózu** dostupné v nabídce integračního vstupu. Diagnóza zahrnuje čísla verzí, hodnoty technického stavu a velikosti knihovny. Neobsahuje názvy krabic, audio ID, názvy rádiových přehrávačů, adresy serveru, MQTT-Témata, přístupová data nebo podepsané adresy obrázku.

Normální nastavení naleznete pod **Nastavení → Toniebox a světlo nastavit**.

<a name="erkennung-beim-figurenwechsel"></a>

### Uznání změny číselných údajů

Názvy a obrazové zprávy jsou shromažďovány krátce tak, že dorazí v různých rychlostech MQTTzprávy jsou zpracovávány společně. Během hubnutí je současný úkol vyprázdněn; skladované znaky zůstávají v knihovně. Vlastní tituly a jasné katalogové hity mají přednost. Nejasné nebo protichůdné MQTTZprávy nepřepisují známé úkoly.

Není-li audio ID jednoznačně rozpoznáno, může se dočasně objevit bez názvu nebo obrázku. Samotné názvy nevedou ke sloučení nebo mazání záznamů.

### Toniebox offline

Offline rozpoznávání používá TeddyCloud Datum oznámení **Lastlaky**. Opakované zprávy se stejným starým časem nemají box on-line. Pokud chybí platná hodnota LastSeen, recepce slouží čerstvé MQTT- Oznámení jako náhrada.

Při nově uznaném spuštění přehrávání zůstává box se známým Tonie- Trvání do **odhadovaný konec plus 2 minuty bufferu** online. Opakované "hry" zprávy se nevracejí do tohoto období. Při odstraňování obrázku nebo při zastavení zprávy končí ochrana runtime.

Normální čekací doba je **5 minut** a mohou být umístěny na krabici pod **Nastavení → Zařízení a služby → TeddyCloud Home Assistant Integrace → Nastavení → Offline po chybějící činnosti box** n **1 až 120 minut** Najímání. Pak mapa ukazuje **Toniebox offline**. Zvolená barva rámečku je zachována v offline displeji.

Displej je odhad. Pokud je box během rozhlasové hry vypnut, může se zobrazovat online až do odhadovaného konce. Bez známého termínu platí pouze stanovené období činnosti.

<a name="toniebox-wird-nicht-gefunden"></a>

### Toniebox není nalezen

Zapněte krabici nebo nastavte obrázek. Zkontrolujte, zda: MQTT-Zprávy přicházejí pod příslušnou prefix a správné ID pole. V případě potřeby přidejte ID rámečku ručně.

<a name="karte-fehlt-oder-wird-nicht-geladen"></a>

### Karta chybí nebo není naložena

Ukončit Home Assistant Obnovit po instalaci a znovu načíst palubní desku. S úložišti palubní desky, integrace řídí svůj zdroj karty automaticky. V YAMLŘízené zdroje musí ručně zadat adresu modulu JavaScript poskytnutou integrací.

Pro knihovnu je typ karty `custom:teddycloud-tonie-library-card`, pro které Toniebox `custom:teddycloud-homeassistant-card`.

<a name="bibliothek-bleibt-leer"></a>

### Knihovna zůstává prázdná.

Umístěte postavu na zapnutou Toniebox. Test v **Vývojářské nástroje → Podmínky**zda je mediální přehrávač subjektem `content_audio_id` přijímá. Bez údajů o uznání integrace nemůže Tonie automaticky nahrávat.

<a name="bild-titel-oder-laufzeit-fehlen"></a>

### Obrázek, název nebo délka chybí

Zkontrolujte atributy přehrávače médií `content_audio_id`, `catalog_status`, `catalog_match`, `cover_url`, `media_duration` a `duration_source`. Další informace jsou uvedeny v **Nastavení → Systém → protokoly**"Stav nastavení" nenahrazuje přijatý MQTTúdaje.

<a name="einstellungen-werden-nicht-sofort-übernommen"></a>

### Nastavení nejsou okamžitě přijata

Regulátory mění objemové limity a LED-Jasnost. Příkazy nelze vydat až do dalšího *Kontrola čerstvosti* být účinné. Zpětná vazba z krabice potvrzuje změnu.

<a name="updates-und-support"></a>

## Aktualizace a podpora

**Dostupné verze (od 12. prosince 2026):**

| Verze | Stav |
| --- | --- |
| [v0. 7. 0](https://github.com/mirkohd1999/TeddyCloud-Home-Assistant-Integration/releases/tag/v0.7.0) | Současná stabilní verze uvedeného stavu |
| [v0.6.11](https://github.com/mirkohd1999/TeddyCloud-Home-Assistant-Integration/releases/tag/v0.6.11) | Verze Fallback |
| v0.6.10 a starší | Již není k dispozici jako verze nebo tag |

Nejnovější stabilní verze naleznete pod [Současná publikace](https://github.com/mirkohd1999/TeddyCloud-Home-Assistant-Integration/releases/latest). Při návratu do starší verze, domácí asistent zálohování se doporučuje předem. Již nainstalované starší verze nejsou automaticky odinstalovány odstraněním úniků.

**Aktualizace:** Vypnout Home Assistant 2026.11 najdete aktualizace na **Nastavení → Aktualizace**. Pro starší verze nainstalujte aktualizaci přes HACSVypnout Home Assistant poté znovu načíst palubní desku na použitá zařízení.

**Úplně odstraňte:** Jako administrátor, odstranit TeddyCloud- Integrace **Nastavení → Zařízení a služby** a pak odinstalovat na trhu (od 2026.11) nebo HACS (do 2026.10). Při odstranění posledního nakonfigurovaného boxu, knihovna, vlastní tituly, nahrávání, archiv figurek, integrační metadata a automaticky spravované TeddyCloud-Zdroje karet vymazány. Probíhající úkoly v pozadí jsou předem ukončeny. Jsou-li vytvořeny další kolonky, zůstávají společně požadované údaje.

Osobně vytvořené konfigurace přístrojové desky a manuál YAMLZdroje se automaticky nemění. Zahraniční obrazy a zdroje jsou zachovány.

**Otázky a chyby:** [GitHubZahájení - vydání](https://github.com/mirkohd1999/TeddyCloud-Home-Assistant-Integration/issues). Prosím domácí asistent, TeddyCloud- a integrační verze, stejně jako příslušné chybové zprávy. Nezveřejňujte hesla ani žetony.

<a name="rechtliche-hinweise--disclaimer"></a>

## Právní upozornění / zamítnutí

Tento projekt je nezávislou neoficiální integrací otevřených zdrojů pro Home Assistant a TeddyCloud.

Neexistuje žádné obchodní spojení s tonies GmbH nebo jiných zúčastněných držitelů práv. Projekt není oficiálním produktem tonií nebo TeddyCloud.

Všechny značky, názvy produktů, obrázky figurek a ukázky poslechu patří jejich držitelům práv.

Integrace slouží k řízení a vizualizaci Tonieboxen a TonieSbírky. Není určena k obcházení opatření na ochranu kopírování nebo k distribuci autorsky chráněného obsahu.

• GPL-2.0-onlyLicence tohoto projektu se nevztahuje na zahraniční značky, obrázky, audio soubory nebo katalogové údaje.

Starší, původně pod MIT publikované verze projektu jsou mirkohd1999 navíc níže GPL-2.0-only pokud jsou k dispozici nezbytná práva. Již poskytnuté MIT-Práva zůstávají; Pro tyto starší verze, příslušné licence lze vybrat. Odstranění starších vydání a verzí značek nemění tato stávající práva. Obsah tří stran a její licenční podmínky zůstávají nedotčeny. Podrobnosti jsou uvedeny v dokumentu [Oznámení o licenci](NOTICE).

Držitelé práv mohou klást otázky nebo stížnosti na kontaktní možnosti mého GitHubKontaktujte mě.

**Copyright:** © 2026 [mirkohd1999](https://github.com/mirkohd1999)

**Licence:** [GNU General Public License v2.0 pouzeGPL-2.0-only)](LICENSE) · [Oznámení o licenci](NOTICE) · **Ke stažení:** [Současná publikace](https://github.com/mirkohd1999/TeddyCloud-Home-Assistant-Integration/releases/latest)
