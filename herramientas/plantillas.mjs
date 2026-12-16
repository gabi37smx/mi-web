#!/usr/bin/env node
/* ============================================================
   herramientas/plantillas.mjs · Monta las partes comunes de las 6 páginas

   La web es estática (GitHub Pages sirve los HTML tal cual), así que las
   plantillas se aplican ANTES de publicar, no en el navegador:

     plantillas/paginas.json   → datos de cada página (título, descripción, OG…)
     plantillas/cabeza.html    → <head> común: metadatos, Open Graph, fuentes y CSS
     plantillas/barra.html     → barra lateral de escalada (todas menos Presentación)
     plantillas/cabecera.html  → enlace de salto + menú
     plantillas/pie.html       → pie de las páginas interiores
     plantillas/scripts.html   → scripts comunes (más los propios de cada página)

   En cada HTML, el bloque generado va entre dos comentarios:
     <!-- plantilla:cabecera … -->  …  <!-- /plantilla:cabecera -->
   Lo que hay fuera de esos comentarios es contenido propio de la página.

   Uso:
     node herramientas/plantillas.mjs              → reescribe los bloques
     node herramientas/plantillas.mjs --comprobar  → solo avisa si alguna página
                                                     no está al día (lo usa la CI)

   Variables de las plantillas:
     {{clave}}    se escapa para HTML (textos y atributos)
     {{{clave}}}  se pega tal cual (trozos de HTML)
   Si una plantilla pide una clave que no existe, el script falla: así no se
   publica nunca una página con un hueco vacío.
   ============================================================ */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const leer = (f) => fs.readFileSync(path.join(RAIZ, f), "utf8").replace(/\r\n/g, "\n");
const comprobar = process.argv.includes("--comprobar");

const datos = JSON.parse(leer("plantillas/paginas.json"));
const BLOQUES = ["cabeza", "barra", "cabecera", "pie", "scripts"];
const piezas = Object.fromEntries(BLOQUES.map((b) => [b, leer(`plantillas/${b}.html`)]));

const escapar = (s) =>
  String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function rellenar(plantilla, vars, nombre) {
  return plantilla.replace(/\{\{(\{?)\s*([a-z_]+)\s*\}?\}\}/g, (_, crudo, clave) => {
    if (!(clave in vars)) throw new Error(`plantillas/${nombre}.html pide «${clave}», que no está en paginas.json`);
    return crudo ? vars[clave] : escapar(vars[clave]);
  });
}

/* Marca la página actual: aria-current en el menú y presa iluminada en la barra de escalada */
function marcarActual(html, fichero) {
  const enlace = new RegExp(`<a href="${fichero.replace(".", "\\.")}" class="(nav-link[^"]*|climb-hold)"`, "g");
  return html.replace(enlace, (_, clase) =>
    clase === "climb-hold"
      ? `<a href="${fichero}" class="climb-hold is-active" aria-current="page"`
      : `<a href="${fichero}" class="${clase}" aria-current="page"`
  );
}

function bloque(nombre, contenido) {
  return `<!-- plantilla:${nombre} · generado desde plantillas/${nombre}.html con herramientas/plantillas.mjs: no editar aquí -->\n` +
    `${contenido.replace(/\n$/, "")}\n  <!-- /plantilla:${nombre} -->`;
}

let pendientes = 0;
for (const [fichero, propia] of Object.entries(datos.paginas)) {
  const esInicio = fichero === "index.html";
  const vars = {
    ...datos.comun,
    ...propia,
    url: datos.comun.sitio_url + (esInicio ? "" : fichero),
    inicio: esInicio ? "" : "index.html",       // prefijo de los anclajes de la portada
    logo: esInicio ? "#inicio" : "index.html",
  };

  const original = leer(fichero);
  let html = original;
  for (const nombre of BLOQUES) {
    if (nombre === "pie" && propia.pie_propio) continue;   // la portada tiene su propio pie, más completo
    if (nombre === "barra" && propia.barra === false) continue;   // Presentación va a pantalla completa
    let contenido = rellenar(piezas[nombre], vars, nombre);
    if (nombre === "barra" || nombre === "cabecera") contenido = marcarActual(contenido, fichero);

    const region = new RegExp(`<!-- plantilla:${nombre}[^>]*-->[\\s\\S]*?<!-- /plantilla:${nombre} -->`);
    if (!region.test(html)) throw new Error(`${fichero}: no tiene el bloque <!-- plantilla:${nombre} -->`);
    html = html.replace(region, () => bloque(nombre, contenido));
  }

  if (html === original) continue;
  pendientes++;
  if (comprobar) console.error(`✗ ${fichero} no está al día con las plantillas`);
  else {
    fs.writeFileSync(path.join(RAIZ, fichero), html);
    console.log(`✓ ${fichero} actualizado`);
  }
}

if (comprobar && pendientes) {
  console.error("\nEjecuta «node herramientas/plantillas.mjs» y vuelve a hacer commit.");
  process.exit(1);
}
if (!pendientes) console.log("Las 6 páginas ya están al día con las plantillas.");
