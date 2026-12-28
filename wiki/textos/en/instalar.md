# Install

It takes a few minutes: download, copy a folder and restart KOReader. You need KOReader already installed on your device.

## 1. Download the plugin

~ zip, version, get

Open the [latest version](https://github.com/dd-bug/konnotation.koplugin/releases/latest) and download the file **konnotation.koplugin.zip**.

> Download it from that link, not from the green **Code** button on GitHub. That file has a different folder, and KOReader won’t find it.

## 2. Copy the folder

~ kindle, kobo, pocketbook, android, hidden folder, usb cable

Unzip the file on your computer. Connect your device with the cable and copy the whole **konnotation.koplugin** folder into KOReader’s **plugins** folder:

| Device | Where to copy it |
|---|---|
| **Kindle** | koreader/plugins/ |
| **Kobo** | .adds/koreader/plugins/ |
| **PocketBook** | applications/koreader/plugins/ |
| **Android** | koreader/plugins/ |

> On Kobo, the **.adds** folder is hidden. On Windows, turn on **View › Hidden items**. On a Mac, press **Command + Shift + period**.

## 3. Check it before unplugging the cable

~ not showing, folder inside folder, duplicate

Open the folder you copied. It’s right if you see the files **main.lua** and **_meta.lua** straight away:

- **Right:** koreader/plugins/konnotation.koplugin/main.lua
- **Wrong:** koreader/plugins/konnotation.koplugin/konnotation.koplugin/main.lua

Is there one folder inside the other? Some programs do that when unzipping. Copy only the inner one.

## 4. Restart KOReader

Restart, and the [quick setup](primeira-vez) appears right after, in your library or in the open book.

> It worked if, with a book open, the highlighter tab shows in the KOReader menu. Not there? Go back to step 3.

## Update

~ new version, upgrade

@ Plugin menu › Setup and help › Check for update

Turn on the Wi-Fi, open **Setup and help** and tap **Check for update**. If there is a new version, you see what changed and choose whether to install it. Then restart KOReader.

Your presets, highlights and settings stay as they are. If the update fails halfway, you keep the version you had.

> You don’t need to delete anything before updating.

![The Setup and help menu](menu-ajuda)

## Remove

~ uninstall, delete the plugin

! Delete only the **plugin** folder. The **koreader/konnotation/** folder has a similar name, but it holds your presets, your packs and where each sticker goes.

Delete the **konnotation.koplugin** folder, inside **koreader/plugins/**, and restart KOReader.

- **What stays in the book:** the highlights and the notes, which belong to KOReader itself.
- **What no longer shows:** the masks, the labels and the sticker images.
- **If you come back one day:** with the **koreader/konnotation/** folder still there, everything returns.

Just want a fresh start, without removing it? See [Change it freely](seguranca).
