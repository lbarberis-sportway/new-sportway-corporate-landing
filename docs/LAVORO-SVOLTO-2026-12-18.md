# Lavoro svolto — 18 dicembre 2026

Documento scritto in linguaggio semplice per capire cosa è stato fatto e cosa resta da fare.

---

## In breve

Il sito Sportway è passato da **contenuti scritti dentro il codice** a **contenuti gestibili online tramite Sanity**.

Ora una persona che non sa programmare può aggiungere, modificare o togliere **eventi e promozioni** da un sito web (lo "Studio"), senza toccare il codice. Dopo aver salvato, il sito si aggiorna da solo in pochi secondi.

---

## 1. Da dove siamo partiti

- Sito Next.js con 8 pagine: Home, Servizi, Chi siamo, Negozi, Eventi, Marchi, Promozioni, Contatti.
- Tutti i testi erano scritti a mano nei file del progetto.
- C'erano ancora segnaposto tipo `[Data]`, `[Indirizzo]`, `[Prezzo]`, `[Nome evento]`.
- Il pulsante "Scegli lo sport" non portava alla sezione giusta.

---

## 2. Prime sistemazioni

- **Pulsante aggiustato**: "Scegli lo sport" ora scorre davvero alla sezione dei reparti.
- **Segnaposto eliminati** (41 in totale): al posto dei vecchi `[...]` ora ci sono dati reali presi dal sito vecchio `sportway.it`:
  - indirizzi, orari e telefoni dei 6 punti vendita;
  - servizi con prezzi, cashback della Sportway Card, buoni regalo da 25/50/100 €;
  - eventi con date e luoghi veri;
  - promozioni vere con date e sconti.
- I link delle promozioni e degli eventi puntano alle pagine originali di sportway.it.

---

## 3. Cos'è Sanity e perché l'abbiamo collegato

Sanity è come un **pannello di controllo online** per i contenuti: invece di modificare il codice, l'editor compila dei moduli in un sito web e clicca su **Pubblica**.

Cosa è stato fatto:

- Collegato il progetto Sanity esistente **Sportway-landing** (dataset `production`).
- Creati i moduli ("schemi") per **Eventi** e **Promozioni** con campi semplici: titolo, date, luogo, posti, link, sconto, colore della card.
- Importati e pubblicati **4 eventi e 4 promozioni** reali, presi dal sito vecchio.
- Le pagine **Eventi** e **Promozioni** del sito ora leggono i dati da Sanity: non c'è più bisogno di scriverli nel codice.
- I vecchi tipi di contenuto già presenti in Sanity sono stati conservati, quindi nessun dato è stato perso.

---

## 4. Lo Studio online (per chi inserisce i contenuti)

Indirizzo: **https://sportway-content.sanity.studio**

- Si apre nel browser e si fa il login con Google (con l'account già usato per Sanity).
- Il menu mostra **solo due voci: Eventi e Promozioni**. Tutto il resto è nascosto per non confondere.
- Per aggiungere un contenuto: clicchi su **Crea**, compili i campi, clicchi su **Pubblica**.
- Per modificarlo: apri il documento, cambi i campi, clicchi di nuovo su **Pubblica**.
- Per toglierlo: apri il documento e clicchi su **Annulla pubblicazione** (Unpublish) oppure **Elimina**.

⚠️ **Importante**: finché non clicchi **Pubblica**, il sito non vede le modifiche.

### Permessi (da fare in Sanity Manage)

Vai su https://www.sanity.io/manage → progetto **Sportway-landing**:

1. Crea un ruolo chiamato **Content Editor** con accesso solo a `event` e `promotion` (crea, modifica, elimina, pubblica).
2. In **Members** invita la persona con quel ruolo.

Se il piano Sanity non permette ruoli personalizzati, usa il ruolo standard **Editor**: il menu resta comunque limitato a Eventi e Promozioni.

---

## 5. Aggiornamento automatico del sito

- È stato configurato un **webhook** in Sanity: quando pubblichi o rimuovi un evento/promozione, avvisa il sito.
- Il sito riceve l'avviso su `/api/revalidate` e ricarica i contenuti.
- La prova è stata fatta davvero: evento di test aggiunto → pubblicato → comparso sul sito → rimosso → sparito dal sito.

---

## 6. Aggiornamento di sicurezza e unione dei lavori

- Next.js aggiornato dalla **16.4.3 alla 16.5.3** per un avviso di sicurezza.
- I due lavori (aggiornamento e integrazione Sanity) sono stati uniti nella branch principale **`master`** tramite le PR #1 e #2, entrambe chiuse.
- Verifiche passate: compilazione, controllo errori (lint) e build di produzione, tutti senza errori.

---

## 7. Cosa resta da fare

Checklist:

- [ ] **Vercel** → Settings → Environment Variables: aggiungere `NEXT_PUBLIC_SANITY_PROJECT_ID`, `NEXT_PUBLIC_SANITY_DATASET`, `SANITY_REVALIDATE_SECRET` (il valore del segreto è in `.env.local` in locale; non va scritto in questo file).
- [ ] **Fare un nuovo Deploy** su Vercel dopo aver aggiunto le variabili.
- [ ] **Creare il ruolo Content Editor** e invitare la persona che inserirà i contenuti.
- [ ] **Prova finale sul sito online**: pubblicare un evento di prova dallo Studio e verificare che compaia.

Il webhook è **già configurato**, quindi non va rifatto.

### Prossimi passi — immagini, pagine landing e coupon PDF

- [ ] **Immagini al posto dei soli colori di sfondo**
  Oggi molte sezioni usano solo un colore piatto (es. reparti e card negozi in Home, Hero, card Eventi e Promozioni, «Chi siamo»). Da decidere insieme:
  - **Dove metterle per prima**: Hero, card Eventi/Promozioni, reparti della Home, card dei negozi.
  - **Da dove arrivano**: caricate direttamente nello Studio (campo `immagine` con ritaglio/hotspot negli schemi Sanity) oppure file già pronti nella cartella `public/` del progetto.
  - **Come mostrarle**: con il colore/tono attuale mantenuto come sfondo di riserva e per il contrasto del testo (eventuale velo scuro/chiaro sopra la foto), usando immagini ottimizzate (`next/image` / URL Sanity).
  - **Formati e misure**: definire le proporzioni per card grandi e piccole, così le foto non tagliano i titoli.

- [ ] **Pagine landing gestite da Sanity (es. pagine promozione / atterraggio dalla newsletter)**
  Oggi le promozioni portano al sito vecchio `sportway.it` o alla pagina elenco. Da valutare insieme:
  - Se ha senso creare un nuovo tipo di contenuto **«Pagina landing»** nello Studio (titolo, immagine, testi, pulsanti, eventuale promozione o evento collegato, indirizzo web `slug`).
  - Una pagina dedicata per ogni promozione sarebbe più utile come **atterraggio dei link della newsletter** (il visitatore vede subito l'offerta, senza passare dal sito vecchio).
  - Come realizzarla sul sito: una rotta dinamica che legge da Sanity in base all'indirizzo (es. `/promozioni/<nome-offerta>`), con aggiornamento automatico tramite webhook e senza bisogno di nuovi deploy.
  - Chi può creare/pubblicare queste pagine (ruolo **Content Editor** da configurare in Sanity Manage) e quali campi sono obbligatori per evitare pagine vuote.

- [ ] **Coupon PDF da scaricare**
  Se si vuole provare a distribuire coupon scaricabili dalle promozioni, da chiarire prima:
  - **Dove sta il PDF**: caricato nello Studio come «file» allegato alla promozione (asset Sanity), oppure un link a un PDF già ospitato altrove.
  - **Come viene scaricato**: pulsante «Scarica coupon» nella card/pagina promozione, con download diretto dal link del file (o pagina di download che forza il salvataggio del PDF invece di aprirlo nel browser).
  - **Regole e limiti**: dimensione massima dei file, eventuale scadenza legata alla data `Valida fino al` già presente, e se il coupon deve essere visibile a tutti o solo a chi ha ricevuto la newsletter.
  - **Prova pratica**: caricare un PDF di test su una promozione di prova, verificare il download dal sito e poi rimuovere il test.

---

## 8. Link utili

- Studio (inserimento contenuti): https://sportway-content.sanity.studio
- Gestione Sanity (utenti e permessi): https://www.sanity.io/manage
- PR #1 — aggiornamento sicurezza: https://github.com/lbarberis-sportway/new-sportway-corporate-landing/pull/1
- PR #2 — integrazione Sanity: https://github.com/lbarberis-sportway/new-sportway-corporate-landing/pull/2

---

## 9. Comandi per gli sviluppatori (non servono all'editor)

```bash
npm run dev                  # sito in locale
cd studio && npm run dev     # Studio in locale
npm run lint                 # controllo errori
npm run build                # build di produzione
```
