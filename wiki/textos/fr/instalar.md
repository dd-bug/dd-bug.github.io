# Installer

Quelques minutes suffisent : télécharger, copier un dossier et redémarrer KOReader. KOReader doit déjà être installé sur votre appareil.

## 1. Téléchargez le plugin

~ zip, version, télécharger

Ouvrez la [dernière version](https://github.com/dd-bug/konnotation.koplugin/releases/latest) et téléchargez le fichier **konnotation.koplugin.zip**.

> Téléchargez-le depuis ce lien, pas avec le bouton vert **Code** de GitHub. Ce fichier-là contient un autre dossier, et KOReader ne le trouve pas.

## 2. Copiez le dossier

~ kindle, kobo, pocketbook, android, dossier caché, câble usb

Décompressez le fichier sur l’ordinateur. Branchez l’appareil avec le câble et copiez le dossier **konnotation.koplugin** entier dans le dossier **plugins** de KOReader :

| Appareil | Où le copier |
|---|---|
| **Kindle** | koreader/plugins/ |
| **Kobo** | .adds/koreader/plugins/ |
| **PocketBook** | applications/koreader/plugins/ |
| **Android** | koreader/plugins/ |

> Sur Kobo, le dossier **.adds** est caché. Sous Windows, activez **Affichage › Éléments masqués**. Sur Mac, appuyez sur **Commande + Majuscule + point**.

## 3. Vérifiez avant de débrancher le câble

~ n’apparaît pas, dossier dans un dossier, en double

Ouvrez le dossier que vous avez copié. Tout va bien si vous voyez aussitôt les fichiers **main.lua** et **_meta.lua** :

- **Bon :** koreader/plugins/konnotation.koplugin/main.lua
- **Mauvais :** koreader/plugins/konnotation.koplugin/konnotation.koplugin/main.lua

Il y a un dossier dans l’autre ? Certains programmes font cela en décompressant. Copiez seulement celui de l’intérieur.

## 4. Redémarrez KOReader

Redémarrez, et la [configuration rapide](primeira-vez) apparaît juste après, dans votre bibliothèque ou dans le livre ouvert.

> C’est réussi si, avec un livre ouvert, l’onglet du surligneur apparaît dans le menu de KOReader. Il n’y est pas ? Revenez à l’étape 3.

## Mettre à jour

~ nouvelle version, mise à jour, update

@ Menu du plugin › Réglages et aide › Chercher une mise à jour

Activez le Wi-Fi, ouvrez **Réglages et aide** et touchez **Chercher une mise à jour**. S’il y a une nouvelle version, vous voyez ce qui a changé et vous choisissez de l’installer ou non. Redémarrez ensuite KOReader.

Vos presets, vos surlignages et vos réglages restent tels quels. Si la mise à jour s’interrompt, vous gardez la version que vous aviez.

> Inutile de supprimer quoi que ce soit avant de mettre à jour.

![Le menu Réglages et aide](menu-ajuda)

## Retirer

~ désinstaller, supprimer le plugin, enlever

! Supprimez seulement le dossier du **plugin**. Le dossier **koreader/konnotation/** a un nom proche, mais il contient vos presets, vos packs et la place des stickers.

Supprimez le dossier **konnotation.koplugin**, dans **koreader/plugins/**, et redémarrez KOReader.

- **Ce qui reste dans le livre :** les surlignages et les notes, qui sont ceux de KOReader.
- **Ce qui ne s’affiche plus :** les masques, les étiquettes et les images des stickers.
- **Si vous revenez un jour :** avec le dossier **koreader/konnotation/** toujours en place, tout revient.

Vous voulez juste repartir de zéro, sans le retirer ? Voir [Changez à votre guise](seguranca).
