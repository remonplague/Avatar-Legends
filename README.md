# Avatar Legends

Skin e script del forum **Avatar Legends** (avatar-gdr.forumfree.it), un GDR play by forum
ambientato a Republic City, nell'era di Korra, con storia e personaggi originali.

## File

| File | Cosa contiene | Dove viene caricato |
|---|---|---|
| `al.css` | Tutta la grafica del forum (notte e giorno) | Codice HTML "in cima", su tutte le pagine |
| `al-home.css` | Grafica della homepage (benvenuto, bacheca, Quattro Nazioni) | Codice HTML "homepage" |
| `al-boot.js` | Avvio: dati salvati, tema giorno/notte, ingresso riservato | Codice HTML "in cima", per primo |
| `al.js` | Impostazioni, motore della skin e funzioni del forum | Codice HTML "in cima", su tutte le pagine |
| `forumfree/` | Il codice da incollare nei riquadri di ForumFree | — |

I file arrivano al forum tramite jsDelivr, sempre con una versione fissa
(per esempio `@v1` nell'indirizzo, cioè la release "Versione 1").
Una modifica qui diventa visibile sul forum solo quando si pubblica una nuova
release (v2, v3, ...) e si aggiorna quel numero nei riquadri HTML di ForumFree.

## Regole

- Solo codice: niente immagini o file pesanti in questo progetto.
- Niente password, chiavi o dati privati: il progetto è pubblico.
- Le pubblicità e i crediti di ForumFree non vengono toccati.
- Grafiche e disegni sono originali: i forum di riferimento sono solo ispirazione.

## Versioni

- **v1**: prima versione. Notte in lacca nera e rosso sigillo, giorno in carta
  di giornale e ottone; testata con lo skyline di Republic City; categorie con
  sigillo e titolo in filigrana; sezioni come "luoghi" con motivo, ultimo
  messaggio e fascia colorata; quadrante delle Quattro Nazioni in homepage.
- **v2**: scheda del personaggio con il sistema di Avatar Legends (archetipo,
  addestramento, quattro statistiche, equilibrio tra i principi, fatica,
  condizioni, tecniche e mosse); nuova sezione Spirit Wilds; testata pronta
  per un'immagine.
- **v3**: ritocchi alla scheda (equilibrio a tutta larghezza, numeri piu'
  leggibili, ritratto mancante, connessioni una per riga); nessun minimo di
  caratteri nella risposta rapida.
- **v4**: scheda allineata al manuale di Avatar Legends (statistiche con le
  mosse collegate, equilibrio e centro, crescita, storia a domande, tecniche
  con livello, connessioni); fatica, condizioni ed equilibrio del momento si
  scrivono in fondo ai post di gioco; ritratto della stessa misura ovunque;
  testo delle giocate in stile narrativo; barra in alto a gruppi con menu a
  comparsa; nuova intestazione e barra degli strumenti nelle discussioni.
- **v5**: ritocchi a griglie della scheda, barra in alto e menu a comparsa.
- **v6**: fatica e condizioni affiancate nei post di gioco; Discussioni attive e
  Chi e' online dentro i menu Discussioni e Utenti; al-boot.js segnala con
  `html.al-on` che la grafica completa e' arrivata, cosi' la base di emergenza in
  "Colori e stili" (forumfree/colori-e-stili.css) si vede solo quando serve e
  nelle pagine di errore.
- **v7**: il segnale di al-boot.js diventa `html.av-skin` (il vecchio nome si
  scontrava con regole gia' esistenti e rendeva le immagini in bianco e nero).
- **v8**: la ricerca rapida (Ctrl+K) torna a tutta larghezza; etichette al
  passaggio del mouse nello stile della grafica; "Tocca a te" accanto a Manuale e
  Mappa, in un gruppo a parte; nei post di gioco nastro in fondo con numero del
  post e luogo (riga `Luogo:` facoltativa), striscia moodboard presa dalla
  scheda (campo `Moodboard:`), icona "modificato" accanto al conteggio dei
  caratteri al posto della scritta di ForumFree. Base di emergenza: pagina di
  errore piu' compatta e barra in alto con i sigilli.
- **v9**: ritratti sempre a colori anche negli elenchi della homepage; niente
  etichetta al passaggio del mouse su Manuale, Mappa e Tocca a te; etichette
  tutte alla stessa distanza dalle icone, etichetta anche per Notifiche;
  separatori della barra in alto alti quanto le icone.
- **v10**: l'etichetta di Notifiche resta anche quando ForumFree aggiorna il
  pulsante.
- **v11**: il menu Utenti confluisce in quello di ForumFree (un'unica icona,
  "Utenti e ForumFree") spostato a sinistra della ricerca; a sinistra restano
  solo Manuale, Mappa e Tocca a te.
- **v12**: l'icona "+" (crea forum) va accanto alla stella; Messenger rifatto
  (elenco continuo con i non letti in evidenza, barra azioni, "Seleziona tutti",
  titoli di sezione, campi e caselle nello stile della grafica, lettura del
  messaggio piu' sobria); tolti residui di ForumFree (icona "new" nelle liste,
  icona della busta, avatar grigio dei visitatori, icone colorate degli upload).
- **v13**: lettura dei messaggi privati come una lettera (mittente con avatar in
  testa, data e Rispondi in evidenza, testo a tutta larghezza); la pagina non si
  allarga piu' quando un menu a comparsa blocca lo scorrimento.
- **v14**: Calendario delle giocate (icona accanto a Tocca a te, oppure #calendario
  nell'indirizzo): mese con le scadenze dei turni, gli eventi e le assenze; elenco
  delle giocate in corso con luogo, partecipanti, a chi tocca e quanto manca.
  Ogni turno dura 7 giorni (turnDays); le assenze scritte nel topic indicato in
  absenceTopic fermano il conteggio. Gli eventi sono le giocate con il titolo che
  comincia per [Evento] (date facoltative nel titolo, es. "(12/12 - 20/12)").
- **v15**: il calendario trova le giocate anche nelle sezioni protette (ForumFree
  non ne mostra l'ultima data: si usa il numero di discussioni e risposte).
- **v16**: le giocate [Evento] hanno l'etichetta dorata e le date leggibili negli
  elenchi, nell'intestazione e nel percorso; il calendario si aggiorna ogni 2 minuti
  (piu' il pulsante Aggiorna) e legge il topic Assenze (t=81305950), ignorando il
  primo messaggio e quelli che non parlano di un'assenza.
- **v17**: una sola icona, la clessidra, apre il calendario (resta il conteggio dei
  tuoi turni; la barra Turno nelle discussioni non cambia). Il calendario non legge
  piu' nulla da solo: si aggiorna solo con il pulsante Aggiorna (leggere le
  discussioni conta come visita). Filtro Tutte / Tocca a me; ogni giocata compare una
  sola volta; ordine dei turni con i nomi su ogni giocata.
- **v18**: il calendario legge tutto dall'API di ForumFree (api.php) invece di
  aprire le pagine: le visite delle discussioni non cambiano piu'. Le discussioni che
  non hai ancora letto non vengono toccate, cosi' il segno "nuovo" resta. Torna la
  scheda di prima (ritratti, "Tocca a", scadenza), con gli eventi in alto e le altre
  giocate sotto; i ritratti sono in ordine di turno. Anche ritratti e nomi dei
  personaggi si leggono dall'API (le schede non ricevono visite). Utenti collegati
  rifatto: una scheda per persona con ritratto, personaggio, dove si trova e da quanto.
- **v19**: tema chiaro sistemato (testata con il sole al posto dei palazzi scuri,
  niente ombre nere doppie su titoli e profili, testate delle sezioni chiare, righe e
  percorso piu' leggeri). Calendario con quattro filtri: Tutte, Le mie, Tocca a me,
  Concluse (sezione Giocate concluse e discussioni chiuse). Utenti collegati: schede
  allineate correttamente.
- **v20**: nel calendario le colonne scorrono quando le giocate non entrano nello schermo.
- **v21**: le schede approvate si leggono sempre, anche se chi guarda non le ha mai aperte (prima
  il personaggio di un altro giocatore poteva non comparire nei post); nomi e ritratti ricaricati una volta.
- **v22**: in homepage i gruppi di sezioni si possono chiudere e riaprire senza perdere la grafica.
- **Colori e stili** (base di emergenza, 4/12): pagina di errore rifatta ("Strada sbarrata",
  sole con il sigillo, testo in italiano, skyline in fondo) e icone della barra corrette.

Codice di Skylark. Tutti i diritti riservati.
