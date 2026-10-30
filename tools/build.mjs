#!/usr/bin/env node
/* Builds every lecture in src/<course>/<nn-slug>.js into a self-contained page at
   lectures/<course>/<nn-slug>.html, then regenerates index.html.

   node tools/build.mjs            validate + build everything
   node tools/build.mjs --check    validate only, write nothing
   node tools/build.mjs src/x/y.js validate + build one lecture (index is still rebuilt) */
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SRC = path.join(ROOT, "src");
const OUT = path.join(ROOT, "lectures");
const TEMPLATE = fs.readFileSync(path.join(ROOT, "engine", "template.html"), "utf8");
const MATH_HEAD = `<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/KaTeX/0.16.9/katex.min.css">
<script defer src="https://cdnjs.cloudflare.com/ajax/libs/KaTeX/0.16.9/katex.min.js"></script>
<script defer src="https://cdnjs.cloudflare.com/ajax/libs/KaTeX/0.16.9/contrib/auto-render.min.js"></script>`;
const MIME = { ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".gif": "image/gif", ".webp": "image/webp", ".svg": "image/svg+xml" };

const args = process.argv.slice(2);
const checkOnly = args.includes("--check");
const only = args.filter(a => !a.startsWith("--")).map(a => path.resolve(a));

function listSources(dir) {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap(e => {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) return e.name === "assets" ? [] : listSources(p);
    return e.name.endsWith(".js") ? [p] : [];
  }).sort();
}

/* ---------- validation ---------- */
function validate(L, file) {
  const errs = [], warns = [];
  const E = m => errs.push(m), W = m => warns.push(m);
  if (!L || typeof L !== "object") return { errs: ["file must end by defining const LECTURE={...}"], warns };
  for (const k of ["key", "title", "meta", "parts"]) if (!L[k]) E(`missing LECTURE.${k}`);
  if (!L.parts) return { errs, warns };
  const langs = Object.keys(L.parts);
  if (!langs.length || langs.some(l => !["ar", "en"].includes(l))) E(`parts must be keyed by "ar" and/or "en", got ${langs.join(",")}`);
  const base = L.parts[langs[0]] || [];
  if (!base.length) E("no parts");
  for (const l of langs) {
    const ps = L.parts[l];
    if (!L.meta?.[l]?.title) E(`meta.${l}.title missing`);
    if (ps.length !== base.length) E(`parts.${l} has ${ps.length} parts but parts.${langs[0]} has ${base.length}`);
    const ids = new Set();
    ps.forEach((p, i) => {
      const at = `parts.${l}[${i}]${p?.id ? ` (${p.id})` : ""}`;
      for (const k of ["id", "title", "idea", "body", "q"]) if (!p[k]) E(`${at}: missing ${k}`);
      for (const k of ["example", "mistake"]) if (!p[k]) W(`${at}: no ${k} box`);
      if (i > 0 && !p.linkback) W(`${at}: no linkback box`);
      if (ids.has(p.id)) E(`${at}: duplicate id`); ids.add(p.id);
      if (base[i] && p.id !== base[i].id) E(`${at}: id differs from parts.${langs[0]}[${i}].id (${base[i].id})`);
      const q = p.q; if (!q) return;
      if (!q.text || !Array.isArray(q.opts) || q.opts.length < 2) E(`${at}: q needs text and at least 2 opts`);
      if (!(Number.isInteger(q.correct) && q.correct >= 0 && q.correct < (q.opts?.length || 0))) E(`${at}: q.correct out of range`);
      if (!q.why) E(`${at}: q.why missing (shown when the answer is right)`);
      const bq = base[i]?.q;
      if (bq && l !== langs[0] && (bq.correct !== q.correct || bq.opts?.length !== q.opts?.length)) E(`${at}: q.correct/opts count differs from parts.${langs[0]}`);
      for (const m of (p.body || "").matchAll(/data-drill="([^"]+)"/g))
        if (!L.drills?.[m[1]]) E(`${at}: body uses drill "${m[1]}" but LECTURE.drills.${m[1]} is not defined`);
    });
  }
  for (const [id, d] of Object.entries(L.drills || {})) {
    const vs = new Set((d.choices || []).map(c => c.v));
    if (vs.size < 2) E(`drills.${id}: needs at least 2 choices {v,label}`);
    for (const l of langs) {
      if (!Array.isArray(d[l])) { E(`drills.${id}.${l} missing`); continue; }
      if (d[l].length !== d[langs[0]]?.length) E(`drills.${id}.${l}: item count differs between languages`);
      d[l].forEach((it, i) => { if (!it.t || !vs.has(it.a)) E(`drills.${id}.${l}[${i}]: needs t and an a that is one of the choices`); });
    }
  }
  if (L.final) {
    const ids = new Set(base.map(p => p.id));
    for (const l of langs) {
      const qs = L.final[l];
      if (!Array.isArray(qs)) { E(`final.${l} missing`); continue; }
      if (qs.length !== L.final[langs[0]].length) E(`final.${l}: question count differs between languages`);
      qs.forEach((q, i) => {
        const at = `final.${l}[${i}]`;
        if (!q.text || !Array.isArray(q.opts) || q.opts.length < 2) E(`${at}: needs text and at least 2 opts`);
        if (!(Number.isInteger(q.correct) && q.correct >= 0 && q.correct < (q.opts?.length || 0))) E(`${at}: correct out of range`);
        const b = L.final[langs[0]][i];
        if (b && l !== langs[0] && b.correct !== q.correct) E(`${at}: correct differs from final.${langs[0]}[${i}]`);
        if (q.part && !ids.has(q.part)) E(`${at}: part "${q.part}" is not a part id`);
        if (!q.part) W(`${at}: no part link`);
        if (!q.why) W(`${at}: no why`);
      });
    }
  } else W("no final quiz");
  if (L.glossary) L.glossary.forEach((r, i) => { if (r.length < 1 + langs.length) E(`glossary[${i}]: needs [term, ${langs.join(", ")}]`); });
  /* a backslash eaten by a JS string (\t in \theta, \f in \frac, \b in \beta, \v in \vec, \r in \rho) */
  const bad = [];
  (function walk(v, p) {
    if (typeof v === "string") { const m = v.match(/[\t\r\b\f\v]/); if (m) bad.push(`${p} (near "${v.slice(Math.max(0, m.index - 15), m.index + 15).replace(/[\t\r\b\f\v]/g, "⟨?⟩")}")`); }
    else if (v && typeof v === "object") for (const [k, x] of Object.entries(v)) walk(x, `${p}.${k}`);
  })(L, "LECTURE");
  bad.forEach(b => E(`control character in ${b}: write LaTeX backslashes doubled (\\\\theta) or use String.raw`));
  if (L.math) {
    for (const l of langs) L.parts[l].forEach(p => {
      if ((((p.body || "") + p.idea).match(/\$/g) || []).length % 2) W(`parts.${l} ${p.id}: odd number of $ signs (math:true treats $..$ as formulas)`);
    });
  }
  return { errs, warns };
}

/* ---------- build ---------- */
/* Each image is embedded once, in an ASSETS map; the page swaps src="asset:x" for it at render time,
   so an image used in both the ar and en parts isn't stored twice. */
function inlineAssets(code, file) {
  const dir = path.join(path.dirname(file), "assets");
  const assets = {};
  const out = code.replace(/src=(["'])asset:([\w./-]+)\1/g, (m, q, name) => {
    const p = path.join(dir, name);
    if (!fs.existsSync(p)) throw new Error(`${path.relative(ROOT, file)}: asset not found: ${path.relative(ROOT, p)}`);
    const mime = MIME[path.extname(p).toLowerCase()];
    if (!mime) throw new Error(`unsupported asset type: ${name}`);
    assets[name] ??= `data:${mime};base64,${fs.readFileSync(p).toString("base64")}`;
    return `data-asset=${q}${name}${q}`;
  });
  return out + `\nconst ASSETS=${JSON.stringify(assets)};`;
}

const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

let failed = false;
const built = [];
const sources = listSources(SRC);
for (const file of sources) {
  const rel = path.relative(SRC, file);
  let L;
  const code = fs.readFileSync(file, "utf8");
  try { L = vm.runInNewContext(code + "\n;typeof LECTURE==='undefined'?undefined:LECTURE", {}, { filename: file }); }
  catch (e) { console.error(`✗ ${rel}: does not run: ${e.message}`); failed = true; continue; }
  const { errs, warns } = validate(L, file);
  warns.forEach(w => console.warn(`  ! ${rel}: ${w}`));
  if (errs.length) { errs.forEach(e => console.error(`  ✗ ${rel}: ${e}`)); failed = true; continue; }
  const outRel = rel.replace(/\.js$/, ".html");
  built.push({ L, outRel });
  if (checkOnly || (only.length && !only.includes(file))) { console.log(`✓ ${rel}`); continue; }
  const outFile = path.join(OUT, outRel);
  const home = path.relative(path.dirname(outFile), path.join(ROOT, "index.html")).split(path.sep).join("/");
  const data = inlineAssets(code, file).replace(/<\/script/gi, "<\\/script");
  const html = TEMPLATE
    .replace("__TITLE__", () => esc(L.title))
    .replace("__MATH_HEAD__", () => (L.math ? MATH_HEAD : ""))
    .replace("__HOME__", () => home)
    .replace("/*__LECTURE__*/", () => data);
  fs.mkdirSync(path.dirname(outFile), { recursive: true });
  fs.writeFileSync(outFile, html);
  console.log(`✓ ${rel} → lectures/${outRel} (${(html.length / 1024).toFixed(0)} KB)`);
}

/* ---------- index.html ---------- */
/* Lists every page in lectures/: the ones built from src/, plus any ready-made .html dropped
   in by hand (titled from its <title>). Grouped by course folder, then lectures / sections / labs. */
const KINDS = [["lecture", "Lectures"], ["section", "Sections"], ["lab", "Labs"], ["review", "Revision"]];
const kindOf = (file, L) => L?.kind || (/^(s|sec|section)[-_ ]?\d/i.test(file) ? "section" : /^(l|lab)[-_ ]?\d/i.test(file) ? "lab" : /^(r|rev|review)[-_ ]?\d/i.test(file) ? "review" : "lecture");
const pretty = dir => dir.split(/[-_]/).map(w => w.length <= 3 && w === w.toUpperCase() ? w : w[0].toUpperCase() + w.slice(1)).join(" ");
if (!checkOnly && !failed) {
  const name = (n, l) => (n && typeof n === "object" ? n[l] || n.en || n.ar : n) || "";
  const courses = new Map();
  const course = dir => { if (!courses.has(dir)) courses.set(dir, { name: "", items: [] }); return courses.get(dir); };
  for (const { L, outRel } of built) {
    const [dir, file] = outRel.split(path.sep);
    const c = course(dir); c.name ||= name(L.course, "en");
    const langs = Object.keys(L.parts), n = L.parts[langs[0]].length, nf = L.final?.[langs[0]]?.length || 0;
    c.items.push({ href: `lectures/${dir}/${file}`, kind: kindOf(file, L), number: L.number, file,
      title: L.meta.en?.title || L.meta[langs[0]].title, sub: L.meta.en?.sub || L.meta[langs[0]].sub || "",
      meta: `${n} parts${nf ? ` · ${nf}-question quiz` : ""}${langs.length > 1 ? " · AR / EN" : ""}`, key: L.key, n });
  }
  const builtSet = new Set(built.map(b => b.outRel.split(path.sep).join("/")));
  const walk = d => fs.existsSync(d) ? fs.readdirSync(d, { withFileTypes: true }).flatMap(e => e.isDirectory() ? walk(path.join(d, e.name)) : e.name.endsWith(".html") ? [path.join(d, e.name)] : []) : [];
  for (const f of walk(OUT)) {
    const rel = path.relative(OUT, f).split(path.sep).join("/");
    if (builtSet.has(rel)) continue;
    const parts = rel.split("/"), file = parts.at(-1), dir = parts.length > 1 ? parts[0] : "other";
    const t = (fs.readFileSync(f, "utf8").match(/<title>([^<]*)<\/title>/i)?.[1] || file.replace(/\.html$/, "")).trim();
    course(dir).items.push({ href: `lectures/${rel}`, kind: kindOf(file), number: +(file.match(/\d+/)?.[0] ?? NaN), file, title: t, sub: "", meta: "" });
  }
  const sections = [...courses.entries()].sort((a, b) => a[0].localeCompare(b[0])).map(([dir, c]) => {
    const groups = KINDS.map(([k, label]) => [label, c.items.filter(i => i.kind === k)
      .sort((a, b) => ((a.number || 0) - (b.number || 0)) || a.file.localeCompare(b.file))]).filter(g => g[1].length);
    return `<section><h2>${esc(c.name || pretty(dir))}</h2>
${groups.map(([label, items]) => `${groups.length > 1 || label !== "Lectures" ? `<h3>${label}</h3>` : ""}
<div class="grid">${items.map(i => `<a class="card" href="${esc(i.href)}"${i.key ? ` data-key="${esc(i.key)}" data-n="${i.n}"` : ""}>
  <span class="num">${Number.isFinite(i.number) ? esc(i.number) : ""}</span>
  <span class="t">${esc(i.title)}</span>
  ${i.sub ? `<span class="sub">${esc(i.sub)}</span>` : ""}${i.meta ? `<span class="meta">${esc(i.meta)}</span>` : ""}
  <span class="bar"><span></span></span><span class="prog"></span>
</a>`).join("\n")}</div>`).join("\n")}</section>`;
  }).join("\n");
  const index = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Study Guides</title>
<link href="https://fonts.googleapis.com/css2?family=Tajawal:wght@400;700&family=Inter:wght@400;500;700;800&display=swap" rel="stylesheet">
<style>
:root{--bg:#f6f6f4;--surface:#fff;--surface-2:#f0f0ee;--text:#1c1c1a;--muted:#6b6b66;--line:#e0e0db;--accent:#4f46c9;--accent-soft:#eceafb;--ok:#17795e}
@media (prefers-color-scheme: dark){:root:not([data-theme="light"]){--bg:#131316;--surface:#1b1b20;--surface-2:#232329;--text:#ececf0;--muted:#9d9da8;--line:#2f2f37;--accent:#9c93ff;--accent-soft:#272343;--ok:#5fd3ad}}
:root[data-theme="dark"]{--bg:#131316;--surface:#1b1b20;--surface-2:#232329;--text:#ececf0;--muted:#9d9da8;--line:#2f2f37;--accent:#9c93ff;--accent-soft:#272343;--ok:#5fd3ad}
*{box-sizing:border-box}
body{margin:0;background:var(--bg);color:var(--text);font-family:'Inter',system-ui,sans-serif;line-height:1.6}
main{max-width:1000px;margin:0 auto;padding:32px 16px 60px}
h1{font-size:1.8rem;margin:0 0 4px}
.lead{color:var(--muted);margin:0 0 28px}
h2{font-size:1.15rem;margin:28px 0 12px}
h3{font-size:.82rem;color:var(--muted);text-transform:uppercase;letter-spacing:.05em;margin:18px 0 10px}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(270px,1fr));gap:14px}
.card{display:flex;flex-direction:column;gap:3px;background:var(--surface);border:1px solid var(--line);border-radius:14px;padding:16px 18px;text-decoration:none;color:var(--text)}
.card:hover{border-color:var(--accent)}
.num{font-size:.75rem;font-weight:700;color:var(--accent);background:var(--accent-soft);align-self:flex-start;padding:2px 10px;border-radius:99px}
.num:empty{display:none}
.t{font-weight:800;margin-top:6px}
.sub,.meta,.prog{font-size:.84rem;color:var(--muted)}
.bar{height:4px;background:var(--surface-2);border-radius:99px;margin-top:10px;overflow:hidden}
.bar span{display:block;height:100%;width:0;background:var(--ok)}
.card:not([data-key]) .bar{display:none}
.empty{color:var(--muted)}
</style>
</head>
<body>
<main>
<h1>Study Guides</h1>
<p class="lead">One page per lecture: short parts, a check question after each, a final quiz and a review sheet.</p>
${sections || '<p class="empty">No lectures yet.</p>'}
</main>
<script>
try{const th=localStorage.getItem("study_theme"); if(th) document.documentElement.setAttribute("data-theme",th);}catch(e){}
document.querySelectorAll(".card[data-key]").forEach(c=>{
  let u=0; try{u=parseInt(localStorage.getItem(c.dataset.key)||"0",10)||0;}catch(e){}
  const n=+c.dataset.n; if(!u) return;
  c.querySelector(".bar span").style.width=Math.min(100,u/n*100)+"%";
  c.querySelector(".prog").textContent=u>=n?"Finished":u+" / "+n+" parts done";
});
</script>
</body>
</html>
`;
  fs.writeFileSync(path.join(ROOT, "index.html"), index);
  const total = [...courses.values()].reduce((a, c) => a + c.items.length, 0);
  console.log(`✓ index.html (${total} page${total === 1 ? "" : "s"})`);
}
if (!sources.length) console.log("No lectures in src/ yet.");
process.exit(failed ? 1 : 0);
