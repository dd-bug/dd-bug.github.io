# Tested plugins

KOnnotation Suite works on its own and gets along with other plugins. Here are the ones already tested with it, with the version of each.

> Your plugin isn’t on the list? That only means it hasn’t been tested yet, not that it causes problems.

## The ones that work together

~ version, compatible, compatibility, works with, koreader, zen

KOnnotation Suite fits into these. Tap **How it works** to see the details.

| With | Version tested | What happens |
|---|---|---|
| **[KOReader](https://github.com/koreader/koreader)** | 2026.07 | Everything in this wiki |
| **[ZenOS](https://github.com/xZenLabs/zen-os)** | 4.4.2 | Uses Zen’s icons, selection bar and annotation list. [How it works](listas) |
| **[Annotations Viewer](https://github.com/xblain/annotationsviewer.koplugin)** | 0.6 | Shows category, label, mask and sticker, and searches by label. [How it works](listas) |
| **[FloatDict](https://github.com/imanubdesigner/FloatDict.koplugin)** | 6.4.1 | Its Highlight and Save buttons work with the panel and the saved words. [How it works](floatdict) |
| **[BookOrbit](https://github.com/bookorbit/bookorbit)** | December 2026 | Stickers come back after syncing. Tested with its plugin’s code, not yet with a real server. [How it works](bookorbit) |
| **[Pencil](https://github.com/mysticknits/pencil.koplugin)** | December 14, 2026 | A passage highlighted with the pen gets the right category and label. The eraser deletes the highlight along with its sticker |
| **[Ink Away](https://github.com/EmirErtorer/ink-away.koplugin)** | 4.8.0 | A passage highlighted with the pen gets the right category and label. The handwritten note is on the card, in **More › Handwritten note** |
| **[Tomedown](https://github.com/imanubdesigner/tomedown.koplugin)** | 3.5.0-beta.3 | The exported file includes category, label, note and sticker. For the name to be included, keep Tomedown’s color option on |
| **[Aleph](https://github.com/lara-2-ko/aleph.koplugin)** | 1.5.18 | Its Highlight button opens the panel, and its color dots highlight right away |
| **[Appearance](https://github.com/Euphoriyy/appearance.koplugin)** | 1.10.0 | Colors match in both, even when you change them in one |
| **[Seekquel](https://github.com/sabristratos/seekquel-koreader-plugin)** | December 25, 2026 | The label’s name goes along. The category doesn’t yet, and the sticker shows as text. Tested without a connected account |

## The ones that live side by side

~ conflict, problem with plugin, side by side

These do other things, and neither got in the other’s way:

| Plugin | Version tested |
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

## How the test was done

~ emulator, kindle, tested, date

The tests are from December 2026, with version 0.11.0 of KOnnotation Suite, in the KOReader emulator. Pencil and Ink Away were tested without a real pen.

The test marks a passage, picks a category and a label, writes a note, places a sticker, changes the font size, goes to the library and opens the book again. It covers what KOnnotation Suite does, not every feature of the other plugins.

The plugins in the second list went through it one at a time. Then they were turned on together, in groups.

## If your version is different

~ new version, updated, labels disappeared, other version

@ Plugin menu › Setup and help › Check Annotations Viewer and Zen

It almost always keeps working. If a plugin changes too much, only the part that depends on it turns off. Your highlights and notes are not affected.

- **ZenOS:** the labels leave Zen’s list, and the rest keeps working.
- **Annotations Viewer:** a notice tells you the version is new. You can wait for an update, or tap **Turn on anyway** and restart KOReader.
- **FloatDict:** the integration pauses, with a notice. See [FloatDict](floatdict).

To see what is on, open **Setup and help** and tap **Check Annotations Viewer and Zen**.

## Something doesn’t fit?

~ disable plugin, which plugin, report, bug

To find out where it comes from, one step at a time:

1. Restart KOReader.
2. In KOReader’s plugin manager, turn off the other plugin and restart. Is the problem gone? It’s the two of them together.
3. Turn it back on and [tell me here](https://github.com/dd-bug/konnotation.koplugin/issues) the names and versions of both plugins.

> Turning off a plugin doesn’t delete your highlights. Using one that isn’t on the list, and it works? Tell me too: it can go here.
