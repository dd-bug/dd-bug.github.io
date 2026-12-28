# Installare

Bastano pochi minuti: scaricare, copiare una cartella e riavviare KOReader. KOReader deve essere già installato sul tuo dispositivo.

## 1. Scarica il plugin

~ zip, versione, scaricare

Apri la [versione più recente](https://github.com/dd-bug/konnotation.koplugin/releases/latest) e scarica il file **konnotation.koplugin.zip**.

> Scaricalo da quel link, non con il pulsante verde **Code** di GitHub. Quel file contiene un’altra cartella, e KOReader non la trova.

## 2. Copia la cartella

~ kindle, kobo, pocketbook, android, cartella nascosta, cavo usb

Estrai il file sul computer. Collega il dispositivo con il cavo e copia l’intera cartella **konnotation.koplugin** nella cartella **plugins** di KOReader:

| Dispositivo | Dove copiarla |
|---|---|
| **Kindle** | koreader/plugins/ |
| **Kobo** | .adds/koreader/plugins/ |
| **PocketBook** | applications/koreader/plugins/ |
| **Android** | koreader/plugins/ |

> Su Kobo, la cartella **.adds** è nascosta. Su Windows, attiva **Visualizza › Elementi nascosti**. Su Mac, premi **Comando + Maiuscole + punto**.

## 3. Controlla prima di staccare il cavo

~ non compare, cartella dentro la cartella, doppia

Apri la cartella che hai copiato. Va bene se vedi subito i file **main.lua** e **_meta.lua**:

- **Giusto:** koreader/plugins/konnotation.koplugin/main.lua
- **Sbagliato:** koreader/plugins/konnotation.koplugin/konnotation.koplugin/main.lua

C’è una cartella dentro l’altra? Alcuni programmi fanno così quando estraggono i file. Copia solo quella interna.

## 4. Riavvia KOReader

Riavvia, e subito dopo compare la [configurazione rapida](primeira-vez), nella tua biblioteca o nel libro aperto.

> Ha funzionato se, con un libro aperto, la linguetta dell’evidenziatore compare nel menu di KOReader. Non c’è? Torna al passo 3.

## Aggiornare

~ versione nuova, aggiornamento, update

@ Menu del plugin › Impostazioni e aiuto › Cerca aggiornamenti

Attiva il Wi-Fi, apri **Impostazioni e aiuto** e tocca **Cerca aggiornamenti**. Se c’è una versione nuova, vedi che cosa è cambiato e scegli se installarla. Poi riavvia KOReader.

I tuoi preset, le evidenziazioni e le impostazioni restano come sono. Se l’aggiornamento si interrompe a metà, hai ancora la versione di prima.

> Non serve eliminare niente prima di aggiornare.

![Il menu Impostazioni e aiuto](menu-ajuda)

## Rimuovere

~ disinstallare, eliminare il plugin, togliere

! Elimina solo la cartella del **plugin**. La cartella **koreader/konnotation/** ha un nome simile, ma contiene i tuoi preset, i tuoi pacchetti e la posizione degli sticker.

Elimina la cartella **konnotation.koplugin**, dentro **koreader/plugins/**, e riavvia KOReader.

- **Che cosa resta nel libro:** le evidenziazioni e le note, che sono di KOReader.
- **Che cosa non si vede più:** le maschere, le etichette e le immagini degli sticker.
- **Se un giorno torni:** con la cartella **koreader/konnotation/** ancora al suo posto, torna tutto.

Vuoi solo ricominciare, senza rimuoverlo? Vedi [Cambia liberamente](seguranca).
