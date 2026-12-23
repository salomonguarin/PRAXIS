# PRAXIS web

Sitio de una sola página de PRAXIS, Fábrica de Aprendizaje. Abre con el recorrido 3D guiado por scroll y sigue con siete secciones pensadas para que el visitante haga algo, no solo lea.

## Qué tiene

| Sección | Qué hace el visitante |
|---|---|
| Recorrido 3D | Hace scroll y la cámara recorre una nave de aprendizaje: pasillo, giro al simulador de línea, tarjetas de formatos y vista aérea de las cinco áreas. Botón "Saltar recorrido" para quien tiene prisa. |
| 01 Pruébalo | Mini fábrica 3D: la línea hace 3 piezas/min, la meta es 5 y el visitante tiene 3 mejoras. Ve las piezas moverse y amontonarse ("Atasco"), una gráfica en vivo y un mensaje corto por cada decisión. Al final, una tarjeta con su resultado, la idea aprendida (Teoría de Restricciones) y una pregunta abierta que invita al siguiente reto en la línea física. En celular la línea se pone vertical; sin WebGL se muestra una versión plana. |
| 02 Áreas | Elige una de las cinco áreas y ve su pregunta central, sus temas y un botón que marca esa área en el formulario. |
| 03 Método | Experimentar, comprender, mejorar, y los ocho principios de aprendizaje. |
| 04 Formatos | Lab, Simulation y Academy. |
| 05 Diferencia | Qué no es PRAXIS (capacitación tradicional, consultoría, entretenimiento), qué sí es y para quién. |
| 06 Contacto | WhatsApp como canal principal y formulario de tres campos como alternativa. |
| 07 Preguntas | Seis preguntas frecuentes, respondidas solo con lo que dicen los documentos de marca. |

Además: menú para celular, botón flotante de WhatsApp después del recorrido, barra de progreso del recorrido, política de tratamiento de datos en ventana emergente, favicon con la X, datos para buscadores (descripción, Open Graph, schema.org) y modo de movimiento reducido.

Por qué WhatsApp y un formulario corto: ver [investigacion_contacto.md](investigacion_contacto.md).

## Archivos

- `index.html`: el sitio listo, en un solo archivo (fuentes, logos e ilustraciones incrustados). Solo carga three.js desde cdnjs.
- `src/template.html`: estructura y estilos.
- `src/hero.js`: el recorrido 3D (escena, cámara, tiempos de las tarjetas y diapositivas).
- `src/game.js`: el simulador (motor, mini fábrica 3D, gráfica y mensajes). Los nombres y capacidades de las estaciones están al inicio, en `G.stations`, para ajustarlos a la línea física de PRAXIS.
- `src/page.js`: áreas, formulario, menú, WhatsApp y política de datos.
- `src/config.json`: datos de contacto y legales. **Es el único archivo que hay que tocar para activar el sitio.**
- `build.js`: arma `index.html`.

Para regenerar después de cualquier cambio:

```bash
node PRAXIS_WEB/build.js
```

## Antes de publicar

Llenar `src/config.json` y volver a correr `build.js`:

1. `whatsapp`: número de WhatsApp Business de PRAXIS, con indicativo y solo dígitos. Mientras esté vacío, los botones de WhatsApp muestran un aviso.
2. `formEndpoint` y `correo`: a dónde llegan las solicitudes del formulario. Si `formEndpoint` queda vacío, el formulario arma el mensaje y lo abre en WhatsApp; si tampoco hay WhatsApp, usa el correo.
3. `razonSocial`, `nit`, `direccion`, `ciudad`: aparecen en la política de tratamiento de datos. Mientras falten, se ven como "[pendiente]".
4. `sitio`: la dirección final, para la vista previa al compartir el enlace.

También falta decidir y validar:

- **Política de tratamiento de datos completa.** La ventana del sitio es un resumen basado en la Ley 1581 de 2012 y el Decreto 1074 de 2015. La política completa debe redactarla o revisarla un abogado y publicarse.
- **Áreas disponibles.** El documento de arquitectura dice que las cinco áreas son una propuesta; antes de lanzar hay que confirmar cuáles se ofrecen desde el inicio.
- **Pasos de "Qué pasa después"** en contacto (te contactamos, entendemos qué quieres mejorar, coordinamos la visita). Son una propuesta de proceso; ajustarlos al proceso real.
- **Quién responde el WhatsApp y en cuánto tiempo.**
- **Fotos reales.** Las tarjetas de formatos usan ilustraciones geométricas hasta que existan fotos de PRAXIS. Si se graba un video real del espacio, puede reemplazar la escena 3D.
- **Imagen para compartir** (og:image, 1200 x 630) cuando exista el dominio.
- **Medición:** el sitio envía los eventos `contacto_whatsapp`, `contacto_formulario`, `simulador_completado` y `area_vista` a `dataLayer`. Falta instalar Google Tag Manager o la herramienta elegida.

## Pruebas hechas

Con Chromium automático (Playwright) a 1440 x 900, 768 x 1024 y 390 x 844: sin errores en consola, sin desborde horizontal, simulador, formulario (validación y envío), menú de celular y ventana de política funcionando. No se ha probado en un navegador real con tarjeta gráfica ni en iPhone.

## Origen

La portada adapta la estructura de un brief de recorrido 3D (900vh, tiempos de las tarjetas, diapositivas finales) al estilo de PRAXIS. No usa video, fotos ni textos de ese brief: la escena es una nave de aprendizaje construida en three.js con la paleta y la tipografía de la marca.
