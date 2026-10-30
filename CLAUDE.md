# Study guides

This repo turns lecture material (PDF slides, .pptx, photos of the board, notes, pasted text) into one
interactive HTML study page per lecture. `lectures/machine-learning/01-introduction.html` is the reference:
match its tone, depth and structure for every new lecture.

```
src/<course>/<NN>-<slug>.js     lecture content (the only thing you write per lecture)
src/<course>/assets/            images used by that course's lectures (optional)
engine/template.html            shared page engine: CSS, layout, quiz logic (edit once, rebuild all)
tools/build.mjs                 validates src/ and writes lectures/**.html + index.html
tools/check.mjs                 opens each built page in Chromium and plays it through
lectures/<course>/<NN>-<slug>.html   built, self-contained pages (commit them)
index.html                      list of all pages, grouped by course → lectures / sections / labs
materials/<course>/             raw slides the user pushed (PDF, pptx, images); not deployed
vercel.json                     Vercel runs tools/build.mjs on every push and serves dist/
```

The site is hosted on Vercel, linked to this GitHub repo: every push to the default branch rebuilds
and redeploys. A failed build (validation error) leaves the previous version live.

If the user says they pushed new material, or asks to "build what's new", look for slide files
anywhere in the repo (they may push a folder like `Big Data/` instead of `materials/`) that have no
matching page in `src/` yet, build each one as below, then `git mv` the file into
`materials/<course>/` named like its page (`03-five-vs (Lec_02).pdf`) so it's clear what is done.

## When the user sends a lecture

1. **Read everything, including the pictures.** Work in the scratchpad, never inside the repo.
   - PDF: `pdftotext -layout file.pdf out.txt`, then render pages with
     `pdftoppm -r 70 -png file.pdf <scratch>/slide` and look at every page image. Diagrams, arrows,
     tables and labels inside figures carry content that the text dump loses or scrambles.
   - .pptx: `soffice --headless --convert-to pdf --outdir <scratch> file.pptx`, then as above.
   - Photos / screenshots: read them directly. Unreadable bits: ask, don't guess.
   - A "section" or lab is handled the same way as a lecture.
2. **Place it.** Course folder = short English kebab-case name (`machine-learning`, `operating-systems`).
   File = two-digit number + slug: lecture `02-knn.js`, section `s02-numpy.js`, lab `lab02-pandas.js`,
   revision `r01-midterm-review.js` (the prefix decides the group on the index page;
   `kind:"lecture"|"section"|"lab"|"review"` overrides it). If the course already
   has lectures, read the previous lecture's src file first so parts can link back to it.
   If course name or lecture number is unclear from the material, ask once.
3. **Plan the parts.** One part per idea, in slide order; usually 8 to 18 parts. Every slide's content
   lands in some part: nothing is skipped, nothing invented and attributed to the slides.
4. **Write `src/<course>/<NN>-<slug>.js`** in the format below, then run
   `node tools/build.mjs` and fix every error (read the warnings too).
5. **Test it:** `node tools/check.mjs lectures/<course>/<file>.html --shots=<scratchpad>/shots` and look
   at the screenshots (desktop, both phone languages).
6. **Commit and push** (that deploys it), then send the built `.html` to the user with SendUserFile (it is a single
   self-contained file that opens offline) and say in two or three lines what the lecture covers.

## How to write it

The reader is an Egyptian university student studying alone for an exam. Default: two languages.
- **`ar`**: Egyptian colloquial Arabic (عامية مصرية), the way a good friend explains it the night
  before the exam. Every technical term stays in English, wrapped in `<span class="en">…</span>`
  (short ones inline like "الـ model" are fine without the span). Never translate a term the exam
  will use in English.
- **`en`**: the same content in plain English. A full parallel version, not a summary: same parts,
  same ids, same order, same `correct` index, same tables.
- If the user asks for one language only, give only that key in `parts`, `meta`, `final`, etc.;
  the language button hides itself.

Every part has these fields, and each box has one job:

| field | job |
|---|---|
| `idea` | The one or two sentences to remember if nothing else sticks. |
| `body` | The explanation, faithful to the slides: definitions word-for-word where they matter, numbers exact, the slide's own tables and lists. Say what a diagram shows in words ("the slide draws three nested circles…"). Then explain *why*. |
| `example` | A concrete, everyday case (local is good: taxi driver, exam, bank loan) that makes the idea obvious. Your own, not from the slides. |
| `mistake` | The specific wrong belief or exam trap for this idea, and the correct version. Not generic advice. |
| `linkback` | How this connects to an earlier part (or an earlier lecture). The first part of lecture 1 may say there is nothing before it. |
| `q` | One check question that needs understanding, not wording recall. Four options, all plausible; `why` explains the right answer and why the tempting wrong one is wrong. |

Style: direct sentences, no filler, no emojis, no "in this part we will…". Prefer a small table over a
long paragraph when the slide compares things. Keep claims to what the material supports; when you
add background the slides do not contain, it goes in `example`, or is marked as extra in the body.

The rest of the page:
- `final`: 10 to 15 questions over the whole lecture, mixing recall, "which type is this", and traps.
  Each has `part` (the part id to revisit) and `why`. Don't reuse the per-part questions verbatim.
- `drills`: whenever the slides contain an exercise, or a "classify each case" idea, turn it into a
  drill (each item gets a button per choice).
- `keyPoints`: 5 to 8 lines for the night before the exam.
- `glossary`: every term introduced, one line each.
- `tables`: extra review tables (grading, formulas, complexity, comparisons).
- Option order is shuffled by the engine (stable per question), so write the right answer anywhere.

## Content format

```js
/* <Course> · Lecture N · <title>. Source: <file name the user sent>. */
const AR=[
{id:"p1", title:"…",
 idea:"…",
 body:`<p>…</p><ul><li><span class="en">Term</span>: …</li></ul><table>…</table>
       <h3>…</h3><div class="drill" data-drill="cr"></div>`,
 example:"…", mistake:"…", linkback:"…",
 q:{text:"…", opts:["…","…","…","…"], correct:2, why:"…"}},
/* … */
];
const EN=[ /* same ids, same order, same correct */ ];

const LECTURE={
key:"<course>/<NN>",               // localStorage key; never change it after publishing
title:"<Course> - Lecture N",       // browser tab
course:{ar:"<Course>",en:"<Course>"},
number:N,                           // order on the index page
math:false,                         // true → $x^2$ and $$…$$ render with KaTeX
meta:{
 ar:{title:"مذاكرة <Course> · Lecture N", sub:"<topic> · <term> · شرح بالعامية والمصطلحات بالإنجليزي",
     intro:"",                      // optional extra intro paragraph(s), HTML
     foot:'المحتوى كله مأخوذ من سلايدات <span class="en">…</span>.'},
 en:{title:"<Course> · Lecture N", sub:"<topic> · <term> · study guide", foot:'All content comes from the <span class="en">…</span> slides.'}
},
parts:{ar:AR,en:EN},
drills:{cr:{choices:[{v:"C",label:"Classification"},{v:"R",label:"Regression"}],   // label may be {ar,en}
  ar:[{t:"…",a:"R",why:"…"}], en:[{t:"…",a:"R",why:"…"}]}},
final:{ar:[{text:"…",opts:[…],correct:1,part:"p4",why:"…"}], en:[…]},
keyPoints:{ar:["…"],en:["…"]},
glossary:[["Term","المعنى بالعامية","Meaning in English"]],
tables:[{title:{ar:"…",en:"…"},head:{ar:["…","…"],en:["…","…"]},en:[0],rows:[["Quizzes","10%"]]}]  // en: columns styled as English terms; a cell may be {ar,en}
};
```

Building blocks available inside `body` (all styled for light and dark mode, RTL and LTR):
- `<table>`, `<ul>`, `<ol>`, `<h3>`, `<strong>`, `<code>`, `<pre><code>…</code></pre>` for code.
- Diagrams: prefer inline SVG inside `<figure class="fig">…<figcaption>…</figcaption></figure>`,
  drawn with `stroke="currentColor"` / `fill="var(--accent-soft)"` etc. so dark mode works.
- A slide figure that can't be redrawn: crop it from the rendered page (Pillow is installed), save
  under `src/<course>/assets/` (PNG/JPG, keep it under ~150 KB), and use
  `<figure class="fig"><img src="asset:name.png" alt="…"><figcaption>…</figcaption></figure>`.
  The build inlines it, so the page stays one file.
- Math (`math:true`): inside JS strings every LaTeX backslash must be doubled (`$\\theta$`,
  `$\\frac{a}{b}$`), otherwise `\t`, `\f`, `\b` turn into control characters. The build catches those.

## Changing the look or behaviour

Edit `engine/template.html` only, then `node tools/build.mjs && node tools/check.mjs`; every lecture
picks up the change. Never hand-edit pages built from `src/` or `index.html`; they are overwritten.
A ready-made `.html` page dropped straight into `lectures/<course>/` (no src file) is kept as is and
listed on the index under its `<title>`.
