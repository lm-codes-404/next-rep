# NEXT/REP: documento di progetto

Versione 1.4 del 18/12/2026. App personale per la palestra, progettata per iPhone 17 Pro e utilizzabile in autonomia da chiunque sul proprio dispositivo (dati solo locali).
Questo documento è la fonte unica: ogni passo di costruzione si basa solo su quello che è scritto qui.

---

## 0. Come usare questo documento con Gemini

L'app è costruita (passi 0-8 della sezione 7). Questa sezione dice come fare le modifiche future senza bloccare Gemini: Gemini **non riscrive mai un file intero** (`index.html` supera le 9.000 righe), scrive solo blocchi mirati CERCA / SOSTITUISCI che si applicano da computer.

**Cosa allegare a Gemini (notebook o chat):** sempre `DESIGN.md` e `CHANGELOG.md`; `index.html` (o `sw.js`) solo se la modifica tocca il codice: Gemini lo legge per copiare il testo esatto da cercare, non lo restituisce. Per schede, allenamento e immagini non serve codice.

**Regole per Gemini (incollale all'inizio di ogni chat):**

```
Sei lo sviluppatore di NEXT/REP. Regole obbligatorie:
1. Segui solo DESIGN.md. Se qualcosa non è scritto, scegli la soluzione più semplice e dimmelo in una riga.
2. Non restituire MAI un file intero. Per ogni modifica scrivi un blocco così:
   FILE: index.html
   CERCA (testo copiato esatto dal file, 3-10 righe, presente una sola volta):
   ...
   SOSTITUISCI CON:
   ...
   Al massimo 5 blocchi per risposta. Se ne servono di più, dividi la modifica in passi e fermati dopo il primo.
3. Non cambiare niente che la richiesta non chiede. Non rimuovere funzioni esistenti.
4. Solo HTML, CSS e JavaScript semplici in un unico index.html. Nessun framework, nessuna libreria esterna, nessuna CDN.
5. Testi in italiano e generici ("questo dispositivo"). Titoli e nomi degli esercizi in MAIUSCOLO (via CSS), descrizioni in minuscolo normale. Ogni elemento toccabile almeno 44 × 44 punti.
6. Nessun dato personale nel codice. I dati arrivano da esercizi.json (catalogo) e da IndexedDB (dati personali).
7. A ogni modifica del codice aumenta APP_VERSION in index.html e CACHE_VERSION in sw.js alla stessa versione, con un blocco CERCA / SOSTITUISCI ciascuno.
8. A fine risposta elenca: cosa cambia, cosa devo provare sull'iPhone, e la sola voce da aggiungere in cima al "Registro" di CHANGELOG.md (mai il file intero). Nessun dato personale nella voce.
```

**Come applicare i blocchi (da computer):**
1. Su `github.com/lm-codes-404/next-rep` apri il file → **matita** (Edit).
2. Per ogni blocco: clicca nel testo, **Ctrl+F**, cerca una riga del testo CERCA, seleziona tutto il testo CERCA e incolla al suo posto il SOSTITUISCI CON. Se il testo CERCA non si trova identico, non indovinare: chiedi a Gemini di rifare il blocco partendo dal file attuale.
3. **Commit changes**. Sempre prima `index.html` e poi `sw.js`.
4. Apri `CHANGELOG.md` → matita → incolla la voce in cima al "Registro" (e, se serve, aggiorna la riga della tabella "Stato dei passi") → **Commit changes**.
5. Dopo 1-2 minuti apri l'app dall'icona: compare "Nuova versione disponibile · AGGIORNA". Provala con quello che Gemini ha elencato.

**Dall'iPhone, senza codice:** nuove schede (Schede → Copia prompt AI → incolla in Gemini → Importa scheda), domande su allenamento e alimentazione, immagini degli esercizi (passo 5b: si caricano come file nella cartella `img/`).

**Se una modifica rompe l'app:** su GitHub apri il file → **History** → apri la versione precedente → **Raw** → copia tutto → torna al file → matita → seleziona tutto → incolla → **Commit changes** (da computer). I tuoi dati restano al sicuro nell'app, non dipendono dai file del sito.

---

## 1. Obiettivo e vincoli

| Tema | Regola |
|---|---|
| Utente | Uso personale, ottimizzata per iPhone 17 Pro (iOS 26). Nessun account, nessun login. Se il link viene condiviso con altre persone, ciascuno salva schede, esercizi personali e storico in modo completamente isolato sul proprio dispositivo |
| Costi | Zero. Niente server, niente abbonamenti, niente servizi a pagamento |
| Pubblicazione | GitHub Pages: `https://lm-codes-404.github.io/next-rep/`. Repository pubblico |
| Uso | Icona sulla schermata Home, app a schermo intero, funziona offline |
| Lingua | Italiano |
| Dati personali | Solo sul dispositivo (IndexedDB). Mai nel repository |
| Privacy | Nessun tracciamento, nessuna statistica, nessuna chiamata esterna, salvo l'apertura di un video YouTube quando l'utente lo tocca |
| Allenamento | Schede flessibili a uno o più giorni (es. giorno A = **Base**, giorno B = **Complementare**), con supporto a qualsiasi gruppo muscolare presente nel catalogo |
| Salute | Ogni esercizio ha un'indicazione per il collo (`consigli.collo`), mostrata come riga "Collo" nei consigli di esecuzione. Nessun badge o avviso bloccante |

---

## 2. File e tecnologia

| File | Contenuto | Chi lo produce |
|---|---|---|
| `index.html` | Tutta l'app: HTML, CSS e JavaScript in un file | Gemini |
| `sw.js` | Service worker: cache dei file e funzionamento offline | Gemini |
| `manifest.webmanifest` | Nome, icone, colori, `display: standalone` | Gemini |
| `esercizi.json` | Catalogo pubblico degli esercizi (sezione 4.1) | Già pronto |
| `icons/icon-180.png`, `icon-192.png`, `icon-512.png`, `icon-maskable-512.png` | Icone | Già pronte |
| `fonts/inter-latin.woff2`, `fonts/unbounded-latin.woff2` + `OFL-*.txt` | Font locali con licenza | Già pronti |
| `DESIGN.md` | Questo documento | Già pronto |
| `CHANGELOG.md` | Registro di cosa è stato fatto e provato, passo per passo | Già pronto, Gemini lo aggiorna a ogni passo |

**Mai nel repository:** `dati-iniziali.json` e qualunque backup. Si importano dall'app.

**Regole di codice:**
- Costanti in cima allo script: `APP_VERSION` (es. `"1.0.0"`), `CATALOG_URL`.
- `CATALOG_URL`: se la pagina è su `lm-codes-404.github.io` usa `./esercizi.json`, altrimenti (anteprima di Canvas) usa `https://lm-codes-404.github.io/next-rep/esercizi.json`.
- `ASSET_BASE`: stessa regola di `CATALOG_URL` (`./` sul sito, `https://lm-codes-404.github.io/next-rep/` in anteprima). Font e immagini si caricano da `ASSET_BASE`.
- Font caricati con `@font-face` da `ASSET_BASE + "fonts/"` (variabili: Inter 400-600, Unbounded 500-600). Nessun Google Fonts.
- Funzioni del browser che in anteprima Canvas possono mancare (service worker, IndexedDB, wake lock): controllarle prima di usarle. Se IndexedDB non è disponibile, usare una memoria temporanea e mostrare il banner "Anteprima: i dati non vengono salvati".
- Codice ordinato in sezioni commentate: CONFIG, DB, CATALOGO, STATO, UI COMUNE, SCHERMATE, TIMER, BACKUP, AVVIO.
- Navigazione interna con hash (`#allena`, `#esercizi`, `#schede`, `#corpo`, `#esercizio/<id>`, `#impostazioni`, `#seduta`, `#riepilogo`) così il tasto indietro funziona.

---

## 3. Design system

**Tema:** solo scuro. Look moderno: card arrotondate, blocchi pieni arancioni per le cose importanti, tutto il resto in grigi molto scuri.

| Token | Valore | Uso |
|---|---|---|
| `--bg` | `#0A0A0B` | Sfondo app |
| `--card` | `#151517` | Card |
| `--card-2` | `#1C1C1F` | Pulsanti secondari, chip, barra di navigazione |
| `--line` | `#26262A` | Separatori |
| `--text` | `#F5F5F4` | Testo principale |
| `--muted` | `#A1A1A6` | Testo secondario |
| `--orange` | `#FF6A00` | Colore principale, pulsanti primari, elementi attivi |
| `--on-orange` | `#1A0900` | Testo e icone sopra l'arancione |
| `--orange-soft` | `#2A1607` | Sfondi tenui arancioni (avvisi, chip attivi) |
| `--orange-text` | `#FFB27A` | Testo su `--orange-soft` |
| `--day-a` | `#FF6A00` | Colore del giorno A |
| `--day-b` | `#FFA31A` | Colore del giorno B (ambra) |

| Elemento | Regola |
|---|---|
| Font titoli | Unbounded 600, MAIUSCOLO, interlinea 1.1. Usato per titoli, nomi esercizi, numeri grandi, pulsanti primari |
| Font testo | Inter 400/500, minuscolo normale, 14-16 px |
| Raggi | Card 16-22 px, pulsanti 14 px, chip 20 px |
| Tocchi | Ogni elemento toccabile almeno 44 × 44 punti |
| Ombre e gradienti | Nessuno |
| Icone | SVG inline semplici a linea (stile outline), 18-22 px |
| Schermo | Progettato per 402 × 874 punti. `<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">` e margini con `env(safe-area-inset-top)` / `env(safe-area-inset-bottom)` (in alto c'è la Dynamic Island, circa 62 punti; in basso la barra Home, circa 34) |
| Barra di navigazione | Flottante in basso, sfondo `--card-2`, raggio 22 px, 4 voci: Allena, Esercizi, Schede, Corpo. Voce attiva su pillola arancione |
| Animazioni | Brevi (150-250 ms), solo per aprire pannelli e cambiare schermata |

---

## 4. Dati

### 4.1 Catalogo pubblico: `esercizi.json`

Già pronto, 49 esercizi. Struttura di ogni esercizio:

```json
{
  "id": "chest-press",
  "nome": "Chest press",
  "gruppo": "Petto",
  "muscoli_secondari": ["Tricipiti", "Deltoide anteriore"],
  "attrezzo": "Macchinario",
  "tipo": "peso",
  "assistito": false,
  "consigli": {
    "posizione": "testo",
    "esecuzione": ["passo 1", "passo 2", "passo 3"],
    "respirazione": "testo",
    "errori": ["errore 1", "errore 2"],
    "collo": "indicazione posturale per il collo"
  },
  "attenzione_cervicale": false,
  "video": "https://www.youtube.com/...",
  "immagini": [],
  "alternative": ["spinte-manubri-panca-piana"]
}
```

- `gruppo`: Petto, Dorso, Spalle, Bicipiti, Tricipiti, Addome, Gambe, Cardio.
- `attrezzo`: Macchinario, Manubri, Bilanciere, Cavi, Corpo libero, Cardio.
- `tipo`: `peso` (kg × ripetizioni), `rip` (solo ripetizioni), `tempo` (secondi), `cardio` (minuti e livello).
- `assistito: true` (solo trazioni assistite): il peso **aiuta**, quindi meno kg = meglio. Record e grafici vanno letti al contrario.
- `consigli`: `posizione`, `esecuzione`, `respirazione`, `errori` e `collo` vengono mostrati nei **Consigli di esecuzione** (pannello espandibile in allenamento e card ESECUZIONE nel dettaglio). `collo` compare come riga "Collo", per ogni esercizio che ce l'ha.
- `attenzione_cervicale: true` (tirate al mento, squat con bilanciere): resta nei dati e nel "Copia prompt AI" (così l'AI evita quegli esercizi), ma l'interfaccia non lo usa: niente badge, niente riquadro e niente conferma. L'indicazione morbida è la riga "Collo".
- `immagini`: lasciato vuoto. L'app cerca da sola `ASSET_BASE + "img/<id>.jpg"` e, se manca, `ASSET_BASE + "img/<id>.svg"`: **un'immagine per esercizio, larga 1200 × 600, con due riquadri** (va bene anche un'altra misura: l'app la mostra in un riquadro 2:1 con `object-fit: cover`) (a sinistra posizione iniziale, a destra posizione finale). Ogni esercizio del catalogo ha già un disegno `.svg` (versione 1); un `.jpg` con lo stesso nome lo sostituisce. Se non c'è nessuna delle due, il riquadro non compare. Per aggiungere o migliorare immagini basta caricarle nella cartella `img/`, senza toccare catalogo e codice (vedi passo 5b).
- `video`: per ora una ricerca YouTube. L'utente può sostituirlo con un video preciso (sezione 4.2, `video_personali`).

### 4.2 Dati personali: IndexedDB

Database `next-rep`, versione 1. Un archivio (object store) per ogni voce:

| Archivio | Chiave | Contenuto |
|---|---|---|
| `schede` | `id` | Schede con versioni e giorni (struttura sotto) |
| `sedute` | `id` | Allenamenti svolti |
| `registrazioni` | `id` | Serie registrate per esercizio |
| `misure` | `id` | Misure corporee |
| `foto` | `id` | Foto dell'utente (Blob JPEG) legate a un esercizio |
| `esercizi_personali` | `id` | Esercizi creati dall'utente, stessa struttura del catalogo, `id` che inizia con `mio-` |
| `meta` | `chiave` | `regolazioni`, `video_personali`, `impostazioni`, `seduta_attiva` |

**Scheda:**
```json
{
  "id": "scheda-2", "nome": "Full upper body", "versione": 2,
  "descrizione": "testo", "inizio": "2026-12-18", "fine": null, "stato": "attiva",
  "giorni": [
    { "id": "A", "nome": "Allenamento A", "ruolo": "base", "focus": "Petto, tirata verticale, bicipiti",
      "voci": [
        { "esercizio": "chest-press", "serie": 3, "rip_min": 8, "rip_max": 10,
          "recupero_sec": 90, "opzionale": false }
      ] }
  ]
}
```
- Una sola scheda con `stato: "attiva"`. Le altre sono `"archiviata"`, con data di fine.
- `ruolo` del giorno: `"base"` o `"complementare"` (facoltativo per giorni in più). Mostrato come etichetta BASE / COMPLEMENTARE.
- Esercizi a tempo: `rip_min`/`rip_max` null e `"tempo": {"massimo": true}` oppure `{"min_minuti": 5, "max_minuti": 10}`.

**Seduta:**
```json
{ "id": "s-2026-12-18-1", "data": "2026-12-18", "scheda": "scheda-2", "giorno": "B",
  "inizio": "2026-12-18T18:02:00", "fine": "2026-12-18T18:56:00",
  "fatti": ["low-row", "lat-machine-presa-stretta"], "saltati": ["tirate-mento-cavo"],
  "sostituzioni": { "low-row": "pulley-basso-sbarra-larga" },
  "extra": ["face-pull"], "nota": "" }
```
- `extra`: elenco facoltativo degli `id` di esercizi aggiunti solo per quella seduta, senza alterare la scheda.

**Registrazione:**
```json
{ "id": "r-...", "data": "2027-01-10", "esercizio": "chest-press", "seduta": "s-...",
  "serie": [ {"kg": 25, "rip": 10}, {"kg": 25, "rip": 9}, {"kg": 25, "rip": 8} ],
  "fonte": "app", "nota": "" }
```
- `esercizio` è sempre l'esercizio **fatto davvero**: se l'utente sostituisce un esercizio per quella seduta, la registrazione va sull'esercizio svolto.
- Tipo `tempo`: `{"sec": 45}`. Tipo `rip`: `{"rip": 15}`. Tipo `cardio`: `{"min": 8, "livello": 6}`.
- `seduta` è null per lo storico importato.

**Misura:**
```json
{ "id": "m-2026-12-01", "data": "2026-12-01", "peso": 78.4, "vita": 86, "petto": 101,
  "braccio": 34, "coscia": 56, "fianchi": null, "collo": null, "grasso": 18 }
```
Tutti i valori sono facoltativi (null se non misurato). Peso in kg, circonferenze in cm, grasso in %.

**Meta:**
- `regolazioni`: `{ "pulley-basso-triangolo": "pedana: 2° foro" }`
- `video_personali`: `{ "chest-press": "https://youtu.be/..." }` (vince sul video del catalogo)
- `impostazioni`: `{ "ultimo_giorno": "B", "ultima_seduta": "2026-12-15", "incremento_kg": 2.5, "pausa_cambio_sec": 180, "promemoria_backup_giorni": 7, "ultimo_backup": null, "suono_recupero": true, "schermo_acceso": true, "foto_nel_backup": true }`

### 4.3 Formato backup (esporta e importa)

Un unico file JSON, lo stesso formato di `dati-iniziali.json`:

```json
{ "formato": "next-rep-backup", "versione_formato": 1, "esportato_il": "2026-12-18",
  "schede": [], "sedute": [], "registrazioni": [], "misure": [],
  "foto": [ { "id": "f-1", "esercizio": "low-row", "data": "2026-12-18", "jpeg_base64": "..." } ],
  "regolazioni": {}, "video_personali": {}, "esercizi_personali": [], "impostazioni": {} }
```
- **Importa:** controlla `formato` e `versione_formato`, mostra un riepilogo (quante schede, registrazioni, misure, foto) e chiede conferma. Poi **sostituisce** tutti i dati personali. Il catalogo non si tocca.
- **Esporta:** nome file `next-rep-backup-AAAA-MM-GG.json`. Prova `navigator.share({ files })`; se non è disponibile o fallisce, scarica il file con un link `download`. Aggiorna `ultimo_backup`.
- Se `foto_nel_backup` è false, le foto non vengono esportate.

### 4.3b Importare una scheda nuova (da file o incollando JSON da un'AI)

Gemini (o qualsiasi altra AI usando il prompt copiabile dall'app) può creare una scheda in questo formato, che l'app importa come **nuova versione** (o prima scheda se l'app è vuota):

```json
{ "formato": "next-rep-scheda", "versione_formato": 1,
  "scheda": { "nome": "Full upper body", "descrizione": "testo",
    "giorni": [ { "id": "A", "nome": "Allenamento A", "ruolo": "base", "focus": "testo",
      "voci": [ { "esercizio": "chest-press", "serie": 3, "rip_min": 8, "rip_max": 10,
                  "recupero_sec": 90, "opzionale": false } ] } ] },
  "nuovi_esercizi": [] }
```
- Ogni `esercizio` deve esistere nel catalogo o negli esercizi personali (o in `nuovi_esercizi`). Se manca, l'import si ferma e mostra quali id mancano.
- `nuovi_esercizi`: esercizi non presenti nel catalogo, nella struttura della sezione 4.1, con id che inizia con `mio-`. Vengono aggiunti agli esercizi personali.
- Import: accetta sia un **file `.json`** sia il **testo JSON incollato** direttamente in un riquadro. Mostra l'anteprima (giorni ed esercizi, con badge "nuovo esercizio" per quelli di `nuovi_esercizi`), poi alla conferma crea la versione successiva attiva da oggi e archivia la precedente. Lo storico non cambia.

### 4.4 Regole di calcolo

| Regola | Come funziona |
|---|---|
| Valori proposti | Peso = peso della prima serie dell'ultima registrazione di quell'esercizio. Serie = `serie` della voce di scheda. Ripetizioni = `rip_max` della voce di scheda (8-10 → 10). Senza storico: peso vuoto |
| Ripetizioni non scritte | Se l'utente non cambia le ripetizioni, si salva `rip_max` |
| Sostituzione in seduta | Se l'esercizio scelto in sostituzione non è nella scheda, eredita serie, ripetizioni e recupero della voce sostituita |
| Esercizio extra in seduta | Un esercizio aggiunto solo per la seduta usa valori base (`3 × 8-10`, recupero `90 s`, adattati a `tempo` o `cardio`), senza modificare la scheda |
| Pulsanti − e + | Cambiano il peso di `incremento_kg` (predefinito 2,5). Minimo 0 |
| Serie diverse | Mostra una riga per ogni serie con kg e ripetizioni propri, partendo dai valori proposti |
| Record | Calcolati dallo storico, mai salvati. **Carico massimo** (kg più alto in una serie) e **serie migliore** (kg × rip più alto). Per `assistito: true` il record è il kg **più basso** |
| Nuovo record | Dopo il salvataggio, se il carico massimo supera il precedente: trofeo e voce nel riepilogo |
| Prossimo giorno | Settimana = da lunedì a domenica. Nessuna seduta questa settimana → giorno con ruolo `base`. Una seduta questa settimana → il giorno non ancora fatto (di solito `complementare`). Due o più → di nuovo `base`, con la nota "hai già fatto 2 sedute questa settimana". Senza ruoli: il giorno dopo `ultimo_giorno` nell'ordine della scheda |
| Volume seduta | Somma di kg × rip di tutte le serie della seduta |

---

## 5. Schermate

Barra di navigazione: **Allena** (Home), **Esercizi**, **Schede**, **Corpo**. Impostazioni dall'ingranaggio in Home.

### 5.1 Home (`#allena`)
- In alto: logo testuale `NEXT/REP` (la barra in arancione) e ingranaggio.
- **Blocco principale arancione pieno:** "OGGI TOCCA A", nome del giorno (es. ALLENAMENTO B) con etichetta BASE o COMPLEMENTARE, focus, numero di esercizi, durata stimata, anello piccolo con le sedute della settimana, pulsante scuro **INIZIA**. Il giorno proposto segue la regola "Prossimo giorno" (4.4).
- Sotto, link "fai invece allenamento A" (o gli altri giorni).
- Due riquadri: sedute di questa settimana, record del mese.
- Avviso backup se `ultimo_backup` è più vecchio di `promemoria_backup_giorni` (o è null), con pulsante SALVA che esporta. Non compare se sul dispositivo non ci sono ancora dati (nessuna scheda, registrazione, misura o esercizio personale).
- **Stato vuoto (nessuna scheda attiva, es. nuovo dispositivo):** pulsanti per **Crea la tua prima scheda** (va a Schede) e **Importa backup** (va a Impostazioni).

### 5.2 Allenamento in corso (`#seduta`)
- In alto: chiudi (con conferma), giorno e tempo trascorso, pulsante elenco.
- Barra a segmenti: un segmento per esercizio (inclusi eventuali extra della seduta), arancione se fatto.
- **Banner timer attivo (quando il timer è in corso):** ben visibile in alto nella schermata dell'esercizio, mostra tipo ("Recupero serie" o "Pausa cambio"), anello, tempo residuo e pulsante **SALTA** per fermarlo subito senza dover scorrere.
- Testo piccolo: "2 di 9 · gruppo · attrezzo" (più badge `OPZIONALE`, `SOSTITUITO` o `EXTRA` se pertinenti).
- Riga titolo: nome esercizio grande in MAIUSCOLO (toccandolo apre il dettaglio 5.5) + **checkbox quadrata** a destra per segnare o riaprire l'esercizio.
- Riquadro immagine (prima foto dell'utente, poi `img/<id>.jpg`, poi `img/<id>.svg`; se non c'è niente, il riquadro non compare).
- Riga: obiettivo (es. 3 × 8-10) e ultima volta (es. 50 kg · 15/12). Regolazioni se presenti.
- Pannello espandibile **CONSIGLI DI ESECUZIONE** (chiuso di default): posizione, passi numerati, respirazione, errori comuni, collo.
- Riquadro inserimento: **− [peso] +**, serie, ripetizioni, link "serie diverse". Per i tipi `tempo`, `rip` e `cardio` i campi si adattano (secondi, ripetizioni, minuti e livello).
- **Checkbox numerate per ogni serie:** spuntando una serie parte automaticamente il timer breve di recupero tra le serie (`recupero_sec`), tranne sull'ultima serie.
- Pulsante arancione **SALVA**: salva la registrazione, segna l'esercizio come fatto, controlla il record.
- **Passaggio automatico e pausa cambio:** quando l'utente completa un esercizio (spuntando la checkbox dell'esercizio o premendo **SALVA**) e non è l'ultimo esercizio:
  - se `pausa_cambio_sec > 0`, parte in automatico il timer **Pausa cambio** (predefinito `3:00`, modificabile in Impostazioni);
  - l'app passa automaticamente all'**esercizio successivo** mostrando subito il nuovo esercizio mentre il timer scorre in alto (con pulsante **SALTA** per azzerarlo subito).
  - Rimuovere la spunta (riaprire l'esercizio) non avvia timer e non cambia esercizio.
- Card timer in basso: quando nessun timer è attivo, offre i pulsanti rapidi per avviare manualmente il recupero serie (`recupero_sec`) o la pausa cambio (`pausa_cambio_sec`, se > 0).
- Pulsante **SOSTITUISCI (SOLO OGGI)**: apre le alternative consigliate in cima e una ricerca/filtro su **tutto il catalogo** (+ esercizi personali) per rimpiazzare l'esercizio solo per questa seduta. Non modifica la scheda.
- In fondo: "prossimo: NOME ESERCIZIO" (o "termina seduta" sull'ultimo), tocco per andare avanti. Scorrimento a sinistra e a destra tra gli esercizi.
- **Elenco:** pannello con tutti gli esercizi della seduta (fatti, da fare, opzionali, sostituiti, extra) per saltare a uno qualsiasi, con checkbox quadrata per ogni riga, possibilità di rimuovere un esercizio `EXTRA` e pulsante **+ AGGIUNGI ESERCIZIO (SOLO OGGI)** per accodare qualsiasi esercizio dal catalogo senza modificare la scheda.
- Saltare un esercizio: basta lasciarlo non spuntato; gli esercizi opzionali si saltano senza comparire tra i saltati nel riepilogo.
- Finito l'ultimo esercizio, o con "termina": vai al riepilogo.

### 5.3 Riepilogo (`#riepilogo`)
- Anello grande con esercizi fatti su totale, "ALLENAMENTO B COMPLETATO".
- Tre riquadri: durata, serie, kg totali (es. 6,2 t).
- Blocco arancione con i **nuovi record** (esercizio, nuovo valore, differenza).
- Esercizi saltati, prossimo giorno, campo nota, pulsante CHIUDI.
- Salva la seduta (inclusi eventuali `extra` e `sostituzioni`) e aggiorna `ultimo_giorno` e `ultima_seduta`.

### 5.4 Libreria (`#esercizi`)
- Titolo ESERCIZI e pulsante + (nuovo esercizio).
- Ricerca per nome.
- Chip orizzontali dei gruppi muscolari, con il numero di esercizi.
- Elenco a card: icona del gruppo, nome, attrezzo, badge del giorno (A/B) se è nella scheda attiva, "alternativa" se lo è, "personale" per gli esercizi creati dall'utente.
- Catalogo + esercizi personali insieme.

### 5.5 Dettaglio esercizio (`#esercizio/<id>`)
- Gruppo e attrezzo, nome grande, badge (giorno, alternativa, personale, archiviato).
- Immagine dell'esercizio (`img/<id>.jpg` o, se manca, `img/<id>.svg`, due riquadri: inizio e fine; nessun riquadro se non c'è) e le foto dell'utente, con pulsante **aggiungi foto** (`<input type="file" accept="image/*">`, foto rimpicciolita a lato lungo 1200 px, JPEG qualità 0,8, salvata come Blob).
- Pulsante arancione GUARDA IL VIDEO (apre `video_personali` se presente, altrimenti il catalogo) e "cambia video" per incollare un link.
- Card ESECUZIONE con i passi numerati, posizione, respirazione, errori comuni.
- Card regolazioni macchina, modificabile (testo libero).
- Card STORICO: grafico a barre semplice delle ultime 8 sedute (carico massimo), record e elenco registrazioni (data, serie). Ogni registrazione si può modificare o cancellare.
- Alternative: elenco toccabile.
- Per gli esercizi personali: pulsanti modifica e archivia.

**Nuovo esercizio:** nome, gruppo, attrezzo, tipo, consigli (facoltativi), link video, alternative scelte dalla libreria.

### 5.6 Schede (`#schede`)
- Titolo con nome e versione della scheda attiva, badge "attiva", data di inizio.
- Selettore dei giorni (A, B, ...), pulsante per aggiungere un giorno.
- Elenco voci: maniglia per trascinare e riordinare, nome, "3 × 8-10 · 1'30"" o "opzionale", menu con modifica (serie, ripetizioni min e max, recupero, opzionale) e rimuovi.
- Pulsante **Aggiungi** (sceglie dalla libreria con ricerca e filtro per gruppo).
- Pulsante **Nuova scheda**: crea da zero una nuova scheda scegliendo nome, descrizione e giorni dal catalogo (archivia l'eventuale scheda attiva precedente, mantenendo intatto tutto lo storico).
- Pulsante **Nuova versione**: copia la scheda attiva come versione +1, la rende attiva da oggi, archivia la precedente con data di fine ieri.
- Pulsante **Importa scheda**: legge un file `next-rep-scheda` oppure permette di **incollare il JSON** direttamente (sezione 4.3b).
- Pulsante **Copia prompt AI**: copia negli appunti un prompt pronto con le regole del formato `next-rep-scheda` e tutti gli `id` validi del catalogo, da usare in Gemini o un'altra AI esterna.
- Selettore del ruolo di ogni giorno (base, complementare, nessuno).
- Sezione archivio: schede precedenti in sola lettura.
- Le modifiche alla scheda attiva valgono da subito e non cambiano mai lo storico.

### 5.7 Corpo (`#corpo`)
- Titolo CORPO, badge "facoltativo", data dell'ultima misurazione.
- Riquadro grande per il peso, riquadri piccoli per vita, petto, braccio, coscia, fianchi, collo, grasso. Ogni riquadro mostra l'ultimo valore e la differenza con la misura precedente, o "-" se mai misurato.
- Pulsante NUOVA MISURAZIONE: modulo con tutti i campi facoltativi, ognuno con il suo "come misurare" visibile.
- Tocco su un riquadro: pagina della misura con guida, grafico a linea e storico (modifica o cancella).

**Guide "come misurare"** (testo fisso nell'app):

| Misura | Guida |
|---|---|
| Peso | Al mattino, a digiuno, dopo il bagno, sempre con la stessa bilancia |
| Vita | All'altezza dell'ombelico, addome rilassato, a fine espirazione |
| Petto | Sotto le ascelle, sulla linea dei capezzoli, braccia lungo i fianchi |
| Braccio | Punto più largo del bicipite, braccio rilassato, sempre lo stesso lato |
| Coscia | Punto più largo, a metà tra inguine e ginocchio, in piedi con il peso su entrambe le gambe |
| Fianchi | Punto più largo dei glutei, piedi uniti |
| Collo | Appena sotto il pomo d'Adamo |
| Massa grassa | Stesso strumento e stessa ora: le bilance smart cambiano molto con l'idratazione |

Regola generale in alto: ogni 2-4 settimane, stessa ora del giorno, metro da sarta aderente senza stringere.

### 5.8 Impostazioni (`#impostazioni`)
- Blocco arancione tenue: data dell'ultimo backup, "i dati stanno solo su questo dispositivo", pulsante ESPORTA TUTTO.
- Pulsante Importa da file.
- Opzioni: promemoria backup (giorni), pausa cambio esercizio (da `Spento` a `5:00` a passi di 30 secondi, predefinito `3:00`), suono di fine recupero, schermo sempre acceso durante l'allenamento, incremento peso (1, 2, 2,5, 5 kg), foto nel backup.
- Spazio usato (`navigator.storage.estimate()`), memoria persistente sì/no.
- In fondo: versione app, data del catalogo.

---

## 6. Regole iPhone

| Tema | Regola |
|---|---|
| Installazione | Safari → Condividi → Aggiungi alla schermata Home ("Apri come web app" attivo). Il manifest dà nome `NEXT/REP` (short_name `next-rep`), icone, `display: standalone`, `background_color` e `theme_color` `#0A0A0B`, `start_url` e `scope` `/next-rep/` |
| Meta tag iOS | `apple-touch-icon` = `icons/icon-180.png`, `apple-mobile-web-app-status-bar-style` = `black-translucent`, `theme-color` `#0A0A0B` |
| Memorie separate | L'app dall'icona e la pagina in Safari hanno dati separati. Se l'app non è in modalità standalone, mostra un avviso: "Apri NEXT/REP dall'icona sulla schermata Home" |
| Memoria persistente | All'avvio chiama `navigator.storage.persist()` |
| Offline | `sw.js` mette in cache `index.html`, `manifest.webmanifest`, `esercizi.json`, icone e font al primo avvio (usando `cache: "no-cache"` nelle richieste di aggiornamento). Le immagini di `img/` vanno in cache la prima volta che vengono mostrate. Strategia: prima la cache, poi aggiorna dalla rete in background |
| Aggiornamenti | Su GitHub caricare sempre prima `index.html` e poi `sw.js`. Quando il service worker trova una nuova `CACHE_VERSION`, mostra in basso "Nuova versione disponibile · AGGIORNA". Il tocco attiva la nuova versione e ricarica. Mai aggiornare durante una seduta in corso |
| Seduta in corso | Lo stato della seduta si salva in IndexedDB a ogni azione: se iOS chiude l'app, alla riapertura la seduta riprende |
| Timer | Salva l'ora di fine (timestamp). Il tempo mostrato è sempre ora di fine meno ora attuale. Quando l'app torna in primo piano (`visibilitychange`), ricalcola. Mai contare i secondi con un contatore |
| Fine recupero | Suono breve (Web Audio, tre bip) + schermo che lampeggia in arancione per 1 secondo. Niente vibrazione: non disponibile su iPhone |
| Audio | Al tocco su INIZIA: crea e sblocca l'`AudioContext` e imposta `navigator.audioSession.type = "playback"` se esiste, così il suono parte anche con il silenzioso (verificato al passo 1) |
| Schermo acceso | Durante la seduta, se `schermo_acceso` è attivo: `navigator.wakeLock.request("screen")`. Richiedilo di nuovo dopo `visibilitychange`. Rilascialo a fine seduta |
| Notifiche | Nessuna: servirebbe un server |
| Foto | `<input type="file" accept="image/*">`: l'iPhone offre fotocamera o libreria |

---

## 7. Passi di costruzione

Storico della costruzione: ogni passo ha prodotto i file da caricare su GitHub e una lista di controllo da fare sull'iPhone. Le liste di controllo restano utili per riprovare l'app; per le modifiche nuove valgono le regole della sezione 0 (blocchi CERCA / SOSTITUISCI, mai file interi).

### Passo 0: preparazione (lo fai tu, senza Gemini)

Carica su GitHub (Add file → Upload files, trascinando anche le cartelle): `DESIGN.md`, `CHANGELOG.md`, `esercizi.json`, la cartella `icons/`, la cartella `fonts/`.
**Non caricare** `dati-iniziali.json`: mettilo in iCloud Drive (da icloud.com → Drive → carica), ti servirà al passo 2.

Controllo: `https://lm-codes-404.github.io/next-rep/esercizi.json` si apre e mostra il catalogo. Poi in `CHANGELOG.md` segna il passo 0 come "Fatto" con la data.

### Passo 1: prova tecnica

**Prompt:**
```
Esegui il PASSO 1 di DESIGN.md: una mini-app di prova, non l'app vera.
Produci index.html, sw.js e manifest.webmanifest secondo le sezioni 2, 3 e 6.
La pagina mostra NEXT/REP con il design system e 6 pulsanti di prova:
1) "Stato": mostra se l'app è in modalità standalone, se il service worker è attivo, se la memoria è persistente, lo spazio disponibile.
2) "Suono": sblocca l'audio (audioSession playback) e suona i tre bip di fine recupero.
3) "Timer 10 s": timer basato sull'ora di fine, che continua corretto dopo aver bloccato il telefono, con bip e lampeggio alla fine.
4) "Schermo acceso": attiva e disattiva il wake lock e mostra lo stato.
5) "Esporta prova": salva un record di prova in IndexedDB, lo RILEGGE da IndexedDB (come farà l'export vero), crea il file JSON e solo dopo lo condivide con navigator.share({files}), con download come riserva se la condivisione viene rifiutata.
6) "Catalogo": carica esercizi.json da CATALOG_URL e mostra quanti esercizi ci sono.
APP_VERSION "0.1.0", CACHE_VERSION "v0.1.0".
```

**Lista di controllo sull'iPhone:**
- [ ] Safari → Condividi → Aggiungi alla schermata Home: icona arancione con le due frecce, nome NEXT/REP.
- [ ] Dall'icona si apre a schermo intero; "Stato" dice standalone, service worker attivo, memoria persistente.
- [ ] Modalità aereo, chiudi e riapri l'app: si apre lo stesso e "Catalogo" dice 49 esercizi.
- [ ] "Suono" con l'interruttore silenzioso **attivo**: si sentono i bip?
- [ ] "Timer 10 s" con il silenzioso **attivo** e lo schermo acceso, senza toccare niente: alla fine si sentono i bip?
- [ ] "Timer 10 s", blocca il telefono 15 secondi, sblocca: il timer è a zero e non è "indietro".
- [ ] "Schermo acceso": lo schermo non si spegne per 2 minuti.
- [ ] "Esporta prova": appare il menu Condividi con "Salva su File" e il file finisce in iCloud Drive.

### Passo 2: struttura, dati e backup

**Prompt:**
```
Esegui il PASSO 2 di DESIGN.md. Parti dal codice allegato del passo 1 e sostituisci la pagina di prova con la struttura vera dell'app:
- design system completo (sezione 3) e barra di navigazione flottante con 4 sezioni e navigazione con hash;
- database IndexedDB con tutti gli archivi della sezione 4.2 e memoria temporanea in anteprima;
- caricamento del catalogo (4.1) unito agli esercizi personali;
- Impostazioni (5.8) complete: esporta e importa (4.3) con riepilogo e conferma, opzioni salvate;
- avviso "apri dall'icona" e banner di aggiornamento (sezione 6);
- le schermate Allena, Esercizi, Schede, Corpo per ora mostrano solo il titolo e un testo "in arrivo".
APP_VERSION "0.2.0".
```

**Lista di controllo:**
- [ ] Le 4 sezioni si aprono dalla barra; il tasto indietro funziona.
- [ ] Impostazioni → Importa → `dati-iniziali.json` da iCloud Drive: il riepilogo mostra 2 schede e il numero di registrazioni del file. Conferma.
- [ ] Esporta tutto: il file si salva in iCloud Drive. Reimportandolo, il riepilogo è identico.
- [ ] Chiudi e riapri l'app: i dati ci sono ancora.

### Passo 3: Home e allenamento in corso

**Prompt:**
```
Esegui il PASSO 3 di DESIGN.md partendo dal codice allegato.
Costruisci la Home (5.1) e l'allenamento in corso (5.2) con tutte le regole di calcolo (4.4): valori proposti, − e +, serie diverse, tipi peso/rip/tempo/cardio, alternativa solo per la seduta, SALVA che registra, segna fatto e avvia il recupero, timer, suono, lampeggio, schermo acceso (sezione 6), salvataggio continuo dello stato della seduta.
Il riepilogo per ora è una schermata semplice con "seduta salvata". APP_VERSION "0.3.0".
```

**Lista di controllo:**
- [ ] La Home propone ALLENAMENTO A con etichetta BASE (nessuna seduta ancora questa settimana).
- [ ] INIZIA: il primo esercizio è CHEST PRESS con il peso dell'ultima volta, 3 serie e 10 ripetizioni già compilati.
- [ ] − e + cambiano di 2,5 kg.
- [ ] Alternativa su Chest press → Distensioni manubri: la registrazione finisce nello storico delle distensioni.
- [ ] Chiudi l'app a metà seduta e riaprila: la seduta riprende dallo stesso punto.
- [ ] Lo schermo resta acceso durante la seduta.

### Passo 4: riepilogo, record e "riprendi dal giorno giusto"

**Prompt:**
```
Esegui il PASSO 4 di DESIGN.md partendo dal codice allegato.
Completa il riepilogo (5.3) con durata, serie, kg totali, nuovi record (regola dei record in 4.4, attenzione a "assistito"), esercizi saltati, nota; aggiorna ultimo_giorno e ultima_seduta. In Home aggiungi sedute della settimana, record del mese e avviso backup. APP_VERSION "0.4.0".
```

**Lista di controllo:**
- [ ] Salvare sulla Chest press un peso più alto del record mostra il trofeo e il record nel riepilogo.
- [ ] Dopo il riepilogo di A, la Home propone B con etichetta COMPLEMENTARE (seconda seduta della settimana).
- [ ] Il riquadro "settimana" conta la seduta appena fatta.

### Passo 5: libreria, dettaglio esercizio e seduta flessibile

**Prompt:**
```
Esegui il PASSO 5 di DESIGN.md partendo dal codice allegato.
1) Costruisci la libreria (5.4) con ricerca e chip dei gruppi, il dettaglio esercizio (5.5) con card ESECUZIONE (compresa la riga Collo), video e "cambia video", foto dell'utente, regolazioni, storico con grafico e modifica o cancellazione delle registrazioni, alternative, e il modulo "nuovo esercizio".
2) Aggiorna la seduta (5.2) e Impostazioni (5.8) secondo DESIGN.md v1.1:
   - opzione "Pausa cambio esercizio" in Impostazioni (default 3:00, passi di 30 s, disattivabile);
   - check esercizio / SALVA avvia in automatico la pausa cambio (se non è l'ultimo esercizio) e passa all'esercizio successivo, con banner timer in alto e pulsante SALTA;
   - "Sostituisci (solo oggi)" permette di scegliere tra le alternative o cercare qualsiasi esercizio del catalogo senza toccare la scheda;
   - "+ Aggiungi esercizio (solo oggi)" nell'elenco (e in fondo alla seduta) accoda esercizi extra dal catalogo senza toccare la scheda.
APP_VERSION "0.5.0", CACHE_VERSION "v0.5.0".
```

**Lista di controllo:**
- [ ] Chip "Gambe": 12 esercizi. Chip "Dorso": 8.
- [ ] Il dettaglio del Pulley basso mostra i passi numerati, lo storico importato e il record.
- [ ] Aggiungi una foto dalla fotocamera: compare nel dettaglio e nell'allenamento in corso.
- [ ] Scrivi una regolazione: compare nell'allenamento in corso.
- [ ] Crea un esercizio nuovo: compare nella libreria nel gruppo giusto.
- [ ] In seduta: spunta un esercizio → parte la pausa cambio (3:00) e si apre il prossimo esercizio con timer in alto e pulsante SALTA funzionante.
- [ ] In seduta: sostituisci un esercizio con uno qualsiasi del catalogo e aggiungi un esercizio extra → si registrano correttamente nello storico senza cambiare la scheda.

### Passo 5b: immagini degli esercizi

**Versione 1 (fatta, 1.1.0):** ogni esercizio del catalogo ha un disegno `img/<id>.svg` (1200 × 600, due riquadri inizio e fine, figura stilizzata, muscoli principali in arancione), disegnato da Claude.

**Per migliorare un'immagine (senza codice, anche dall'iPhone):** l'app cerca prima `img/<id>.jpg`, poi `img/<id>.svg`, quindi basta caricare `<id>.jpg` nella cartella `img/` e vince sul disegno. Un'immagine per esercizio generata da Gemini, con due riquadri (inizio e fine) nello stesso stile: una richiesta per esercizio, nessun codice, quindi Gemini non si blocca.

1. Nel notebook Gemini (o in una chat Gemini) chiedi un'immagine per volta con questo prompt, cambiando solo nome e descrizione dell'esercizio:
```
Crea un'illustrazione orizzontale 2:1 divisa in due riquadri affiancati, stile piatto e moderno,
sfondo grigio molto scuro #151517, sottile linea verticale di separazione.
Riquadro sinistro: posizione INIZIALE. Riquadro destro: posizione FINALE.
Esercizio: "PULLEY BASSO CON TRIANGOLO" (seduto, tira il triangolo dal cavo basso verso l'ombelico).
Una figura umana stilizzata grigio chiaro, vista di lato, collo in posizione neutra.
I muscoli che lavorano sono evidenziati in arancione #FF6A00.
Macchinario generico, nessun testo, nessun logo, nessun marchio, nessun volto realistico.
```
2. Controlla che la posizione sia corretta confrontandola con i consigli dell'esercizio. Se non lo è, chiedi a Gemini di correggerla.
3. Tocco lungo sull'immagine → **Salva in File** (iCloud Drive → `NEXT-REP` → `img`). Non serve ridimensionarla: l'app la adatta al riquadro 2:1. Se il file supera 1 MB, rimpiccioliscilo con l'app Comandi (azioni **Ridimensiona immagine** larghezza 1200 e **Converti immagine** in JPEG).
4. Nome del file: `<id dell'esercizio>.jpg`, con l'id preso da `esercizi.json`. Esempio: `pulley-basso-triangolo.jpg`.
5. In Safari apri `https://github.com/lm-codes-404/next-rep/upload/main/img`, tocca **choose your files** → **Sfoglia** → scegli i file da `NEXT-REP/img` → **Commit changes**.

Priorità: prima gli esercizi della scheda attiva, poi le loro alternative, poi il resto del catalogo. **Mai** usare immagini copiate da siti, app o video.

**Lista di controllo:** senza caricare niente, il dettaglio di ogni esercizio del catalogo mostra il disegno; un esercizio personale senza foto non ha riquadro. Dopo aver caricato `pulley-basso-triangolo.jpg`, il dettaglio del Pulley basso e l'allenamento in corso mostrano la nuova immagine al posto del disegno alla prossima apertura (se sostituisci un `.jpg` già caricato, alla seconda apertura); offline la mostrano dopo la prima volta.

### Passo 6: schede (creazione, versioni, prompt AI, import)

**Prompt:**
```
Esegui il PASSO 6 di DESIGN.md partendo dal codice allegato.
Costruisci la sezione Schede (5.6): giorni con ruolo, riordino trascinando (con supporto al tocco su iPhone), modifica delle voci, aggiungi dalla libreria, rimuovi, Nuova scheda da zero dal catalogo, Nuova versione con archivio, Copia prompt AI con gli id del catalogo, Importa scheda dal formato next-rep-scheda (4.3b) sia da file .json sia incollando il JSON. Aggiorna lo stato vuoto della Home (5.1) con il pulsante "Crea la tua prima scheda". APP_VERSION "0.6.0", CACHE_VERSION "v0.6.0".
```

**Lista di controllo:**
- [ ] La scheda attiva è "Full upper body v2", con il ruolo corretto sui giorni.
- [ ] Aggiungendo TIRATE AL MENTO non compare nessun avviso; nei consigli di esecuzione c'è la riga "Collo".
- [ ] "Copia prompt AI" copia il testo con le istruzioni JSON e gli id del catalogo.
- [ ] "Importa scheda" funziona sia caricando un file .json sia incollando un JSON valido.
- [ ] "Nuova scheda" permette di creare una scheda da zero dal catalogo.
- [ ] Trascina un esercizio: l'ordine cambia anche nell'allenamento in corso.
- [ ] Aggiungi LEG PRESS al giorno A e poi toglilo.
- [ ] Nuova versione: diventa v3 attiva, la v2 va in archivio con data di fine, lo storico non cambia.

### Passo 7: corpo e misure

**Prompt:**
```
Esegui il PASSO 7 di DESIGN.md partendo dal codice allegato.
Costruisci la sezione Corpo (5.7): riquadri, nuova misurazione con campi facoltativi e guide, pagina della singola misura con guida, grafico a linea e storico modificabile. APP_VERSION "0.7.0", CACHE_VERSION "v0.7.0".
```

**Lista di controllo:**
- [ ] Salva una misurazione con solo peso e vita: gli altri riquadri mostrano "-".
- [ ] Una seconda misurazione mostra le differenze.
- [ ] Ogni campo ha la sua guida "come misurare".

### Passo 8: rifinitura e versione 1.0

**Prompt:**
```
Esegui il PASSO 8 di DESIGN.md partendo dal codice allegato.
Rivedi tutta l'app rispetto alle sezioni 1, 3, 5 e 6: tocchi di almeno 44 punti, margini Dynamic Island e barra Home, testi in italiano generici ("questo dispositivo" per supportare anche altri utenti), maiuscole su titoli e nomi esercizi, stati vuoti chiari, messaggi di errore utili, animazioni brevi. Correggi i problemi che trovi ed elencali. APP_VERSION "1.0.0", CACHE_VERSION "v1.0.0".
```

**Lista di controllo finale:**
- [ ] Un allenamento completo in palestra senza intoppi.
- [ ] Modalità aereo: tutto funziona tranne i video.
- [ ] Esporta un backup finale in iCloud Drive.

---

## 8. Seconda versione (idee, non ora)

- Suggerimento di progressione: se in tutte le serie fai `rip_max`, la volta dopo l'app propone + `incremento_kg`.
- Video precisi al posto delle ricerche YouTube.
- Volume settimanale per gruppo muscolare.
- Calcolatore dei dischi per il bilanciere.
- Promemoria calendario/sport: avviso "domani partita: niente serie a cedimento".
- Esporta lo storico in un formato da incollare nel notebook Gemini per un'analisi dei progressi.

---

## 9. Note legali e di privacy

- Testi e consigli del catalogo sono originali. Video solo come link YouTube, mai scaricati.
- Immagini: solo foto proprie, schemi disegnati apposta o immagini generate con l'AI. Mai copiate da siti, app o video.
- Font Inter e Unbounded: licenza SIL Open Font License 1.1, file di licenza in `fonts/`.
- Nessun dato personale nel repository. Storico, misure e foto restano sul dispositivo e nei backup in iCloud Drive.