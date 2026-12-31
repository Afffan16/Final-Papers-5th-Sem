# 📐 Formal Methods — Final Exam Guide

The selected guide is [`index.html`](index.html). It brings the course topics, solved papers, revision, search and a notes-grounded AI tutor together in one page.

## Open the guide

- **In the semester hub:** `/formal-methods/`
- **Standalone Formal Methods Vercel project:** the project domain root `/`
- **Locally:** open [`index.html`](index.html) to study. Ask AI needs its deployed API and environment key.

## Study map

| Topic group | Guide sections |
|---|---|
| Temporal logic | Future LTL, past LTL, mixed LTL, practice timeline |
| Z notation | Structures, relations/operators, functions/sequences and Object-Z |
| Automata | Regular expressions to finite automata and Büchi automata |
| Verification | Model checking, BDDs, TLA+/TLC, worked safety examples |
| Exam practice | Solved papers, predicted paper, practice and revision |

Use **Search** to find a formula, definition, past-paper question or worked example. In **Ask AI**, ask a concept question or upload a paper/photo. The tutor retrieves from this course’s notes first and cites source filenames when available.

<details>
<summary><strong>Lecture and paper files</strong></summary>

Course PDFs live in [`notes/`](notes/). The committed `data/notes.json` index includes supported PDFs and selected guide text. Scanned lecture pages need a reviewed transcript under `data/transcripts/`; Vercel does not call Gemini to transcribe them during a normal build.
</details>

<details>
<summary><strong>Add new Formal Methods notes</strong></summary>

Place supported PDF, DOCX, TXT or Markdown files in `notes/`, then run `npm run index` from the repository root. Commit the refreshed `formal-methods/data/notes.json` with the source change. Keep files that differ in content, even when their lecture titles look similar.
</details>

## Deployment

The main hub publishes this guide at `/formal-methods/`. For an independent site, use Root Directory `formal-methods`, Framework **Other**, Build Command `npm run build`, and Output Directory `build`. Add `GEMINI_API_KEY`; `TAVILY_API_KEY` is optional web fallback.

See the repo’s [deployment guide](../deployment.md) for the full setup.
