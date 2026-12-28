# Plugins testés

KOnnotation Suite fonctionne seul et cohabite avec d’autres plugins. Voici ceux déjà testés avec lui, avec la version de chacun.

> Votre plugin n’est pas dans la liste ? Cela veut seulement dire qu’il n’a pas encore été testé, pas qu’il pose problème.

## Ceux qui travaillent ensemble

~ version, compatible, compatibilité, fonctionne avec, koreader, zen

KOnnotation Suite s’intègre à ceux-ci. Touchez **Comment ça marche** pour voir les détails.

| Avec | Version testée | Ce qui se passe |
|---|---|---|
| **[KOReader](https://github.com/koreader/koreader)** | 2026.07 | Tout ce qui est dans ce wiki |
| **[ZenOS](https://github.com/xZenLabs/zen-os)** | 4.4.2 | Utilise les icônes, la barre de sélection et la liste d’annotations de Zen. [Comment ça marche](listas) |
| **[Annotations Viewer](https://github.com/xblain/annotationsviewer.koplugin)** | 0.6 | Montre la catégorie, l’étiquette, le masque et le sticker, et cherche par étiquette. [Comment ça marche](listas) |
| **[FloatDict](https://github.com/imanubdesigner/FloatDict.koplugin)** | 6.4.1 | Ses boutons Highlight et Save fonctionnent avec le panneau et les mots gardés. [Comment ça marche](floatdict) |
| **[BookOrbit](https://github.com/bookorbit/bookorbit)** | décembre 2026 | Les stickers reviennent après la synchronisation. Testé avec le code de son plugin, pas encore avec un vrai serveur. [Comment ça marche](bookorbit) |
| **[Pencil](https://github.com/mysticknits/pencil.koplugin)** | 14 décembre 2026 | Le passage surligné au stylet reçoit la bonne catégorie et la bonne étiquette. La gomme supprime le surlignage avec son sticker |
| **[Ink Away](https://github.com/EmirErtorer/ink-away.koplugin)** | 4.8.0 | Le passage surligné au stylet reçoit la bonne catégorie et la bonne étiquette. La note manuscrite est sur la fiche, dans **Plus › Handwritten note** |
| **[Tomedown](https://github.com/imanubdesigner/tomedown.koplugin)** | 3.5.0-beta.3 | Le fichier exporté contient la catégorie, l’étiquette, la note et le sticker. Pour que le nom y soit, laissez activée l’option de couleur de Tomedown |
| **[Aleph](https://github.com/lara-2-ko/aleph.koplugin)** | 1.5.18 | Son bouton Highlight ouvre le panneau, et ses pastilles de couleur surlignent aussitôt |
| **[Appearance](https://github.com/Euphoriyy/appearance.koplugin)** | 1.10.0 | Les couleurs sont les mêmes dans les deux, même quand vous les changez dans l’un |
| **[Seekquel](https://github.com/sabristratos/seekquel-koreader-plugin)** | 25 décembre 2026 | Le nom de l’étiquette est envoyé. La catégorie ne l’est pas encore, et le sticker apparaît sous forme de texte. Testé sans compte connecté |

## Ceux qui cohabitent sans conflit

~ conflit, problème avec un plugin, côte à côte

Ceux-ci font autre chose, et aucun n’a gêné l’autre :

| Plugin | Version testée |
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

## Comment le test s’est passé

~ émulateur, kindle, testé, date

Les tests datent de décembre 2026, avec la version 0.11.0 de KOnnotation Suite, dans l’émulateur de KOReader. Pencil et Ink Away ont été testés sans vrai stylet.

Le test marque un passage, choisit une catégorie et une étiquette, écrit une note, pose un sticker, change la taille du texte, va à la bibliothèque et rouvre le livre. Il couvre ce que fait KOnnotation Suite, pas toutes les fonctions des autres plugins.

Les plugins de la deuxième liste l’ont passé un par un. Ensuite, ils ont été activés ensemble, par groupes.

## Si votre version est différente

~ nouvelle version, mis à jour, étiquettes disparues, autre version

@ Menu du plugin › Réglages et aide › Vérifier Annotations Viewer et Zen

Cela continue presque toujours de fonctionner. Si un plugin change trop, seule la partie qui dépend de lui se désactive. Vos surlignages et vos notes ne sont pas touchés.

- **ZenOS :** les étiquettes quittent la liste de Zen, et le reste continue.
- **Annotations Viewer :** un message signale que la version est nouvelle. Vous pouvez attendre une mise à jour, ou toucher **Activer quand même** et redémarrer KOReader.
- **FloatDict :** l’intégration se met en pause, avec un message. Voir [FloatDict](floatdict).

Pour voir ce qui est activé, ouvrez **Réglages et aide** et touchez **Vérifier Annotations Viewer et Zen**.

## Quelque chose ne va pas ensemble ?

~ désactiver un plugin, quel plugin, signaler, bug

Pour trouver d’où cela vient, étape par étape :

1. Redémarrez KOReader.
2. Dans le gestionnaire de plugins de KOReader, désactivez l’autre plugin et redémarrez. Le problème a disparu ? C’est la combinaison des deux.
3. Réactivez-le et [dites-moi ici](https://github.com/dd-bug/konnotation.koplugin/issues) les noms et les versions des deux plugins, en anglais ou en portugais.

> Désactiver un plugin ne supprime pas vos surlignages. Vous en utilisez un qui n’est pas dans la liste, et tout va bien ? Dites-le aussi : il peut entrer ici.
