# Preset

Un preset è un modo di leggere: categorie, etichette, maschere e simboli che stanno bene insieme. Ogni libro può avere il suo.

Non sai quale usare? Prendi **KS special** per le storie e **How to Mark a Book inspired** per studiare. Cambiarlo dopo non elimina niente.

## KS special

~ narrativa, romanzo, romance, sentimento, emozione

Per leggere con il cuore. È quello già selezionato nella configurazione rapida.

| Categoria | Per segnare | Alcune etichette |
|---|---|---|
| **emozioni** | Quello che il libro ti ha fatto provare | lo adoro, ahahah, che carino, shock |
| **frase** | Frasi da conservare per come sono scritte | preferita, arguta, deliziosa |
| **trama** | I momenti che muovono la storia | mistero, amore, svolta |
| **rivedere** | Quello che vuoi riprendere quando smetti di leggere | rileggere, cercare, teoria |

![Categorie ed etichette di KS special](categorias-e-rotulos)

## Notice and Note inspired

~ narrativa, analisi, scuola, personaggi, gruppo di lettura

Per fare attenzione alla storia. Si ispira al metodo di Kylene Beers e Robert Probst, e non è ufficiale.

| Categoria | Per segnare | Alcune etichette |
|---|---|---|
| **segnale** | I sei segnali del metodo | contrasto, ricordo, domanda |
| **personaggi** | Chi sono davvero queste persone | desiderio, segreto, crescita |
| **conflitto** | Quello che si mette in mezzo | scoperta, svolta, dilemma |
| **tema** | Quello che il libro dice sotto la storia | messaggio, simbolo, e se…? |

## How to Mark a Book inspired

~ studiare, saggistica, università, lavoro

Per studiare e per i libri di idee. Si ispira a Mortimer Adler, e non è ufficiale.

| Categoria | Per segnare | Alcune etichette |
|---|---|---|
| **idea** | Il ragionamento dell’autore, passo per passo | il punto, prova, esempio |
| **termine** | Le parole che aprono il libro | chiave, significa, concetto |
| **dialogo** | La tua risposta all’autore | concordo, davvero?, verificare |
| **essenziale** | Il meglio del libro, in pochi segni | sintesi, tesi, per me |

## Vanilla+

~ semplice, predefinito, originale, colori di koreader

Per solo segnare. Le categorie sono gli stili di KOReader (Evidenzia, Sottolinea, Barrato e Invertito), e le etichette sono i colori. È anche il punto di partenza per creare il tuo.

## Scegliere il preset del libro

~ cambiare preset, preset predefinito, libri nuovi

@ Menu del plugin › Preset di questo libro

Con il libro aperto, apri **Preset di questo libro** e tocca il nome del preset. Vale solo per questo libro.

Per cambiare quello dei libri nuovi, tocca **Preset predefinito (per i nuovi libri)**, nella stessa schermata.

Il libro ha già delle evidenziazioni? Il plugin chiede come portarle:

- **Cambia e basta (automatico):** ogni evidenziazione passa alla categoria e all’etichetta che occupano la stessa posizione nel nuovo preset.
- **Modifica a gruppi** o **Modifica una per una:** scegli tu, e puoi annullare in **Riorganizza le evidenziazioni**.

Una delle opzioni dice **consigliato**. Se non vuoi pensarci, prendi quella.

![Il menu Preset di questo libro](menu-preset)

## Cambiare nomi e testi

~ rinominare, modificare un’etichetta, cambiare categoria, disattivare un colore

@ Menu del plugin › Categorie ed etichette

Apri **Categorie ed etichette** e tocca quello che vuoi cambiare. Tieni premuto un colore per disattivarlo o attivarlo solo in quella categoria.

> Questo cambia il **preset**, e tutti i libri che lo usano lo seguono, anche nelle vecchie evidenziazioni. Ne vuoi uno solo per questo libro? Tocca prima **Salva come mio preset**.

## Creare il tuo

~ preset nuovo, personalizzare, condividere, importare, json

@ Menu del plugin › Preset di questo libro › Salva come mio preset

- **Sul dispositivo:** in **Preset di questo libro**, tocca **Salva come mio preset** e dagli un nome. Poi cambia la copia come vuoi.
- **Nel browser:** il [creatore di preset](https://dd-bug.github.io/#/presets) mostra il pannello mentre scrivi. Copia il file **.json** in **koreader/konnotation/presets/**, o scegli **Usa un mio file…** nello stesso menu.
- **Da un esempio:** ce ne sono [cinque pronti](https://github.com/dd-bug/konnotation.koplugin/tree/main/docs/presets-de-exemplo), come gruppo di lettura e imparare una lingua.

> Le categorie sono al massimo quattro perché KOReader ha quattro stili di evidenziazione. Ognuna può avere fino a dieci etichette, una per colore.

## Tornare all’originale

~ annullare, ripristinare, ho rovinato il preset, reset

@ Menu del plugin › Preset di questo libro › Torna all’originale

L’hai cambiato e non ti piace? Apri **Preset di questo libro** e tocca **Torna all’originale**. La voce compare solo se il preset è stato modificato.

! Questo annulla **tutte** le tue modifiche a quel preset, non solo l’ultima. Se alcune ti piacciono, tocca prima **Salva come mio preset**.

Le tue evidenziazioni restano nel libro.

## Libri segnati prima del plugin

~ legacy, libro vecchio, vecchie evidenziazioni, senza etichetta

Si aprono come **Legacy**: le evidenziazioni restano com’erano. Un avviso, una volta per libro, ti porta all’elenco dei preset.

Quando vuoi categorie ed etichette, scegli un preset in **Preset di questo libro**. Per tornare indietro, scegli di nuovo **Legacy**.
