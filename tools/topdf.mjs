#!/usr/bin/env node
/* Prints a cheat-sheet page to an A4 PDF with "Made by Sherif · page x / y" at the foot of every page.
   node tools/topdf.mjs lectures/<course>/<page>.html lectures/<course>/<name>.pdf */
import path from "node:path";
import { pathToFileURL } from "node:url";
import { createRequire } from "node:module";
const { chromium } = createRequire(import.meta.url)("playwright");
const [src, out] = process.argv.slice(2);
if (!src || !out) { console.error("usage: node tools/topdf.mjs <page.html> <out.pdf>"); process.exit(1); }
const browser = await chromium.launch();
const page = await browser.newPage();
await page.goto(pathToFileURL(path.resolve(src)).href);
await page.emulateMedia({ media: "print", colorScheme: "light" });
await page.pdf({
  path: out, format: "A4", printBackground: true, displayHeaderFooter: true, headerTemplate: "<span></span>",
  footerTemplate: `<div style="font:7pt Arial,sans-serif;width:100%;padding:0 7mm;display:flex;justify-content:space-between;color:#444"><span>${(await page.title()).replace(/&/g, "&amp;").replace(/</g, "&lt;")}</span><span>Made by Sherif · page <span class="pageNumber"></span> / <span class="totalPages"></span></span></div>`,
  margin: { top: "7mm", bottom: "9mm", left: "7mm", right: "7mm" },
});
await browser.close();
console.log(`✓ ${out}`);
