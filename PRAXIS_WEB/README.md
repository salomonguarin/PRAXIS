# PRAXIS — página de inicio con recorrido 3D

Portada de una sola pantalla fija y 900vh de scroll. El scroll mueve una cámara por una nave de aprendizaje construida en 3D (three.js r128): vuela por el pasillo bajo dos letreros colgantes, gira a la izquierda hacia un simulador de línea (PRAXIS Operations), se detiene y sube a una vista aérea de las cinco áreas.

Sobre el recorrido aparecen, en este orden: titular «Experimentar. Comprender. Mejorar.», frase de muro «Pensar mejor.», tarjeta de vidrio «Mejora continua», tres tarjetas de formatos (Lab, Simulation, Academy) y dos diapositivas finales.

Todo depende de un solo valor de tiempo T (0 a 9,8 s), así que al subir el scroll todo se reproduce al revés.

## Archivos

- `index.html`: la página completa en un solo archivo, con las fuentes y los logos incrustados. Solo carga three.js desde cdnjs.
- `src/template.html`: la fuente editable.
- `build.js`: incrusta las fuentes Lexend, los SVG oficiales del logo y las ilustraciones de las tarjetas, y genera `index.html`.

```bash
node PRAXIS_WEB/build.js
```

## Notas

- Basada en el brief de recorrido cinematográfico de Copperline Gym, adaptada a la identidad de PRAXIS: monocromática, Lexend y Lexend Exa, logo oficial. No usa el video ni las fotos del gimnasio.
- Si más adelante se produce un video real de PRAXIS (por ejemplo en Higgsfield), puede reemplazar la escena 3D con el decodificador de cuadros descrito en el brief.
- Las áreas y formatos son la propuesta del documento de arquitectura; los textos se validan antes de publicar el sitio real.
