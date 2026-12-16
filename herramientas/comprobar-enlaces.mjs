#!/usr/bin/env node
/* ============================================================
   herramientas/comprobar-enlaces.mjs · Busca enlaces y recursos rotos

   Revisa las 6 páginas sin abrir el navegador:
     · cada src / href / srcset / poster local apunta a un fichero que existe
       (así no vuelve a pasar el 404 de image/gabriel-400.webp);
     · cada anclaje (#id o pagina.html#id) lleva a un id que existe en esa página
       (así no vuelve a pasar lo de Presentación, con enlaces a #sobre-mi que no estaban);
     · cada aria-controls / aria-labelledby / aria-describedby / for apunta a un id que existe;
     · no hay ids repetidos en una misma página.
   Los enlaces externos (https://, mailto:, tel:) no se comprueban: dependen de otros.

   Uso: node herramientas/comprobar-enlaces.mjs   (sale con error si encuentra algo)
   ============================================================ */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const paginas = Object.keys(JSON.parse(fs.readFileSync(path.join(RAIZ, "plantillas/paginas.json"), "utf8")).paginas);

const sinComentarios = (html) => html.replace(/<!--[\s\S]*?-->/g, "").replace(/<noscript>[\s\S]*?<\/noscript>/g, "");
const ids = new Map(paginas.map((p) => {
  const html = sinComentarios(fs.readFileSync(path.join(RAIZ, p), "utf8"));
  return [p, [...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])];
}));

/* ids que crean los scripts al arrancar (no están en el HTML) */
const IDS_DINAMICOS = new Set(["juego"]);

const errores = [];
for (const pagina of paginas) {
  const html = sinComentarios(fs.readFileSync(path.join(RAIZ, pagina), "utf8"));
  const propios = ids.get(pagina);

  const repetidos = propios.filter((id, i) => propios.indexOf(id) !== i);
  for (const id of new Set(repetidos)) errores.push(`${pagina}: id repetido «${id}»`);

  const urls = [
    ...[...html.matchAll(/\s(?:src|href|poster)="([^"]+)"/g)].map((m) => m[1]),
    ...[...html.matchAll(/\ssrcset="([^"]+)"/g)].flatMap((m) => m[1].split(",").map((s) => s.trim().split(/\s+/)[0])),
  ];
  for (const url of urls) {
    if (/^(https?:|mailto:|tel:|data:|javascript:)/.test(url) || url.includes("${")) continue;
    const [ruta, ancla] = url.split("#");
    const destino = ruta === "" ? pagina : ruta;
    if (ruta && !fs.existsSync(path.join(RAIZ, decodeURI(ruta)))) {
      errores.push(`${pagina}: «${url}» no existe`);
      continue;
    }
    if (ancla && ids.has(destino) && !ids.get(destino).includes(ancla) && !IDS_DINAMICOS.has(ancla)) {
      errores.push(`${pagina}: «${url}» apunta a #${ancla}, que no existe en ${destino}`);
    }
  }

  for (const m of html.matchAll(/\s(aria-controls|aria-labelledby|aria-describedby|for)="([^"]+)"/g)) {
    for (const id of m[2].split(/\s+/)) {
      if (!propios.includes(id)) errores.push(`${pagina}: ${m[1]}="${id}" apunta a un id que no existe`);
    }
  }
}

if (errores.length) {
  console.error(errores.map((e) => "✗ " + e).join("\n"));
  console.error(`\n${errores.length} problema(s) en los enlaces.`);
  process.exit(1);
}
console.log(`✓ Enlaces, recursos, anclajes e ids correctos en las ${paginas.length} páginas.`);
