// Runs after `vite build`: writes the page text and Google's business data
// straight into dist/index.html, so search engines and link previews
// see the full page without running JavaScript.
import { readFileSync, writeFileSync, rmSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const htmlPath = resolve(root, "dist/index.html");
const serverDir = resolve(root, "dist-server");

const { render, structuredData } = await import(
  pathToFileURL(resolve(serverDir, "entry-server.js")).href
);

const jsonLd = structuredData()
  .map(
    (data) =>
      `<script type="application/ld+json">${JSON.stringify(data).replace(
        /</g,
        "\\u003c"
      )}</script>`
  )
  .join("\n    ");

let html = readFileSync(htmlPath, "utf8");
if (!html.includes("<!--structured-data-->") || !html.includes('<div id="root"></div>')) {
  throw new Error("index.html is missing the prerender placeholders");
}
html = html
  .replace("<!--structured-data-->", jsonLd)
  .replace('<div id="root"></div>', `<div id="root">${render()}</div>`);

writeFileSync(htmlPath, html);
rmSync(serverDir, { recursive: true, force: true });
console.log("Prerendered dist/index.html");
