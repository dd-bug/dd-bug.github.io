# Plugins probados

KOnnotation Suite funciona solo y convive con otros plugins. Aquí están los que ya se probaron con él, con la versión de cada uno.

> ¿Tu plugin no está en la lista? Solo significa que todavía no se ha probado, no que dé problemas.

## Los que trabajan juntos

~ versión, compatible, compatibilidad, funciona con, koreader, zen

KOnnotation Suite se integra con estos. Toca **Cómo funciona** para ver los detalles.

| Con | Versión probada | Qué pasa |
|---|---|---|
| **[KOReader](https://github.com/koreader/koreader)** | 2026.07 | Todo lo que hay en esta wiki |
| **[ZenOS](https://github.com/xZenLabs/zen-os)** | 4.4.2 | Usa los iconos, la barra de selección y la lista de anotaciones de Zen. [Cómo funciona](listas) |
| **[Annotations Viewer](https://github.com/xblain/annotationsviewer.koplugin)** | 0.6 | Muestra categoría, etiqueta, máscara y sticker, y busca por etiqueta. [Cómo funciona](listas) |
| **[FloatDict](https://github.com/imanubdesigner/FloatDict.koplugin)** | 6.4.1 | Sus botones Highlight y Save trabajan con el panel y con las palabras guardadas. [Cómo funciona](floatdict) |
| **[BookOrbit](https://github.com/bookorbit/bookorbit)** | diciembre de 2026 | Los stickers vuelven después de sincronizar. Probado con el código de su plugin, todavía no con un servidor real. [Cómo funciona](bookorbit) |
| **[Pencil](https://github.com/mysticknits/pencil.koplugin)** | 14 de diciembre de 2026 | El pasaje destacado con el lápiz recibe la categoría y la etiqueta correctas. La goma borra el destacado con su sticker |
| **[Ink Away](https://github.com/EmirErtorer/ink-away.koplugin)** | 4.8.0 | El pasaje destacado con el lápiz recibe la categoría y la etiqueta correctas. La nota a mano queda en la ficha, en **Más › Handwritten note** |
| **[Tomedown](https://github.com/imanubdesigner/tomedown.koplugin)** | 3.5.0-beta.3 | El archivo exportado lleva categoría, etiqueta, nota y sticker. Para que salga el nombre, deja activada la opción de color de Tomedown |
| **[Aleph](https://github.com/lara-2-ko/aleph.koplugin)** | 1.5.18 | Su botón Highlight abre el panel, y sus puntos de color destacan al instante |
| **[Appearance](https://github.com/Euphoriyy/appearance.koplugin)** | 1.10.0 | Los colores son iguales en los dos, también cuando los cambias en uno |
| **[Seekquel](https://github.com/sabristratos/seekquel-koreader-plugin)** | 25 de diciembre de 2026 | El nombre de la etiqueta va incluido. La categoría todavía no, y el sticker aparece como texto. Probado sin una cuenta conectada |

## Los que conviven sin conflicto

~ conflicto, problema con plugin, lado a lado

Estos hacen otras cosas, y ninguno estorbó al otro:

| Plugin | Versión probada |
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

## Cómo fue la prueba

~ emulador, kindle, probado, fecha

Las pruebas son de diciembre de 2026, con la versión 0.11.0 de KOnnotation Suite, en el emulador de KOReader. Pencil e Ink Away se probaron sin un lápiz real.

La prueba marca un pasaje, elige categoría y etiqueta, escribe una nota, pone un sticker, cambia el tamaño de letra, va a la biblioteca y abre el libro otra vez. Cubre lo que hace KOnnotation Suite, no todas las funciones de los otros plugins.

Los plugins de la segunda lista la pasaron uno por uno. Después se activaron juntos, en grupos.

## Si tu versión es otra

~ versión nueva, actualicé, desaparecieron las etiquetas, versión distinta

@ Menú del plugin › Ajustes y ayuda › Comprobar Annotations Viewer y Zen

Casi siempre sigue funcionando. Si un plugin cambia demasiado, solo se desactiva la parte que depende de él. Tus destacados y notas no se ven afectados.

- **ZenOS:** las etiquetas salen de la lista de Zen, y el resto sigue.
- **Annotations Viewer:** un aviso te dice que la versión es nueva. Puedes esperar una actualización, o tocar **Activar de todos modos** y reiniciar KOReader.
- **FloatDict:** la integración se pone en pausa, con un aviso. Mira [FloatDict](floatdict).

Para ver qué está activado, abre **Ajustes y ayuda** y toca **Comprobar Annotations Viewer y Zen**.

## ¿Algo no encaja?

~ desactivar plugin, qué plugin es, informar, error

Para saber de dónde viene, paso a paso:

1. Reinicia KOReader.
2. En el gestor de plugins de KOReader, desactiva el otro plugin y reinicia. ¿Desapareció el problema? Es la combinación de los dos.
3. Actívalo otra vez y [cuéntame aquí](https://github.com/dd-bug/konnotation.koplugin/issues) los nombres y las versiones de los dos plugins, en inglés o portugués.

> Desactivar un plugin no borra tus destacados. ¿Usas uno que no está en la lista y va bien? Cuéntamelo también: puede entrar aquí.
