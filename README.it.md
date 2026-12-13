<!-- source-sha256: c79fd779113236affd11ff5add07c6698944832d840e54b2c079a46cf8866e1f; generator-sha256: f09f1186c228b86dce177b41a9cb5f90b277ebb0c4857002a32fbdca4b55fe77 -->
<!-- readme-languages:start -->
[Deutsch](README.md) · [English](README.en.md) · [Français](README.fr.md) · [Español](README.es.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Português](README.pt.md) · [Čeština](README.cs.md) · [Dansk](README.da.md) · [Svenska](README.sv.md) · [Norsk](README.nb.md) · [Suomi](README.fi.md) · [Türkçe](README.tr.md)
<!-- readme-languages:end -->

> Machine translation. [Original German README](README.md).

<a name="-teddycloud-home-assistant-integration"></a>

# 🧸 TeddyCloud Home Assistant Integrazione

**Il tuo Tonieboxen e la tua TonieCollezione direttamente in Home Assistant.**

Visualizzazione dello stato di riproduzione, immagini di carattere e runtime, gestione dei limiti di volume e LED-Brightness e progettare il cruscotto con carte corrispondenti.

[![Aktuelle Version](https://img.shields.io/github/v/release/mirkohd1999/TeddyCloud-Home-Assistant-Integration?label=Version)](https://github.com/mirkohd1999/TeddyCloud-Home-Assistant-Integration/releases/latest)
[![Lizenz: GPL-2.0-only](https://img.shields.io/badge/Lizenz-GPL--2.0--only-blue)](LICENSE)
[![Downloads gesamt](https://img.shields.io/github/downloads/mirkohd1999/TeddyCloud-Home-Assistant-Integration/total?label=Downloads%20gesamt)](https://github.com/mirkohd1999/TeddyCloud-Home-Assistant-Integration/releases)
[![Downloads aktuelle Version](https://img.shields.io/github/downloads/mirkohd1999/TeddyCloud-Home-Assistant-Integration/latest/total?label=Downloads%20aktuell)](https://github.com/mirkohd1999/TeddyCloud-Home-Assistant-Integration/releases/latest)
![Sprachen](https://img.shields.io/badge/Sprachen-14-blue)

[![Open HACS Repository on My Home Assistant](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=mirkohd1999&repository=TeddyCloud-Home-Assistant-Integration&category=integration)

<a name="inhalt"></a>

## Contenuto

- [Funzioni](#funktionen)
- [Installazione](#installation)
- [Dashboard](#dashboard)
- [Luce](#licht)
- [Automodello](#selbst-gestalten)
- [Tonie- Biblioteca](#tonie-bibliothek)
- [MQTT e bottoni auricolari](#mqtt-und-ohrtasten)
- [Immagini e durata](#bilder-und-laufzeit)
- [Correzione errore](#fehlerbehebung)
- [Aggiornamenti e Supporto](#updates-und-support)
- [Avviso legale / reclamo](#rechtliche-hinweise--disclaimer)

<a name="funktionen"></a>

## Funzioni

| Settore | Opportunità |
| --- | --- |
| Tonieboxen | Automaticamente finita MQTT Riconoscere o aggiungere manualmente; Gestione di più caselle |
| Riproduzione | Mostra titolo, immagine figura, stato di riproduzione e runtime stimate |
| Stato off-line | Riconoscere l'attività della scatola mancante e prendere in considerazione i giochi radio attuali in base al loro tempo di esecuzione |
| Volume | Leggere il volume attuale e impostare limiti di altoparlante e cuffie |
| LED | Luminosità su off, dimmer o in posti |
| Luce | Attivare e disattivare le lampade nel cruscotto; opzionale TonieColore e sensore applicato seguire |
| Stato | Visualizza lo stato della stazione di ricarica e gli eventi chiave dell'orecchio |
| Dashboard | Otto modelli, anteprima dal vivo e blocchi da costruzione liberamente designabili |
| Biblioteca | Tonies automaticamente raccogliere, cercare, ordinare e gestire insieme |
| Ascolto dei campioni | Avviare e interrompere i campioni di ascolto disponibili direttamente nel cruscotto |
| Lingue | Visualizza automaticamente le mappe del cruscotto in 14 lingue |

**Limiti:** Gioca/Pausa e il volume attuale di Toniebox non può essere controllato da remoto. Una percentuale di batteria affidabile e una reale posizione di riproduzione non sono disponibili. Il progresso indicato è stimato. Uno stato della stazione di ricarica segnalato non conferma un processo di ricarica attivo. limiti di volume; e LED-Impostazioni possono essere effettuate solo il prossimo *Controllo della freschezza* il Toniebox diventare efficace.

<a name="installation"></a>

## Installazione

> **Nota a: Home Assistant:** Dalla versione **2026.11** è: HACS come [Mercato (Marketplace)](https://www.home-assistant.io/integrations/marketplace/) direttamente in Home Assistant integrato. Lo troverai sotto **Impostazioni → Marketplace**. Fino alla versione 2026.10, si applicano le versioni precedenti HACS- Istruzione. Già. HACS Le estensioni installate vengono automaticamente adottate durante la modifica. The HACS- Il pulsante sopra funziona ancora.

<a name="voraussetzungen"></a>

### Condizioni

- Home Assistant Arredato [MQTTIntegrazione](https://www.home-assistant.io/integrations/mqtt/)
- Uno [TeddyCloudServer](https://github.com/toniebox-reverse-engineering/teddycloud)che TonieboxDati sulla MQTTBroker invia
- [Mercato](https://www.home-assistant.io/integrations/marketplace/) Fuori. Home Assistant 2026.11 o [HACS](https://www.hacs.xyz/) per le versioni più vecchie per l'installazione consigliata
- Accesso a Internet se immagini, runtime e campioni di ascolto devono essere caricati dal catalogo online

L'integrazione utilizza l'esistente MQTT-connessione Home Assistant. Altre MQTT-I dati di accesso non sono richiesti. Lei sarà come **Integrazione** installato, non come componente aggiuntivo.

<a name="direkt-über-den-marktplatz-ab-home-assistant-202611"></a>

### Direttamente tramite il mercato (off) Home Assistant 2026.11)

1. Apertura **Impostazioni → Marketplace** O usarlo per usarlo. HACS- Button sopra.
2. Ricerca per **TeddyCloud Home Assistant Integrazione**Aprire il colpo e scegliere **Installazione**.
3. Seguire il dialogo di configurazione. Scegli **Ricerca automatica** o **Aggiungere manualmente** e impostare il nome della scatola e il colore della scatola. Se non appare un dialogo di configurazione, apri **Impostazioni → Dispositivi & Servizi → Aggiungi integrazione**. Take-off Home Assistant nuovo se necessario.

<a name="direkt-über-hacs-bis-home-assistant-202610"></a>

### Direttamente sopra HACS (totale) Home Assistant 2026.10)

1. Fare clic su **Apri HACS Repository**- Pulsante in alto o aperto HACS e ricerca per **TeddyCloud Home Assistant Integrazione**.
2. Aprire il colpo e scaricare l'ultima versione pubblicata.
3. **Take-off Home Assistant nuovo.**
4. Apertura **Impostazioni → Dispositivi & Servizi → Aggiungi integrazione**.
5. Ricerca per **TeddyCloud Home Assistant Integrazione**.
6. Scegli **Ricerca automatica** o **Aggiungere manualmente** e impostare il nome della scatola e il colore della scatola.

Interruttore Toniebox per la ricerca automatica o impostare una cifra. Senza MQTTUna scatola silenziosa non può essere rilevata in modo affidabile. In alternativa, è possibile inserire manualmente l'ID della scatola.

<a name="alternative-benutzerdefiniertes-repository"></a>

### Alternativa: repository personalizzato

Se l'integrazione non appare nella ricerca, aggiungere il repository manualmente.

**Fuori Home Assistant 2026.11:** Apertura **Impostazioni → Marketplace → Aggiungere tramite link** (Inglese: Aggiungere dal link), dare il seguente indicato GitHub- Vestiti e conferma. Invita te stesso quando hai chiamato GitHub-Account. Selezionare il tipo se necessario **Integrazione** Quindi installare la voce.

**Fino a Home Assistant 2026.10:**

1. Apertura **HACS → ⋮ → repository personalizzati**.
2. Inserisci questo indirizzo:

   ```text
   https://github.com/mirkohd1999/TeddyCloud-Home-Assistant-Integration
   ```

3. Scegli il tipo **Integrazione** Aggiungi il repository.
4. Ricerca in HACS dopo **TeddyCloud Home Assistant Integrazione** Scarica l'ultima versione pubblicata.
5. Take-off Home Assistant Rinnovare e riallineare l'integrazione **Impostazioni → Dispositivi e servizi** Uno.

<a name="manuell-ohne-marktplatz-oder-hacs"></a>

### Manualmente senza mercato, o HACS

1. Caricare il funzionario [Pacchetto di installazione `teddycloud_homeassistant.zip`](https://github.com/mirkohd1999/TeddyCloud-Home-Assistant-Integration/releases/latest/download/teddycloud_homeassistant.zip) giù.
2. Sbloccare il contenuto del pacchetto ZIP direttamente dopo `/config/custom_components/teddycloud_homeassistant/`. Creare la cartella se necessario. Il file `manifest.json` Deve essere direttamente in questa cartella.
3. Take-off Home Assistant Rinnovare e incorporare l'integrazione **Impostazioni → Dispositivi e servizi** Inoltre.

## Dashboard

L'integrazione integra automaticamente la propria risorsa di carta in dashboard di archiviazione quando possibile.

1. Aprire una dashboard e scegliere **Modifica → Aggiungi mappa**.
2. Scegli **TeddyCloud Home Assistant Integrazione**.
3. Scegli Toniebox e presentazione. Con una sola casella di corrispondenza, di solito viene selezionata automaticamente.
4. Controllare l'anteprima e salvare la carta.

| Sottomissione | Contenuto |
| --- | --- |
| **Tutto** | Giocatore e TonieboxImpostazioni impostazioni |
| **Musica** | TonieImmagine e titolo |
| **Compatto** | Striscia salvaspazio |
| **Grande immagine** | Immagine, titolo e durata |
| **Piastrelle** | Immagine, titolo e stato come piastrelle |
| **Stato** | Riproduzione, stazione di ricarica, volume e pulsanti auricolari |
| **Settlement** | limite di altoparlante, limite di cuffie e LED |
| **Automodello** | Blocchi di costruzione propri, ordine e larghezze |

<a name="einblicke"></a>

### Visite

| Musica | Automodello | Settlement |
| :---: | :---: | :---: |
| <img src="docs/images/dashboard-player.png" alt="Musikansicht mit Toniebox und Wiedergabestatus" width="280"> | <img src="docs/images/dashboard-custom.png" alt="Eigene Zusammenstellung mit Bild, Titel und Laufzeit" width="280"> | <img src="docs/images/dashboard-settings.png" alt="Lautsprecherlimit, Kopfhörerlimit und LED-Helligkeit" width="280"> |

Il nome dell'esposizione, il colore della scatola, il display dell'immagine e un ID dell'entità manuale possono essere trovati nell'editor della carta sotto **Altre impostazioni (opzionale)**.

La scheda del giocatore che TonieGli editor di librerie e carte seguono la lingua del profilo utente di Home Assistant. Il supporto è fornito per tedesco, inglese, francese, spagnolo, italiano, olandese, polacco, portoghese, ceco, danese, svedese, norvegese (Bokmål), finlandese e turco. Una lingua non supportata usa l'inglese. I titoli di riproduzione radio, i nomi dei personaggi e anche i nomi dei box assegnati non sono tradotti.

<a name="licht"></a>

## Luce

1. Apertura **Impostazioni → Dispositivi e servizi → TeddyCloud Home Assistant Integrazione → Configurazione**.
2. Seleziona sotto **Luce** Una o più lampade domestiche esistenti e salvarle.
3. Apri il cruscotto e scegli **Modificare → Aggiungere la mappa → TeddyCloud Luce**.
4. Scegli il associato Toniebox Fuori. La scheda di luce separata offre il pulsante on/off, il controllo della luminosità e l'interruttore per il TonieIlluminazione automatica.

Il controllo della luce è esclusivamente su questa propria carta. The TonieboxLe carte non contengono il controllo della luce. Il dimmer controlla solo lampade con funzione di luminosità; al 0% sono spente.

L'automatico è fuori all'inizio. Attivali con **Accensione automatica**; la loro condizione viene mantenuta dopo riavviamento. Utilizza i sensori esistenti **Tonie Fascicolo** e **TonieColore**: Una figura sovrapposta accende la luce. Dopo la rimozione o la scadenza del tempo di riproduzione stimato, la luce si spegne. Questo vale anche non appena la casella viene segnalato come offline; normale ritardo offline rimane.

L'esistente TonieIl sensore di colore preferisce un punto chiaramente colorato della figura. Sfondi immagine a colori singolo al bordo immagine sono mascherati in questo riconoscimento di colore chiaro. Ad esempio, Benjamin usa un colore dei suoi vestiti invece di rappresentare il grigio come una lampada bianca. La scheda mostra il colore della luce utilizzato e lo stato automatico. Nelle figure senza superfici colorate, il colore della luce può ancora essere neutro.

The TonieSensore di colore e suo attributo `rgb_color` fornire lo stesso colore migliorato che la luce utilizza anche. Nessun altro sensore è richiesto. In caso di variazioni di colore, la luminosità della lampada viene mantenuta.

Senza un colore di figura valido, il colore della luce precedente è mantenuto. Le lampade senza funzione di colore possono ancora essere attivate/disattivate e, se supportate, dimmerse. L'illuminazione manuale funziona anche quando segnalato offline Toniebox. Controllo con spegnimento automatico Tonie- Non cambiare la luce.

<a name="selbst-gestalten"></a>

## Automodello

Selezionare nell'editor della scheda **Automodello**. Attivare i blocchi di costruzione desiderati e ordinarli con **↑ / ↓**.

Immagine disponibile/Toniebox, nome del titolo e della scatola, stato della riproduzione, stazione di ricarica, runtime/progress, volume corrente, limite dell'altoparlante, limite delle cuffie, LED-Brightness e bottoni auricolari.

Per larghezze diverse:

1. Seleziona sotto **Disposizione** L'opzione **Piastrelle**.
2. Inserisci il numero totale di **Colonne** 1, 2 o 3.
3. Seleziona per ogni modulo attivo **Colonna 1**, **2 colonne** o **Larghezza totale**.
4. Controllare l'anteprima e salvare la carta.

Su schermi stretti, le piastrelle sono disposti automaticamente tra loro.

<details>
<summary>Facoltativo YAMLEsempio</summary>

L'editor visivo crea automaticamente la configurazione. Per un dispositivo manuale:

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

Sostituisci l'entità di esempio con il tuo ID effettivo sotto **Impostazioni → Dispositivi e servizi → Entità**. Ulteriori identificatori del modulo sono `progress`, `volume`, `speaker`, `headphone` e `ears`.

</details>

<a name="tonie-bibliothek"></a>

## Tonie- Biblioteca

**Il tuo Tonies – automaticamente raccolti e chiari in un unico luogo.**

![Tonie-Bibliothek mit Figuren, Hörproben-Buttons und farbiger Markierung der zuletzt gehörten Figur](docs/images/tonie-bibliothek.png?v=3e78dd449471)

La biblioteca è la sua carta di cruscotto. Conservazione Tonies rimane visibile anche se non Toniebox è acceso.

<a name="einrichten"></a>

### Impostazione

Apre un amministratore dashboard **Modifica → Aggiungi mappa**, scegliere **TeddyCloud Tonie- Biblioteca** e salvare la carta.

Per una scheda manuale:

```yaml
type: custom:teddycloud-tonie-library-card
```

<a name="sammeln-und-verwalten"></a>

### Raccolta e gestione

- **Raccolta automatica:** Una volta un nuovo ID audio da un Toniebox Sarà ricevuto, il Tonie memorizzato.
- **Nascondi suoni di sistema:** I jingles di avvio riconosciuti e gli annunci di sistema non appaiono nella raccolta.
- **Ordinazione:** Spesso udito Tonies sopra. Il numero si basa su nuove rilevazioni o elenchi.
- **Ricerca:** Il campo di ricerca filtra la raccolta comune per titolo.
- **Lavorazione:** Gli amministratori possono personalizzare il titolo, runtime e immagine. Supporto per gli indirizzi di immagine e JPG-, PNG- e WebP- Carica fino a 2 MB.
- **Aggiungi manualmente:** Gli amministratori possono Tonies Aggiungi un documento audio.
- **Cancella:** Gli utenti registrati possono rimuovere le voci dopo la conferma.

L'ID audio non viene visualizzato sulle piastrelle. Gli amministratori li trovano durante la modifica sotto **Dati tecnici**. Quando aggiunto manualmente, è un campo obbligatorio.

<a name="hörproben-direkt-im-dashboard"></a>

### Ascoltare direttamente il cruscotto

In Tonies Appare con il campione dell'orecchio disponibile **▶ Test di ascolto** proprio accanto alle altre azioni della piastrella. All'inizio, il pulsante cambia **■ Stop**. Il test di ascolto è giocato sul dispositivo in cui il cruscotto è aperto. Non c'è altro lettore, barra di progresso, tempo o menu di riproduzione. Quando si avvia un altro test di ascolto o si lascia il cruscotto, la riproduzione corrente termina. Nessun sito web esterno sarà aperto.

L'unica fonte è la [catalogo tonies-json](https://github.com/toniebox-reverse-engineering/tonies-json). L'ID audio determina il campione di ascolto e quindi la versione del contenuto e la lingua. Senza un catalogo chiaro colpito e memorizzato link campione di ascolto, non appare alcun pulsante.

I dati del catalogo sono regolarmente aggiornati. Con **Aggiornamento dei campioni dell'udito** Il confronto per la collezione esistente può anche essere avviato manualmente. L'integrazione memorizza solo il link al campione di ascolto. I file audio non vengono scaricati né scaricati Home Assistant o TeddyCloud memorizzato. Il browser carica il campione solo direttamente tramite HTTPS durante la riproduzione.

I campioni di ascolto sono disponibili per gli amministratori e per i normali utenti registrati. Non sarai sulla Toniebox giocato indietro e cambiare né la frequenza né la marcatura dell'ultima figura udita.

<a name="häufigkeit-letzte-figur-und-doppelte-einträge"></a>

### Frequenza, ultima cifra e duplicati

Il più frequentemente riconosciuto Tonies sopra. Deposito temporaneo MQTTI messaggi non aumentano il metro.

L'ultimo conosciuto Tonie Ogni scatola riceve una cornice nel colore della scatola impostata. Le scatole multiple usano lo stesso Tonie Infine, vengono visualizzati diversi anelli di colore. I suoni di sistema non sostituiscono una figura reale.

Gli ID audio che il catalogo assegna in modo unico allo stesso contenuto sono presentati come una mappa. I contatori sono combinati e i loro dati sono preferiti. Gli stessi titoli da soli non sono sufficienti per riunirsi in modo che gli episodi differenti rimangano separati.

<a name="bibliothek-sichern-und-wiederherstellen"></a>

### Salvare e ripristinare la libreria

Gli amministratori possono essere trovati in fondo alla scheda della libreria **Salvare e ripristinare la libreria**.

- **Scarica la sicurezza** Crea un file ZIP con caratteri, titoli propri, runtime, colori, assegnazioni di ID audio confermate, contatori e immagini di carattere memorizzate. Gli indirizzi di immagini esterni e i campioni uditivi rimangono link; i file audio non vengono memorizzati. Gli ID della scatola e gli stati di riproduzione corrente non vengono trasmessi.
- **Importazione della sicurezza** Controllare il file e prima mostrare il numero di voci, immagini e conflitti nuovi e esistenti. Fino ad allora, la biblioteca non sarà cambiata.
- **Applicare l'importazione ora** Per impostazione predefinita, aggiunge nuove voci e informazioni mancanti. Le informazioni esistenti sono conservate. La sostituzione è: **Le informazioni esistenti sovrascrivono esplicitamente con il backup** essere attivato. I contatori di riconoscimento non vengono aggiunti all'importazione ripetuta.

L'anteprima è valida per dieci minuti ed è legata alla sessione di amministratore e allo stato della libreria controllata. Per le modifiche intermedie **Controlla di nuovo** Vota. Sono supportati un massimo di 32 MB ZIP, 64 MB di dati imballati e 5.000 voci. Le immagini salvate vengono trasferite alla memoria di immagine privata quando importate. Il formato ZIP è un backup libreria portatile e completa il backup completo di Home Assistant.

<a name="berechtigungen"></a>

### Valutazioni

| Azione | Amministratori | Utenti registrati normali |
| --- | :---: | :---: |
| Visualizza e cerca la collezione | ✓ | ✓ |
| Gioca ad ascoltare i campioni nel cruscotto | ✓ | ✓ |
| Tonies Cancella | ✓ | ✓ |
| Tonies Aggiungere manualmente | ✓ | — |
| Biblioteca di esportazione e importazione | ✓ | — |
| Modifica titolo, runtime e immagini | ✓ | — |

Tutti gli utenti registrati vedono la stessa raccolta comune. Le modifiche si applicano all'intero sistema di assistenza domestica. i diritti di elaborazione sono controllati sul lato server; gli utenti anonimi non hanno accesso.

La raccolta deriva dai dati di riconoscimento ricevuti. Una completa storia di utilizzo precedente Toniebox non può essere letto in seguito. È possibile impostare le figure mancanti di nuovo o aggiungerle manualmente come amministratore. Le proprie informazioni non vengono sovrascritte dai dati del catalogo.

<a name="mqtt-und-ohrtasten"></a>

## MQTT e bottoni auricolari

The Toniebox riferire i loro dati su: TeddyCloud e il MQTT- Broker a Home Assistant. Gli argomenti seguono questo schema:

```text
<MQTT-Präfix>/box/<Box-ID>/<Feld>
```

Esempio: `teddyCloud/box/DEINE_BOX_ID/Playback`. Il prefisso viene rilevato durante la ricerca o impostato manualmente; lo standard è: `teddyCloud`.

Pro Box fornisce l'integrazione di un lettore multimediale di lettura, impostazioni per il limite di altoparlante, limite di cuffie e LED così come i sensori per il volume corrente e entrambi i pulsanti dell'orecchio pronti. Nome e colore possono essere utilizzati sotto **Impostazioni → Dispositivi e servizi → TeddyCloud Home Assistant Integrazione → Configurazione** cambiamento.

| Pulsante di orecchio | MQTTCampo |
| --- | --- |
| Grande orecchio | `VolUp` |
| Piccolo orecchio | `VolDown` |

I sensori del pulsante dell'orecchio cambiano brevemente su un'azione rilevata `pressed` e dopo un secondo `released`. I messaggi memorizzati non attivano un tasto. Il display non utilizza contatori o timestamp. I sensori segnalano l'operazione sulla scatola; Il loro volume attuale non può essere controllato da remoto.

<a name="bilder-und-laufzeit"></a>

## Immagini e durata

L'integrazione cerca immagini, runtime e campioni di ascolto nell'ID audio [ToniesCatalogo](https://github.com/toniebox-reverse-engineering/tonies-json). Se manca un colpo chiaro, un'immagine sostitutiva o **Durata sconosciuta**. Gli amministratori possono integrare le informazioni nella biblioteca.

<a name="geschützte-bildspeicherung"></a>

### Archiviazione immagine protetta

Immagini e librerie proprie sono sotto `/config/.storage/teddycloud_homeassistant/images/` e non sono pubblici `/local/` fornito. L'integrazione li consegna tramite un endpoint di assistente domestico autenticato. Le schede del cruscotto utilizzano indirizzi di immagine firmati di breve durata e li rinnovano automaticamente.

La ricerca di immagini MQTT e gli indicatori di stato funzionano con un indice di memoria. Gli accessi ai file vengono eseguiti nell'esecutore dell'assistente di casa in modo che i supporti di memorizzazione lenti non blocchino il loop dell'evento dell'assistente di casa.

Consapevolmente memorizzato indirizzi di immagine esterni e propri `/local/`I file al di fuori delle directory di integrazione rimangono sotto il vostro controllo e non saranno cambiati.

Se TeddyCloud indirizzi di immagine non accessibili come `http://localhost/...` Segnala, controlla le opzioni di integrazione **TeddyCloudIndirizzo per le immagini di copertura**.

<a name="fehlerbehebung"></a>

## Correzione errore

<a name="verbindung-prüfen-und-diagnose-herunterladen"></a>

### Controllare la connessione e scaricare la diagnosi

Apertura **Impostazioni → Dispositivi e servizi → TeddyCloud → Configurare → Controllare la connessione**. Il test mostra la corrente MQTT- Stato di connessione, messaggi di scatola fresca, stato del catalogo e la disponibilità dell'immagine di figura memorizzata separatamente. Un box letto non è trattato come un errore di broker. Gli indirizzi di immagine esterni sono contrassegnati come non controllati e non scaricati su base di prova.

Per la risoluzione dei problemi anche **Scarica una diagnosi** disponibile nel menu della voce di integrazione. La diagnosi comprende i numeri di versione, i valori di stato tecnico e le dimensioni della libreria. Non contiene nomi di caselle, ID audio, titoli di riproduzione radio, indirizzi server, MQTT- Argomenti, dati di accesso o indirizzi immagine firmati.

Le impostazioni normali possono essere trovate sotto **Configurazione → Toniebox e impostare la luce**.

<a name="erkennung-beim-figurenwechsel"></a>

### Riconoscimento delle cifre

I messaggi di titolo e immagine vengono raccolti brevemente in modo che arrivi a velocità diverse MQTTi messaggi vengono elaborati insieme. Durante la perdita di peso, l'assegnazione corrente è svuotata; i caratteri memorizzati rimangono nella libreria. I titoli propri e i risultati chiari del catalogo hanno la priorità. Non chiaro o contraddittorio MQTTI messaggi non sovrascrivono le assegnazioni conosciute.

Se un ID audio non è univocamente riconosciuto, può apparire temporaneamente senza un titolo o un'immagine. Gli stessi titoli da soli non portano alla fusione o all'eliminazione delle voci.

### Toniebox offline

Il riconoscimento in linea utilizza TeddyCloud Data riportata **Lastlakes**. I messaggi ripetuti con lo stesso tempo non tengono la scatola online. Se manca un valore LastSeen valido, la reception serve fresco MQTT- Notifiche come sostituto.

Durante un nuovo inizio di riproduzione riconosciuto, la scatola rimane con un noto Tonie- Durata fino alla **estremità stimata plus 2 minuti buffer** online. I messaggi ripetuti "gioca" non riavviano questo periodo. Durante la rimozione della figura o durante un messaggio di arresto, la protezione runtime termina.

Il tempo di attesa normale è **5 minuti** e può essere posizionato per scatola sotto **Impostazioni → Dispositivi e servizi → TeddyCloud Home Assistant Integrazione → Configure → Offline dopo l'attività di box mancante** su **da 1 a 120 minuti** assumere. Poi la mappa mostra **Toniebox offline**. Il colore della scatola selezionato viene mantenuto nel display offline.

Il display è una stima. Se la scatola viene disattivata durante una riproduzione radio, può apparire online fino alla fine stimata. Senza un termine noto, si applica solo il periodo di attività impostato.

<a name="toniebox-wird-nicht-gefunden"></a>

### Toniebox non trovato

Accendere la scatola o impostare una figura. Controlla che: MQTT-I messaggi arrivano sotto il prefisso appropriato e il corretto ID scatola. Se necessario, è possibile aggiungere l'ID scatola manualmente.

<a name="karte-fehlt-oder-wird-nicht-geladen"></a>

### Scheda mancante o non caricata

Take-off Home Assistant Ricarica dopo l'installazione e ricarica il cruscotto. Con dashboard di archiviazione, l'integrazione gestisce automaticamente la sua risorsa carta. In YAMLLe risorse gestite devono inserire manualmente l'indirizzo del modulo JavaScript fornito dall'integrazione.

Per la biblioteca, il tipo di carta è `custom:teddycloud-tonie-library-card`per il quale Toniebox `custom:teddycloud-homeassistant-card`.

<a name="bibliothek-bleibt-leer"></a>

### La biblioteca rimane vuota

Mettere una figura su un acceso Toniebox. Prova in **Strumenti di sviluppo → Condizioni**se l'entità del lettore multimediale è `content_audio_id` riceve. Senza dati di riconoscimento, l'integrazione non può Tonie registrare automaticamente.

<a name="bild-titel-oder-laufzeit-fehlen"></a>

### Immagine, titolo o durata mancante

Controllare gli attributi del lettore multimediale `content_audio_id`, `catalog_status`, `catalog_match`, `cover_url`, `media_duration` e `duration_source`. Ulteriori informazioni sono fornite **Impostazioni → Sistema → Protocolli**. “Stato del sedile” non sostituisce ricevuto MQTTdati.

<a name="einstellungen-werden-nicht-sofort-übernommen"></a>

### Le impostazioni non sono immediatamente adottate

I controller cambiano i limiti di volume e LED- Bene. I comandi non possono essere dati fino al prossimo *Controllo della freschezza* diventare efficace. Il feedback dalla casella conferma la modifica.

<a name="updates-und-support"></a>

## Aggiornamenti e Supporto

**Versioni disponibili (dal 12 dicembre 2026):**

| Versione | Stato |
| --- | --- |
| [V0.7.0](https://github.com/mirkohd1999/TeddyCloud-Home-Assistant-Integration/releases/tag/v0.7.0) | Versione stabile attuale dello stato menzionato |
| [Voce principale:](https://github.com/mirkohd1999/TeddyCloud-Home-Assistant-Integration/releases/tag/v0.6.11) | Versione di Fallback |
| v0.6.10 e più vecchi | Non più disponibile come tag di rilascio o versione |

L'ultima versione stabile può essere trovata sotto [Pubblicazione attuale](https://github.com/mirkohd1999/TeddyCloud-Home-Assistant-Integration/releases/latest). Quando si torna a una versione più vecchia, un backup assistente domestico è consigliato in anticipo. Le versioni precedenti già installate non vengono disinstallate automaticamente rimuovendo le release.

**Aggiornamento:** Fuori Home Assistant 2026.11 troverete aggiornamenti su **Impostazioni → Aggiornamenti**. Per le versioni precedenti, installare l'aggiornamento sopra HACS. Take-off Home Assistant poi ricaricare il cruscotto sui dispositivi utilizzati.

**Rimuovere completamente:** Come amministratore, rimuovere il TeddyCloudIntegrazione sotto **Impostazioni → Dispositivi e servizi** e poi disinstallarli sul mercato (dal 2026.11) o in HACS (fino al 2026.10). Quando si rimuove l'ultima casella configurata, la libreria, i propri titoli, upload, archivio di figurine, metadati di integrazione, e gestito automaticamente TeddyCloud- Risorse della carta cancellate. I compiti di sfondo in corso sono terminati in anticipo. Se vengono istituiti ulteriori caselle, rimangono i dati richiesti congiuntamente.

Personalmente creato configurazioni del cruscotto e manuale YAMLLe risorse non vengono automaticamente modificate. Sono conservate immagini e risorse straniere.

**Domande ed errori:** [GitHubApertura - Fascicolo](https://github.com/mirkohd1999/TeddyCloud-Home-Assistant-Integration/issues). Per favore Home Assistant, TeddyCloud- e la versione di integrazione così come i messaggi di errore rilevanti. Non pubblicare password o gettoni.

<a name="rechtliche-hinweise--disclaimer"></a>

## Avviso legale / reclamo

Questo progetto è un'integrazione open source indipendente e non ufficiale per Home Assistant e TeddyCloud.

Non vi è alcun collegamento commerciale con tonies GmbH o altri titolari di diritti coinvolti. Il progetto non è un prodotto ufficiale di toni o TeddyCloud.

Tutte le marche, i nomi dei prodotti, le immagini delle figure e i campioni di ascolto appartengono ai rispettivi titolari dei diritti.

L'integrazione serve la gestione e la visualizzazione di Tonieboxen e TonieCollezioni. Non è destinato a aggirare le misure di protezione delle copie o a distribuire contenuti protetti da copyright.

The GPL-2.0-only-L'entità di questo progetto non si estende a marche straniere, immagini, file audio o dati di catalogo.

Più vecchio, originariamente sotto MIT versioni pubblicate del progetto sono mirkohd1999 in aggiunta di seguito GPL-2.0-only a condizione che i diritti necessari siano disponibili. Quelli già concessi MIT- I diritti rimangono; per queste versioni precedenti, la rispettiva licenza può essere selezionata. La rimozione di versioni precedenti e tag di versione non cambia questi diritti esistenti. Il contenuto di terze parti e le sue condizioni di licenza rimangono inalterate. I dettagli sono dati nel [Avviso di licenza](NOTICE).

I titolari dei diritti possono rispondere a domande o reclami sulle possibilità di contatto dei miei GitHubContatta i profili per me.

**Diritto d'autore:** © 2026 [mirkohd1999](https://github.com/mirkohd1999)

**Licence:** [Licenza Pubblica Generica GNU v2.0 soloGPL-2.0-only)](LICENSE) · [Avviso di licenza](NOTICE) · **Download:** [Pubblicazione attuale](https://github.com/mirkohd1999/TeddyCloud-Home-Assistant-Integration/releases/latest)
