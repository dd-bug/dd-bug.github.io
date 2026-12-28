# Presets

Un preset est une façon de lire : des catégories, des étiquettes, des masques et des symboles qui vont ensemble. Chaque livre peut avoir le sien.

Vous ne savez pas lequel choisir ? Prenez **KS special** pour les histoires et **How to Mark a Book inspired** pour étudier. En changer plus tard ne supprime rien.

## KS special

~ fiction, roman, romance, sentiment, émotion

Pour lire avec le cœur. C’est celui qui est déjà coché dans la configuration rapide.

| Catégorie | Pour marquer | Quelques étiquettes |
|---|---|---|
| **ressenti** | Ce que le livre vous a fait ressentir | j’adore, haha, mignon, le choc |
| **phrase** | Les phrases à garder pour la façon dont elles sont écrites | favorite, futée, charmante |
| **intrigue** | Les moments qui font avancer l’histoire | mystère, romance, tournant |
| **à revoir** | Ce que vous voulez reprendre une fois la lecture posée | relire, chercher, théorie |

![Catégories et étiquettes de KS special](categorias-e-rotulos)

## Notice and Note inspired

~ fiction, analyse, école, personnages, club de lecture

Pour être attentif à l’histoire. Il s’inspire de la méthode de Kylene Beers et Robert Probst, et n’est pas officiel.

| Catégorie | Pour marquer | Quelques étiquettes |
|---|---|---|
| **signal** | Les six signaux de la méthode | contraste, souvenir, question |
| **personnage** | Qui sont vraiment ces personnes | désir, secret, évolution |
| **conflit** | Ce qui se met en travers du chemin | découverte, tournant, dilemme |
| **thème** | Ce que le livre dit sous l’histoire | message, symbole, et si ? |

## How to Mark a Book inspired

~ étudier, essai, université, travail

Pour étudier et pour les livres d’idées. Il s’inspire de Mortimer Adler, et n’est pas officiel.

| Catégorie | Pour marquer | Quelques étiquettes |
|---|---|---|
| **idée** | Le raisonnement de l’auteur, pas à pas | l’idée clé, preuve, exemple |
| **terme** | Les mots qui ouvrent le livre | clé, définition, concept |
| **dialogue** | Votre réponse à l’auteur | d’accord, vraiment ?, à vérifier |
| **essentiel** | Le meilleur du livre, en peu de marques | résumé, thèse, pour moi |

## Vanilla+

~ simple, par défaut, original, couleurs de koreader

Pour juste marquer. Les catégories sont les styles de KOReader (Surlignage, Souligné, Barré et Inversé), et les étiquettes sont les couleurs. C’est aussi le point de départ pour créer le vôtre.

## Choisir le preset du livre

~ changer de preset, preset par défaut, nouveaux livres

@ Menu du plugin › Preset de ce livre

Avec le livre ouvert, ouvrez **Preset de ce livre** et touchez le nom du preset. Seul ce livre est concerné.

Pour changer celui des nouveaux livres, touchez **Preset par défaut (pour les nouveaux livres)**, sur le même écran.

Le livre a déjà des surlignages ? Le plugin demande comment les emmener :

- **Changer simplement (automatique) :** chaque surlignage passe à la catégorie et à l’étiquette qui occupent la même position dans le nouveau preset.
- **Ajuster par groupes** ou **Ajuster un par un :** vous choisissez, et vous pouvez annuler dans **Réorganiser les surlignages**.

L’une des options indique **recommandé**. Si vous ne voulez pas y réfléchir, prenez celle-là.

![Le menu Preset de ce livre](menu-preset)

## Changer les noms et les textes

~ renommer, modifier une étiquette, changer une catégorie, désactiver une couleur

@ Menu du plugin › Catégories et étiquettes

Ouvrez **Catégories et étiquettes** et touchez ce que vous voulez changer. Appuyez longuement sur une couleur pour la désactiver ou l’activer dans cette catégorie seulement.

> Ce changement touche le **preset**, et tous les livres qui l’utilisent suivent, y compris les anciens surlignages. Vous en voulez un seulement pour ce livre ? Touchez d’abord **Enregistrer comme mon preset**.

## Créer le vôtre

~ nouveau preset, personnaliser, partager, importer, json

@ Menu du plugin › Preset de ce livre › Enregistrer comme mon preset

- **Sur l’appareil :** dans **Preset de ce livre**, touchez **Enregistrer comme mon preset** et donnez-lui un nom. Modifiez ensuite la copie comme vous voulez.
- **Dans le navigateur :** le [créateur de presets](https://dd-bug.github.io/#/presets) montre le panneau pendant que vous écrivez. Copiez le fichier **.json** dans **koreader/konnotation/presets/**, ou choisissez **Utiliser un de mes fichiers…** dans le même menu.
- **À partir d’un exemple :** il y en a [cinq tout prêts](https://github.com/dd-bug/konnotation.koplugin/tree/main/docs/presets-de-exemplo), comme club de lecture et apprendre une langue.

> Il y a quatre catégories au maximum, car KOReader a quatre styles de surlignage. Chacune peut avoir jusqu’à dix étiquettes, une par couleur.

## Revenir à l’original

~ annuler, restaurer, preset abîmé, réinitialiser

@ Menu du plugin › Preset de ce livre › Revenir à l’original

Vous l’avez modifié et le résultat ne vous plaît pas ? Ouvrez **Preset de ce livre** et touchez **Revenir à l’original**. L’option n’apparaît que si le preset a été modifié.

! Cela annule **toutes** vos modifications de ce preset, pas seulement la dernière. Si certaines vous plaisent, touchez d’abord **Enregistrer comme mon preset**.

Vos surlignages restent dans le livre.

## Les livres marqués avant le plugin

~ legacy, ancien livre, anciens surlignages, sans étiquette

Ils s’ouvrent en **Legacy** : les surlignages restent comme ils étaient. Un message, une fois par livre, vous mène à la liste des presets.

Quand vous voudrez des catégories et des étiquettes, choisissez un preset dans **Preset de ce livre**. Pour revenir, choisissez à nouveau **Legacy**.
