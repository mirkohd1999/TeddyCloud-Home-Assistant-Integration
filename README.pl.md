<!-- source-sha256: 46588dd24a43a955858ea3ca1805d0a96f52c5d80d6ec9574a0113b81c01fa4d; generator-sha256: 5f37c7a5e53b40c968f838edda43430415023d1926dc92e96269d70211b892be -->
<!-- readme-languages:start -->
[Deutsch](README.md) · [English](README.en.md) · [Français](README.fr.md) · [Español](README.es.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Português](README.pt.md) · [Čeština](README.cs.md) · [Dansk](README.da.md) · [Svenska](README.sv.md) · [Norsk](README.nb.md) · [Suomi](README.fi.md) · [Türkçe](README.tr.md)
<!-- readme-languages:end -->

> Machine translation. [Original German README](README.md).

<a name="-teddycloud-home-assistant-integration"></a>

# 🧸 TeddyCloud Home Assistant Integracja

**Twój Tonieboxen oraz TonieGromadzenie bezpośrednio w Home Assistant.**

Wyświetla status odtwarzania, obrazy znaków i czas trwania, zarządza limitami głośności, oraz LED-Jasność i projektować deskę rozdzielczą z pasujących kart.

[![Aktuelle Version](https://img.shields.io/github/v/release/mirkohd1999/TeddyCloud-Home-Assistant-Integration?label=Version)](https://github.com/mirkohd1999/TeddyCloud-Home-Assistant-Integration/releases/latest)
[![Lizenz: GPL-2.0-only](https://img.shields.io/badge/Lizenz-GPL--2.0--only-blue)](LICENSE)
[![Downloads gesamt](https://img.shields.io/github/downloads/mirkohd1999/TeddyCloud-Home-Assistant-Integration/total?label=Downloads%20gesamt)](https://github.com/mirkohd1999/TeddyCloud-Home-Assistant-Integration/releases)
[![Downloads aktuelle Version](https://img.shields.io/github/downloads/mirkohd1999/TeddyCloud-Home-Assistant-Integration/latest/total?label=Downloads%20aktuell)](https://github.com/mirkohd1999/TeddyCloud-Home-Assistant-Integration/releases/latest)
![Sprachen](https://img.shields.io/badge/Sprachen-14-blue)

[![Open HACS Repository on My Home Assistant](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=mirkohd1999&repository=TeddyCloud-Home-Assistant-Integration&category=integration)

<a name="inhalt"></a>

## Zawartość

- [Funkcje](#funktionen)
- [Instalacja](#installation)
- [Deska rozdzielcza](#dashboard)
- [Światło](#licht)
- [Kształt self](#selbst-gestalten)
- [Tonie- Biblioteka](#tonie-bibliothek)
- [MQTT i przyciski ucha](#mqtt-und-ohrtasten)
- [Obrazy i czas trwania](#bilder-und-laufzeit)
- [Korekta błędów](#fehlerbehebung)
- [Aktualizacje i wsparcie](#updates-und-support)
- [Ogłoszenie prawne / zrzeczenie się zgody](#rechtliche-hinweise--disclaimer)

<a name="funktionen"></a>

## Funkcje

| Obszar | Możliwości |
| --- | --- |
| Tonieboxen | Automatycznie MQTT Rozpoznawanie lub dodawanie ręcznie; Zarządzanie wieloma pudłami |
| Powielanie | Pokaż tytuł, obraz figurowy, status odtwarzania i szacowany czas trwania |
| Status offline | Rozpoznaj brakujące pole aktywności i rozważyć aktualne gry radiowe na podstawie ich czasu pracy |
| Wielkość | Odczyt bieżącej głośności i ustawianie wartości granicznych głośników i słuchawek |
| LED | Jasność wyłączona, przyciemniona lub w miejscach |
| Światło | Aktywować i przyciemniać lampy w desce rozdzielczej; opcjonalnie TonieKolor i zastosowany czujnik śledzić |
| Stan | Wyświetl status stacji ładowania i zdarzenia klawiszy ucha |
| Deska rozdzielcza | Osiem szablonów, podgląd na żywo i swobodnie oznaczone klocki |
| Biblioteka | Tonies automatycznie zbierać, szukać, sortować i zarządzać razem |
| Próbki słuchowe | Rozpocznij i zatrzymaj dostępne próbki odsłuchowe bezpośrednio w desce rozdzielczej |
| Języki | Automatycznie wyświetlaj mapy tablic rozdzielczych w 14 językach |

**Granice:** Play / Pause i aktualny wolumin Toniebox nie można zdalnie sterować. Niezawodny procent baterii i prawdziwa pozycja odtwarzania nie są dostępne. Oszacowano postępy. Zgłoszony status stacji ładowania nie potwierdza aktywnego procesu ładowania. wartości graniczne objętości; oraz LED-Ustawienia mogą być tylko następni *Sprawdzanie świeżości* do Toniebox stają się skuteczne.

<a name="installation"></a>

## Instalacja

<a name="voraussetzungen"></a>

### Warunki

- Home Assistant Z umeblowanymi [MQTTIntegracja](https://www.home-assistant.io/integrations/mqtt/)
- Jeden [TeddyCloudSerwery](https://github.com/toniebox-reverse-engineering/teddycloud), które TonieboxDane dotyczące MQTTBroker wysyła
- [HACS](https://www.hacs.xyz/) Dla zalecanej instalacji
- Dostęp do Internetu, jeśli obrazy, biegi i próbki odsłuchowe mają być załadowane z katalogu internetowego

Integracja wykorzystuje istniejące MQTT- połączenie Home AssistantDodatkowe MQTT-Dane dostępu nie są wymagane. Będzie jak **Integracja** zainstalowane, nie jako add- on.

<a name="direkt-über-hacs"></a>

### Bezpośrednio HACS

1. Kliknij na **Otwórz HACS Repozytorium**- Przycisk na górze lub otwarty HACS i szukać **TeddyCloud Home Assistant Integracja**.
2. Otwórz hit i pobierz najnowszą publikowaną wersję.
3. **Wyjęcie Home Assistant Nowy.**
4. Otwarcie **Ustawienia → Urządzenia i usługi → Dodaj integrację**.
5. Szukaj **TeddyCloud Home Assistant Integracja**.
6. Wybierz **Automatyczne wyszukiwanie** lub **Dodaj ręcznie** i ustawić nazwę pola i kolor pola.

Przełącz Toniebox do automatycznego wyszukiwania lub ustawiania postaci. Bez MQTTCiche pudełko nie może być niezawodnie wykryte. Alternatywnie, można wprowadzić ID pola ręcznie.

<a name="alternative-benutzerdefiniertes-repository"></a>

### Alternatywa: repozytorium użytkownika

Jeśli integracja w Twoim HACS-Wyszukiwanie nie pojawia się:

1. Otwarcie **HACS → Instalacja repozytoriów własnych**.
2. Wpisz ten adres:

   ```text
   https://github.com/mirkohd1999/TeddyCloud-Home-Assistant-Integration
   ```

3. Wybierz typ **Integracja** Dodaj repozytorium.
4. Szukaj HACS po **TeddyCloud Home Assistant Integracja** Pobierz najnowszą publikowaną wersję.
5. Wyjęcie Home Assistant Odnowienie i zmiana integracji **Ustawienia → Urządzenia i usługi** Jeden.

<a name="manuell-ohne-hacs"></a>

### Ręcznie bez HACS

1. Wczytaj kod źródłowy [Bieżąca publikacja](https://github.com/mirkohd1999/TeddyCloud-Home-Assistant-Integration/releases/latest) W dół.
2. Kopie `custom_components/teddycloud_homeassistant` po `/config/custom_components/`.
3. Wyjęcie Home Assistant Odnowienie i włączenie integracji **Ustawienia → Urządzenia i usługi** dodatkowo.

<a name="dashboard"></a>

## Deska rozdzielcza

Integracja automatycznie integruje swoje zasoby kart z tablicami rozdzielczymi, gdy tylko jest to możliwe.

1. Otwórz deskę rozdzielczą i wybierz **Edycja → Dodaj mapę**.
2. Wybierz **TeddyCloud Home Assistant Integracja**.
3. Wybierz Toniebox i podporządkowania. Z jednym pasującym pudełkiem, zazwyczaj jest on wybierany automatycznie.
4. Sprawdź podgląd i zapisz kartę.

| Zgłoszenie | Zawartość |
| --- | --- |
| **Wszystko** | Gracz i TonieboxUstawienia |
| **Muzyka** | TonieObraz i tytuł |
| **Kompakt** | Pasy kosmiczne |
| **Duży obraz** | Obraz, tytuł i czas trwania |
| **Płytki** | Obraz, tytuł i status płytek |
| **Stan** | Odtwarzanie, stacja ładowania, przyciski głośności i ucha |
| **Rozliczenia** | ograniczenie głośników, ograniczenie słuchawek oraz LED |
| **Kształt self** | Własne bloki, zamówienia i szerokości |

<a name="einblicke"></a>

### Widok

| Muzyka | Kształt self | Rozliczenia |
| :---: | :---: | :---: |
| <img src="docs/images/dashboard-player.png" alt="Musikansicht mit Toniebox und Wiedergabestatus" width="280"> | <img src="docs/images/dashboard-custom.png" alt="Eigene Zusammenstellung mit Bild, Titel und Laufzeit" width="280"> | <img src="docs/images/dashboard-settings.png" alt="Lautsprecherlimit, Kopfhörerlimit und LED-Helligkeit" width="280"> |

W edytorze kart można znaleźć nazwę, kolor pola, wyświetlacz obrazu i identyfikator ręcznego podmiotu. **Dalsze ustawienia (opcjonalne)**.

Karta gracza, że TonieBiblioteka i edytorzy kart podążają za językiem profilu użytkownika Home Assistant. Wsparcie udzielane jest dla języka niemieckiego, angielskiego, francuskiego, hiszpańskiego, włoskiego, niderlandzkiego, polskiego, portugalskiego, czeskiego, duńskiego, szwedzkiego, norweskiego (Bokmål), fińskiego i tureckiego. Nieobsługiwany język używa angielskiego. Nie są tłumaczone tytuły gry radiowej, nazwy znaków, a nawet nagrodzone nazwy pól.

<a name="licht"></a>

## Światło

1. Otwarcie **Ustawienia → Urządzenia i usługi → TeddyCloud Home Assistant Integracja → Konfiguracja**.
2. Wybierz pod **Światło** Jedna lub więcej istniejących lamp asystenta domu i zapisać je.
3. Otwórz deskę rozdzielczą i wybierz **Edycja → Dodawanie mapy → TeddyCloud Światło**.
4. Wybierz powiązane Toniebox Wyłącz. Oddzielna karta świetlna oferuje przycisk włączania / wyłączania, regulator jasności i przełącznik TonieAutomatyczne oświetlenie.

Kontrola światła jest wyłącznie na tej własnej karcie. W TonieboxKarty nie zawierają kontroli światła. Przyciemniacz kontroluje tylko światła z funkcją jasności; przy 0% są wyłączone.

Automat jest na początku wyłączony. Aktywować je **Automatyczne włączanie**; ich stan jest utrzymywany po ponownym uruchomieniu. Wykorzystuje istniejące czujniki **Tonie Wydane** oraz **TonieKolor**: Nadmuchiwane przełączniki figur na świetle. Po usunięciu lub upływie przewidywanego czasu gry światło wyłącza się. Ma to również zastosowanie, gdy tylko pole jest zgłoszone jako offline; Normalne opóźnienie offline pozostaje.

Istniejące TonieCzujnik koloru preferuje wyraźnie kolorowy punkt figury. Pojedyncze tło obrazu na krawędzi obrazu są zamaskowane w tym rozpoznawaniu koloru światła. Na przykład, Benjamin używa koloru swoich ubrań zamiast reprezentowania szarego jako białego światła lampy. Karta pokazuje używany kolor światła i status automatyczny. W figurach bez kolorowych powierzchni, kolor światła może być nadal neutralny.

W TonieCzujnik koloru i jego atrybut `rgb_color` zapewnić ten sam ulepszony kolor, że światło również używa. Nie jest wymagany żaden inny czujnik. W przypadku zmian kolorów, jasność lampy jest utrzymywana.

Bez prawidłowego koloru figury, poprzedni kolor światła jest zachowany. Lampy bez funkcji koloru mogą być nadal włączane / wyłączane i, jeśli są obsługiwane, przyciemniane. Ręczne oświetlenie działa również, gdy zgłaszane offline Toniebox. Sterowanie z wyłącznikiem automatycznym Tonie- Nie zmieniaj światła.

<a name="selbst-gestalten"></a>

## Kształt self

Wybierz w edytorze kart **Kształt self**. Aktywować pożądane klocki i sortować je z **↑ / ↓**.

Dostępny obraz /Toniebox, tytuł i nazwa skrzynki, status odtwarzania, stacja ładowania, runtime / postęp, aktualny wolumin, ograniczenie głośności, limit słuchawek, LED- Jasność i guziki.

Dla różnych szerokości:

1. Wybierz pod **Układ** Opcja **Płytki**.
2. Wprowadź całkowitą liczbę **Kolumny** 1, 2 lub 3.
3. Wybierz dla każdego modułu aktywnego **Kolumna 1**, **2 kolumny** lub **Pełna szerokość**.
4. Sprawdź podgląd i zapisz kartę.

Na wąskich ekranach płytki są automatycznie układane między sobą.

<details>
<summary>Opcjonalnie YAMLPrzykład</summary>

Edytor wizualny automatycznie tworzy konfigurację. Dla urządzenia ręcznego:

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

Zastąp przykładową jednostkę Twoim rzeczywistym identyfikatorem **Ustawienia → Urządzenia i usługi → Podmioty**. Kolejne identyfikatory modułów są `progress`, `volume`, `speaker`, `headphone` oraz `ears`.

</details>

<a name="tonie-bibliothek"></a>

## Tonie- Biblioteka

**Twój Tonies - automatycznie zbierane i jasne w jednym miejscu.**

![Tonie-Bibliothek mit Figuren, Hörproben-Buttons und farbiger Markierung der zuletzt gehörten Figur](docs/images/tonie-bibliothek.png?v=3e78dd449471)

Biblioteka jest własną kartą rozdzielczą. Przechowywane Tonies pozostają widoczne, nawet jeśli nie Toniebox jest włączony.

<a name="einrichten"></a>

### Ustawianie

Administrator deski rozdzielczej otwiera **Edycja → Dodaj mapę**, wybierz **TeddyCloud Tonie- Biblioteka** i zachować kartę.

Dla karty ręcznej:

```yaml
type: custom:teddycloud-tonie-library-card
```

<a name="sammeln-und-verwalten"></a>

### Zbieranie i zarządzanie

- **Automatyczne zbieranie:** Raz nowy identyfikator audio z Toniebox Zostanie on przyjęty, Tonie przechowywany.
- **Ukryj dźwięki systemowe:** Rozpoznane dżingle startowe i ogłoszenia systemowe nie pojawiają się w kolekcji.
- **Sortowanie:** Często słyszane Tonies powyżej. Numer jest oparty na nowych wykrywaniach lub listach.
- **Szukaj:** Pole wyszukiwania filtruje wspólną kolekcję według tytułu.
- **Przetwarzanie:** Administratorzy mogą dostosować tytuł, runtime i obraz. Obsługa adresów obrazów oraz JPG-, PNG- oraz WebP-Wysyła do 2 MB.
- **Dodaj ręcznie:** Administratorzy mogą Tonies Dodaj identyfikator audio.
- **Usuń:** Zarejestrowani użytkownicy mogą usunąć wpisy po potwierdzeniu.

Identyfikator audio nie jest wyświetlany na płytkach. Administratorzy znaleźć je podczas edycji pod **Szczegóły techniczne**. Po dodaniu ręcznie, jest to obowiązkowe pole.

<a name="hörproben-direkt-im-dashboard"></a>

### Słuchanie bezpośrednio na desce rozdzielczej

W Tonies Pojawia się z dostępną próbką ucha **Badanie słuchowe** zaraz obok innych działań płytek. Na początku przycisk zmienia **■ Przestań**. Test nasłuchowy jest odtwarzany na urządzeniu, w którym deska rozdzielcza jest otwarta. Nie ma dodatkowego odtwarzacza, paska postępu, czasu ani menu odtwarzania. Podczas rozpoczynania kolejnego testu odsłuchowego lub opuszczania deski rozdzielczej, aktualny odtwarzacz kończy się. Nie zostanie otwarta zewnętrzna strona internetowa.

Jedynym źródłem jest [Katalog tonies- json](https://github.com/toniebox-reverse-engineering/tonies-json). Identyfikator audio określa próbę słuchania, a tym samym wersję treści i język. Bez wyraźnego katalogu trafienia i zapisanego łącza do próby odsłuchowej, nie pojawia się żaden przycisk.

Dane katalogowe są regularnie aktualizowane. Z **Aktualizacja próbek słuchu** Porównanie istniejącej kolekcji można dodatkowo rozpocząć ręcznie. Integracja przechowuje tylko link do próbki odsłuchowej. Pliki audio nie są ani pobierane, ani w Home Assistant lub TeddyCloud przechowywany. Podczas odtwarzania przeglądarka ładuje próbkę wyłącznie za pośrednictwem HTTPS.

Próbki słuchowe są dostępne dla administratorów i zwykłych użytkowników. Nie będziesz na Toniebox odtwarzany i nie zmieniał ani częstotliwości, ani oznakowania ostatniej słyszanej liczby.

<a name="häufigkeit-letzte-figur-und-doppelte-einträge"></a>

### Częstotliwość, ostatnia cyfra i duplikaty wpisów

Najczęściej rozpoznawany Tonies powyżej. Tymczasowe składowanie MQTTWiadomości nie zwiększają miernika.

Ostatni znany Tonie Każde pudełko otrzymuje ramkę w kolorze set box. Wiele pól używa tego samego Tonie Na koniec wyświetla się kilka pierścieni kolorów. Dźwięki systemowe nie zastępują prawdziwej postaci.

Audio identyfikuje, że katalog jednoznacznie przypisuje tę samą zawartość do mapy. Liczniki są łączone, a ich własne dane są preferowane. Same tytuły nie wystarczą, aby połączyć się tak, że różne odcinki pozostają osobne.

<a name="bibliothek-sichern-und-wiederherstellen"></a>

### Zapisz i przywróć bibliotekę

Administratorzy znajdują się na dole karty bibliotecznej **Zapisz i przywróć bibliotekę**.

- **Pobierz zabezpieczenie** Tworzy plik ZIP z znakami, własnymi tytułami, biegami, kolorami, potwierdzonymi przypisami identyfikatorów audio, licznikami i zapisanymi obrazami znaków. Zewnętrzne adresy obrazów i próbki słuchowe pozostają linkami; pliki audio nie są przechowywane. Identyfikatory pól i aktualne stany odtwarzania nie są przekazywane.
- **Import zabezpieczenia** Sprawdź plik i najpierw pokaż liczbę nowych i istniejących wpisów, obrazów i konfliktów. Do tego czasu biblioteka nie zostanie zmieniona.
- **Zastosuj import teraz** Domyślnie dodaje nowe wpisy i brakujące informacje. Istniejące informacje własne są zatrzymywane. Zastępcą jest: **Istniejące informacje wyraźnie nadrabiają backup** być aktywowane. Przy wielokrotnym przywozie nie dodaje się liczników uznawania.

Podgląd jest ważny przez dziesięć minut i jest związany z sesją administratora i sprawdzonym statusem biblioteki. W przypadku zmian przejściowych proszę **Sprawdź ponownie** Głosowanie. Obsługiwane są maksymalnie 32 MB ZIP, 64 MB rozpakowanych danych i 5000 wpisów. Zapisane obrazy są przekazywane do prywatnej pamięci obrazu po zaimportowaniu. Format ZIP jest przenośnym backup biblioteki i uzupełnia kompletną kopię zapasową systemu Home Assistant.

<a name="berechtigungen"></a>

### Opinie

| Działanie | Administratorzy | Normalni zarejestrowani użytkownicy |
| --- | :---: | :---: |
| Przeglądanie i wyszukiwanie kolekcji | ✓ | ✓ |
| Zagraj próbki odsłuchowe w desce rozdzielczej | ✓ | ✓ |
| Tonies Usuń | ✓ | ✓ |
| Tonies Dodaj ręcznie | ✓ | — |
| Wywóz i import biblioteki | ✓ | — |
| Edytuj tytuł, runtime i obrazy | ✓ | — |

Wszyscy zarejestrowani użytkownicy widzą tę samą wspólną kolekcję. Zmiany dotyczą całego systemu asystenta domowego. prawa przetwarzania są sprawdzane po stronie serwera; anonimowi użytkownicy nie mają dostępu.

Zbieranie wynika z otrzymanych danych dotyczących uznania. Pełna historia wcześniejszego użycia Toniebox nie można następnie przeczytać. Możesz ustawić brakujące liczby ponownie lub ręcznie dodać je jako administratora. Informacje własne nie są nadpisywane danymi katalogowymi.

<a name="mqtt-und-ohrtasten"></a>

## MQTT i przyciski ucha

W Toniebox przekazują swoje dane dotyczące: TeddyCloud oraz MQTT- Broker do Home AssistantTematy są następujące:

```text
<MQTT-Präfix>/box/<Box-ID>/<Feld>
```

Przykład: `teddyCloud/box/DEINE_BOX_ID/Playback`. Prefiks jest wykrywany podczas wyszukiwania lub ustawienia ręcznie; standardem jest: `teddyCloud`.

Pro Box zapewnia integrację odtwarzacza mediów do czytania, ustawienia limitu głośników, limitu słuchawek i LED oraz czujniki dla bieżącej objętości i obu przycisków ucha gotowe. Nazwa i kolor mogą być używane pod **Ustawienia → Urządzenia i usługi → TeddyCloud Home Assistant Integracja → Konfiguracja** Zmiana.

| Przycisk ucha | MQTTPole |
| --- | --- |
| Duże ucho | `VolUp` |
| Małe ucho | `VolDown` |

Czujniki przycisku ucha zmieniają się krótko po wykryciu działania `pressed` i po jednej sekundzie `released`. Przechowywane wiadomości nie wywołują naciśnięcia klawisza. Wyświetlacz nie używa liczników ani znaczników czasu. Czujniki zgłaszają operację na skrzynce; Objętość prądu nie może być zdalnie sterowana.

<a name="bilder-und-laufzeit"></a>

## Obrazy i czas trwania

Integracja wyszukuje obrazy, biegi i próbki odsłuchowe w identyfikatorze audio [ToniesKatalog](https://github.com/toniebox-reverse-engineering/tonies-json)Jeśli brakuje wyraźnego trafienia, obraz zastępczy lub **Czas trwania nieznany**. Administratorzy mogą uzupełnić informacje w bibliotece.

<a name="geschützte-bildspeicherung"></a>

### Chroniona pamięć masowa obrazu

Obrazy i własne pliki biblioteczne są pod `/config/.storage/teddycloud_homeassistant/images/` i nie są publicznie `/local/` dostarczone. Integracja dostarcza ich poprzez uwierzytelniony punkt końcowy asystenta domowego. Karty dashboard używają krótkich adresów i automatycznie je odnawiają.

Wyszukiwarka obrazów MQTT i wskaźniki stanu pracy z indeksem pamięci. Dostęp do plików odbywa się w domu asystenta wykonawcy tak, że wolne nośniki pamięci nie blokują pętli home asystenta zdarzenia.

Świadomie przechowywane zewnętrzne adresy obrazów i własne `/local/`Pliki spoza katalogów integracyjnych pozostają pod Twoją kontrolą i nie zostaną zmienione.

Jeśli TeddyCloud nieosiągalne adresy obrazów, takie jak: `http://localhost/...` Sprawozdanie, sprawdź opcje integracji **TeddyCloudAdres okładki obrazów**.

<a name="fehlerbehebung"></a>

## Korekta błędów

<a name="verbindung-prüfen-und-diagnose-herunterladen"></a>

### Sprawdź diagnozę połączenia i pobierania

Otwarcie **Ustawienia → Urządzenia i usługi → TeddyCloud → Konfiguracja → Sprawdź połączenie**. Test pokazuje prąd MQTT- Stan połączenia, wiadomości ze świeżych pudełek, status katalogu i dostępność zapisanego obrazu figury oddzielnie. Skrzynka do spania nie jest traktowana jako błąd brokera. Zewnętrzne adresy obrazów są oznaczone jako niesprawdzone i nie są pobierane na podstawie próby.

Do rozwiązywania problemów również **Pobierz diagnozę** dostępne w menu wpisu integracyjnego. Diagnoza zawiera numery wersji, wartości stanu technicznego i wielkości biblioteki. Nie zawiera nazw pudeł, identyfikatorów audio, tytułów odtwarzania radiowego, adresów serwerów, MQTT-Tematy, dane dostępu lub podpisane adresy obrazów.

Normalne ustawienia można znaleźć pod **Konfiguracja → Toniebox I zapal światło**.

<a name="erkennung-beim-figurenwechsel"></a>

### Uznanie zmiany danych liczbowych

Komunikaty tytułowe i obrazkowe są zbierane pokrótce tak, że przylot z różnych prędkości MQTTwiadomości są przetwarzane razem. Podczas utraty wagi, aktualne przypisanie jest opróżnione; przechowywane znaki pozostają w bibliotece. Priorytetem są własne tytuły i czyste hity katalogowe. Niejasne lub sprzeczne MQTTWiadomości nie nadpisują znanych zadań.

Jeżeli identyfikator audio nie jest rozpoznawany, może pojawić się tymczasowo bez tytułu lub obrazu. Same tytuły nie prowadzą do łączenia lub usuwania wpisów.

### Toniebox offline

Rozpoznawanie offline wykorzystuje TeddyCloud Data **Lastlakes**Powtarzane wiadomości o tym samym czasie nie przechowują pola online. Jeśli brakuje poprawnej wartości LastSeen, odbiór jest świeży MQTT- Powiadomienia w zastępstwie.

Podczas nowo rozpoznanego odtwarzania, pole pozostaje ze znanym Tonie- Czas trwania do **szacowany koniec plus 2 minuty bufor** online. Powtarzane wiadomości "odtwarza" nie uruchamiają ponownie tego okresu. Podczas usuwania rysunku lub wiadomości stopu kończy się ochrona w czasie biegu.

Normalny czas oczekiwania jest **5 minut** i może być umieszczony na pudełku pod **Ustawienia → Urządzenia i usługi → TeddyCloud Home Assistant Integracja → Konfiguracja → Offline po brakującym polu aktywności** dnia **1 do 120 minut** Zatrudniam. Następnie mapa pokazuje **Toniebox offline**. Wybrany kolor pola jest zachowany na wyświetlaczu offline.

Wyświetlacz jest oszacowaniem. Jeśli pole jest wyłączone podczas gry radiowej, może pojawić się jako online do przewidywanego końca. Bez znanego terminu stosuje się tylko ustalony okres aktywności.

<a name="toniebox-wird-nicht-gefunden"></a>

### Toniebox nie znaleziono

Włącz pudełko lub ustaw figurę. Sprawdź, czy: MQTT-Wiadomości docierają pod odpowiednim przedrostkiem i właściwym identyfikatorem pola. W razie potrzeby można ręcznie dodać identyfikator pola.

<a name="karte-fehlt-oder-wird-nicht-geladen"></a>

### Brak karty lub jej brak

Wyjęcie Home Assistant Przeładować po instalacji i ponownie załadować deskę rozdzielczą. Dzięki dyskotece pamięci, integracja automatycznie zarządza swoim zasobem kart. W YAMLZarządzanie zasobami musi ręcznie wprowadzić adres modułu JavaScript dostarczony przez integrację.

Dla biblioteki, typ karty jest `custom:teddycloud-tonie-library-card`, dla których Toniebox `custom:teddycloud-homeassistant-card`.

<a name="bibliothek-bleibt-leer"></a>

### Biblioteka pozostaje pusta.

Umieść figurę na włączonej TonieboxTest in **Narzędzia programistów → Warunki**czy podmiot odtwarzacza mediów jest `content_audio_id` otrzymuje. Bez danych rozpoznawczych, integracja nie może Tonie automatycznie nagrywać.

<a name="bild-titel-oder-laufzeit-fehlen"></a>

### Brak obrazu, tytułu lub czasu trwania

Sprawdź atrybuty odtwarzacza multimedialnego `content_audio_id`, `catalog_status`, `catalog_match`, `cover_url`, `media_duration` oraz `duration_source`. Dalsze informacje są dostarczane pod **Ustawienia → System → Protokoły**"Ustaw stan" nie zastępuje otrzymanego MQTTdane.

<a name="einstellungen-werden-nicht-sofort-übernommen"></a>

### Ustawienia nie są natychmiast przyjmowane

Kontrolerzy zmieniają limity głośności oraz LED- Jasność. Polecenia nie mogą być podawane do następnego *Sprawdzanie świeżości* stają się skuteczne. Informacje zwrotne z pudełka potwierdzają zmianę.

<a name="updates-und-support"></a>

## Aktualizacje i wsparcie

**Aktualizacja:** Zainstaluj oferowaną wersję poprzez HACS, start Home Assistant Przeładuj deskę rozdzielczą na używanych urządzeniach.

**Usuń całkowicie:** Jako administrator, usunąć TeddyCloudIntegracja w ramach **Ustawienia → Urządzenia i usługi** Potem je odblokuj HACS. Usuwając ostatnie skonfigurowane pole, bibliotekę, własne tytuły, pliki, archiwum figurki, metadane integracji i automatycznie zarządzane TeddyCloud-Zasoby karty usunięte. Bieżące zadania w tle zostają wcześniej zakończone. W przypadku utworzenia kolejnych pól, wspólne wymagane dane pozostają.

Osobiście utworzone konfiguracje i manualne YAMLZasoby nie są automatycznie zmieniane. Zagraniczne obrazy i zasoby są zachowane.

**Pytania i błędy:** [GitHubOtwarcie - wydanie](https://github.com/mirkohd1999/TeddyCloud-Home-Assistant-Integration/issues)Proszę Asystenta Domu, TeddyCloud- i wersja integracyjna oraz odpowiednie komunikaty błędów. Nie publikuj haseł ani żetonów.

<a name="rechtliche-hinweise--disclaimer"></a>

## Ogłoszenie prawne / zrzeczenie się zgody

Projekt ten jest niezależną, nieoficjalną integracją open source Home Assistant oraz TeddyCloud.

Nie istnieje związek biznesowy z tonies GmbH lub innymi zaangażowanymi posiadaczami praw. Projekt nie jest oficjalnym produktem tonii lub TeddyCloud.

Wszystkie marki, nazwy produktów, zdjęcia figurowe i próbki odsłuchowe należą do ich właścicieli praw.

Integracja służy zarządzaniu i wizualizacji Tonieboxen oraz TonieKolekcje. Nie ma na celu obejścia środków ochrony przed kopiowaniem ani dystrybucji treści chronionych prawem autorskim.

W GPL-2.0-only-Licencja tego projektu nie obejmuje zagranicznych marek, obrazów, plików audio lub danych katalogowych.

Starszy, pierwotnie pod MIT publikowane wersje projektu są mirkohd1999 dodatkowo poniżej GPL-2.0-only pod warunkiem, że dostępne są niezbędne prawa. Już przyznane MIT- Prawa pozostają; Dla tych starszych wersji można wybrać odpowiednią licencję. Zawartość strony trzeciej i jej warunki licencji pozostają nienaruszone. Szczegóły podano w [Ogłoszenia o pozwoleniach](NOTICE).

Posiadacze praw mogą odpowiadać na pytania lub skargi dotyczące możliwości kontaktu z moim GitHubSkontaktuj się ze mną.

**Prawa autorskie:** © 2026 [mirkohd1999](https://github.com/mirkohd1999)

**Licencja:** [Wyłącznie GNU General Public License v2.0GPL-2.0-only)](LICENSE) · [Ogłoszenia o pozwoleniach](NOTICE) · **Pliki do pobrania:** [Bieżąca publikacja](https://github.com/mirkohd1999/TeddyCloud-Home-Assistant-Integration/releases/latest)

