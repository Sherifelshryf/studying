#!/usr/bin/env node
/* Opens every built page in Chromium and plays it like a student: answers each part
   (one wrong answer, then the right one), checks the next part unlocks, switches
   language, scores the final quiz, and checks for JS errors and sideways scrolling
   on a phone-sized screen. Screenshots go to the folder given by --shots=<dir>.

   node tools/check.mjs [lectures/<course>/<file>.html ...] [--shots=<dir>] */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const { chromium } = require("playwright");
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const args = process.argv.slice(2);
const shots = args.find(a => a.startsWith("--shots="))?.slice(8);
let pages = args.filter(a => !a.startsWith("--")).map(a => path.resolve(a));
if (!pages.length) {
  const walk = d => fs.existsSync(d) ? fs.readdirSync(d, { withFileTypes: true }).flatMap(e => e.isDirectory() ? walk(path.join(d, e.name)) : e.name.endsWith(".html") ? [path.join(d, e.name)] : []) : [];
  pages = walk(path.join(ROOT, "lectures")).sort();
}
pages.push(path.join(ROOT, "index.html"));
if (shots) fs.mkdirSync(shots, { recursive: true });

const browser = await chromium.launch();
let failures = 0;
const fail = (f, m) => { failures++; console.error(`  ✗ ${path.relative(ROOT, f)}: ${m}`); };

for (const file of pages) {
  const rel = path.relative(ROOT, file);
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", e => errors.push(e.message));
  page.on("console", m => { if (m.type() === "error" && !/fonts\.(googleapis|gstatic)|cdnjs|ERR_|net::/.test(m.text())) errors.push(m.text()); });
  await page.goto(pathToFileURL(file).href, { waitUntil: "domcontentloaded" });
  await page.waitForTimeout(150);

  if (rel === "index.html") {
    const cards = await page.locator(".card").count();
    if (shots) await page.screenshot({ path: path.join(shots, "index.png"), fullPage: true });
    errors.forEach(e => fail(file, `JS error: ${e}`));
    console.log(`✓ index.html (${cards} cards)`);
    await ctx.close();
    continue;
  }

  if (await page.evaluate(() => typeof LECTURE === "undefined")) {
    errors.forEach(e => fail(file, `JS error: ${e}`));
    console.log(`- ${rel}: hand-made page, only checked for JS errors`);
    await ctx.close();
    continue;
  }
  const info = await page.evaluate(() => ({ langs: LANGS, n: NPARTS, parts: LECTURE.parts[LANGS[0]].map(p => p.q.correct), final: (LECTURE.final?.[LANGS[0]] || []).map(q => q.correct) }));
  if (await page.locator("section.part.locked").count() !== info.n - 1) fail(file, "fresh page should show every part except the first as locked");
  if (shots) await page.screenshot({ path: path.join(shots, rel.replace(/[\\/]/g, "_") + "-start.png") });

  for (let i = 0; i < info.n; i++) {
    const box = page.locator(`.opts[data-part="${i}"]`);
    const wrongJ = info.parts[i] === 0 ? 1 : 0;
    await box.locator(`.opt[data-j="${wrongJ}"]`).click();
    if (!(await page.locator(`#fb-${i}.bad`).count())) fail(file, `part ${i + 1}: wrong answer gave no "bad" feedback`);
    await box.locator(`.opt[data-j="${info.parts[i]}"]`).click();
    const opened = await page.evaluate(() => unlocked);
    if (opened !== i + 1) { fail(file, `part ${i + 1}: right answer did not unlock the next part (unlocked=${opened})`); break; }
  }
  if (await page.locator("section.part.locked").count()) fail(file, "parts still locked after answering everything");

  if (info.langs.length > 1) {
    await page.click("#langBtn");
    const dir = await page.evaluate(() => document.documentElement.dir);
    if (dir !== (info.langs[1] === "ar" ? "rtl" : "ltr")) fail(file, `language switch did not flip direction (dir=${dir})`);
    if (await page.locator("section.part.locked").count()) fail(file, "progress lost after switching language");
    await page.click("#langBtn");
  }

  if (info.final.length) {
    for (let i = 0; i < info.final.length; i++) await page.locator(`.opts[data-fq="${i}"] .opt[data-j="${info.final[i]}"]`).click();
    await page.click("#scoreBtn");
    const txt = await page.textContent("#scoreBox");
    const full = await page.evaluate(() => T().score(num(LECTURE.final[lang].length), num(LECTURE.final[lang].length)));
    if (!txt.startsWith(full)) fail(file, `all-correct final quiz did not give full marks: "${txt}"`);
  }
  if (shots) await page.screenshot({ path: path.join(shots, rel.replace(/[\\/]/g, "_") + "-desktop.png"), fullPage: true });

  for (const l of info.langs) {
    await page.setViewportSize({ width: 375, height: 800 });
    await page.evaluate(L => { lang = L; renderAll(false); }, l);
    await page.waitForTimeout(100);
    const over = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    if (over > 1) fail(file, `${l}: page scrolls sideways on a 375px phone by ${over}px`);
    if (shots) await page.screenshot({ path: path.join(shots, rel.replace(/[\\/]/g, "_") + `-phone-${l}.png`), fullPage: false });
  }

  errors.forEach(e => fail(file, `JS error: ${e}`));
  console.log(`✓ ${rel}: ${info.n} parts, ${info.final.length} final questions, ${info.langs.join("/")}`);
  await ctx.close();
}
await browser.close();
if (failures) { console.error(`${failures} problem(s) found`); process.exit(1); }
