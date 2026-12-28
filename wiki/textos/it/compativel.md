# Plugin provati

KOnnotation Suite funziona da solo e convive con altri plugin. Qui trovi quelli già provati insieme, con la versione di ognuno.

> Il tuo plugin non è nell’elenco? Vuol dire solo che non è ancora stato provato, non che dà problemi.

## Quelli che lavorano insieme

~ versione, compatibile, compatibilità, funziona con, koreader, zen

KOnnotation Suite si integra con questi. Tocca **Come funziona** per vedere i dettagli.

| Con | Versione provata | Che cosa succede |
|---|---|---|
| **[KOReader](https://github.com/koreader/koreader)** | 2026.07 | Tutto quello che c’è in questo wiki |
| **[ZenOS](https://github.com/xZenLabs/zen-os)** | 4.4.2 | Usa le icone, la barra di selezione e l’elenco delle annotazioni di Zen. [Come funziona](listas) |
| **[Annotations Viewer](https://github.com/xblain/annotationsviewer.koplugin)** | 0.6 | Mostra categoria, etichetta, maschera e sticker, e cerca per etichetta. [Come funziona](listas) |
| **[FloatDict](https://github.com/imanubdesigner/FloatDict.koplugin)** | 6.4.1 | I suoi pulsanti Highlight e Save lavorano con il pannello e con le parole salvate. [Come funziona](floatdict) |
| **[BookOrbit](https://github.com/bookorbit/bookorbit)** | dicembre 2026 | Gli sticker tornano dopo la sincronizzazione. Provato con il codice del suo plugin, non ancora con un server vero. [Come funziona](bookorbit) |
| **[Pencil](https://github.com/mysticknits/pencil.koplugin)** | 14 dicembre 2026 | Il passaggio evidenziato con la penna riceve la categoria e l’etichetta giuste. La gomma elimina l’evidenziazione con il suo sticker |
| **[Ink Away](https://github.com/EmirErtorer/ink-away.koplugin)** | 4.8.0 | Il passaggio evidenziato con la penna riceve la categoria e l’etichetta giuste. La nota a mano è nella scheda, in **Altro › Handwritten note** |
| **[Tomedown](https://github.com/imanubdesigner/tomedown.koplugin)** | 3.5.0-beta.3 | Il file esportato contiene categoria, etichetta, nota e sticker. Perché ci sia il nome, tieni attiva l’opzione del colore di Tomedown |
| **[Aleph](https://github.com/lara-2-ko/aleph.koplugin)** | 1.5.18 | Il suo pulsante Highlight apre il pannello, e i pallini di colore evidenziano subito |
| **[Appearance](https://github.com/Euphoriyy/appearance.koplugin)** | 1.10.0 | I colori sono uguali in tutti e due, anche quando li cambi in uno |
| **[Seekquel](https://github.com/sabristratos/seekquel-koreader-plugin)** | 25 dicembre 2026 | Il nome dell’etichetta viene inviato. La categoria non ancora, e lo sticker appare come testo. Provato senza un account collegato |

## Quelli che convivono senza conflitti

~ conflitto, problema con un plugin, fianco a fianco

Questi fanno altre cose, e nessuno ha disturbato l’altro:

| Plugin | Versione provata |
|---|---|
| [AirPlaneMode](https://github.com/kodermike/airplanemode.koplugin) | 2.0.1 |
| [Book Nook Charms](https://github.com/KitanaCode/booknookcharms.koplugin) | 1.1.0 |
| [Bookends](https://github.com/AndyHazz/bookends.koplugin) | 6.0.1 |
| [Bookshelf](https://github.com/AndyHazz/bookshelf.koplugin) | 7.0.2 |
| [Incognito](https://github.com/Craftwork2720/incognito.koplugin) | 1.3 |
| [KOPencil](https://github.com/yanllsama/kopencil.koplugin) | 1.03 |
| [Ligature](https://github.com/Pixxel123/ligature.koplugin) | 1.0.3 |
| [Meguru](https://github.com/Craftwork2720/meguru) | 1.10.1 |
| [Murdoku](https://github.com/ratherDashing/murdoku.koplugin) | 1.3.0 |
| [OrbitShelf](https://github.com/BrownTigerz/orbitshelf.koplugin) | 2.2.17 |
| [Reading Log](https://github.com/stevenzamora1/reading-log) | 1.5.3 |
| [Reading style](https://github.com/omer-faruq/readingstyle.koplugin) | 1.2.0 |
| [SimpleUI](https://github.com/doctorhetfield-cmd/simpleui.koplugin) | 3.2.1 |
| [Vocábulo](https://github.com/beater-studios/vocabulo_game.koplugin) | 1.3.0 |
| [ZenFM](https://github.com/xZenLabs/zen-fm) | 1.2.2 |
| [ZenPM](https://github.com/xZenLabs/zen-pm) | 1.8.0 |

## Com’è stata fatta la prova

~ emulatore, kindle, provato, data

Le prove sono di dicembre 2026, con la versione 0.11.0 di KOnnotation Suite, nell’emulatore di KOReader. Pencil e Ink Away sono stati provati senza una penna vera.

La prova segna un passaggio, sceglie categoria ed etichetta, scrive una nota, mette uno sticker, cambia la dimensione del testo, va alla biblioteca e riapre il libro. Copre quello che fa KOnnotation Suite, non tutte le funzioni degli altri plugin.

I plugin del secondo elenco l’hanno superata uno alla volta. Poi sono stati attivati insieme, a gruppi.

## Se la tua versione è un’altra

~ versione nuova, ho aggiornato, etichette sparite, versione diversa

@ Menu del plugin › Impostazioni e aiuto › Controlla Annotations Viewer e Zen

Quasi sempre continua a funzionare. Se un plugin cambia troppo, si disattiva solo la parte che dipende da lui. Le tue evidenziazioni e note non vengono toccate.

- **ZenOS:** le etichette escono dall’elenco di Zen, e il resto continua.
- **Annotations Viewer:** un avviso ti dice che la versione è nuova. Puoi aspettare un aggiornamento, o toccare **Attiva comunque** e riavviare KOReader.
- **FloatDict:** l’integrazione va in pausa, con un avviso. Vedi [FloatDict](floatdict).

Per vedere che cosa è attivo, apri **Impostazioni e aiuto** e tocca **Controlla Annotations Viewer e Zen**.

## Qualcosa non va d’accordo?

~ disattivare un plugin, quale plugin, segnalare, bug

Per capire da dove viene, un passo alla volta:

1. Riavvia KOReader.
2. Nel gestore dei plugin di KOReader, disattiva l’altro plugin e riavvia. Il problema è sparito? È la combinazione dei due.
3. Riattivalo e [raccontami qui](https://github.com/dd-bug/konnotation.koplugin/issues) i nomi e le versioni dei due plugin, in inglese o portoghese.

> Disattivare un plugin non elimina le tue evidenziazioni. Ne usi uno che non è nell’elenco e va tutto bene? Raccontami anche questo: può entrare qui.
