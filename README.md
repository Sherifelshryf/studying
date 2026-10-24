# Study guides

Interactive study pages, one per lecture: short parts in Egyptian Arabic (English terms kept in English)
with a full English version, a check question that unlocks each next part, slide exercises as drills,
a final quiz that points back to the part to reread, and a review sheet.

Open `index.html` (or any file in `lectures/`) in a browser. Each page is a single file that also works
offline and on a phone; progress is saved in the browser.

## Adding a lecture

Start a Claude Code session on this repo, attach the slides (PDF, .pptx, photos or text), and say which
course and lecture it is. `CLAUDE.md` holds the full instructions Claude follows.

By hand: write `src/<course>/<NN>-<slug>.js` (format in `CLAUDE.md`), then

```
node tools/build.mjs     # validate and build lectures/ + index.html
node tools/check.mjs     # play every page through in Chromium
```

## Hosting

The site deploys to Vercel from this repo: every push rebuilds `index.html` and `lectures/` and
publishes them. Ways to add things:

- Raw slides for Claude to turn into a page: push them to `materials/<course>/`, then ask Claude to
  build what's new.
- A content file: `src/<course>/<NN>-<slug>.js` (sections `s01-…`, labs `lab01-…`). Vercel builds it.
- A finished HTML page: drop it into `lectures/<course>/`. It is listed on the index by its `<title>`.
