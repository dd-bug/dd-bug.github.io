# Preguntas y problemas

Aquí están las respuestas cortas. Busca lo que ves en la pantalla.

> Antes de nada, reinicia KOReader. Arregla más cosas de las que parece, y no borra nada.

## Cambié algo y no sé qué fue

~ raro, distinto, estropeado, lo desconfiguré, volver a lo normal

Pasa. Guíate por lo que se ve distinto:

| Qué ves | Dónde mirar |
|---|---|
| Los destacados tienen otro aspecto | **Preset de este libro**: comprueba que sea el preset que usas |
| Los colores son otros | **Colores y accesibilidad › Temas de colores** |
| Hay símbolos nuevos en el margen | **Colores y accesibilidad › Símbolos de color** |
| Los símbolos desaparecieron | **Máscaras y símbolos › Mostrar símbolos en el margen** |
| El texto es más estrecho | **Margen del libro › Volver al margen original** |
| Los pasajes se marcan solos | **Al destacar › Al seleccionar texto** |
| El plugin está en otro idioma | **Ajustes y ayuda**, el último grupo del menú. El idioma es la tercera opción |

Nada de esto borra destacados. [Cámbialo a tu gusto](seguranca) muestra cómo volver atrás en cada caso.

## Instalación

~ instalar, no funciona, no se abre, actualizar

**El plugin no aparece en el menú.** Comprueba que no haya una carpeta dentro de la otra, y reinicia KOReader. El paso 3 de [Instalar](instalar) muestra lo que está bien y lo que está mal.

**La configuración rápida no apareció.** Espera a que se cierren otras ventanas. Si aun así no aparece, abre **Ajustes y ayuda › Configuración rápida**.

**La actualización no funcionó.** No ha cambiado nada: sigues con la versión que tenías. Mira el Wi-Fi y el espacio libre, e inténtalo otra vez. También puedes [instalarla a mano](instalar).

## Mis destacados

~ desaparecieron, perdí, borrado, sin etiqueta, gris

**Mis destacados desaparecieron.** Si es solo en un libro, quizá cambió de nombre o de lugar. KOReader busca los destacados en la carpeta **.sdr**, junto al libro: devuélvele el nombre antiguo y regresan.

**Borré un destacado sin querer.** Toca **deshacer** en el aviso al pie de la página. Si ya desapareció, solo una [copia](seguranca) recupera el destacado.

**Si quito el plugin, ¿pierdo algo?** No. Los destacados y las notas son del propio KOReader y siguen en el libro.

**Mis destacados antiguos no tienen etiqueta.** El libro está en **Legacy**, para que nada cambie sin tu permiso. Elige un preset en **Preset de este libro**.

**Cambié una etiqueta y cambió en otros libros.** Es así: los libros con el mismo preset se actualizan juntos. Para tener uno solo de este libro, usa **Preset de este libro › Guardar como mi preset**.

**Marqué algo y no veo nada en el texto.** La máscara de la categoría puede ser **Ninguna**. Elige otra en **Máscaras y símbolos**.

**¿Puedo tener más de cuatro categorías?** No. KOReader guarda cuatro estilos de destacado, y cada categoría usa uno.

## Aspecto

~ símbolo, margen, color, sombra, cuadrado, idioma

**Mi dispositivo no tiene color. ¿Funciona?** Sí. Los colores se ven en grises, y las máscaras distinguen las categorías. Para reconocer también las etiquetas, activa los [símbolos de color](cores).

**El símbolo del margen no aparece.** Comprueba que **Mostrar símbolos en el margen** esté activado en **Máscaras y símbolos**. Después, mira si la categoría tiene símbolo: algunas vienen sin él.

**El símbolo es muy pequeño.** Elige **Ampliar el margen** en **Margen del libro › Para los símbolos**.

**El margen del libro es más ancho.** Fue para que cupiera un símbolo o un sticker. La página [Margen del libro](margem) muestra cómo decidirlo y cómo volver atrás.

**Quedó una sombra en la pantalla.** Comprueba que **Al destacar › Limpiar la pantalla al cerrar panel y stickers** esté activado.

**La pantalla parpadea al cerrar el panel.** Es esa misma opción, que limpia la sombra. Puedes desactivarla.

**Los emojis salen como cuadraditos.** Falta la letra. Mira [Notas y emojis](notas).

**¿Cómo cambio el idioma?** En **Ajustes y ayuda › Idioma del plugin**. En automático, sigue el de KOReader.

## Stickers y listas

~ desapareció el sticker, el paquete no aparece, zip

**Mi sticker desapareció.** Su paquete puede haber salido de la carpeta o haber cambiado de nombre. Devuélvele el nombre antiguo y regresa.

**Copié un paquete y no aparece.** Comprueba que esté en **koreader/konnotation/figurinhas/** y que las imágenes estén directamente en la carpeta del paquete, sin otra carpeta en medio. Mira también si está activado en **Stickers**, en el menú del plugin.

**Las etiquetas no aparecen en ZenOS o Annotations Viewer.** Reinicia KOReader y mira [qué comprobar](listas).

**¿Funciona con otro plugin que uso?** Mira la página [Plugins probados](compativel), con las versiones. Si el tuyo no está, solo es que todavía no se ha probado.

## Privacidad

~ internet, datos, cuenta, privado

**¿El plugin envía algo a internet?** No. Solo se conecta cuando tocas **Buscar actualización**. En los creadores de presets y de stickers, todo ocurre en tu navegador.

## ¿No encontraste tu respuesta?

~ ayuda, contacto, error, fallo, bug

[Abre un issue](https://github.com/dd-bug/konnotation.koplugin/issues), en inglés o portugués. Para recibir una respuesta más rápida, cuéntame:

1. Qué dispositivo usas, por ejemplo un Kindle o un Kobo.
2. La versión del plugin, que aparece en **Ajustes y ayuda**.
3. Qué tocaste y qué esperabas ver.
4. Una foto de la pantalla, si puedes. Mira que no se vea nada personal en ella.
