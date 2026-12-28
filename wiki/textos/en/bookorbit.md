# BookOrbit

[BookOrbit](https://github.com/bookorbit/bookorbit) is a library you host yourself. Its plugin takes your highlights and notes from one device to another.

## What syncs

KOnnotation Suite uses KOReader’s own highlights, so they sync like any other. Emojis are part of the note and go along.

Sticker images don’t. Instead, the note carries a short line with the sticker’s name, and the plugin turns that line back into a sticker.

## What you find when you’re back

| What happened | What you see |
|---|---|
| You removed the plugin, kept reading and installed it again | Every sticker in its exact place. New highlights get a category and a label |
| You deleted the book and BookOrbit brought it back | Stickers in place, each highlight in its color, and that book’s preset |
| You opened the book on another device | Stickers appear in the margin, next to the passage. Move them wherever you like |

## Before removing the plugin

~ uninstall, change device, sync

! Keep the **koreader/konnotation/** folder. It holds the exact place of each sticker, which BookOrbit doesn’t carry.

Without the plugin, the sticker line shows as text in the note. Leave it there: if you delete it, the sticker goes too.

## Good to know

- Stickers from your own packs need the pack on the other device, with the same name. Copy its folder too.
- BookOrbit doesn’t know brown and returns yellow. The plugin turns it back to brown. To really change brown to yellow, do it on the device, not on the website.

> Tested with the code of BookOrbit’s plugin, not yet with a real server. Found something different? [Tell me here](https://github.com/dd-bug/konnotation.koplugin/issues).
