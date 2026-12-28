# Presets

Un preset es una forma de leer: categorías, etiquetas, máscaras y símbolos que combinan. Cada libro puede tener el suyo.

¿No sabes cuál usar? Quédate con **KS special** para historias y con **How to Mark a Book inspired** para estudiar. Cambiar después no borra nada.

## KS special

~ ficción, novela, romance, sentimiento, emoción

Para leer con el corazón. Es el que ya viene marcado en la configuración rápida.

| Categoría | Para marcar | Algunas etiquetas |
|---|---|---|
| **sentí** | Lo que el libro te hizo sentir | me encantó, jajaja, qué tierno, en shock |
| **frase** | Frases que vale la pena guardar por cómo están escritas | favorita, ingeniosa, adorable |
| **trama** | Los momentos que mueven la historia | misterio, romance, giro |
| **retomar** | Lo que quieres volver a ver cuando dejes de leer | releer, buscar, teoría |

![Categorías y etiquetas de KS special](categorias-e-rotulos)

## Notice and Note inspired

~ ficción, análisis, escuela, personajes, club de lectura

Para prestar atención a la historia. Se inspira en el método de Kylene Beers y Robert Probst, y no es oficial.

| Categoría | Para marcar | Algunas etiquetas |
|---|---|---|
| **señal** | Las seis señales del método | contraste, recuerdo, pregunta |
| **personaje** | Quiénes son de verdad estas personas | deseo, secreto, evolución |
| **conflicto** | Lo que se interpone en el camino | hallazgo, giro, dilema |
| **tema** | Lo que el libro dice por debajo de la historia | mensaje, símbolo, ¿y si…? |

## How to Mark a Book inspired

~ estudiar, no ficción, universidad, trabajo

Para estudiar y para libros de ideas. Se inspira en Mortimer Adler, y no es oficial.

| Categoría | Para marcar | Algunas etiquetas |
|---|---|---|
| **idea** | El razonamiento del autor, paso a paso | lo central, prueba, ejemplo |
| **término** | Las palabras que abren el libro | clave, definición, concepto |
| **diálogo** | Tu respuesta al autor | de acuerdo, ¿seguro?, verificar |
| **esencial** | Lo mejor del libro, en pocas marcas | resumen, tesis, para mí |

## Vanilla+

~ simple, sencillo, original, colores de koreader

Para solo marcar. Las categorías son los estilos de KOReader (Resaltado, Subrayado, Tachado e Invertido), y las etiquetas son los colores. También es el punto de partida para crear el tuyo.

## Elegir el preset del libro

~ cambiar de preset, preset predeterminado, libros nuevos

@ Menú del plugin › Preset de este libro

Con el libro abierto, abre **Preset de este libro** y toca el nombre del preset. Vale solo para este libro.

Para cambiar lo que usan los libros nuevos, toca **Preset predeterminado (para libros nuevos)**, en la misma pantalla.

¿El libro ya tiene destacados? El plugin pregunta cómo llevarlos:

- **Solo cambiar (automático):** cada destacado pasa a la categoría y la etiqueta que ocupan la misma posición en el preset nuevo.
- **Ajustar por grupos** o **Ajustar uno por uno:** eliges tú, y puedes deshacerlo en **Reorganizar destacados**.

Una de las opciones dice **recomendado**. Si no quieres pensarlo, quédate con esa.

![El menú Preset de este libro](menu-preset)

## Cambiar nombres y textos

~ renombrar, editar etiqueta, cambiar categoría, desactivar color

@ Menú del plugin › Categorías y etiquetas

Abre **Categorías y etiquetas** y toca lo que quieras cambiar. Mantén pulsado un color para desactivarlo o activarlo solo en esa categoría.

> Esto cambia el **preset**, y todos los libros que lo usan se actualizan, también en los destacados antiguos. ¿Quieres uno solo para este libro? Toca antes **Guardar como mi preset**.

## Crear el tuyo

~ preset nuevo, personalizar, compartir, importar, json

@ Menú del plugin › Preset de este libro › Guardar como mi preset

- **En el dispositivo:** en **Preset de este libro**, toca **Guardar como mi preset** y ponle nombre. Después cambia la copia como quieras.
- **En el navegador:** el [creador de presets](https://dd-bug.github.io/#/presets) muestra el panel mientras escribes. Copia el archivo **.json** en **koreader/konnotation/presets/**, o elige **Usar un archivo mío…** en el mismo menú.
- **A partir de un ejemplo:** hay [cinco listos](https://github.com/dd-bug/konnotation.koplugin/tree/main/docs/presets-de-exemplo), como club de lectura y aprender un idioma.

> Son hasta cuatro categorías porque KOReader tiene cuatro estilos de destacado. Cada una puede tener hasta diez etiquetas, una por color.

## Volver al original

~ deshacer, restaurar, estropeé el preset, reset

@ Menú del plugin › Preset de este libro › Volver al original

¿Lo cambiaste y no te gustó? Abre **Preset de este libro** y toca **Volver al original**. La opción solo aparece cuando el preset ha cambiado.

! Esto deshace **todos** tus cambios en ese preset, no solo el último. Si algunos te gustan, toca antes **Guardar como mi preset**.

Tus destacados siguen en el libro.

## Libros marcados antes del plugin

~ legacy, legado, libro antiguo, destacados antiguos, sin etiqueta

Se abren como **Legacy**: los destacados siguen como estaban. Un aviso, una vez por libro, te lleva a la lista de presets.

Cuando quieras categorías y etiquetas, elige un preset en **Preset de este libro**. Para volver atrás, elige **Legacy** otra vez.
