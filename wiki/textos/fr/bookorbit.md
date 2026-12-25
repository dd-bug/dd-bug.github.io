# BookOrbit

[BookOrbit](https://github.com/bookorbit/bookorbit) est une bibliothèque que vous hébergez vous-même. Son plugin transporte vos surlignages et vos notes d’un appareil à l’autre.

## Ce qui se synchronise

Les surlignages de KOnnotation Suite sont ceux de KOReader : ils voyagent comme les autres. Les émojis font partie de la note et la suivent.

Les images des stickers ne voyagent pas. À la place, la note contient une courte ligne avec le nom du sticker, et le plugin la retransforme en sticker.

## Ce que vous retrouvez au retour

| Ce qui s’est passé | Ce que vous voyez |
|---|---|
| Vous avez retiré le plugin, continué à lire et réinstallé | Chaque sticker à sa place exacte. Les nouveaux surlignages reçoivent une catégorie et une étiquette |
| Vous avez supprimé le livre et BookOrbit l’a rapporté | Les stickers en place, chaque surlignage dans sa couleur et le preset de ce livre |
| Vous avez ouvert le livre sur un autre appareil | Les stickers apparaissent dans la marge, à côté du passage. Mettez-les où vous voulez |

## Bon à savoir

- Sans le plugin, la ligne du sticker s’affiche comme du texte dans la note. Laissez-la : si vous l’effacez, le sticker part avec.
- La place exacte des stickers est dans le dossier **koreader/konnotation/**. Gardez-le si vous retirez le plugin.
- Les stickers de vos packs ont besoin du pack sur l’autre appareil.
- BookOrbit ne connaît pas le marron et renvoie du jaune. Le plugin le remet en marron. Pour vraiment passer du marron au jaune, faites-le sur l’appareil, pas sur le site.

> Testé avec le code du plugin de BookOrbit, pas encore avec un vrai serveur. Vous voyez autre chose ? [Dites-le ici](https://github.com/dd-bug/konnotation.koplugin/issues) (en anglais ou en portugais).
