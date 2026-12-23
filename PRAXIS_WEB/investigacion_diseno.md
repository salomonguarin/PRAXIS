# PRAXIS web: cómo comunicar y diseñar para que se entienda y se recuerde

Investigación hecha en diciembre de 2026. Responde cuatro preguntas: qué forma de comunicación es la más práctica, cuál es la más llamativa, cómo hacer que se lea fácil y qué tamaños, gráficos y visuales usar. Al final está la revisión de la página actual con estos criterios y la propuesta para el simulador.

Regla de este documento: cada recomendación dice de dónde sale. Donde la evidencia es débil o viene de quien vende algo, se dice.

---

## 1. Lo que dice la evidencia

### 1.1 La gente no lee la web: la recorre con la vista

- El estudio de seguimiento ocular de Nielsen Norman Group (232 personas, miles de páginas) encontró que se lee en forma de F: una pasada horizontal arriba, otra más corta debajo, y después se baja por el borde izquierdo. Sus estudios posteriores dicen que el patrón sigue igual en computador y en celular ([NN/g](https://www.nngroup.com/articles/f-shaped-pattern-reading-web-content/)).
- Una cifra muy citada dice que el 79 % de las personas escanea en lugar de leer (NN/g, 1997). Solo la encontré en fuentes secundarias ([Universidad de Newcastle](https://www.ncl.ac.uk/design-system/ux/editorial/readability/)), así que no la uso como dato duro.

**Qué significa para PRAXIS:** el mensaje tiene que estar en los títulos y en las primeras palabras de cada bloque. Si alguien solo lee los títulos, debe entender la página completa.

### 1.2 Hacer enseña más que escuchar

- El metaanálisis de Freeman y colegas (PNAS, 2014) comparó 225 estudios de cursos universitarios de ciencia e ingeniería. Con clase magistral reprobó el 33,8 % de los estudiantes; con aprendizaje activo, el 21,8 %. Las notas de examen subieron cerca de 6 % con aprendizaje activo ([PNAS / PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC4060654/)). Es evidencia universitaria, no de páginas web, pero respalda exactamente la promesa de PRAXIS.
- Sobre simulaciones interactivas (PhET y similares) hay muchos estudios pequeños con resultados mezclados: la mayoría encuentra mejoras y algunos no encuentran diferencia ([ejemplo con resultado nulo](https://jurnal.unej.ac.id/index.php/JPF/article/download/7918/5574)). La simulación ayuda cuando está guiada, no cuando se deja sola.

**Qué significa para PRAXIS:** el simulador es la pieza más fuerte de la página, porque demuestra la marca en lugar de describirla. Hay que guiarlo bien.

### 1.3 Mostrar menos y señalar lo importante

Richard Mayer resume décadas de experimentos sobre cómo se aprende con imágenes y texto ([capítulo de Mayer, UNH](https://www.unh.edu/teaching-learning-resource-hub/sites/default/files/media/2023-06/itow-research-based-principles-for-designing-multimedia-instruction-mayer.pdf)):

| Principio | Qué dice | Evidencia reportada |
|---|---|---|
| Coherencia | Quitar todo lo que no sea esencial | 18 de 19 pruebas, efecto d = 0,86 |
| Señalización | Resaltar lo esencial y su orden | 26 de 28 pruebas, efecto d = 0,70 |
| Segmentación | Dividir en pasos que la persona controla | Sin efecto combinado en lo que encontré |

Mayer considera importante cualquier efecto mayor a 0,40. Son revisiones de su propio laboratorio, así que conviene tomarlas como dirección y no como cifra exacta.

**Qué significa para PRAXIS:** cada pantalla con una sola idea. Lo importante se resalta con tamaño, posición y movimiento; el resto se quita.

### 1.4 Instrucciones: menos manual, más pistas en el momento

- Andersen y colegas (CHI 2012) probaron ocho tipos de tutorial con más de 45.000 jugadores en tres juegos. Los tutoriales solo ayudaron en el juego más complejo (hasta 29 % más tiempo de juego). En los juegos simples no hicieron diferencia: si la mecánica se descubre experimentando, el tutorial sobra ([Universidad de Washington](https://grail.cs.washington.edu/projects/game-abtesting/chi2012/)).

**Qué significa para PRAXIS:** el simulador no necesita un párrafo de instrucciones antes. Necesita una pista visual justo donde hay que tocar y una respuesta inmediata a cada acción.

### 1.5 Lectura fácil en español

- El índice de Fernández Huerta (1959) adapta la fórmula de Flesch al español: menos sílabas por palabra y frases más cortas dan textos más fáciles. Para textos web se suele buscar un valor entre 60 y 70 o más, aunque las tablas de interpretación cambian según la fuente ([IONOS](https://www.ionos.com/es-us/digitalguide/online-marketing/marketing-para-motores-de-busqueda/los-indices-de-legibilidad.md), [Revista Española de Salud Pública](https://doaj.org/article/120d70f7a39f420eae6759ae3ea131ba)).
- El índice no es confiable en textos muy cortos. Sirve para revisar párrafos, no frases sueltas.

**Qué significa para PRAXIS:** frases de menos de 20 palabras, palabras cortas y conocidas, verbos en activo y una idea por frase.

### 1.6 Tamaños, contraste y botones

| Tema | Norma | Fuente |
|---|---|---|
| Largo de línea | 45 a 75 caracteres; no más de 80 | [Baymard](https://baymard.com/blog/line-length-readability), WCAG 1.4.8, revisión de Nanavati y Bias en [Visible Language](https://journals.uc.edu/index.php/vl/article/view/5765) |
| Contraste de texto | Mínimo 4,5:1 para texto normal; 3:1 para texto grande (24 px, o 19 px en negrilla) | [W3C, WCAG 1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) |
| Tamaño de lo que se toca | Mínimo legal de accesibilidad 24 x 24 px; recomendado 44 x 44 | [W3C, WCAG 2.5.8 y 2.5.5](https://www.w3.org/WAI/WCAG21/Understanding/target-size.html) |
| Duración de animaciones | 100 a 500 ms; 100 ms para respuestas simples, 200 a 300 ms para cambios grandes; 400 ms ya es lento | [NN/g](https://nngroup.com/articles/animation-duration) |
| Velocidad de carga | Elemento principal visible en 2,5 s o menos; respuesta a un toque en 200 ms o menos; sin saltos de diseño (CLS 0,1) | [Google, web.dev](https://web.dev/articles/defining-core-web-vitals-thresholds) |

No encontré un estudio que fije un tamaño de letra mínimo. Lo que circula (14 a 16 px) son recomendaciones de práctica, no investigación.

### 1.7 El juego de referencia para el simulador

El simulador de PRAXIS pertenece a una familia conocida: el juego de los dados y los fósforos de *La Meta* (Goldratt). Cada estación tira un dado, las piezas pasan de una a otra y, aunque todas tengan la misma capacidad promedio, la variación y la dependencia hacen que el cuello de botella se mueva ([MAAW](https://maaw.info/MatchBowlExperiment.htm)). Hay versiones para clase grande documentadas en *INFORMS Transactions on Education* ([2021](https://pubsonline.informs.org/doi/10.1287/ited.2021.0267)). Es un buen candidato para un segundo reto.

---

## 2. Estándar de diseño PRAXIS web

Lo que sale de la sección 1, aplicado a la marca:

**Comunicación**
- Un título que diga la idea completa en cada sección. Quien solo lea títulos entiende la página.
- Frases de máximo 20 palabras. Una idea por frase. Verbos de acción: probar, decidir, mejorar.
- Cifras en dígitos ("3 mejoras", no "tres mejoras") cuando son datos del juego.
- Nada de párrafos de instrucciones: pistas en el momento y respuesta inmediata.

**Tipografía**
- Texto de lectura: 18 px en computador, 17 px en celular, interlineado 1,5.
- Ningún texto que haya que leer por debajo de 14 px. Los números de índice en IBM Plex Mono pueden ir a 13 px si son decorativos.
- Párrafos con ancho máximo de 65 caracteres.
- Títulos en Lexend Exa, máximo 3 líneas en celular.

**Color y contraste**
- Gris mineral (#8C8E90) solo sobre fondos oscuros (contraste 5,98:1) o en textos de 24 px o más. Sobre hueso o blanco no alcanza el mínimo (2,96:1 y 3,29:1).
- Sobre fondos claros, el texto secundario va en grafito (#3A3A3C, contraste 10,2:1 sobre hueso).

**Botones y toques**
- Todo lo que se toca mide al menos 44 x 44 px.
- Un solo botón principal por pantalla.

**Movimiento**
- Respuestas a un toque: 100 a 200 ms. Cambios de panel: 250 a 300 ms. Apariciones al hacer scroll: máximo 500 ms.
- Movimiento solo cuando explica algo: piezas que avanzan, una cola que crece, un número que sube.

**Gráficos**
- Diagramas que explican un sistema, no decoración.
- Etiquetas sobre el gráfico, no en leyendas aparte.
- El dato que importa, más grande y en blanco; el contexto, en gris.

---

## 3. Revisión de la página actual

Medido con Chromium a 1440 x 900 y 390 x 844.

| Hallazgo | Dónde | Norma | Prioridad |
|---|---|---|---|
| Gris mineral sobre fondo claro: contraste 2,96:1 | Subtítulos de formatos, textos "opcional", etiquetas en Áreas, Formatos, Contacto y Preguntas | 4,5:1 | Alta |
| 49 textos a 12 px y 3 a 10 px en celular | Etiquetas de los medidores del simulador, índices, "por min" | Mínimo 14 px para leer | Alta |
| Líneas de 86 caracteres | Respuestas de preguntas frecuentes | Máximo 75 | Media |
| Línea de 159 caracteres | Nota bajo Áreas | Máximo 75 | Media |
| Botones de menos de 44 px | Botones de interés (41 px), menú (42 px), enlace de política (20 px), enlaces del menú y del pie (31 a 32 px) | 44 px | Media |
| Apariciones de 800 ms | Bloques que aparecen al hacer scroll | Máximo 500 ms | Baja |
| Textos con palabras largas | "Entrega recomendaciones, sin necesariamente desarrollar capacidades internas", y la frase larga de PRAXIS en Diferencia (21 palabras) | Frases cortas, palabras simples | Media |

### Simulador: por qué puede no entenderse

1. **Las instrucciones están en un párrafo antes del juego.** Según Andersen (1.4), en un juego simple eso sobra; lo que falta es una pista donde hay que tocar.
2. **No dice qué es el número.** "6 por min" no dice que es la capacidad de la estación.
3. **Los cuadritos no tienen explicación.** No queda claro que son piezas esperando.
4. **El cuello de botella no se ve a primera vista.** Todo es del mismo color y tamaño; la cola que crece es pequeña.
5. **El medidor de producción tarda.** Muestra "..." los primeros segundos y después de cada mejora sube poco a poco, mientras el texto ya anunció el cambio. Causa y efecto no coinciden.
6. **Los mensajes son largos.** El mensaje final tiene 46 palabras en un solo bloque.
7. **No hay meta.** El jugador no sabe a qué número debe llegar hasta que termina.

---

## 4. Propuesta para el simulador

**Objetivo:** que cualquier gerente lo entienda en 5 segundos sin leer instrucciones, y que salga diciendo "el sistema va al ritmo de su punto más lento".

**Cómo se vería**
- **Una meta grande arriba:** "Meta: 5 piezas por minuto. Tienes 3 mejoras."
- **Piezas que se mueven de verdad** por la banda, de estación en estación. Donde hay atasco, la pila crece alta y se marca con la palabra "Atasco".
- **Cada estación con su capacidad escrita completa:** "Pintura · 3 piezas/min".
- **Una gráfica en vivo de la producción:** una línea que sube en escalón cada vez que la mejora sirve y se queda plana cuando no. Así se ve la causa y el efecto.
- **Mensajes en dos niveles:** un titular de 3 a 6 palabras ("No subió." / "¡Subió a 4!") y una línea de explicación.
- **Pista en el primer segundo:** una flecha o un pulso suave sobre las estaciones con la palabra "Toca una".
- **Cierre:** tarjeta de resultado (de 3 a 5 piezas por minuto, en 3 mejoras), la idea aprendida en una frase y dos botones: "Jugar el siguiente reto" y "Vivirlo con mi equipo".

**Retos posibles** (a decidir con usted)
1. **Encuentra la restricción:** el actual, mejorado.
2. **La variación:** capacidades que cambian con un dado, como en *La Meta*. El cuello de botella se mueve.
3. **El inventario:** limitar las piezas en proceso para que la línea fluya mejor.

---

## 5. Las páginas más parecidas del mundo

### Advertencia sobre las cifras

- **Conversión:** ninguna empresa publica cuántos visitantes de su página terminan comprando o pidiendo una demo. Ese dato solo lo tiene el dueño del sitio en su analítica. No hay forma honesta de ordenar estas páginas "por cómo convierten". Lo que sí se puede ver es **cómo piden la conversión**: qué botón ponen, qué ofrecen gratis y qué prueba social muestran.
- **Visitas:** Semrush y Similarweb estiman el tráfico con muestras de navegación. Un estudio comparativo encontró que Similarweb reporta en promedio 19,4 % menos visitas que Google Analytics, y en sitios pequeños el error puede superar el 50 % ([Figo](https://tryfigo.com/learn/how-accurate-are-traffic-estimates)). Para varias de estas empresas las herramientas no muestran cifra pública.
- No pude abrir las páginas de inicio directamente porque la red de esta sesión no permite esos sitios. Lo de abajo viene de resultados de búsqueda y de las fichas públicas de Semrush y Similarweb.

### Las cinco más parecidas a PRAXIS

Elegidas por parecido de concepto (aprendizaje experiencial para empresas, simulación, mejora continua), no por tamaño.

| # | Sitio | Qué es | Visitas estimadas | Cómo piden la conversión | Qué puede tomar PRAXIS |
|---|---|---|---|---|---|
| 1 | McKinsey Capability Centers ([mckinsey.com](https://www.mckinsey.com/capabilities/operations/our-insights/experiential-learning-whats-missing-in-most-change-programs)) | Red de "fábricas modelo" con máquinas reales, almacenes y oficinas modelo para aprender lean y operaciones haciendo. Es el concepto más parecido a PRAXIS. McKinsey Academy habla de más de 20 centros | No aplica: está dentro de mckinsey.com | Invitaciones a visitar un centro y conversación con consultores. Dicen que su fábrica modelo "no es un juego ni una simulación": insisten en que es un entorno real | Mostrar el espacio físico real con fotos y video. Invitar a visitar, que ya es el botón principal de PRAXIS |
| 2 | Lean Enterprise Institute ([lean.org](https://www.semrush.com/website/lean.org/overview/)) | Instituto sin ánimo de lucro de lean: artículos, libros, cursos y eventos | Cerca de 198.300 visitas en noviembre según Semrush (el año no aparece en la ficha); sesión promedio de 8 min 51 s; 43,6 % llega directo | Contenido gratuito que atrae y lleva a cursos, libros y eventos | El contenido trae tráfico: una sección de recursos (artículos cortos, casos, herramientas) daría razones para volver |
| 3 | Capsim ([capsim.com](https://www.capsim.com/simulations)) | Simuladores de negocios para universidades y empresas | Sin cifra pública en lo que encontré | "Book a Demo". Prometen que la demo dura 30 minutos y dicen que el precio depende del producto, el volumen y el formato. Prueba social: más de 2 millones de estudiantes | Decir cuánto dura la visita o la llamada en el botón. Mostrar volumen real cuando exista |
| 4 | Celemi ([findcourses, ficha de Celemi](https://www.findcourses.com/training-supplier/celemi-inc/)) | Talleres con simuladores de negocios, en sala y digitales, desde Suecia | Sin cifra pública en lo que encontré | Consultores que ayudan a elegir la experiencia; formulario de información. Se presentan como la empresa original de simulación de negocios, con más de 5 millones de participantes en más de 70 países (cifra de marketing) | Ayudar a elegir: "¿Qué quieres mejorar?" en lugar de un catálogo |
| 5 | Cesim ([Similarweb](https://www.similarweb.com/website/cesim.com/)) | Simuladores de negocios en línea, desde Finlandia, fundada en 1996 | Puesto global 61.769 en Similarweb (octubre 2026); 69,6 % de las visitas llegan directo | "Request a demo" y cuenta de prueba para profesores | Dejar probar antes de hablar, que es lo que ya hace el simulador de PRAXIS |

**Referencia adicional, Gemba Academy** ([Similarweb](https://www.similarweb.com/website/gembaacademy.com/competitors)): videos de lean y Six Sigma. Similarweb estima cerca de 37.000 visitas (marzo 2026), 40,3 % de rebote, 5,3 páginas por visita y 3 min 52 s por visita. Su estrategia es "prueba antes de comprar": el primer video de cada curso se ve sin registrarse, con más de 100 videos gratis ([Gemba Academy](https://www.gembaacademy.com/trial)).

### Lo que se repite en las cinco

1. **Dejar probar sin registrarse** (Gemba, Cesim). PRAXIS ya lo hace con el simulador, y es su mayor ventaja: casi ninguno lo pone en la página de inicio.
2. **Un solo botón claro, con lo que cuesta en tiempo** ("demo de 30 minutos" en Capsim).
3. **Prueba social con cifras.** PRAXIS todavía no tiene clientes que mostrar; no se debe inventar. Cuando existan, van logos, cifras reales y testimonios cortos.
4. **El espacio físico como prueba** (McKinsey). Fotos y video reales de PRAXIS pesarían más que cualquier ilustración.
5. **Contenido que trae tráfico** (Lean Enterprise Institute). Es una fase posterior, no para el lanzamiento.

---

## 6. Lo que no sé y necesito de PRAXIS

- Si el simulador de la web debe parecerse a algo que ya se hace en PRAXIS, como una línea física o un juego en sala.
- Qué temas son reales hoy en cada área, para no mostrar retos de temas que no se ofrecen.
- Fotos o videos del espacio, de los simuladores y de personas en sesión.
- Si se habla de tú o de usted.

---

## 7. Decisiones tomadas (23 de diciembre de 2026)

- **Simulador:** un solo reto, mucho mejor hecho, que despierte curiosidad y deje con ganas de más (no tres retos).
- **Estilo:** mini fábrica en 3D, en continuidad con el recorrido de la portada, con versión 2D automática en equipos lentos.
- **Referencia real:** en PRAXIS existe una línea física; el simulador de la web debe parecerse a ella. Pendiente: su descripción.
- **Trato:** tú.

---

## 8. Cambios aplicados a la página (23 de diciembre de 2026)

- **Simulador nuevo:** mini fábrica 3D con meta visible (3 a 5 piezas/min), mejoras como puntos, capacidad escrita completa ("6 piezas/min"), piezas que se mueven y se amontonan con etiqueta "Atasco", gráfica en vivo con la meta punteada, mensajes de dos niveles (titular corto y una frase), pista al inicio que desaparece con la primera jugada, y tarjeta final con resultado, la idea aprendida y una pregunta abierta hacia el siguiente reto en la línea física. Versión vertical en celular y tablet, y versión plana sin WebGL.
- **Contraste:** el gris mineral ya no se usa sobre fondos claros; ahí pasa a grafito.
- **Letra:** ningún texto queda por debajo de 14 px (los números de los ejes de la gráfica están en 13 px); el texto de lectura sube a 17-18 px.
- **Líneas:** las respuestas de las preguntas frecuentes, la nota de áreas y la política quedan en un máximo de 62-65 caracteres por línea.
- **Botones:** menú, enlaces de navegación, opciones del formulario, enlace de la política, enlaces del pie, logo y botón de celular tienen al menos 44 px de alto.
- **Textos:** la sección "Diferencia" se reescribió en frases cortas.
- **Botón flotante de WhatsApp:** se aparta mientras se juega el simulador.

Pendiente: ajustar el simulador a la línea física de PRAXIS cuando se tenga su descripción.
