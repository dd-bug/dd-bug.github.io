# BookOrbit

[BookOrbit](https://github.com/bookorbit/bookorbit) è una biblioteca che ospiti da te. Il suo plugin porta le tue evidenziazioni e note da un dispositivo all’altro.

## Che cosa si sincronizza

Le evidenziazioni di KOnnotation Suite sono quelle di KOReader, quindi viaggiano come tutte le altre. Gli emoji fanno parte della nota e vanno con lei.

Le immagini degli sticker non viaggiano. Al loro posto, la nota porta una riga breve con il nome dello sticker, e il plugin la trasforma di nuovo in sticker.

## Che cosa ritrovi al ritorno

| Che cosa è successo | Che cosa vedi |
|---|---|
| Hai tolto il plugin, hai continuato a leggere e l’hai reinstallato | Ogni sticker al suo posto esatto. Le evidenziazioni nuove ricevono categoria ed etichetta |
| Hai eliminato il libro e BookOrbit l’ha riportato | Gli sticker al loro posto, ogni evidenziazione nel suo colore e il preset di quel libro |
| Hai aperto il libro su un altro dispositivo | Gli sticker compaiono nel margine, accanto al passaggio. Spostali dove vuoi |

## Prima di rimuovere il plugin

~ disinstallare, cambiare dispositivo, sincronizzare

! Conserva la cartella **koreader/konnotation/**. Contiene la posizione esatta di ogni sticker, che BookOrbit non porta con sé.

Senza il plugin, la riga dello sticker appare come testo nella nota. Lasciala lì: se la cancelli, se ne va anche lo sticker.

## Buono a sapersi

- Gli sticker dei tuoi pacchetti hanno bisogno del pacchetto sull’altro dispositivo, con lo stesso nome. Copia anche la sua cartella.
- BookOrbit non conosce il marrone e restituisce il giallo. Il plugin lo fa tornare marrone. Per cambiare davvero un marrone in giallo, fallo sul dispositivo e non sul sito.

> Provato con il codice del plugin di BookOrbit, non ancora con un server vero. Hai trovato qualcosa di diverso? [Raccontalo qui](https://github.com/dd-bug/konnotation.koplugin/issues) (in inglese o portoghese).
