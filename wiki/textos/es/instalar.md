# Instalar

Son unos minutos: descargar, copiar una carpeta y reiniciar KOReader. Necesitas tener KOReader ya instalado en tu dispositivo.

## 1. Descarga el plugin

~ zip, versión, bajar

Abre la [versión más reciente](https://github.com/dd-bug/konnotation.koplugin/releases/latest) y descarga el archivo **konnotation.koplugin.zip**.

> Descárgalo desde ese enlace, no con el botón verde **Code** de GitHub. Ese archivo trae otra carpeta, y KOReader no la encuentra.

## 2. Copia la carpeta

~ kindle, kobo, pocketbook, android, carpeta oculta, cable usb

Descomprime el archivo en el ordenador. Conecta el dispositivo con el cable y copia la carpeta **konnotation.koplugin** entera en la carpeta **plugins** de KOReader:

| Dispositivo | Dónde copiarla |
|---|---|
| **Kindle** | koreader/plugins/ |
| **Kobo** | .adds/koreader/plugins/ |
| **PocketBook** | applications/koreader/plugins/ |
| **Android** | koreader/plugins/ |

> En Kobo, la carpeta **.adds** está oculta. En Windows, activa **Ver › Elementos ocultos**. En Mac, pulsa **Comando + Mayúsculas + punto**.

## 3. Compruébalo antes de quitar el cable

~ no aparece, carpeta dentro de carpeta, duplicada

Abre la carpeta que copiaste. Está bien si ves enseguida los archivos **main.lua** y **_meta.lua**:

- **Bien:** koreader/plugins/konnotation.koplugin/main.lua
- **Mal:** koreader/plugins/konnotation.koplugin/konnotation.koplugin/main.lua

¿Hay una carpeta dentro de la otra? Algunos programas lo hacen al descomprimir. Copia solo la de dentro.

## 4. Reinicia KOReader

Reinicia, y la [configuración rápida](primeira-vez) aparece enseguida, en tu biblioteca o en el libro abierto.

> Ha funcionado si, con un libro abierto, la pestaña del marcador aparece en el menú de KOReader. ¿No está? Vuelve al paso 3.

## Actualizar

~ versión nueva, actualización, update

@ Menú del plugin › Ajustes y ayuda › Buscar actualización

Activa el Wi-Fi, abre **Ajustes y ayuda** y toca **Buscar actualización**. Si hay una versión nueva, ves qué ha cambiado y eliges si quieres instalarla. Después, reinicia KOReader.

Tus presets, destacados y ajustes se quedan como están. Si la actualización se corta a medias, sigues con la versión que tenías.

> No hace falta borrar nada antes de actualizar.

![El menú Ajustes y ayuda](menu-ajuda)

## Quitar

~ desinstalar, borrar el plugin, eliminar

! Borra solo la carpeta del **plugin**. La carpeta **koreader/konnotation/** se llama parecido, pero guarda tus presets, tus paquetes y el lugar de los stickers.

Borra la carpeta **konnotation.koplugin**, dentro de **koreader/plugins/**, y reinicia KOReader.

- **Lo que sigue en el libro:** los destacados y las notas, que son del propio KOReader.
- **Lo que deja de verse:** las máscaras, las etiquetas y las imágenes de los stickers.
- **Si vuelves algún día:** con la carpeta **koreader/konnotation/** en su sitio, todo regresa.

¿Solo quieres empezar de cero, sin quitarlo? Mira [Cámbialo a tu gusto](seguranca).
