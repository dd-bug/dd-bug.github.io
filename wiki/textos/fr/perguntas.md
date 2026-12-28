# Questions et problèmes

Voici les réponses courtes. Cherchez ce que vous voyez à l’écran.

> Avant tout, redémarrez KOReader. Cela règle plus de choses qu’on ne croit, et ne supprime rien.

## J’ai changé quelque chose et je ne sais pas quoi

~ bizarre, différent, abîmé, déréglé, revenir à la normale

Cela arrive. Repérez ce qui a l’air différent :

| Ce que vous voyez | Où regarder |
|---|---|
| Les surlignages ont un autre aspect | **Preset de ce livre** : vérifiez que c’est bien votre preset |
| Les couleurs ne sont plus les mêmes | **Couleurs et accessibilité › Thèmes de couleurs** |
| De nouveaux symboles sont dans la marge | **Couleurs et accessibilité › Symboles de couleur** |
| Les symboles ont disparu | **Masques et symboles › Afficher les symboles dans la marge** |
| Le texte est plus étroit | **Marge du livre › Rétablir la marge d’origine** |
| Les passages se marquent tout seuls | **Quand vous surlignez › Quand vous sélectionnez du texte** |
| Le plugin est dans une autre langue | **Réglages et aide**, le dernier groupe du menu. La langue est la troisième ligne |

Rien de cela ne supprime de surlignages. [Changez à votre guise](seguranca) montre comment revenir en arrière dans chaque cas.

## Installation

~ installer, ne marche pas, ne s’ouvre pas, mettre à jour

**Le plugin n’apparaît pas dans le menu.** Vérifiez qu’il n’y a pas un dossier dans l’autre et redémarrez KOReader. L’étape 3 de [Installer](instalar) montre le bon et le mauvais emplacement.

**La configuration rapide n’est pas apparue.** Elle attend que les autres fenêtres se ferment. Si elle ne vient toujours pas, ouvrez **Réglages et aide › Configuration rapide**.

**La mise à jour a échoué.** Rien n’a changé : vous gardez la version que vous aviez. Vérifiez le Wi-Fi et l’espace libre, puis réessayez. Vous pouvez aussi [l’installer à la main](instalar).

## Mes surlignages

~ disparus, perdus, supprimé, sans étiquette, gris

**Mes surlignages ont disparu.** Si c’est dans un seul livre, il a peut-être été renommé ou déplacé. KOReader cherche les surlignages dans le dossier **.sdr**, à côté du livre : rendez-lui son ancien nom, et ils reviennent.

**J’ai supprimé un surlignage par erreur.** Touchez **annuler** dans le message en bas de la page. S’il n’est plus là, seule une [copie](seguranca) fait revenir le surlignage.

**Si je retire le plugin, est-ce que je perds quelque chose ?** Non. Les surlignages et les notes sont ceux de KOReader et restent dans le livre.

**Mes anciens surlignages n’ont pas d’étiquette.** Le livre est en **Legacy**, pour ne rien changer sans votre accord. Choisissez un preset dans **Preset de ce livre**.

**J’ai changé une étiquette et elle a changé dans d’autres livres.** C’est normal : les livres avec le même preset suivent. Pour en avoir un seulement pour ce livre, utilisez **Preset de ce livre › Enregistrer comme mon preset**.

**J’ai marqué un passage et je ne vois rien dans le texte.** Le masque de la catégorie est peut-être **Aucun**. Choisissez-en un autre dans **Masques et symboles**.

**Puis-je avoir plus de quatre catégories ?** Non. KOReader enregistre quatre styles de surlignage, et chaque catégorie en utilise un.

## Apparence

~ symbole, marge, couleur, ombre, carré, langue

**Mon appareil n’a pas de couleur. Ça marche ?** Oui. Les couleurs deviennent grises, et les masques distinguent les catégories. Pour reconnaître aussi les étiquettes, activez les [symboles de couleur](cores).

**Le symbole de marge n’apparaît pas.** Vérifiez que **Afficher les symboles dans la marge** est activé dans **Masques et symboles**. Voyez ensuite si la catégorie a un symbole : certaines n’en ont pas.

**Le symbole est trop petit.** Choisissez **Élargir la marge** dans **Marge du livre › Pour les symboles**.

**La marge du livre s’est élargie.** C’était pour faire tenir un symbole ou un sticker. La page [Marge du livre](margem) montre comment en décider et comment revenir en arrière.

**Il reste une ombre à l’écran.** Vérifiez que **Quand vous surlignez › Nettoyer l’écran en fermant panneau et stickers** est activé.

**L’écran clignote quand je ferme le panneau.** C’est cette même option, qui efface l’ombre. Vous pouvez la désactiver.

**Les émojis s’affichent en petits carrés.** Il manque la police. Voir [Notes et émojis](notas).

**Comment changer la langue ?** Dans **Réglages et aide › Langue du plugin**. En automatique, elle suit celle de KOReader.

## Stickers et listes

~ sticker disparu, le pack n’apparaît pas, zip

**Mon sticker a disparu.** Son pack a peut-être quitté le dossier ou changé de nom. Rendez-lui son ancien nom, et il revient.

**J’ai copié un pack et il n’apparaît pas.** Vérifiez qu’il est dans **koreader/konnotation/figurinhas/** et que les images sont directement dans le dossier du pack, sans autre dossier au milieu. Voyez aussi s’il est activé dans **Stickers**, dans le menu du plugin.

**Les étiquettes n’apparaissent pas dans ZenOS ou Annotations Viewer.** Redémarrez KOReader et voyez [ce qu’il faut vérifier](listas).

**Est-ce que ça marche avec un autre plugin que j’utilise ?** Voir la page [Plugins testés](compativel), avec les versions. Si le vôtre n’y est pas, il n’a simplement pas encore été testé.

## Vie privée

~ internet, données, compte, privé

**Le plugin envoie-t-il quelque chose sur internet ?** Non. Il ne se connecte que lorsque vous touchez **Chercher une mise à jour**. Dans les créateurs de presets et de stickers, tout se passe dans votre navigateur.

## Vous n’avez pas trouvé votre réponse ?

~ aide, contact, bug, erreur, signaler

[Ouvrez une issue](https://github.com/dd-bug/konnotation.koplugin/issues), en anglais ou en portugais. Pour une réponse plus rapide, dites-moi :

1. Quel appareil vous utilisez, par exemple une Kindle ou une Kobo.
2. La version du plugin, affichée dans **Réglages et aide**.
3. Ce que vous avez touché, et ce que vous attendiez.
4. Une photo de l’écran, si possible. Vérifiez que rien de personnel n’y apparaît.
