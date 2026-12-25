# BookOrbit

[BookOrbit](https://github.com/bookorbit/bookorbit) es una biblioteca que alojas por tu cuenta. Su plugin lleva tus destacados y notas de un dispositivo a otro.

## Qué se sincroniza

Los destacados de KOnnotation Suite son los del propio KOReader, así que viajan como cualquier otro. Los emojis forman parte de la nota y van con ella.

Las imágenes de los stickers no viajan. En su lugar, la nota lleva una línea corta con el nombre del sticker, y el plugin vuelve a convertirla en sticker.

## Qué encuentras al volver

| Qué pasó | Qué ves |
|---|---|
| Quitaste el plugin, seguiste leyendo y lo instalaste de nuevo | Cada sticker en su lugar exacto. Los destacados nuevos reciben categoría y etiqueta |
| Borraste el libro y BookOrbit lo recuperó | Los stickers en su lugar, cada destacado con su color y el preset de ese libro |
| Abriste el libro en otro dispositivo | Los stickers aparecen en el margen, junto al pasaje. Llévalos donde quieras |

## Conviene saber

- Sin el plugin, la línea del sticker se ve como texto en la nota. Déjala ahí: si la borras, el sticker se va con ella.
- El lugar exacto de los stickers está en la carpeta **koreader/konnotation/**. Consérvala si quitas el plugin.
- Los stickers de tus paquetes necesitan el paquete en el otro dispositivo.
- BookOrbit no conoce el marrón y devuelve amarillo. El plugin lo vuelve a poner marrón. Para cambiar de verdad un marrón por amarillo, hazlo en el dispositivo, no en la web.

> Probado con el código del plugin de BookOrbit, todavía no con un servidor real. ¿Encontraste algo distinto? [Cuéntalo aquí](https://github.com/dd-bug/konnotation.koplugin/issues) (en inglés o portugués).
