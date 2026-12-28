# Presets

A preset is a way of reading: categories, labels, masks and symbols that go together. Each book can have its own.

Not sure which one to use? Go with **KS special** for stories and **How to Mark a Book inspired** for studying. Switching later deletes nothing.

## KS special

~ fiction, novel, romance, feelings, emotion

For reading from the heart. It’s the one already selected in the quick setup.

| Category | To mark | Some labels |
|---|---|---|
| **felt** | What the book made you feel | loved it, lol, so cute, shook |
| **line** | Sentences worth keeping for how they are written | favorite, witty, charming |
| **plot** | The moments that move the story | mystery, romance, twist |
| **revisit** | What you want to go back to when you stop reading | reread, look up, theory |

![Categories and labels in KS special](categorias-e-rotulos)

## Notice and Note inspired

~ fiction, analysis, school, characters, book club

For paying attention to the story. It’s inspired by the method of Kylene Beers and Robert Probst, and it isn’t official.

| Category | To mark | Some labels |
|---|---|---|
| **signpost** | The method’s six signposts | contrast, memory, question |
| **character** | Who these people really are | desire, secret, growth |
| **conflict** | What stands in the way | discovery, twist, dilemma |
| **theme** | What the book says beneath the story | message, symbol, what if? |

## How to Mark a Book inspired

~ study, nonfiction, college, work

For studying and for books of ideas. It’s inspired by Mortimer Adler, and it isn’t official.

| Category | To mark | Some labels |
|---|---|---|
| **idea** | The author’s reasoning, step by step | main point, evidence, example |
| **term** | The words that open up the book | key term, definition, concept |
| **dialogue** | Your answer to the author | agree, really?, check |
| **essential** | The best of the book, in a few marks | summary, thesis, for me |

## Vanilla+

~ simple, default, original, koreader colors

For just marking. The categories are KOReader’s styles (Highlight, Underline, Strikeout and Invert), and the labels are the colors. It’s also the starting point for making your own.

## Choose the book’s preset

~ switch preset, change preset, default preset, new books

@ Plugin menu › Preset for this book

With the book open, open **Preset for this book** and tap the name of the preset. It only affects this book.

To change what new books use, tap **Default preset (for new books)**, on the same screen.

Does the book already have highlights? The plugin asks how to bring them along:

- **Just switch (automatic):** each highlight goes to the category and label in the same position in the new preset.
- **Adjust in groups** or **Adjust one by one:** you choose, and you can undo it in **Reorganize highlights**.

One of the options says **recommended**. If you’d rather not think about it, go with that one.

![The Preset for this book menu](menu-preset)

## Change names and texts

~ rename, edit label, change category, turn off color

@ Plugin menu › Categories and labels

Open **Categories and labels** and tap whatever you want to change. Hold a color to turn it off or on in that category only.

> This changes the **preset**, and every book that uses it follows, including older highlights. Want one just for this book? Tap **Save as my preset** first.

## Make your own

~ new preset, customize, share, import, json

@ Plugin menu › Preset for this book › Save as my preset

- **On the device:** in **Preset for this book**, tap **Save as my preset** and give it a name. Then change the copy as much as you like.
- **In the browser:** the [preset maker](https://dd-bug.github.io/#/presets) shows the panel as you type. Copy the **.json** file to **koreader/konnotation/presets/**, or choose **Use a file of mine…** in the same menu.
- **From an example:** there are [five ready to use](https://github.com/dd-bug/konnotation.koplugin/tree/main/docs/presets-de-exemplo), such as book club and language learner.

> There are up to four categories because KOReader has four highlight styles. Each one can have up to ten labels, one per color.

## Back to the original

~ undo, restore, messed up the preset, reset

@ Plugin menu › Preset for this book › Back to the original

Changed it and don’t like it? Open **Preset for this book** and tap **Back to the original**. The item only shows when the preset was changed.

! This undoes **all** your changes to that preset, not just the last one. If you like some of them, tap **Save as my preset** first.

Your highlights stay in the book.

## Books marked before the plugin

~ legacy, old book, old highlights, no label

They open as **Legacy**: the highlights stay as they were. A notice, once per book, takes you to the list of presets.

Whenever you want categories and labels, choose a preset in **Preset for this book**. To go back, choose **Legacy** again.
