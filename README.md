# Study guides

Interactive study pages for university courses, one page per lecture, section,
or lab. Written for students studying alone for an exam. Each part is in
Egyptian Arabic (English technical terms kept in English), with a full
English version.

## Features

- **One idea per part.** Each part has a short explanation, an example, a
  common mistake, and a link back to earlier parts.
- **Check questions.** A question at the end of each part unlocks the next
  one.
- **Drills.** Slide exercises turned into click-to-answer drills.
- **Final quiz.** Points back to the part to reread for each wrong answer.
- **Quick review sheet** at the end of every page, and a review mode that
  opens all parts at once.
- **Arabic and English**, switchable on every page, plus light and dark
  themes.
- **Progress saved in the browser** (localStorage).
- **Exam revision pages** per course: a midterm review, flashcards with a
  quiz, and a printable cheat sheet (also saved as a PDF).
- Each built page is a single self-contained HTML file that works on a phone.
  It opens offline; web fonts and math formulas (KaTeX) load from a CDN when
  online.

## Courses covered

| Course | Pages |
| --- | --- |
| Machine Learning | Lectures 1 to 9, Labs 1 to 3, midterm and final reviews, flashcards, cheat sheets |
| Big Data | Lectures -1, 00, 02, 03, 04, Sections 1 to 3, midterm review, flashcards, cheat sheet |
| Web Programming | Weeks 1 to 6, Labs 1 to 4, midterm review, flashcards, cheat sheet |

## Tech stack

- Plain HTML, CSS, and JavaScript. No framework and no npm dependencies for
  the build.
- Node.js scripts to validate the content and build the pages.
- KaTeX (from a CDN) for math.
- Playwright and Chromium for the optional page checker.
- Hosted on Vercel (see `vercel.json`).

## How to use

Open `index.html`, or any file in `lectures/`, in a browser.

## Adding a lecture

Write the content as `src/<course>/<NN>-<slug>.js`. The file format is
described in `CLAUDE.md`. Naming decides where a page is listed on the index:
`01-…` for lectures, `s01-…` for sections, `lab01-…` for labs, `r01-…` for
revision pages. Images for a course go in `src/<course>/assets/`.

Then build:

```bash
node tools/build.mjs            # validate and build lectures/ and index.html
node tools/build.mjs --check    # validate only, write nothing
node tools/check.mjs            # play every page through in Chromium (needs Playwright)
```

`check.mjs` answers each part like a student, checks that the next part
unlocks, switches language, scores the final quiz, and looks for JavaScript
errors and sideways scrolling on a phone-sized screen. Add `--shots=<dir>` to
save screenshots.

`CLAUDE.md` also holds the instructions used to turn slides into a page with
Claude Code: attach the slides and say which course and lecture they are.

## Hosting

The site deploys to Vercel from this repo. Every push runs `tools/build.mjs`
and publishes `index.html` and `lectures/`. Ways to add things:

- **Raw slides:** push them to `materials/<course>/`. This folder is not
  deployed.
- **A content file:** add `src/<course>/<NN>-<slug>.js`. Vercel builds it.
- **A finished HTML page:** drop it into `lectures/<course>/`. It is listed on
  the index by its `<title>`.

## Project structure

```
src/<course>/        lecture content files (and assets/ for images)
engine/template.html shared page engine: layout, styles, quiz logic
tools/build.mjs      validates src/ and builds lectures/ and index.html
tools/check.mjs      plays every built page through in Chromium
tools/topdf.mjs      prints a cheat-sheet page to an A4 PDF
lectures/<course>/   built pages, cheat sheet PDFs
materials/           raw slides (not deployed)
index.html           list of all pages, grouped by course
```

## License

MIT, Sherif Mohamed Samir. See [LICENSE](LICENSE).

The license covers the code and study pages written for this repository. The
original lecture slides these pages are based on belong to their authors and
are not part of this repository.
