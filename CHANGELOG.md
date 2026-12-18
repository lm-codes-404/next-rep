# NEXT/REP: registro delle modifiche

Questo file racconta come è nata e come cresce l'app: cosa è stato fatto, da chi, cosa è stato provato sull'iPhone e cosa è rimasto aperto. Serve a riprendere il lavoro in futuro, anche con un altro assistente, senza dover ricostruire tutto.

## Come si aggiorna

- **Chi:** chi fa la modifica (Gemini, Claude o l'utente a mano).
- **Quando:** dopo aver caricato la modifica su GitHub e provato l'app sull'iPhone.
- **Come:** Gemini scrive **solo la nuova voce** (regola 8 di DESIGN, sezione 0), mai il file intero. Su GitHub apri `CHANGELOG.md` → matita → incolla la voce in cima al "Registro" e, se serve, aggiorna a mano la riga della tabella "Stato dei passi" → Commit changes.
- **Regole:** voce nuova sempre in cima; non cancellare le voci vecchie; date nel formato AAAA-MM-GG; **nessun dato personale** (pesi, misure, salute, nomi): il repository è pubblico.

Modello di voce:

```
### AAAA-MM-GG · Passo N · versione X.Y.Z · fatto da: Gemini | utente | Claude
- Fatto: cosa è stato costruito o cambiato.
- File: file caricati su GitHub.
- Prove iPhone: esito della lista di controllo (ok / non ok, con nota).
- Decisioni: scelte prese che DESIGN.md non diceva (vanno riportate anche in DESIGN.md).
- Aperto: problemi o cose da rifare.
```

## Stato dei passi

| Passo | Contenuto | Stato | Versione | Data |
|---|---|---|---|---|
| Progetto | Analisi, design, catalogo, DESIGN.md | Fatto | - | 2026-12-18 |
| 0 | File di partenza su GitHub | Fatto | - | 2026-12-18 |
| 1 | Prova tecnica | Fatto | 0.1.0 | 2026-12-18 |
| 2 | Struttura, dati e backup | Fatto | 0.2.0 | 2026-12-18 |
| 3 | Home e allenamento in corso | Fatto | 0.3.0 | 2026-12-18 |
| 4 | Riepilogo, record, giorno giusto | Fatto | 0.4.0 | 2026-12-18 |
| 5 | Seduta flessibile (parte 1 del passo 5) | Da provare su iPhone | 0.5.0 | 2026-12-18 |
| 5 | Libreria e dettaglio esercizio (parte 2 del passo 5) | Da provare su iPhone | 0.5.1 | 2026-12-18 |
| 5b | Immagini degli esercizi (disegni versione 1) | Da provare su iPhone | 1.1.0 | 2026-12-18 |
| 6 | Schede | Da provare su iPhone | 0.6.0 | 2026-12-18 |
| 7 | Corpo e misure | Da provare su iPhone | 0.7.0 | 2026-12-18 |
| 8 | Rifinitura e versione 1.0 | Da provare su iPhone | 1.0.0 | 2026-12-18 |

## Registro

### 2026-12-18 · Passo 5b · versione 1.1.0 · fatto da: Claude
- Fatto: un disegno per ognuno dei 49 esercizi del catalogo in `img/<id>.svg` (1200 × 600, circa 4 KB l'uno, due riquadri inizio e fine, figura stilizzata, muscoli principali in arancione). L'app cerca le immagini per nome file: prima la foto dell'utente (solo in allenamento), poi `img/<id>.jpg`, poi `img/<id>.svg`. Se non trova niente (per esempio un esercizio personale senza foto) il riquadro non compare più, invece di occupare mezzo schermo con un'icona piccola. Il service worker non cambia: le immagini si aggiornano dalla rete in background e restano disponibili offline.
- Regole per Gemini riscritte (DESIGN sezione 0 e "Come si aggiorna" qui sopra): Gemini non restituisce più file interi, che lo bloccavano, ma blocchi CERCA / SOSTITUISCI da applicare da computer, e per il registro solo la nuova voce.
- File: `index.html`, `sw.js`, `img/*.svg` (49), `DESIGN.md`, `CHANGELOG.md`.
- Prove iPhone: da fare con la lista di controllo del passo 5b. Provato in un browser in formato iPhone (402 × 874): il JPG ha la precedenza sullo SVG, lo SVG fa da riserva, la foto dell'utente non valida passa alle immagini del catalogo, senza immagini il riquadro sparisce; disegno controllato nel dettaglio esercizio.
- Decisioni: per migliorare un'immagine basta caricare `<id>.jpg` nella cartella `img/` (anche dall'iPhone), senza toccare catalogo o codice. I disegni SVG restano come riserva.
- Aperto: nessuno.

### 2026-12-18 · Passo 8 · versione 1.0.0 · fatto da: Claude
- Fatto: revisione di tutta l'app rispetto a DESIGN (sezioni 1, 3, 5, 6). Problemi trovati e corretti:
  1. Campi numerici (kg, serie, ripetizioni, misure): rispondeva al tocco solo la riga di testo alta 24 punti al centro del riquadro da 54. Ora tutto il riquadro è toccabile, anche l'unità ("kg", "cm").
  2. Nome dell'esercizio nella seduta (apre il dettaglio): area di tocco alta 28 punti, ora 44, senza spostare il layout.
  3. Chip dei giorni in Schede ("A", "B"): larghi 39 punti, ora almeno 44.
  4. Testi legati all'iPhone resi generici: "questo dispositivo" al posto di "questo iPhone" (Impostazioni, conferma dell'import) e niente più iCloud Drive obbligatorio nei testi del backup e dell'import scheda.
  5. Messaggi di errore di export e import: prima mostravano il messaggio tecnico del browser, a volte in inglese. Ora dicono cosa fare ("libera spazio sul dispositivo", "usa un file di backup esportato da NEXT/REP"). I messaggi lunghi restano a schermo fino a 6 secondi invece di 2,8.
  6. "Prompt copiato: incollalo in Gemini" diventa "incollalo nella chat della tua AI".
  7. Primo avvio su un dispositivo nuovo: l'app si ricaricava da sola appena installato il service worker, e poteva chiudere la finestra di import del primo backup. Ora si ricarica solo dopo AGGIORNA.
  8. Home di un dispositivo nuovo senza dati: non mostra più il promemoria "Nessun backup", perché non c'è niente da salvare.
  9. Riepilogo: i nomi in "Esercizi saltati" ora sono in maiuscolo come nel resto dell'app.
  10. Pagina di una misura mai registrata: niente contatore "0" e un testo che dice come aggiungerla.
- Controllato senza bisogno di correzioni: margini per Dynamic Island e barra Home (contenuto, barra di navigazione, avvisi, finestre, intestazione della seduta), titoli e nomi degli esercizi in maiuscolo in tutte le schermate e le finestre, stati vuoti (Home, Schede, Corpo, esercizio non trovato), animazioni tra 150 e 250 ms (il lampo di fine recupero dura 1 secondo come da DESIGN).
- File: `index.html`, `sw.js`, `DESIGN.md`, `CHANGELOG.md`.
- Prove iPhone: da fare con la lista di controllo del passo 8 (allenamento completo, modalità aereo, backup finale). Provato in un browser in formato iPhone (402 × 874): misura di tutti gli elementi toccabili in 9 schermate e 8 finestre (nessuno sotto 44 punti), dispositivo vuoto, flusso di aggiornamento con AGGIORNA (ricarica e cache nuova), seduta con serie salvata e riepilogo, nessun errore in console.
- Decisioni: promemoria backup nascosto finché non ci sono dati (scritto in DESIGN 5.1).
- Aperto: passo 5b (immagini degli esercizi).

### 2026-12-18 · Passo 7 · versione 0.7.0 · fatto da: Claude
- Fatto: schermata Corpo (`#corpo`) con badge "facoltativo", data dell'ultima misurazione, regola generale (ogni 2-4 settimane, stessa ora, metro aderente), riquadro grande per il peso e riquadri per vita, petto, braccio, coscia, fianchi, collo, massa grassa con l'ultimo valore e la differenza dalla misura precedente ("-" se mai misurato). "Nuova misurazione": data (predefinita oggi) e tutti i campi facoltativi, ognuno con la sua guida "come misurare". Pagina della singola misura (`#corpo/<campo>`) con guida, grafico a linea (ultime 20 misurazioni) e storico con Modifica e Cancella.
- File: `index.html`, `sw.js`, `CHANGELOG.md`.
- Prove iPhone: da fare. Provato in un browser in formato iPhone (402 × 874): misurazione con solo peso e vita (gli altri riquadri "-"), seconda misurazione con le differenze, guide su tutti i campi, grafico, modifica e cancellazione ok, nessun errore in console.
- Decisioni: 1) una misurazione al giorno (`id` "m-AAAA-MM-GG"): una nuova misurazione nella stessa data aggiorna solo i campi compilati, con un avviso nel modulo; 2) "Cancella" nella pagina di una misura toglie solo quel valore; se il giorno resta senza valori, la misurazione viene eliminata; 3) limiti di validità per campo (es. peso 20-300 kg, vita 30-250 cm, massa grassa 2-70 %) per evitare errori di battitura; 4) la differenza non usa colori "meglio/peggio", perché per peso e circonferenze dipende dall'obiettivo.
- Aperto: prove su iPhone.

### 2026-12-18 · Passo 6 · versione 0.6.0 · fatto da: Claude
- Fatto: schermata Schede (`#schede`) con nome, versione e data della scheda attiva, chip dei giorni con il ruolo, "+ Giorno", "Modifica giorno" (nome, focus, ruolo, elimina). Voci con maniglia per riordinare trascinando col dito, tocco per modificare serie, ripetizioni (o minuti per il cardio), recupero, opzionale, sposta su/giù, apri dettaglio, rimuovi. "+ Aggiungi esercizio" dal catalogo con ricerca e chip dei gruppi. "Nuova versione" (copia attiva da oggi, la precedente in archivio con fine ieri), "Nuova scheda" da zero (1, 2 o 3 giorni), "Importa scheda" `next-rep-scheda` da file .json o incollando il testo (anche con il testo dell'AI intorno al JSON), con anteprima, controllo degli id e `nuovi_esercizi`. "Copia prompt AI" con regole del formato e tutti gli id validi. Archivio delle schede in sola lettura. Home senza scheda: pulsante "Crea la tua prima scheda"; giorno senza esercizi: "Aggiungi esercizi" al posto di Inizia. Tolto il trattamento "Attenzione cervicale" da tutta l'app (badge in libreria, dettaglio, selettore, seduta e schede; riquadro arancione nel dettaglio; finestra di conferma nel selettore): al suo posto i consigli di esecuzione mostrano la riga "Collo" (`consigli.collo`) per ogni esercizio che ce l'ha, anche nel modulo degli esercizi personali.
- File: `index.html`, `sw.js`, `CHANGELOG.md`, `DESIGN.md` (versione 1.2).
- Prove iPhone: da fare. Provato in un browser in formato iPhone (402 × 874) con dati di prova sintetici: tutti i punti della lista di controllo del passo 6 ok, nessun errore in console.
- Decisioni: 1) le modifiche alla scheda attiva valgono subito anche per l'allenamento in corso (riordino, aggiunta, rimozione, modifica): l'app riallinea esercizi fatti, serie spuntate e registrazioni della seduta; 2) rimuovere dalla scheda un esercizio già registrato oggi non cancella la registrazione; 3) un solo giorno per ruolo: scegliendo "base" su un giorno, quello che lo aveva torna "nessuno"; 4) non si può eliminare il giorno dell'allenamento in corso; 5) dopo "Nuova versione" o un import, l'allenamento in corso resta sulla scheda con cui è iniziato; 6) un import con lo stesso nome della scheda attiva diventa la sua versione successiva, altrimenti una scheda nuova v1; 7) i valori proposti per un esercizio aggiunto seguono le regole di allenamento (3 × 8-10 e 90 s; addome 3 × 10-12 e 60 s; plank a tempo massimo; cardio 5-10 minuti); 8) dalla revisione dell'utente: niente badge né avvisi bloccanti per la cervicale, solo la riga "Collo" nei consigli; il campo `attenzione_cervicale` resta nei dati e nel "Copia prompt AI", così l'AI continua a evitare quegli esercizi. DESIGN.md aggiornato (sezioni 1, 4.1, 4.3b, 5.2, 5.4, 5.5, 5.6 e passi 5-6).
- Aperto: prove su iPhone; altro feedback in arrivo sulle immagini degli esercizi.

### 2026-12-18 · Passo 5 (parte 2) · versione 0.5.1 · fatto da: Claude
- Fatto: schermata Esercizi (`#esercizi`) con ricerca per nome (la tastiera resta aperta), chip dei gruppi con i conteggi, card con badge giorno A/B della scheda attiva, "Alternativa", "Attenzione cervicale", "Personale"; pulsante "+" per creare un esercizio personale (nome, gruppo, attrezzo, tipo, consigli facoltativi, link video, alternative scelte dal catalogo), salvato in `esercizi_personali` con id `mio-...`. Dettaglio esercizio (`#esercizio/<id>`): avviso cervicale con link all'alternativa, immagine del catalogo o icona del gruppo, "Le tue foto" (aggiunta, visualizzazione ed eliminazione; ridotte a 1200 px, JPEG), "Guarda il video" e "Cambia video" (link personale in `video_personali`, si può tornare a quello del catalogo), consigli di esecuzione, regolazione macchina (la stessa mostrata in seduta), alternative cliccabili, Storico con record calcolati (carico massimo o minimo se assistito, serie migliore), grafico a barre delle ultime 8 registrazioni ed elenco con Modifica (data e serie) e Cancella. Per gli esercizi personali: Modifica e Archivia / Ripristina.
- File: `index.html`, `sw.js`, `CHANGELOG.md`.
- Prove iPhone: da fare. Provato in un browser in formato iPhone (402 × 874) con dati di prova sintetici: libreria, ricerca, badge, creazione ed esercizio salvato dopo il ricaricamento, foto, video, regolazione, storico, record assistito, modifica e cancellazione ok, nessun errore in console.
- Decisioni: 1) un esercizio personale non si cancella ma si archivia: sparisce da libreria e selettori, resta nello storico e nelle schede, si ripristina dalla lista "Esercizi archiviati"; 2) i record sono sempre ricalcolati dallo storico, quindi modifiche e cancellazioni li aggiornano subito; 3) lo storico mostra le ultime 15 registrazioni con "Mostra tutte"; 4) per gli esercizi assistiti il grafico mostra il carico più basso di ogni seduta, con la nota "meno kg = meglio".
- Aperto: prove su iPhone.

### 2026-12-18 · Passo 5 (parte 1) · versione 0.5.0 · fatto da: Claude
- Fatto: opzione "Pausa cambio esercizio" in Impostazioni (da Spento a 5:00 a passi di 30 s, predefinita 3:00, salvata in `impostazioni.pausa_cambio_sec` e nel backup). In seduta, spuntando un esercizio o premendo SALVA la prima volta parte la pausa cambio e si apre subito l'esercizio successivo (non sull'ultimo). Banner timer in alto (recupero serie e pausa cambio) che resta visibile mentre si scorre, con pulsante SALTA; la card timer in basso si nasconde mentre il banner è attivo. "Sostituisci (solo oggi)" con esercizio in scheda e alternative consigliate in cima, poi ricerca e chip dei gruppi su tutto il catalogo ed esercizi personali, avviso cervicale con proposta dell'alternativa. "+ Aggiungi esercizio (solo oggi)" nell'Elenco e in fondo all'ultimo esercizio: accoda un esercizio EXTRA, rimovibile dall'Elenco; la seduta salvata ha il campo `extra`. Corretta la versione del catalogo mostrata in Impostazioni.
- File: `index.html`, `sw.js`, `CHANGELOG.md`.
- Prove iPhone: da fare. Provato in un browser in formato iPhone (402 × 874) con dati di prova sintetici: tutti i punti della lista di controllo ok, nessun errore in console.
- Decisioni: 1) il passaggio automatico avviene solo quando l'esercizio passa da "non fatto" a "fatto": "Aggiorna esercizio" su un esercizio già fatto non cambia schermata e non avvia la pausa; 2) il banner timer resta fisso in alto durante lo scorrimento; 3) gli extra non svolti non compaiono tra i saltati; 4) rimuovendo un extra con serie già salvate, dopo conferma viene eliminata anche la registrazione di quel giorno; 5) il passo 5 è diviso in due rilasci (0.5.0 seduta, 0.5.1 libreria e dettaglio); 6) da questo passo il codice arriva con una pull request su GitHub, con `index.html`, `sw.js` e `CHANGELOG.md` nello stesso rilascio.
- Aperto: prove su iPhone.

### 2026-12-18 · Passo 4 · versione 0.4.0 · fatto da: Gemini
- Fatto: completata la schermata Riepilogo (`#riepilogo`) con anello esercizi completati, durata, serie, kg totali, card arancione nuovi record (con gestione corretta di `assistito: true`), esercizi saltati, prossimo giorno, campo nota salvato nella seduta e aggiornamento di `ultimo_giorno` e `ultima_seduta`. Completata la Home (`#allena`) con i riquadri "Sedute settimana" e "Record del mese" e il banner di avviso backup con pulsante SALVA. Applicate in `#seduta` le 3 migliorie di usabilità decise al passo 3: consigli di esecuzione espandibili al posto del box collo, checkbox per singola serie con avvio automatico del recupero breve + pulsante opzionale pausa cambio `3:00`, e checkbox quadrata nell'intestazione dell'esercizio.
- File: `index.html`, `sw.js`.
- Prove iPhone: tutto ok (nuovo record con trofeo e riepilogo, passaggio automatico al giorno complementare in Home, conteggio sedute della settimana e nuove interazioni in seduta).
- Decisioni: su richiesta utente, introdotta la costante `PAUSA_CAMBIO_SEC = 180` (3:00 opzionale tra esercizi) e spostato il recupero breve sulle checkbox delle singole serie (non sull'ultima serie né sul pulsante SALVA).
- Aperto: allineare `DESIGN.md` con le 3 decisioni di usabilità e gli eventuali nuovi commenti di design prima del passo 5.

### 2026-12-18 · Passo 3 · versione 0.3.0 · fatto da: Gemini
- Fatto: costruita la Home (`#allena`) con card arancione, regola "prossimo giorno", anello settimanale e cambio giorno alternativo; costruito l'allenamento in corso (`#seduta`) con barra a segmenti, valori precompilati dallo storico, pulsanti `−`/`+`, modalità serie diverse, tipi peso/rip/tempo/cardio, alternativa per la singola seduta, timer recupero su timestamp con 3 bip e lampeggio, swipe tra esercizi, elenco, wake lock e salvataggio continuo dello stato seduta. Aggiornato `sw.js` (`v0.3.1`) con `cache: "no-cache"` per evitare il blocco della cache HTTP di GitHub Pages.
- File: `index.html`, `sw.js`.
- Prove iPhone: ok su tutti i 7 punti di controllo (proposta giorno base, precompilazione valori, incremento peso e serie diverse, timer recupero, sostituzione con alternativa, ripresa seduta dopo chiusura forzata, schermo acceso).
- Decisioni: su richiesta utente, a partire dal passo 4 (da riportare anche in `DESIGN.md`): 1) sostituito il riquadro del collo con i consigli di esecuzione espandibili (posizione, passi, respirazione, errori comuni), mantenendo il solo badge sugli esercizi da segnalare; 2) il timer breve (`recupero_sec`) parte tra una serie e l'altra tramite checkbox di serie, mentre tra un esercizio e il successivo resta opzionale una pausa più lunga (`3:00`); 3) sostituito il badge "FATTO" con una checkbox quadrata nell'intestazione dell'esercizio.
- Aperto: aggiornare `DESIGN.md` con le tre decisioni di usabilità sopra.

### 2026-12-18 · Passo 2 · versione 0.2.0 · fatto da: Gemini
- Fatto: sostituita la pagina di prova con la struttura dell'app (design system completo, barra di navigazione flottante a 4 voci, routing a hash), database IndexedDB con tutti i 7 archivi della sezione 4.2 + fallback in memoria per anteprima, caricamento catalogo unito agli esercizi personali e schermata Impostazioni completa (esporta/importa backup con riepilogo e conferma, opzioni salvate, stato memoria). Schermate Allena, Esercizi, Schede e Corpo impostate come segnaposto "in arrivo".
- File: `index.html`, `sw.js`.
- Prove iPhone: tutto ok. Aggiornamento a v0.2.0, navigazione tra le 4 sezioni, importazione del file iniziale ed esportazione del backup JSON verificate dal file prodotto (2 schede, storico completo e data ultimo backup aggiornata); dati presenti in Impostazioni.
- Decisioni: record in `meta` salvati come `{ chiave, valore }`; barra di navigazione nascosta dentro `#impostazioni` con pulsante indietro in alto a sinistra; aggiunto in Impostazioni un riepilogo numerico dei dati sul dispositivo per verificare la persistenza.
- Aperto: nessuno.

### 2026-12-18 · Passo 1 · versione 0.1.0 · fatto da: Gemini
- Fatto: creata la mini-app di prova con design system scuro/arancione, font locali da `ASSET_BASE`, service worker offline (pre-cache + aggiornamento in background), manifest PWA e i 6 pulsanti di verifica (Stato, Suono, Timer 10 s, Schermo acceso, Esporta prova, Catalogo).
- File: `index.html`, `sw.js`, `manifest.webmanifest`.
- Prove iPhone: tutto ok. Installazione su schermata Home, modalità standalone, service worker attivo, memoria persistente, avvio offline con catalogo (49 esercizi), suono e timer udibili anche con interruttore silenzioso attivo (`audioSession = playback`), timer corretto dopo blocco schermo, wake lock e export da IndexedDB tramite `navigator.share({ files })` verificato dal file JSON prodotto (`"origine": "indexeddb"`).
- Decisioni: database `next-rep` (v1) già inizializzato con tutti gli archivi della sezione 4.2 di `DESIGN.md` e record di prova salvato in `meta` (`chiave: "prova_passo_1"`) per evitare cambi di schema al passo 2; 3 bip sinusoidali (880, 880, 1175 Hz) e lampeggio di 1 secondo in arancione.
- Aperto: nessuno. Confermate senza modifiche tutte le regole della sezione 6 di `DESIGN.md` (suono con silenzioso e salvataggio su File).

### 2026-12-18 · Progetto · fatto da: Claude, con l'utente
- Fatto: analisi dell'app precedente (scheda in due giorni con storico dei carichi); scelta della strada a costo zero: app web installabile sulla Home dell'iPhone, ospitata su GitHub Pages, codice scritto con Gemini Canvas e caricato su GitHub, tutto dall'iPhone (app Gemini, Safari, app File).
- Fatto: design system arancione su fondo scuro, titoli e nomi esercizi in maiuscolo, barra di navigazione flottante, misure per iPhone 17 Pro.
- Fatto: catalogo `esercizi.json` versione 2026-12-18b con 49 esercizi (parte alta, addome, cardio e un gruppo gambe di riserva non usato nelle schede), con consigli, indicazione per il collo, alternative e segnalazione degli esercizi pesanti per la cervicale.
- Fatto: icone (180, 192, 512, maskable) e font Inter e Unbounded locali con licenza SIL OFL 1.1.
- Fatto: `DESIGN.md` con dati, 9 schermate, regole iPhone, passi di costruzione 0-8 e 5b con prompt e liste di controllo.
- File: `DESIGN.md`, `CHANGELOG.md`, `esercizi.json`, `icons/`, `fonts/`.
- Decisioni: dati personali solo sul telefono (IndexedDB) e nei backup in iCloud Drive, mai nel repository; giorno A = Base, giorno B = Complementare, giorno proposto in base alla settimana; le schede nuove possono arrivare da un file in formato `next-rep-scheda`; immagini degli esercizi generate con Gemini (due riquadri, inizio e fine movimento).
- Aperto: da verificare al passo 1 se il suono si sente con il silenzioso attivo e se il backup si salva in File.