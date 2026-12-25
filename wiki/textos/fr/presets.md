# Presets

Un preset est une façon de lire : des catégories, des étiquettes, des masques et des symboles qui vont ensemble. Chaque livre peut avoir le sien.

## Les quatre fournis avec le plugin

| Preset | Pour |
|---|---|
| **KS special** | Lire avec le cœur |
| **Notice and Note inspired** | Être attentif à l’histoire |
| **How to Mark a Book inspired** | Étudier |
| **Vanilla+** | Juste marquer, avec les noms de KOReader |

Les deux du milieu s’inspirent de méthodes de lecture. Ils ne sont pas officiels.

## Choisir le preset du livre

Dans le menu du plugin, ouvrez **Preset de ce livre**. Pour changer celui des nouveaux livres, choisissez **Preset par défaut**.

> Le livre avait déjà des surlignages ? Le plugin demande comment les adapter au nouveau preset. Vous pouvez annuler.

![Le menu Preset de ce livre](menu-preset)

## Changer les noms et les textes

Ouvrez **Catégories et étiquettes** et touchez ce que vous voulez changer. Appuyez longuement sur une couleur pour la désactiver ou l’activer dans cette catégorie seulement.

Les étiquettes ne sont pas écrites dans le livre. Changez un nom dans le preset, et tous les livres suivent.

![Catégories et étiquettes de KS special](categorias-e-rotulos)

## Créer le vôtre

- **Sur l’appareil :** modifiez un preset et touchez **Enregistrer comme mon preset**.
- **Dans le navigateur :** le [créateur de presets](https://dd-bug.github.io/) montre le panneau pendant que vous écrivez (en anglais et en portugais). Copiez le fichier **.json** dans **koreader/konnotation/presets/**.
- **À partir d’un exemple :** il y en a [cinq tout prêts](https://github.com/dd-bug/konnotation.koplugin/tree/main/docs/presets-de-exemplo), comme club de lecture et apprendre une langue.

> Il y a quatre catégories au maximum, car KOReader a quatre styles de surlignage. Chacune peut avoir jusqu’à dix étiquettes, une par couleur.

## Les livres marqués avant le plugin

Ils s’ouvrent en **Legacy** : les surlignages restent comme ils étaient. Quand vous voudrez des catégories et des étiquettes, choisissez un preset. Pour revenir, choisissez à nouveau **Legacy**.
