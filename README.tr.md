<!-- source-sha256: c79fd779113236affd11ff5add07c6698944832d840e54b2c079a46cf8866e1f; generator-sha256: f09f1186c228b86dce177b41a9cb5f90b277ebb0c4857002a32fbdca4b55fe77 -->
<!-- readme-languages:start -->
[Deutsch](README.md) · [English](README.en.md) · [Français](README.fr.md) · [Español](README.es.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Português](README.pt.md) · [Čeština](README.cs.md) · [Dansk](README.da.md) · [Svenska](README.sv.md) · [Norsk](README.nb.md) · [Suomi](README.fi.md) · [Türkçe](README.tr.md)
<!-- readme-languages:end -->

> Machine translation. [Original German README](README.md).

<a name="-teddycloud-home-assistant-integration"></a>

# 🧸 TeddyCloud Home Assistant entegrasyon

**Senin Senin Senin Tonieboxen ve senin TonieKoleksiyonu doğrudan içeride Home Assistant.**

Ekran oyun durumu, karakter görüntüleri ve runtimes, hacim sınırlarını yönetmek ve yönetmek LEDRadyatör ve panolarınızı eşleşen kartlarla tasarlayın.

[![Aktuelle Version](https://img.shields.io/github/v/release/mirkohd1999/TeddyCloud-Home-Assistant-Integration?label=Version)](https://github.com/mirkohd1999/TeddyCloud-Home-Assistant-Integration/releases/latest)
[![Lizenz: GPL-2.0-only](https://img.shields.io/badge/Lizenz-GPL--2.0--only-blue)](LICENSE)
[![Downloads gesamt](https://img.shields.io/github/downloads/mirkohd1999/TeddyCloud-Home-Assistant-Integration/total?label=Downloads%20gesamt)](https://github.com/mirkohd1999/TeddyCloud-Home-Assistant-Integration/releases)
[![Downloads aktuelle Version](https://img.shields.io/github/downloads/mirkohd1999/TeddyCloud-Home-Assistant-Integration/latest/total?label=Downloads%20aktuell)](https://github.com/mirkohd1999/TeddyCloud-Home-Assistant-Integration/releases/latest)
![Sprachen](https://img.shields.io/badge/Sprachen-14-blue)

[![Open HACS Repository on My Home Assistant](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=mirkohd1999&repository=TeddyCloud-Home-Assistant-Integration&category=integration)

<a name="inhalt"></a>

## Content Content Content

- [Fonksiyonlar](#funktionen)
- [Kurulum](#installation)
- [Dashboard](#dashboard)
- [Işık Işığı](#licht)
- [Self-shape](#selbst-gestalten)
- [Tonie- Kütüphane](#tonie-bibliothek)
- [MQTT ve kulak düğmeleri](#mqtt-und-ohrtasten)
- [Görüntüler ve süresi](#bilder-und-laufzeit)
- [Hata düzeltme düzeltme hatası](#fehlerbehebung)
- [Güncellemeler ve Destek](#updates-und-support)
- [Yasal bildirim / feragat](#rechtliche-hinweise--disclaimer)

<a name="funktionen"></a>

## Fonksiyonlar

| Alan Alanı | Olanaklar |
| --- | --- |
| Tonieboxen | Otomatik olarak üzerinde otomatik olarak MQTT Tanımlama veya manuel ekleyin; birden fazla kutuyu yönetin |
| Yeniden üretim | Show unvanı, figür resmi, oyun geri durumu ve tahmini runtime |
| Offline statüsü | Kayıp kutu aktivitesini tanır ve çalışan zamanlarına dayanan mevcut radyo oyunlarını düşünün |
| Cilt | Mevcut hacmi okuyun ve konuşmacı ve kulaklık limitleri |
| LED | Çıkış, dimmed veya yerlerde |
| Işık Işığı | Panelde Activate ve dim lambalar; Seçmeli TonieRenk ve uygulamalı sensör takip eder |
| Durum durumu | Ekran şarj istasyonu durumu ve kulak anahtar olayları |
| Dashboard | Sekiz şablon, canlı önizleme ve özgürce tasarımlanabilir bina blokları |
| Kütüphane Kütüphanesi | Tonies Otomatik olarak toplamak, arama, tür ve birlikte yönetmek |
| Dinleme örnekleri | Başlangıç ve doğrudan panoda mevcut dinleme örnekleri durdurun |
| Diller | Otomatik olarak 14 dilde pano haritalarını görüntülemek |

**Sınırlar:** Play/Pause ve mevcut hacmi Toniebox uzaktan kontrol edilemez. Güvenilir bir batarya yüzdesi ve gerçek bir oyun pozisyonu mevcut değildir. Yapılan ilerleme tahmin edilmektedir. Bir bildirilen şarj istasyonu durumu aktif bir şarj işlemi doğrulamıyor. hacim sınırları; ve LED-Settings sadece bir sonraki sırada yapılabilir *Freshness Check* The the the the Toniebox Etkili hale gelir.

<a name="installation"></a>

## Kurulum

> **Not to: Home Assistant:** sürümden beri **2026.11** : HACS As as as as as as as as as as as as as as as as as as as as as as as as as as as [Market (Marketplace)](https://www.home-assistant.io/integrations/marketplace/) Doğrudan doğrudan içeride Home Assistant Bütünleşik. Onu altında bulacaksınız **Ayarlar**2026.10 sürümü dahil olmak üzere, önceki versiyonlar geçerlidir. HACS-Instructions. Zaten çoktan bitti HACS Değiştirilen uzantılar otomatik olarak değiştiğinde kabul edilir. The The The The The The The The HACS-Amaton hala çalışıyor.

<a name="voraussetzungen"></a>

### Koşullar

- Home Assistant Doğdu ile [MQTTentegrasyon](https://www.home-assistant.io/integrations/mqtt/)
- Bir Biri [TeddyCloudServers](https://github.com/toniebox-reverse-engineering/teddycloud)hangisi, TonieboxVeriler üzerinde MQTTBroker gönderir
- [Market Market Market](https://www.home-assistant.io/integrations/marketplace/) kapalı Home Assistant 2026.11 veya [HACS](https://www.hacs.xyz/) Önerilen yükleme için eski ev asistan versiyonları için
- İnternet erişimi eğer görüntüler, runtimes ve dinleme örnekleri online katalogdan yükleniyorsa

Bütünleşme mevcut olanı kullanır MQTTbağlantı Home Assistant. Ek MQTT- Access data gerekli değildir. O kadar olacak **entegrasyon** kuruldu, ek olarak değil.

<a name="direkt-über-den-marktplatz-ab-home-assistant-202611"></a>

### Doğrudan pazar aracılığıyla (off) Home Assistant 2026.11)

1. Açılış **Ayarlar** Ya da onu kullanmak için kullanın. HACS-Amaton yukarıda.
2. Arama için **TeddyCloud Home Assistant entegrasyon**hit açın ve seçin **Kurulum**.
3. Kurulum diyalogunu takip edin. seçin **Otomatik olarak arama** veya **El ekleyin** ve kutu adı ve kutu rengi ayarla. Kurulum diyalogu ortaya çıkarsa, açık açık **Ayarlar ve Hizmetler → entegrasyon Ekle**Take-off Home Assistant Gerekirse yeni.

<a name="direkt-über-hacs-bis-home-assistant-202610"></a>

### Doğrudan HACS (toplam) Home Assistant 2026.10)

1. Click on the the the **Open Open Open Open HACS Repository**-Amaton üst veya açık HACS ve arama **TeddyCloud Home Assistant entegrasyon**.
2. hit açın ve en son yayınlanan sürümü indirin.
3. **Take-off Home Assistant Yeni.**
4. Açılış **Ayarlar ve Hizmetler → entegrasyon Ekle**.
5. Arama için **TeddyCloud Home Assistant entegrasyon**.
6. seçin **Otomatik olarak arama** veya **El ekleyin** ve kutu adı ve kutu rengi ayarla.

Anahtarlama Toniebox Otomatik arama veya bir rakam kurmak için. olmadan olmadan MQTTSessiz bir kutu güvenilir bir şekilde tespit edilemez. Alternatif olarak, kutu ID'ye manuel olarak girebilirsiniz.

<a name="alternative-benutzerdefiniertes-repository"></a>

### Alternatif: Özel repository

Eğer entegrasyon aramada görünmüyorsa, repository manuel ekleyin.

**Off Off Off Off Off Home Assistant 2026.11:** Açılış **Ayarlar → Market → Bağlantı ile Ekle** (İngilizce: Bağlantıdan ekleyin), aşağıdakileri verin GitHub-Address ve onaylayın. Kendini Ne Zaman Çağrılı GitHub-Account. Gerekirse türü seçin **entegrasyon** Sonra giriş yapın.

**Yukarıya Home Assistant 2026.10:**

1. Açılış **HACS → → Özel repositories**.
2. Bu adresi girin:

   ```text
   https://github.com/mirkohd1999/TeddyCloud-Home-Assistant-Integration
   ```

3. Tür seçin **entegrasyon** repository ekleyin.
4. Aramada Ara HACS After after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after after **TeddyCloud Home Assistant entegrasyon** En son yayınlanan sürümü indirin.
5. Take-off Home Assistant Yeni ve gerçek anlamda entegrasyon **Ayarlar ve Hizmetler** Biri.

<a name="manuell-ohne-marktplatz-oder-hacs"></a>

### Pazarsız, veya HACS

1. Resmi şarj [Kurulum paketi `teddycloud_homeassistant.zip`](https://github.com/mirkohd1999/TeddyCloud-Home-Assistant-Integration/releases/latest/download/teddycloud_homeassistant.zip) aşağı.
2. ZIP paketinin içeriği doğrudan sonra `/config/custom_components/teddycloud_homeassistant/`Gerekirse klasörü oluşturun. Dosya `manifest.json` Bu klasörde doğrudan olmalıdır.
3. Take-off Home Assistant Yenileme ve entegrasyon dahil **Ayarlar ve Hizmetler** Ayrıca.

## Dashboard

Entegrasyon otomatik olarak kart kaynaklarını mümkün olduğunda depolama panolarına entegre eder.

1. Bir pano açın ve seçin **Edit → Yorum ekle**.
2. seçin **TeddyCloud Home Assistant entegrasyon**.
3. seçin Toniebox ve teslim. Sadece bir eşleştirme kutusu ile, genellikle otomatik olarak seçilir.
4. Tanıtımı kontrol edin ve kartı kurtarın.

| Submission | Content Content Content |
| --- | --- |
| **Her Şey Her Şey Her Şey Her Şey Her Şey Her Şey Her Şey Her Şey Her Şey Her Şey Her Şey Her Şey Her Şey Her Şey Her Şey Her Şey Her Şey Her Şey Her Şey Her Şey Her Şey Her Şey Her Şey Her Şey Her Şey Her Şey Her Şey Her Şey Her Şey Her Şey Her Şey Her Şey Her Şey Her Şey Her Şey Her Şey Her Şey Her Şey Her Şey Her Şey Her Şey Her Şey Her Şey Her Şey Her Şey Her Şey Her Şey Her Şey Her Şey Her Şey Her Şey Her Şey Her Şey Her Şey Her Şey Her Şey Her Şey Her Şey Her Şey Her Şey Her Şey Her Şey Her Şey Her Şey Her Şey Her Şey Her Şey Her Şey Her Şey Her Şey Her Şey Her Şey Her Şey Her Şey Her Şey Her Şey Her Şey Her Şey Her Şey Her Şey Her Şey Her Şey Her Şey Her Şey Her Şey Her Şey Her Şey Her Şey Her Şey Her Şey Her Şey Her Şey Her Şey Her Şey Her Şey Her Şey Her Şey Her Şey Her Şey Her Şey Her Şey Her Şey Her Şey Her Şey Her Şey Her Şey Her Şey Her Şey Her Şey Her Şey Her Şey Her Şey Her Şey Her Şey Her Şey Her Şey Her Şey Her Şey Her Şey Her Şey Her Şey Her Şey Her Şey Her Şey Her Şey Her Şey Her Şey Her Şey** | Oyuncu ve Oyuncu TonieboxAyarlar |
| **Müzik Müzik Müzik** | TonieGörüntü ve başlık |
| **Compact Compact Compact** | Uzay tasarrufu |
| **Big Picture** | Resim, başlık ve süresi |
| **Kaplamalar** | Resim, başlık ve durum karolar olarak |
| **Durum durumu** | Playback, şarj istasyonu, hacim ve kulak düğmeleri |
| **Çözümler** | konuşmacı limit, kulaklık limiti ve LED |
| **Self-shape** | Kendi bina blokları, düzeni ve genişliği |

<a name="einblicke"></a>

### Görüntüleme Görüntüleme

| Müzik Müzik Müzik | Self-shape | Çözümler |
| :---: | :---: | :---: |
| <img src="docs/images/dashboard-player.png" alt="Musikansicht mit Toniebox und Wiedergabestatus" width="280"> | <img src="docs/images/dashboard-custom.png" alt="Eigene Zusammenstellung mit Bild, Titel und Laufzeit" width="280"> | <img src="docs/images/dashboard-settings.png" alt="Lautsprecherlimit, Kopfhörerlimit und LED-Helligkeit" width="280"> |

Ekran adı, kutu rengi, görüntü ekranı ve manuel bir varlık kimliği kart editörü altında bulunabilir **Ek ayarlar (isteğenim)**.

Oyuncu kartı, TonieKütüphane ve kart editörleri Home Asistan kullanıcı profilinin dilini takip eder. Destek Almanca, İngilizce, Fransızca, İspanyolca, İtalyanca, Hollandalı, Polonya, Portekiz, Çek, Danimarka, İsveç, Norveç (Bokmål), Finlandiya ve Türk için sağlanmaktadır. Desteksiz bir dil İngilizce kullanır. Radyo oyun başlıkları, karakter isimleri ve hatta ödül kutusu isimleri tercüme edilmez.

<a name="licht"></a>

## Işık Işığı

1. Açılış **Ayarlar → Cihazlar ve Hizmetler → TeddyCloud Home Assistant Bütünleşme**.
2. Under Select under **Işık Işığı** Bir veya daha mevcut ev asistanı lambalar ve onları kurtar.
3. Panonuzu açın ve seçin **→ Add Map → TeddyCloud Işık Işığı**.
4. İlişkiyi seçin Toniebox kapalı. Ayrı ışık kartı/off düğmesi, parlaklık kontrolü ve anahtar için sunar TonieOtomatik aydınlatma.

Işık kontrolü sadece bu kendi kartındadır. The The The The The The The The TonieboxKartlar ışık kontrolü içermiyor. Dimmer sadece parlak fonksiyonla lambalar kontrol eder;% 0'da kapalıdır.

Otomatik ilk başta çıkıyor. Onları onlarla birlikte etkinleştirin **Otomatik geçiş**Onların durumu yeniden başlardan sonra muhafaza edilir. Mevcut sensörleri kullanır **Tonie Sorun** ve **TonieRenkli Renk**: Işıkta süper ortaya çıkan bir rakam. Tahmin edilen oyun zamanının ortadan kaldırılması veya sona ermesi üzerine, ışık kilitleri kapalı. Bu aynı zamanda kutunun çevrimdışı olarak bildirdiği kadar da geçerlidir; Normal çevrimdışı gecikme kalır.

Mevcut mevcut TonieRenk sensörü, figürün açıkça renkli bir noktasını tercih eder. Görüntü kenarındaki tek renkli görüntü arka planları bu ışık renk tanımasında maskelenir. Örneğin Benjamin, beyaz bir lamba ışığı olarak griyi temsil etmek yerine kıyafetlerinin bir rengini kullanır. Kart, kullanılan ışık rengini ve otomatik durumu gösterir. Renkli yüzeyler olmadan rakamlarda, ışık rengi hala tarafsız olabilir.

The The The The The The The The TonieRenk sensörü ve onun özellikleri `rgb_color` ışığın da kullandığı aynı gelişmiş renk sağlar. Başka bir sensör gerekli değildir. Renk değişiklikleri durumunda, lamba parlaklık korunur.

Geçerli bir rakam rengi olmadan, önceki ışık rengi korunur. Renk fonksiyonu olmadan kartlar hala /off'a geçiş yapabilir ve desteklenense, dimmed. Manual aydınlatma ayrıca çevrimdışı bildirilen zaman çalışır Toniebox. Otomatik olarak kontrol kapalı Tonie- Işığı değiştirme.

<a name="selbst-gestalten"></a>

## Self-shape

Kart editöründe seçin **Self-shape**. İstenen bina bloklarını etkinleştirin ve onları onlarla birlikte sıralayın **↑ / ↓**.

Mevcut görüntü /TonieboxBaşlık ve kutu adı, playback statüsü, şarj istasyonu, runtime/progress, current volume, konuşmacı limit, kulaklık limiti, LED-Brightness ve kulak düğmeleri.

Farklı genişlikler için:

1. Under Select under **Düzenleme** seçenek **Kaplamalar**.
2. Toplam sayı girin **Köşeler** 1, 2 veya 3.
3. Her aktif modül için seçin **1.**, **2 sütun** veya **Tam genişlik**.
4. Tanıtımı kontrol edin ve kartı kurtarın.

Dar ekranlarda, karolar otomatik olarak birbirleri arasında düzenlenir.

<details>
<summary>Seçmeli Seçmeli Seçmeli Seçmeli YAMLÖrnek Örnek Örnek Örnek Örnek Örnek Örnek</summary>

Görsel editör konfigürasyonu otomatik olarak yaratır. Bir manuel cihaz için:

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

Örnek varlığı gerçek kimliğiniz altında değiştirin **Ayarlar ve Hizmetler → Entities**. daha fazla modül tanımlayıcıları şunlardır `progress`, `volume`, `speaker`, `headphone` ve `ears`.

</details>

<a name="tonie-bibliothek"></a>

## Tonie- Kütüphane

**Senin Senin Senin Tonies – otomatik olarak bir yerde toplanır ve açıkça düzenlenir.**

![Tonie-Bibliothek mit Figuren, Hörproben-Buttons und farbiger Markierung der zuletzt gehörten Figur](docs/images/tonie-bibliothek.png?v=3e78dd449471)

Kütüphane kendi pano kartıdır. Stored Tonies Görmemiş olsa bile, görünmez Toniebox Devam edilir.

<a name="einrichten"></a>

### Ayarlayın

A Dashboard Manager Opens **Edit → Yorum ekle**, seçin **TeddyCloud Tonie- Kütüphane** Ve kartı kurtar.

Bir manuel kart için:

```yaml
type: custom:teddycloud-tonie-library-card
```

<a name="sammeln-und-verwalten"></a>

### Toplama ve yönetme

- **Otomatik olarak toplama:** Yeni bir ses kimliği bir kez daha Toniebox Bu alınacak, alacak, Tonie depolanır.
- **Hide sistemi geliyor:** Jingles ve sistem duyuruları koleksiyonda görünmedi.
- **Sorting:** Sık sık sık sık sık duydum Tonies Yukarıda. Sayı yeni algılamalara veya listelere dayanmaktadır.
- **Arama:** Arama alanı, başlık tarafından ortak koleksiyonu filtreler.
- **İşleme:** Yöneticiler başlık, runtime ve görüntüyü özelleştirebilirler. Görüntü adresleri için destek ve JPG-, PNG- ve WebP-Uploads up to 2 MB.
- **El ekleyin:** Yöneticiler yönetebilir Tonies Bir ses kimliği ekleyin.
- **Delete:** Kayıt edilen kullanıcılar onay aldıktan sonra girişleri kaldırabilir.

Ses ID, karolarda görüntülenmez. Yöneticiler onları düzenlemeler altında düzenleme yaparken bulurlar **Teknik detaylar**Elle eklendiğinde, zorunlu bir alandır.

<a name="hörproben-direkt-im-dashboard"></a>

### Dinleme örnekleri doğrudan panoda

In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In Tonies Mevcut kulak örneği ile görünür **Dinleme testi** Sağ tarafta, karonın diğer eylemlerine. Başlangıçta, düğme değişiklikleri **KAY Stop Stop Stop**. Dinleme testi, panonun açık olduğu cihazda oynanır. Ek bir oyuncu yok, ilerleme bar, zaman veya oyun geri menü. Başka bir dinleme testi başlatır veya panodan ayrılırken, mevcut oyun gerisi biter. Dış web sitesi açılır.

Tek kaynak, [tonies-json katalog](https://github.com/toniebox-reverse-engineering/tonies-json). Ses ID dinleme örneklerini belirler ve böylece içerik versiyonu ve dili. Açık bir katalog isabetsiz ve saklanan bir örnek bağlantı olmadan, hiçbir düğme görünür.

Katalog verileri düzenli olarak güncellenecektir. With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With With **Konuşma örnekleri** Ayrıca, mevcut koleksiyon için karşılaştırma manuel olarak başlatılabilir. Bütünleştirme yalnızca dinleme örneği ile bağlantıya girer. Ses dosyaları ne indirilir ne de inilir Home Assistant veya TeddyCloud depolanır. Tarayıcı sadece oynarken örneği doğrudan HTTPS ile yükler.

Dinleme örnekleri yönetici ve normal giriş kullanıcıları için mevcuttur. Sen olmayacaksın Toniebox Geri oynadı ve ne frekansı ne de son duyulan figürün işaretini değiştirdi.

<a name="häufigkeit-letzte-figur-und-doppelte-einträge"></a>

### Frekans, son rakam ve tekrar giriş

En sık tanınanlar Tonies Yukarıda. Geçici depolama MQTTMesajlar sayacı arttırmaz.

Son Bilinen Tonie Her kutu set kutu renkte bir çerçeve alır. Birden çok kutu aynı şeyi kullanır Tonie Son olarak, birkaç renkli yüzük gösteriliyor. Sistem gerçek bir rakam değiştirmez.

Katalogun eşsiz bir şekilde aynı içeriğe atandığı Audio IDs bir harita olarak sunuldu. Counters birleştirilir ve kendi verileri tercih edilir. Sadece aynı başlıklar bir araya getirmek için yeterli değildir, böylece farklı bölümler ayrı kalır.

<a name="bibliothek-sichern-und-wiederherstellen"></a>

### Kütüphaneyi kurtarmak ve restore etmek

Yöneticiler kütüphane kartının altında bulunabilir **Kütüphaneyi kurtarmak ve restore etmek**.

- **Download security** Karakterlerle bir ZIP dosyasını oluşturun, kendi başlıkları, runtimes, renkler, doğrulanmış ses kimlik atamaları, karşıları ve saklanan karakter görüntüleri. Dış görüntü adresleri ve denetçi örnekleri bağlantı kalır; Audio dosyaları depolanmaz. Kutu kimlikleri ve mevcut oyun geri dönüş durumları iletilmemektedir.
- **Güvenliği ithal etmek** Dosyayı kontrol edin ve ilk olarak yeni ve mevcut girişlerin, görüntüler ve çatışmaların sayısını gösterir. O zamana kadar kütüphane değiştirilmeyecek.
- **Uygulama şimdi** Varsayılan olarak, yeni girişler ve eksik bilgiler ekliyor. Kendi bilgi sahibi olmak korunur. Değişim olacak: **Mevcut bilgi, yedekleme ile açıkça override** Aktif olun. Tanım sayacı tekrarlanan ithalata eklenmemektedir.

Tanıtım on dakika boyunca geçerlidir ve yönetici seansına ve kontrol edilen kütüphane durumuna bağlıdır. Interim değişiklikleri için lütfen **Tekrar tekrar kontrol edin** Voting. En fazla 32 MB ZIP, 64 MB paketsiz veriler ve 5.000 giriş destekleniyor. Kurtarılan görüntüler ithal edildiğinde özel görüntü hafızaya aktarılır. ZIP formatı taşınabilir bir kütüphane yedeklemedir ve Home Asistan'ın tam sistem yedeklemesini tamamlar.

<a name="berechtigungen"></a>

### Ratings

| Eylem | Yöneticiler | Normal kayıtlı kullanıcılar |
| --- | :---: | :---: |
| View ve arama koleksiyonu | ✓ | ✓ |
| Panoda dinleme örnekleri | ✓ | ✓ |
| Tonies Delete | ✓ | ✓ |
| Tonies El ekleyin | ✓ | — |
| İhracat ve ithal kütüphane | ✓ | — |
| Edit unvanı, runtime ve görüntüler | ✓ | — |

Tüm kayıtlı kullanıcılar aynı ortak koleksiyonu görürler. Değişiklikler tüm ev asistan sistemine uygulanır. Süreç hakları sunucu tarafında kontrol edilir; Anonim kullanıcıların erişimi yoktur.

Koleksiyon alınan tanıma verilerine göre ortaya çıkıyor. Tam bir önceki kullanım tarihi Toniebox Daha sonra okunamaz. Tekrar eksik rakamlar ayarlayabilir veya onları bir yönetici olarak ekleyebilirsiniz. Kendi bilgi katalog verileri tarafından yazılmamıştır.

<a name="mqtt-und-ohrtasten"></a>

## MQTT ve kulak düğmeleri

The The The The The The The The Toniebox Verilerini rapor edin: TeddyCloud ve MQTT- Broker için Home Assistant. konular bu programı takip eder:

```text
<MQTT-Präfix>/box/<Box-ID>/<Feld>
```

Örnek: Örnek: `teddyCloud/box/DEINE_BOX_ID/Playback`. Ön ek arama sırasında veya manuel olarak tespit edilir; standart: `teddyCloud`.

Pro Box, bir okuma aracının entegrasyonunu sağlar, konuşmacı limiti, kulaklık limiti ve LED Mevcut hacim ve her iki kulak düğmeleri için de sensörler hazır. Ad ve renk altında kullanılabilir **Ayarlar → Cihazlar ve Hizmetler → TeddyCloud Home Assistant Bütünleşme** Değişim.

| Ear düğmesi | MQTTField |
| --- | --- |
| Büyük kulak | `VolUp` |
| Küçük kulak | `VolDown` |

Kulak düğmesi sensörleri, tespit edilen bir davranışın üzerinde kısaca değişir `pressed` Ve bir saniye sonra `released`. Stored mesajları korudu bir anahtarstroke tetiklemiyor. Ekran, karşıları veya zamanları kullanmıyor. Sensörler kutudaki operasyonu rapor eder; Mevcut hacmi uzaktan kontrol edilemez.

<a name="bilder-und-laufzeit"></a>

## Görüntüler ve süresi

Görüntüler, runtimes ve dinleme örnekleri için entegrasyon aramaları [ToniesKataloğu Kataloğu](https://github.com/toniebox-reverse-engineering/tonies-json)Net bir hit eksikse, bir yedek görüntü veya **Süre bilinmiyor**. Yöneticiler kütüphanedeki bilgileri tamamlayabilirler.

<a name="geschützte-bildspeicherung"></a>

### Korumalı görüntü depolama

Şekil resimleri ve kendi kütüphane yüklemeleri altında `/config/.storage/teddycloud_homeassistant/images/` Ve halka açık değil `/local/` sağlanan. Bütünleşme onları otantik bir ev asistanı uç noktası aracılığıyla sunar. Panel kartları kısa ömürlü fotoğraf adreslerini kullanıyor ve otomatik olarak onları yeniliyor.

Görüntü arama için MQTT Durum göstergeleri hafıza indeksi ile çalışır. Dosya erişimleri Home Asistan executor'da çalışır, böylece yavaş depolama medyası Home Asistan olayı döngüsünü engellemez.

Bilinçli olarak dış görüntü adreslerini ve kendi kendi kendine depolanmış `/local/`Entegrasyon yönetmenlerinin dışındaki dosyalar sizin kontrolünüz altında kalır ve değiştirilemez.

If if if if if if if if if if if if if if if if if if if if if if if if if if if if if if TeddyCloud ulaşılamaz görüntü adresleri gibi `http://localhost/...` Rapor, entegrasyon seçeneklerini kontrol edin **TeddyCloudKapak görüntüleri için Adres**.

<a name="fehlerbehebung"></a>

## Hata düzeltme düzeltme hatası

<a name="verbindung-prüfen-und-diagnose-herunterladen"></a>

### Kontrol bağlantı ve indirmek

Açılış **Ayarlar → Cihazlar ve Hizmetler → TeddyCloud → Configure → Check connection**Test şu anki mevcut durumu gösteriyor MQTT- Bağlantı devleti, taze kutu mesajları, katalog durumu ve saklanan figür imajının ayrı olarak kullanılabilirliği. Uyku kutusu bir broker hatası olarak tedavi edilmez. Dış görüntü adresleri kontrol edilemez ve bir deneme temelinde indirilmemektedir.

Ayrıca sorun giderme için de **Bir tanıyı indirin** entegrasyon girişi menüsünde kullanılabilir. Tanı sürüm numaraları, teknik durum değerleri ve kütüphane boyutları içerir. Kutu isimleri içermiyor, ses kimlikleri, radyo oyun başlıkları, sunucu adresleri, MQTT-Topics, erişim verileri veya imzalanmış görüntü adreslerini.

Normal ayarlar aşağıda bulunabilir **→ Toniebox Ve ışığı ayarla**.

<a name="erkennung-beim-figurenwechsel"></a>

### Rakamların değişiminde tanınması

Başlık ve görüntü mesajları kısaca toplanır, böylece farklı hızlara ulaşır MQTTmesajlar birlikte işlenir. Kilo kaybı sırasında, mevcut atama ihmal edilir; Mağazalı karakterler kütüphanede kalır. Kendi başlıkları ve net katalog hitleri önceliklidir. Unclear veya çelişkili MQTTMesajlar bilinen atamaları yazmaz.

Bir ses kimliği eşsiz bir şekilde tanınmazsa, bir başlık veya görüntü olmadan geçici olarak görünebilir. Aynı başlıklar sadece birleşmeye veya girişlere yol açmaz.

<a name="toniebox-offline"></a>

### Toniebox çevrimdışı çevrimdışı

Offline tanıma kullanır TeddyCloud Tarih bildirilen tarih **Lastlakes**Aynı eski zaman ile tekrarlanan mesajlar kutuyu online tutmaz. Geçerli bir LastSeen değeri eksikse, resepsiyon taze hizmet eder MQTT-Değişim olarak değil.

Yeni tanınan bir oyun geri dönüş başladığında, kutu bilinen bir oyunla kalır Tonie- Süreye kadar **tahmini son artı 2 dakika buffer** Online. Tekrarlanan “oyunlar” mesajları bu dönemi yeniden başlatmaz. Şekilin kaldırılması veya bir stop mesajı sırasında, runtime koruma sona erer.

Normal bekleme süresi normal **5 dakika 5 dakika** Ve kutuya altında yerleştirilir **Ayarlar → Cihazlar ve Hizmetler → TeddyCloud Home Assistant Entegrasyon → Kompleks → Kayıp kutu aktivitesinin ardından Offline** Onda **1 ila 120 dakika** İşe alım. Sonra harita gösteriyor **Toniebox çevrimdışı çevrimdışı**. Seçilen kutu rengi çevrimdışı ekranda muhafaza edilir.

Ekran bir tahmindir. Kutu bir radyo oyununda kapatılırsa, tahmini sonuna kadar online görünebilir. Bilinen bir terim olmadan, sadece set aktivite süresi geçerlidir.

<a name="toniebox-wird-nicht-gefunden"></a>

### Toniebox bulunamadı

Kutuya dön veya bir rakam kurdu. Bunu kontrol edin: MQTT-Messages uygun ön ve doğru kutu ID'si altında gelir. Gerekirse kutu ID'yi manuel olarak ekleyebilirsiniz.

<a name="karte-fehlt-oder-wird-nicht-geladen"></a>

### Kart eksik veya yüklenemez

Take-off Home Assistant Kurulumdan sonra yeniden yükleme ve panoyu yeniden yükleyin. Depolama panoları ile, entegrasyon kart kaynağını otomatik olarak yönetir. In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In In YAMLYönetilen kaynaklar, entegrasyon tarafından sağlanan JavaScript modül adresini manuel olarak girmelidir.

Kütüphane için kart türü kart tipidir `custom:teddycloud-tonie-library-card`Bunun için Toniebox `custom:teddycloud-homeassistant-card`.

<a name="bibliothek-bleibt-leer"></a>

### Kütüphane boş kalır

Bir rakam üzerinde bir rakam Toniebox. Test in **Geliştirici Araçları → Şartlar**Medya oyuncu varlığı bir şeydir `content_audio_id` Kabul edin. Tanık veriler olmadan, entegrasyon kabul edilemez Tonie Otomatik kayıt.

<a name="bild-titel-oder-laufzeit-fehlen"></a>

### Resim, başlık veya süresi eksik

Medya oyuncu özelliklerini kontrol edin `content_audio_id`, `catalog_status`, `catalog_match`, `cover_url`, `media_duration` ve `duration_source`. Daha fazla bilgi aşağıda verilmiştir. **Ayarlar → Sistem → Protokoller**. "Set state" alınmaz MQTTVeriler.

<a name="einstellungen-werden-nicht-sofort-übernommen"></a>

### Ayarlar hemen kabul edilmez

kontrolörler hacim sınırlarını değiştirir ve LED-Brightness. Komutlar bir sonraki zamana kadar verilmez *Freshness Check* Etkili hale gelir. Kutudan gelen geri bildirimler değişikliği doğrular.

<a name="updates-und-support"></a>

## Güncellemeler ve Destek

**Mevcut versiyonlar (Aralık 12, 2026):**

| Version Version Version | Durum durumu |
| --- | --- |
| [v0.7.0](https://github.com/mirkohd1999/TeddyCloud-Home-Assistant-Integration/releases/tag/v0.7.0) | Bahsedilen durumun mevcut stabil versiyonu |
| [v0.6.11](https://github.com/mirkohd1999/TeddyCloud-Home-Assistant-Integration/releases/tag/v0.6.11) | Fallback Version |
| v0.6.10 ve yaşlı | Artık bir sürüm veya sürüm etiketi olarak kullanılamaz |

En son stabil sürüm aşağıda bulunabilir [Şimdiki yayın](https://github.com/mirkohd1999/TeddyCloud-Home-Assistant-Integration/releases/latest)Eski bir sürüme döndüğünde, bir ev asistanı yedekleme önceden önerilir. Zaten eski versiyonlar, sürümleri kaldırarak otomatik olarak yüklenmez.

**Güncelleme:** Off Off Off Off Off Home Assistant 2026.11 Güncellemeleri bulacaksınız **Ayarlar**Eski versiyonlar için, güncellemeyi güncelleyin HACSTake-off Home Assistant Daha sonra kullanılan cihazlardaki panoyu yeniden yükleyin.

**Tamamen Çıkarın:** Bir yönetici olarak, kaldırın TeddyCloud– Bütünleşme **Ayarlar ve Hizmetler** Ve sonra onları pazarda (2026.11) veya içinde HACS (2026.10) kadar. Son yapılandırılmış kutuyu ortadan kaldırdığınızda, kütüphane, kendi başlıkları, yüklemeler, incirurine arşivleri, entegrasyon metadata ve otomatik olarak yönetilen TeddyCloud-Card kaynakları silindi. Devam eden arka plan görevleri önceden sona erer. Daha fazla kutu kurulursa, ortak gerekli veriler kalır.

Kişisel olarak pano konfigürasyonları ve manuel YAMLKaynaklar otomatik olarak değişmez. Yabancı görüntüler ve kaynaklar korunmuştur.

**Sorular ve hatalar:** [GitHubAçılış - Sorun](https://github.com/mirkohd1999/TeddyCloud-Home-Assistant-Integration/issues)Lütfen Home Asistan, TeddyCloud- ve entegrasyon versiyonu da ilgili hata mesajları olarak. Şifre veya jetonları yayınlamayın.

<a name="rechtliche-hinweise--disclaimer"></a>

## Yasal bildirim / feragat

Bu proje bağımsız, resmi olmayan açık kaynak entegrasyonudur Home Assistant ve TeddyCloud.

Tonies GmbH veya diğer ilgili haklar sahipleri ile iş bağlantısı yoktur. Proje, tonies veya TeddyCloud.

Tüm markalar, ürün isimleri, figür resimleri ve dinleme örnekleri ilgili hakları sahiplerine aittir.

Bütünleşme yönetmek ve görselleştirmek için hizmet eder Tonieboxen ve TonieKoleksiyonlar. kopyalama koruma önlemlerinin veya telif hakkı korumalı içeriği dağıtmak amaçlanmamıştır.

The The The The The The The The GPL-2.0-onlyBu projenin lisansı yabancı markalara, görüntülere, ses dosyalarına veya katalog verilere uzatmıyor.

Yaşlı, başlangıçta altında MIT Projenin yayınlanmış versiyonları mirkohd1999 Aşağıdaki ek olarak aşağıda GPL-2.0-only Gerekli hakların mevcut olduğu sağlanır. Bunlar zaten kabul ettiler. MIT-Doğrular kalır; Bu eski versiyonlar için, ilgili lisans seçilebilir. Eski sürümler ve sürüm etiketleri geri yükleme bu mevcut hakları değiştirmez. Üçüncü taraf içeriği ve lisans koşulları etkilenmez. Detaylara göre verilir [Licence fark eder](NOTICE).

Hakların sahipleri, iletişim olasılıkları hakkında sorular veya şikayet isteyebilir GitHubBenim için profiller.

**Copyright:** © 2026 [mirkohd1999](https://github.com/mirkohd1999)

**Licence:** [GNU General Public Lisans v2.0 sadeceGPL-2.0-only)](LICENSE) · [Licence fark eder](NOTICE) · **İndirmeler:** [Şimdiki yayın](https://github.com/mirkohd1999/TeddyCloud-Home-Assistant-Integration/releases/latest)
