# Prompt: dejar la web de 10 según la corrección (15 dic 2026)

**Mi orden a la IA (mensaje real):**

> "revisa el proyecto de mi web y dejalo perfecto segun lo que pedia el profe edu en este comentario y los requisitos de aula en la nube, creo que ya estaba pero revisa y corrige algo para dejarlo de 10 que nos quedamos a las puertas."

Junto al mensaje pegué la corrección completa de la entrega 1 (nota 9,60): la rúbrica, los dos informes (modelo del centro y Claude Opus) y las áreas de mejora.

**Qué pedía la corrección para el 10:** arquitectura en *Excelente* (componentes reutilizables o plantillas, Lighthouse ≥ 90 y ADR) y medios sin avisos (fuentes, imagen 404, peso de imágenes).

**Qué encontró la IA al revisar:**
- Casi todo lo de la corrección ya estaba hecho el 26-27 oct (woff2, CSS dividido, Open Graph, 404, fondo de París). Faltaba lo de *componentes reutilizables o plantillas*: la cabecera, el menú, el pie y el `<head>` estaban copiados a mano en las 6 páginas y ya no coincidían.
- En 4 páginas el botón del menú móvil tenía `aria-controls="nav-list"`, pero ese `id` solo existía en la portada y en Presentación.
- Lighthouse medido otra vez sobre la web publicada: contraste bajo en el marcador del juego (1,6:1) y en la franja final de Noticias, saltos de diseño al llegar las fuentes, las noticias y el juego (CLS de hasta 0,41) y un QR de 162 KB que se ve a 120 px.

**Qué se implementó:** plantillas que se aplican antes de publicar (`plantillas/` + `herramientas/plantillas.mjs`, ADR 13), un comprobador de enlaces y una GitHub Action que revisa las dos cosas en cada push (ADR 15), fuentes de reserva ajustadas y huecos reservados para que no salte nada (ADR 14), fuentes servidas desde la propia web y precargadas, contrastes corregidos, QR de 26 KB, `srcset` de la foto bien puesto, imagen Open Graph propia de 1200×630 y el campo del chatbot con `id`/`name` (fuera el parche temporal).

**Mi parte:** decidir qué se pedía, pasar la corrección y la rúbrica, revisar la PR, probarla y decidir si se fusiona.

**Rama / PR:** `mejora/plantillas-y-rendimiento`.

**Comprobación (16 dic):** mismas alturas de sección que en main en las 6 páginas; capturas de página completa con las 4 skins sin más cambios que los buscados (fuente local, foto, QR y hueco de Noticias); Lighthouse en móvil entre 92 y 99 en rendimiento y CLS ≤ 0,007 en las 6 páginas, y 100 en escritorio (tabla en el README).
