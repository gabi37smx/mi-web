# 🧗 mi-web · Portfolio personal de Gabriel Vidal Badia

Web personal de marca con temática de escalada. Estudiante de 1º DAM en el IES Simarro (Xàtiva, Valencia), en transición desde el mantenimiento industrial hacia la programación, la IA y los agentes.

> *"Resolver problemas con el cuerpo, igual que con el código."*

🌐 **Web en directo:** https://gabi37smx.github.io/mi-web/
🔧 **Backend (repo separado):** https://github.com/gabi37smx/portfolio-backend

---

## 📖 ¿Qué es este proyecto?

Este repositorio contiene mi portfolio personal, construido desde cero como proyecto de la asignatura **Programación con IA** del ciclo de **Desarrollo de Aplicaciones Multiplataforma (DAM)**.

**No es una plantilla.** Es una web pensada, escrita y desplegada por mí, con:

- **Frontend en HTML, CSS y JavaScript puros** (sin frameworks, sin librerías externas).
- **Backend propio** en Node.js + Express, con base de datos MongoDB y envío de emails.
- **Despliegue real en producción:** GitHub Pages (frontend) y Render (backend).
- **Chatbot propio ("Cordada")** que responde por mí y tiene un plan B si la IA falla.
- **Página de noticias IA** que se actualiza a diario con titulares reales.
- **Juego "Vía al Cielo"**: plataformas con 26 pantallas (cuevas, grietas, aire libre y 21 lugares del mundo) y un modo infinito.
- **Vídeo demo** de 35 segundos con subtítulos.
- **4 skins visuales conmutables** (topo, omarchy, minecraft, matrix) y 3 idiomas (ES/VA/EN).

Todo el proceso está versionado con Git a lo largo de **más de 160 commits**, con mensajes honestos que cuentan las decisiones tomadas.

---

## 🗺️ Secciones de la web

| Sección | Contenido |
| --- | --- |
| Hero | Presentación + efecto máquina de escribir + efecto magnético en el título |
| Sobre mí | Retrato, biografía, terminal animada con bucle de aprendizaje, **vídeo demo con subtítulos** |
| Lo que he hecho | Formación, experiencia, timeline temática ("movimientos de la vía") |
| Proyectos | Casos de proyecto con formato problema → solución → resultado |
| Certificaciones | 2 títulos oficiales + 5 certificaciones Cisco Networking Academy |
| Me gusta | Montaña, escalada, tecnología, IA, música + widget del tiempo en directo + zonas de escalada + actividad de GitHub |
| Juego (página propia) | **"Vía al Cielo"** (26 pantallas + modo infinito, 3 idiomas, récord en localStorage y ranking global) |
| Presentación | Página a pantalla completa con el QR, para enseñarla en clase |
| Contacto | Formulario real conectado a backend, panel de administración |
| Noticias IA | Titulares reales sobre IA de la última semana, vía backend propio (GNews) |

---

## 🎨 Identidad visual propia

Todo el sistema visual está hecho a mano, sin librerías externas:

- **Logo SVG inline** (`logo-svg` en el header): usa `currentColor` para adaptarse al tema claro/oscuro. Animación al hover con `prefers-reduced-motion` respetado.
- **Favicon SVG propio** (`favicon.svg`): el mismo símbolo, escalado a 16×16 píxeles.
- **4 iconos SVG de la misma familia** (trazo 2px, esquinas redondeadas) para las áreas de trabajo.
- **Cursor personalizado**: mano abierta/cerrada (topo/omarchy), espada de diamante (minecraft) o bloque de terminal (matrix). Se desactiva en móvil y con `prefers-reduced-motion`.
- **Barra lateral de escalada**: escalador SVG que sube por la vía conforme haces scroll.
- **Microinteracciones con intención**:
  - Aparición al scroll (marca el inicio de cada sección).
  - Hover de botones (indica "esto se pulsa").
  - Contador animado en las stats del hero (convierte un dato en un momento).
  - Todas respetan `prefers-reduced-motion`.

---

## 🎥 Vídeo demo · Así trabajo

En la sección "Sobre mí" hay un **vídeo de 35 segundos** (sin sonido) que recorre el portfolio: el asistente Cordada respondiendo, las noticias de IA, los proyectos, la experiencia y el juego "Vía al Cielo". Cierra con mi forma de trabajar: pedir, integrar, probar e iterar.

- **Formato**: 1920×1080, H.264, aprox. 1 MB (comprimido con HandBrake, CRF 28, Optimize for Web).
- **Póster**: `media/poster.webp`.
- **Atributos del `<video>`**: `controls`, `preload="none"`, `poster`, `playsinline`, `width`, `height`.
- **Accesibilidad**: como no tiene audio, lleva una pista de subtítulos descriptivos en español (`media/demo.vtt`, `<track kind="captions" srclang="es" default>`) y un `aria-label` y un pie de vídeo traducidos a ES/VA/EN.

---

## 🎮 Juego "Vía al Cielo"

Un juego de plataformas vertical con temática de escalada que vive en su propia página, `juego.html`.

**Cómo funciona:**
- Sube por 26 pantallas distintas: 4 de cueva/grieta, 1 de aire libre y 21 lugares del mundo (Valencia, Madrid, París, Londres, Nueva York, Roma, El Cairo, Tokio, Río, Sídney, Marrakech, Machu Picchu, Rusia, Grecia, China, India, México, Canadá, Turquía, la Antártida y Alemania).
- **Modo infinito**: desde la pantalla 27, cada pantalla sale al azar (sin repetir la anterior) y tiene un mini-jefe, el animal propio de esa zona.
- Cada pantalla tiene 220 m de altura y fondos ilustrados (1080x1920) que se recorren al subir.
- Recoge los 3 fragmentos de código para recuperar vida.
- Animales propios de cada zona (murciélagos, osos, gallos, canguros, llamas...) que te quitan vida si te tocan.
- **Récord personal** en `localStorage` y **ranking global permanente**: top 10 con nombre del jugador, pantalla alcanzada y altura, guardado en MongoDB por un backend propio (ver ADR 12).
- **Controles**: teclado (flechas, A/D, W/Espacio para doble salto) y móvil (joystick táctil + botón de salto).
- **Joystick táctil** (móvil): mantienes el dedo y deslizas a izquierda o derecha sin levantarlo. Usa Pointer Events con `setPointerCapture`, así que funciona igual en Android e iOS, y permite mover y saltar a la vez (multitáctil).
- **Pantalla completa también en iPhone**: Safari de iPhone no admite la Fullscreen API en elementos, así que se simula con `position: fixed` (clase `pseudo-fs`). En Android y escritorio se usa la pantalla completa real.
- **Botones ☰ (menú) y ✕ (salir)** anclados a las esquinas del canvas con `ResizeObserver`, para que no tapen el marcador ni la barra de vida.
- **Rendimiento**: el bucle del juego solo corre cuando la sección entra en pantalla (`IntersectionObserver`) y los 21 fondos (~3 MB) no se piden al cargar la página, sino cuando el juego está a 600 px de verse o al primer toque.

**Fichero único**: `juego-escalada.js`. Sin librerías; la red solo se usa para enviar y leer el ranking.

---

## 🤖 Chatbot "Cordada"

El chatbot Cordada es el asistente flotante que aparece en la esquina inferior derecha. Responde a los visitantes sobre mí, mis estudios, mis proyectos y cómo contactarme.

### Cómo funciona (arquitectura de dos capas)

- **Capa 1 · IA externa (cuando está disponible):** La pregunta viaja al backend, que la envía a una API de IA externa. La IA genera una respuesta natural basada en mis instrucciones.
- **Capa 2 · Árbol de decisión (plan B, siempre activo):** Si la IA falla (timeout, error HTTP, servicio caído), el chatbot responde con frases literales escritas por mí, organizadas en 9 temas: identidad, estudios, experiencia, proyectos, tecnologías, escalada, certificaciones, contacto e idiomas.

**Ventajas de este diseño:**
- **Resiliencia:** el chatbot no depende de ninguna API externa para funcionar.
- **Privacidad:** la conversación vive solo en el navegador del visitante.
- **Control:** el mensaje "no sé la respuesta" remite al contacto real.

---

## 🌐 APIs externas consumidas

El frontend consume directamente o a través del backend:

| API | Uso | Dónde se usa |
| --- | --- | --- |
| Open-Meteo | Tiempo actual + geocoding | Widget del tiempo (Me gusta) |
| OpenBeta (vía backend) | Zonas de escalada por ciudad | Widget del tiempo (Me gusta) |
| GitHub API (vía backend) | Actividad pública de repos | Sección "Me gusta" |
| Backend propio (vía /api/chat) | Proxy del chatbot Cordada | Chatbot flotante |
| Backend propio (vía /api/news/ai) | Proxy de GNews | Página "Noticias IA" |

---

## 🏗️ Decisiones de arquitectura (ADR)

Un ADR (Architecture Decision Record) es un documento breve que explica por qué se tomó una decisión técnica.

**ADR 1 · Frontend y backend en repositorios separados.**
- *Situación.* La web necesitaba tener un formulario real, pero debía publicarse como web estática en GitHub Pages.
- *Decisión.* Separar en dos repositorios: `mi-web` (estático, GitHub Pages) y `portfolio-backend` (Node.js, Render).
- *Consecuencia.* Cada parte se despliega de forma independiente. Evita subir código sensible al repo público. El coste es mantener dos repositorios coordinados.

**ADR 2 · Stack del backend: Node.js + Express + MongoDB + Resend.**
- *Situación.* Necesitaba un backend que recibiera mensajes, los guardara y me avisara por email.
- *Decisión.* Node.js + Express (estándar), MongoDB Atlas (esquema flexible, plan gratuito) y Resend (emails fáciles).
- *Consecuencia.* Tener un backend real en un portfolio me diferencia del 90 % de la clase. Limitación: Render duerme el servicio tras 15 min sin uso.

**ADR 3 · Sistema de traducción propio en lugar de librería externa.**
- *Situación.* Quería que la web estuviera disponible en tres idiomas (ES/VA/EN).
- *Decisión.* Escribir un sistema propio en `language.js` que recorre el DOM y traduce textos y atributos, guardando la selección en `localStorage`.
- *Consecuencia.* El sistema pesa solo ~40 KB y entiendo cómo funciona por dentro. El chatbot reutiliza este mismo patrón.

**ADR 4 · Chatbot con árbol de decisión como base, IA como capa opcional.**
- *Situación.* Las APIs gratuitas de IA son inestables. Dos servicios gratuitos dejaron de funcionar durante el desarrollo.
- *Decisión.* Diseñar el chatbot con dos capas independientes: capa IA (opcional) y árbol de decisión (base).
- *Consecuencia.* El chatbot funciona siempre, aunque la IA esté caída. En la defensa puedo explicar con datos reales que el árbol cubrió las caídas.

**ADR 5 · Widget de noticias IA con GNews tras descartar GDELT y Horizon.**
- *Situación.* Quería mostrar titulares reales de IA.
- *Decisión.* Usar GNews API con el plan de estudiante (1.000 peticiones/día). Caché de 30 minutos en el backend.
- *Consecuencia.* El widget muestra noticias reales, en español, actualizadas a diario. Si GNews falla, el fallback silencioso mantiene la web intacta.

**ADR 6 · Una sola imagen vertical por ciudad en el juego.**
- *Situación.* El motor del juego necesitaba fondos de ciudad que se recorrieran al subir.
- *Decisión.* Usar una única imagen vertical (1080x1920) recorrida de abajo a arriba, en lugar de dos imágenes con crossfade.
- *Consecuencia.* Menos peso (la mitad de peticiones por ciudad), menos código y menos fallos visuales. Las 21 imágenes se piden en diferido: no al cargar la página, sino cuando el juego está a 600 px de entrar en pantalla (o al primer toque). Así no compiten con el CSS ni las fuentes en la carga inicial. Coste: si el visitante llega muy rápido al juego, los fondos pueden tardar un instante en aparecer (mientras tanto el juego usa solo el color de fondo).

**ADR 7 · El bucle del juego solo corre cuando es visible.**
- *Situación.* El `requestAnimationFrame` del juego consumía CPU incluso cuando el usuario estaba leyendo otras secciones.
- *Decisión.* Usar `IntersectionObserver` para arrancar el bucle solo cuando la sección `#juego` entra en el viewport, y pausarlo al salir.
- *Consecuencia.* Se elimina el bloqueo del hilo principal. En Lighthouse, el TBT bajó de 4830 ms a ~150 ms.

**ADR 8 · Scripts independientes y autocontenidos (IIFE).**
- *Situación.* La traducción ES/VA/EN, el cambio de skins y el chatbot se usan en varias páginas.
- *Decisión.* Cada uno vive en su propio fichero (`language.js`, `skin-picker.js`, `chatbot.js`) envuelto en una IIFE para no contaminar el ámbito global; `chatbot.js` y `skin-picker.js` inyectan su propia interfaz y estilos.
- *Consecuencia.* Se añaden a una página con una sola etiqueta `<script>` y no interfieren entre sí. La cabecera, el menú y el pie, que antes se repetían a mano en cada HTML, salen ahora de plantillas (ADR 13).

---

**ADR 9 · Reforzar la seguridad del panel de administración del backend.**
- *Situación.* Durante una revisión de código asistida por IA se vio que el registro de passkeys no exigía sesión, que el login devolvía la contraseña del admin y que los límites de uso contaban por una IP interna del proxy de Render.
- *Decisión.* Sesión con token firmado (8 h), registro de passkeys protegido, bloqueo de IP tras 8 intentos fallidos y una utilidad (`utils/clientIp.js`) que lee la IP real del visitante.
- *Consecuencia.* La contraseña ya no viaja por la URL y los límites de uso se aplican por visitante. Quedan limitaciones documentadas (tokens sin revocación y contadores en memoria) en el informe del backend.

**ADR 10 · CSS dividido en 17 ficheros que conservan el orden de la cascada.**
- *Situación.* `style.css` tenía 187 KB (unas 5.200 líneas) en un único fichero, con un bloque del carrusel repetido dos veces, y era difícil de mantener.
- *Decisión.* Dividirlo en `css/00-base.css` … `css/81-carrusel.css`, por componente (base, contacto, proyectos, noticias), por skin (selector, Omarchy, Minecraft, Matrix) y por funcionalidad (móvil, portada, carrusel). El número del nombre es el orden de carga, el mismo que tenía el fichero original, para no alterar la cascada. Se comprobó que el CSS resultante es idéntico al original salvo el bloque duplicado, que se eliminó.
- *Consecuencia.* El código es más fácil de localizar y mantener, y el navegador cachea cada fichero por separado. El peso total es el mismo (con gzip, unos 28 KB), que no era el cuello de botella. Coste: 17 peticiones de CSS en lugar de una. Mejora futura: cargar cada skin solo cuando se use.

**ADR 11 · Fuentes en woff2 recortadas y solo con los pesos que se usan.**
- *Situación.* La skin Minecraft tenía 12 ficheros `.ttf` de Monocraft (unos 400 KB cada uno) y el CSS solo usaba 2 pesos. Era lo que más penalizaba Lighthouse (88 en rendimiento).
- *Decisión.* Conservar solo Regular (400) y Bold (700), convertirlas a `woff2` con únicamente los caracteres latinos (205 KB → 8 KB y 348 KB → 19 KB), usar `font-display: swap`, dejar el `.ttf` como reserva en el `@font-face` y borrar los otros 10 ficheros. El peso 600 que pide el CSS lo resuelve el navegador con la Bold.
- *Consecuencia.* El peso de las fuentes es casi nulo y solo se descargan si el visitante elige la skin Minecraft. Coste: si hiciera falta algún carácter fuera del rango latino, hay que regenerar el subconjunto.

**ADR 12 · Ranking global permanente en un backend propio y separado.**
- *Situación.* El récord personal vive en `localStorage`: no se puede comparar con otros jugadores y se pierde si se borran los datos del navegador. Quería un ranking compartido que no se perdiera.
- *Decisión.* Crear un backend para el juego en un repositorio aparte (`via_al_cielo`), desplegado en Render y con las puntuaciones guardadas en MongoDB. Como el plan gratuito de Render duerme el servicio tras 15 minutos sin uso, el juego pide un token al servidor (con reintentos) en cuanto empieza la partida: así el servidor despierta mientras se juega y está listo al llegar al final.
- *Consecuencia.* El ranking es permanente, compartido y sobrevive a reinicios. Coste: un repositorio y un servicio más que mantener, y el arranque en frío (13 s en la última prueba, el 16 de diciembre) si nadie ha jugado en un rato. Al principio un cron externo lo despertaba cada 5 minutos, pero desde el 24 de noviembre está apagado: el plan gratuito de Render da 750 horas al mes para toda la cuenta y las comparte con Faktovoz.

**ADR 13 · Plantillas que se aplican antes de publicar, no en el navegador.**
- *Situación.* La cabecera, el menú, la barra de escalada, el pie y el `<head>` (metadatos, Open Graph, fuentes y los 17 CSS) estaban copiados a mano en las 6 páginas. Con el tiempo dejaron de coincidir: el botón del menú móvil apuntaba a `aria-controls="nav-list"` pero ese `id` solo existía en la portada y en Presentación, solo 3 páginas tenían `canonical`, cada página pedía las fuentes de una forma y la portada era la única sin `og:site_name` ni `twitter:image`.
- *Decisión.* Separar lo común en `plantillas/` (`cabeza.html`, `barra.html`, `cabecera.html`, `pie.html`, `scripts.html`) y los datos de cada página en `plantillas/paginas.json` (título, descripción, Open Graph, scripts propios). El script `herramientas/plantillas.mjs` (Node, sin dependencias) rellena cada bloque entre dos comentarios `<!-- plantilla:… -->` y marca la página actual con `aria-current="page"`. Descarté montar la cabecera con JavaScript en el navegador (un *web component* o `fetch` de un trozo de HTML): la cabecera aparecería tarde, provocaría saltos de diseño y los buscadores y las vistas previas de redes verían la página sin menú.
- *Consecuencia.* GitHub Pages sigue sirviendo HTML estático, igual de rápido, y un cambio en el menú se hace en un solo sitio. Si una plantilla pide un dato que falta, el script falla en vez de publicar un hueco vacío. Coste: después de tocar `plantillas/` hay que ejecutar `node herramientas/plantillas.mjs`; para que no se olvide, la CI lo comprueba (ADR 15).

**ADR 14 · Que nada se mueva mientras carga (CLS).**
- *Situación.* Lighthouse medía saltos de diseño de hasta 0,41 en Noticias, 0,27 en el Juego y 0,19 en Contacto: el contenido bajaba al llegar las fuentes web, las noticias del backend y el juego, que monta su HTML con JavaScript. En Contacto, el titular «Cuéntame tu proyecto» ocupaba una línea más con la fuente final que con la provisional.
- *Decisión.* (1) **Fuentes servidas desde la propia web** (`fonts/`, licencia OFL) en lugar de Google Fonts, y precarga de las dos que se ven al abrir (Space Grotesk e Inter): llegan antes del primer pintado y se ahorran dos conexiones a otros dominios (`fonts.googleapis.com` y `fonts.gstatic.com`). Inter y Space Grotesk son variables (un fichero para todos los pesos) y van partidas en latin / latin-ext con `unicode-range`. (2) Fuentes de reserva ajustadas en `css/00-base.css` por si aun así llegan tarde: caras `@font-face` sobre Arial y Courier New con `size-adjust`, `ascent-override` y `descent-override` medidos con el navegador, para que ocupen casi lo mismo. (3) Hueco reservado para el juego (`#juego-root:empty`) y para las noticias: el aviso «Cargando noticias…» ya viene en el HTML con su altura, y el de error ocupa lo mismo.
- *Consecuencia.* Probado con un navegador retrasando las fuentes 0, 100, 300 y 2.500 ms: Contacto, Proyectos y Noticias ya no registran ningún salto, y el Juego pasa de 0,27 a menos de 0,01. Coste: las fuentes ya no se actualizan solas desde Google (hay que volver a descargarlas si quiero una versión nueva) y, si cambio de fuente, hay que volver a medir los porcentajes de la reserva.

**ADR 15 · Comprobaciones automáticas en cada push.**
- *Situación.* Los dos fallos que bajaron la nota de arquitectura (una imagen 404 y metadatos distintos en cada página) son de los que no se ven a simple vista: la web parece funcionar.
- *Decisión.* `herramientas/comprobar-enlaces.mjs` revisa sin navegador que cada `src`, `href` y `srcset` local existe, que cada anclaje `#id` y cada `aria-controls` apunta a un `id` real y que no hay `id` repetidos. La GitHub Action `.github/workflows/comprobar.yml` lo ejecuta en cada push y pull request, junto con `plantillas.mjs --comprobar`.
- *Consecuencia.* Si se rompe un enlace o una página se queda sin regenerar, la PR sale en rojo antes de llegar a `main`. Ejecutado sobre la versión anterior, el comprobador encuentra el `aria-controls` roto de 4 páginas.

---

## 🔧 Mejoras tras la revisión (27 oct 2026)

Después de entregar el proyecto se hizo una revisión con puntos de mejora. Qué se encontró y qué se hizo:

| Problema detectado | Solución |
| --- | --- |
| Error 404 en `image/gabriel-400.webp` (la `srcset` de la foto lo pedía y no existía) | Se generó la imagen de 400 px de ancho |
| Open Graph solo en `index.html` | Añadidos `og:*` y `twitter:card` en las 6 páginas, con el título y la descripción de cada una |
| Fuentes Monocraft en `.ttf` (12 ficheros de unos 400 KB) | Solo Regular y Bold, en woff2 recortado; borradas las otras 10 (ADR 11) |
| `style.css` de 187 KB en un solo fichero y con un bloque duplicado | Dividido en 17 ficheros dentro de `css/` (ADR 10) |
| `fondo-paris.webp` de unos 930 KB | Recomprimido; todos los fondos del juego pesan ahora menos de 230 KB |
| `chatbot.js` sobrescrito por error con el código del carrusel | Restaurado el chatbot Cordada desde el historial de git y reparado (le faltaba el cierre `})();` y tenía código duplicado); actualizado con las instrucciones finales. El carrusel 3D v2 vuelve a ser `carrusel.js` |
| Ranking del juego local al navegador | Ranking global permanente con backend propio, MongoDB y cron anti-hibernación (ADR 12) |

Tras los cambios se probaron las 4 skins, el cambio de idioma, el sonido, el juego, el chatbot y las APIs, sin errores en la consola.

**Pendiente o mejorable:**
- Cargar cada skin solo cuando se use, para reducir los 187 KB de CSS. Sigue pendiente: con gzip son unos 28 KB y Lighthouse ya no lo marca como problema (rendimiento 97-98 en producción).
- ~~Aviso de Chrome *"Lazy-loaded images should have explicit dimensions"* en 2 imágenes de `index.html`~~ (resuelto: todas las imágenes diferidas tienen `width` y `height`, comprobado el 15 dic).

---

## 🧗 Segunda revisión: lo que faltaba para el 10 (15 dic 2026)

La corrección de la entrega (9,60) dejó **Arquitectura** en *Competente* por tres motivos: no había componentes reutilizables ni plantillas, Lighthouse no llegaba a 90 y había metainformación incompleta. Lo de octubre (404, fuentes, CSS, Open Graph) ya estaba hecho; esto es lo que se encontró y se arregló después:

| Problema detectado | Solución |
| --- | --- |
| Cabecera, menú, pie y `<head>` copiados a mano en las 6 páginas, ya distintos entre sí | Plantillas en `plantillas/` que monta `herramientas/plantillas.mjs` (ADR 13) |
| `aria-controls="nav-list"` del menú móvil apuntando a un `id` que no existía en 4 páginas | El menú sale de la plantilla con su `id`; el comprobador de enlaces lo vigila (ADR 15) |
| `canonical` solo en 3 páginas; la portada sin `og:site_name` ni `twitter:image`; vista previa con una foto vertical en WebP | Metadatos completos en las 6 páginas e imagen propia para redes de 1200×630 en PNG (`image/og-portada.png`, hecha con `herramientas/og-portada.html`) |
| Fuentes de Google: dos dominios más, y en 4 páginas bloqueaban el primer pintado | Fuentes servidas desde `fonts/` y precargadas (ADR 14) |
| Saltos de diseño al cargar (CLS hasta 0,41 en Noticias, 0,27 en el Juego y 0,19 en Contacto) | Fuentes de reserva ajustadas y huecos reservados para el juego y las noticias (ADR 14) |
| Marcador del juego con contraste 1,6:1 (colores pensados para el canvas oscuro) | Usa las variables de color del tema y de la skin |
| Frase en rojo sobre la franja oscura final con contraste 2,97:1 | Rojo más claro en esa franja: 5,7:1 |
| QR del pie de 162 KB (2048 px) mostrado a 120 px | Versión de 360 px y 26 KB (`image/qr-web-360.webp`); Presentación sigue usando la grande |
| La foto pedía siempre la versión grande (`srcset` con el mismo fichero dos veces y un ancho que no era el real) | `srcset` con `gabriel-400.webp` (400w) y `gabriel.webp` (560w) |
| Campo del chatbot sin `id`/`name` (aviso de Chrome), tapado con un parche solo en la portada | Arreglado en `chatbot.js` y quitado el parche |

---

## 📊 Lighthouse

### Las 6 páginas (16 dic 2026)

Lighthouse 13.8 desde la línea de órdenes, una página detrás de otra y con el ordenador sin otra carga. Móvil = Moto G Power simulado (4G lenta, CPU ×4); escritorio = `--preset=desktop`. Servido en local con `npx serve`.

| Página | Móvil: rend. / acces. / prácticas / SEO | CLS móvil | LCP móvil | Escritorio: rend. / acces. / prácticas / SEO |
| --- | --- | --- | --- | --- |
| Portada | **99** / 100 / 96* / 100 | 0,004 | 1,7 s | **100** / 100 / 96* / 100 |
| Proyectos | **97** / 100 / 100 / 100 | 0 | 1,8 s | **100** / 100 / 100 / 100 |
| Contacto | **99** / 100 / 100 / 100 | 0 | 1,7 s | **100** / 100 / 100 / 100 |
| Noticias | **99** / 100 / 96* / 100 | 0 | 1,7 s | **100** / 100 / 96* / 100 |
| Juego | **97** / 100 / 100 / 100 | 0,007 | 1,7 s | **100** / 100 / 100 / 100 |
| Presentación | **92** / 100 / 100 / 66** | 0 | 3,2 s | **100** / 100 / 100 / 66** |

\* Solo en local: el backend rechaza las peticiones que llegan desde `localhost` (CORS) y Noticias busca el servidor de desarrollo en el puerto 3000. Lighthouse lo cuenta como errores de consola.
\*\* A propósito: la Presentación lleva `noindex` porque es la diapositiva de la defensa, no una página para buscadores.

Antes de esta revisión, Lighthouse medía saltos de diseño (CLS) de hasta 0,41 en Noticias, 0,27 en el Juego y 0,19 en Contacto (ADR 14). Lighthouse simula y sus números cambian entre ejecuciones: el 15 de diciembre, con el ordenador ocupado y sin `content-visibility`, la Portada dio entre 74 y 87 en móvil y el Juego entre 65 y 81.

### Portada en producción (gabi37smx.github.io/mi-web/)

Lighthouse desde las DevTools de Chrome, en una ventana de incógnito. Capturas anteriores en la carpeta [`docs/`](docs/).

| Fecha | Dispositivo simulado en el informe | Rendimiento | Accesibilidad | Prácticas | SEO |
| --- | --- | --- | --- | --- | --- |
| 16 dic 2026 | Móvil (iPhone 16 Pro emulado) | **98** | **100** | **100** | **100** |
| 16 dic 2026 | Móvil (vista adaptable de DevTools) | **97** | **100** | **100** | **100** |
| 27 oct 2026 | Móvil (iPhone emulado 375×667, ventana de incógnito) | 98 | 97 | 100 | 100 |
| 18 oct 2026 | Móvil (Moto G Power emulado, 4G lenta) | 96 | 97 | 100 | 100 |
| 18 oct 2026 | Móvil (Samsung Galaxy A55 emulado) | 98 | 97 | 100 | 100 |
| 18 oct 2026 | Escritorio (Surface Pro 10 emulado) | 97 | 97 | 100 | 100 |

El 16 de diciembre, con el iPhone 16 Pro: First Contentful Paint 1,2 s, Largest Contentful Paint 2,3 s, Total Blocking Time 40 ms, CLS 0 y Speed Index 1,7 s. Lo que Lighthouse aún sugiere es caché (GitHub Pages la fija en 10 minutos y no se puede cambiar) y ahorros de 3 a 21 KiB en imágenes, CSS y JS.

**Mejoras aplicadas:**
- Bucle del juego solo cuando es visible (`IntersectionObserver`).
- Fondos del juego en diferido (3 MB menos en la carga inicial).
- Imágenes en WebP, fuentes sin bloquear el render y valores de contraste literales.
- Fuentes Monocraft en woff2 recortadas (de 553 KB de `.ttf` en los 2 pesos usados a unos 27 KB).
- Fondos del juego recomprimidos y sin ficheros 404.
- Fuentes servidas desde la propia web y precargadas, con fuentes de reserva ajustadas para que el texto no salte (ADR 14).
- Huecos reservados para el juego y las noticias, y `content-visibility: auto` en las secciones de la portada.
- QR y foto en el tamaño en que se muestran.

---

## 📁 Estructura de ficheros

```text
mi-web/
├── index.html · proyectos.html · contacto.html · presentacion.html · noticias.html · juego.html
├── plantillas/             ← Partes comunes (cabeza, barra, cabecera, pie, scripts) + paginas.json (ADR 13)
├── herramientas/           ← plantillas.mjs (monta las páginas), comprobar-enlaces.mjs (ADR 15), og-portada.html y mejoras.py (script de las mejoras de octubre)
├── .github/workflows/      ← CI: comprueba plantillas y enlaces en cada push y PR
├── css/                    ← Estilos en 17 ficheros (00-base … 81-carrusel); el número es el orden de carga
├── juego-escalada.css      ← Estilos del juego
├── script.js               ← Interacciones generales (tema, cursor, formulario, proyectos)
├── language.js             ← Sistema de traducción ES/VA/EN
├── skin-picker.js          ← Selector de skins (topo, omarchy, minecraft, matrix)
├── matrix-effects.js · omarchy-effects.js · easter-eggs.js   ← Efectos de cada skin
├── escalador.js            ← Escalador de la barra lateral
├── carrusel.js             ← Carrusel 3D (coverflow) de certificaciones en móvil
├── chatbot.js              ← Chatbot Cordada (burbuja, panel, árbol de decisión)
├── noticias.js             ← Widget de noticias IA
├── juego-escalada.js       ← Juego "Vía al Cielo"
├── favicon.svg
├── notas.txt               ← Instrucciones del bot, recorrido del dato y 10 pruebas trampa
├── prompts/                ← Órdenes clave a la IA, con resultado y commit
├── media/                  ← Vídeo demo, póster y subtítulos
├── image/                  ← Fotos (WebP), QR, imagen para redes (og-portada.png) y fondos del juego
├── fonts/                  ← Inter, Space Grotesk y JetBrains Mono (woff2) + Monocraft para la skin Minecraft; licencias en LICENCIAS.md
├── docs/                   ← Capturas de Lighthouse e informe de auditoría de seguridad
├── .nojekyll · .gitignore
└── README.md
```

---

## 🧭 Proceso de trabajo

- **Commits:** más de 160, con versión y decisión en el mensaje (*v:36.15 arreglo botones salir y pantalla completa dentro del juego…*).
- **Ramas:** cada cambio grande en su rama (`feature/skins-infraestructura`, `refactor/juego-pagina-propia`, `fix/mejoras-finales`, `mejora/plantillas-y-rendimiento`…).
- **Issues:** 8 issues planificados y cerrados (formulario, idiomas, QR, tiempo, terminal, casos, rendimiento y documentación final).
- **Pull requests:** 10 PR, de la #7 a la #18; desde noviembre todo entra en `main` por PR (tarjetas de proyectos, fotos, limpieza y esta revisión).
- **CI:** GitHub Action que comprueba plantillas y enlaces en cada push y PR (ADR 15).
- **Releases:** v1 · Web publicada en Pages y v2.0 · Juego "Vía al Cielo" y skins.
- **Prompts archivados:** carpeta [`prompts/`](prompts/) (7 hitos, con fecha) y `notas.txt` (instrucciones y pruebas del chatbot).
- **Seguridad:** el backend tiene un informe propio en su repositorio (`docs/auditoria-seguridad.md`).

---

## ✏️ Cómo se edita una página

1. El contenido propio de cada página (lo que hay dentro de `<main>`) se edita directamente en su HTML.
2. La cabecera, el menú, la barra de escalada, el pie, los metadatos y los scripts comunes **no se tocan en los HTML**: se cambian en `plantillas/` (y el título, la descripción y el Open Graph de cada página, en `plantillas/paginas.json`).
3. Después se ejecuta:

```bash
node herramientas/plantillas.mjs        # vuelve a montar las 6 páginas
node herramientas/comprobar-enlaces.mjs # comprueba enlaces, recursos, anclajes e ids
```

No hace falta instalar nada: solo Node. Si se olvida el paso 3, la GitHub Action lo detecta en la PR.

---

## 🚀 Cómo se publica

**Frontend → GitHub Pages**
- Rama publicada: `main`
- Carpeta: raíz (`/`)
- Fichero `.nojekyll`: en la raíz para desactivar el procesador Jekyll.
- URL final: https://gabi37smx.github.io/mi-web/

**Backend → Render**
- Servicio: `portfolio-backend` en https://render.com
- URL: https://portfolio-backend-m07q.onrender.com

**Backend del ranking del juego → Render**
- Repositorio propio: `via_al_cielo`
- Puntuaciones guardadas en MongoDB.
- Un cron externo lo despierta cada 5 minutos para evitar la hibernación del plan gratuito.

---

## 🕰️ Historial de versiones

*El historial completo se puede consultar en la pestaña Commits del repositorio. Los mensajes siguen un esquema de versión semántica (vX.Y) y describen la decisión tomada.*

| Versión | Descripción |
| --- | --- |
| v1 | Primera web: estructura semántica básica |
| v2-v8 | Cursor personalizado, barra de escalada, formulario y foto personal |
| v13 | Backend online: formulario conectado a la API real |
| v15 | Selector de idiomas ES/VA/EN |
| v18 | Widget del tiempo en vivo (Open-Meteo) |
| v25 | Chatbot "Cordada" con backend propio y árbol de decisión |
| v26 | Página de noticias IA con proxy a GNews |
| v31 | Mini-juego "Vía de bloques" (Tetris) |
| v34 | 4 skins conmutables (topo, omarchy, minecraft, matrix) con selector, easter eggs y sonidos |
| v35-v36.12 | Juego "Vía al Cielo": pantallas, enemigos, ciudades, traducción ES/VA/EN y 17 pantallas |
| v36.13 | Joystick táctil en móvil (sustituye a los botones ← →) |
| v36.14 | Pantalla completa simulada en iPhone |
| v36.15 | Botones ☰ y ✕ dentro del canvas, sin tapar el marcador |
| v36.16 | Lighthouse: fondos del juego en diferido y fuentes sin bloquear |
| 20-25 oct | Juego en su propia página (`juego.html`), 9 lugares más hasta 26 pantallas, mini-jefes en el modo infinito y ranking en MongoDB |
| v37 | Mejoras tras la revisión: Open Graph en las 6 páginas, fuentes woff2, CSS dividido en `css/`, chatbot restaurado y ranking global permanente |
| v38 | Proyectos al día: mochila, Faktovoz y Vía al Cielo 3D, con su caso completo (PR #13-#17) |
| v39 | Corrección de la entrega: plantillas comunes, CI con comprobador de enlaces, CLS y contraste corregidos, imagen Open Graph propia (PR #18) |
| v40 · **release v3.0** | Lighthouse en producción (PR #19), repaso final de textos y ramas antiguas borradas: solo queda `main` |

---

## 👤 Autor

**Gabriel Vidal Badia**
- 🎓 1º DAM · IES Simarro (Xàtiva, Valencia)
- 🏅 Certificaciones Cisco: CCNA Intro, Ciberseguridad, Junior Cybersecurity Analyst Career Path
- 🎯 Enfoque: programación, inteligencia artificial y agentes
- 📫 Contacto: gabvidbad@alu.edu.gva.es
- 🐙 GitHub: @gabi37smx
- 💼 LinkedIn: gabriel-vidal-badia