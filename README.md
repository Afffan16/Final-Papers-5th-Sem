# 📚 Final Papers — 5th Semester

**One study hub for the semester. Topic notes, past papers, search, and course-specific AI tutors in one repo.**

**Made by Muhammad Affan bin Aamir.**

> **Start studying:** open the [semester hub](public/index.html), then choose a course. Each guide also works as a standalone page.

## Choose a course

| Course | Open the guide | What’s inside |
|---|---|---|
| 🧠 **Artificial Intelligence** | [Guide and tutor](artificial-intelligence/index.html) · [Course README](artificial-intelligence/README.md) | GANs, numericals, image processing, YOLO, NLP/VLMs, practice, revision, searchable notes and Ask AI |
| 📐 **Formal Methods** | [Guide and tutor](formal-methods/index.html) · [Course README](formal-methods/README.md) | LTL, Z/Object-Z, automata, model checking, TLA+, solved papers, search and Ask AI |
| 🔌 **Embedded Systems** | [Guide and tutor](embedded-system-design/index.html) · [Course README](embedded-system-design/README.md) | AVR/Arduino/STM32, timers, PWM, motors, serial protocols, ADC, past papers, search and Ask AI |

<details>
<summary><strong>Show the route map</strong></summary>

| Course | Main Vercel hub route | Standalone project route |
|---|---|---|
| Semester hub | `/` | — |
| AI | `/ai/` | `/` |
| Formal Methods | `/formal-methods/` | `/` |
| Embedded Systems | `/embedded/` | `/` |

The standalone route is the root of that course’s own Vercel project.
</details>

## A quick study loop

1. Open the course README for its topic map and exam scope.
2. Use **Search** to jump to a term, formula, or worked answer.
3. Try the **Practice** or **Past Paper** section before revealing solutions.
4. Use **Ask AI** for an explanation or upload a question paper/photo. Check its source notes and verify calculations against your lectures.

<details>
<summary><strong>How to run the hub locally</strong></summary>

From the repository root:

```powershell
npm install
npm run index
npm run build
```

Run `npm run index` locally after changing a course guide or source notes. It refreshes the three `data/notes.json` files without Gemini calls by using extracted text and saved transcripts. Commit those updated files with your content changes. The Vercel build only publishes the hub and course pages; tutors read the committed indexes. Generated `public/` copies remain ignored by Git. For Vercel settings, see [deployment.md](deployment.md).
</details>

## Repo map

| Folder/file | Role |
|---|---|
| `artificial-intelligence/` | Selected AI guide, lecture material, tutor API and indexer |
| `formal-methods/` | Formal Methods guide, papers, tutor API and lecture indexer |
| `embedded-system-design/` | Topic guide, lecture PDFs, paper photos, exam focus and tutor API/indexer |
| `public/index.html` | Main course selector |
| `scripts/build.mjs` | Copies course pages into the hub’s deploy output |
| `scripts/index-all.mjs` | Refreshes each course’s local tutor index before you commit changes |
| `api/` | Main hub API routes for course-specific tutors |
| `deployment.md` | Root and standalone Vercel project setup |

<details>
<summary><strong>Why are <code>scripts/</code> and <code>api/</code> at the repo root?</strong></summary>

- `scripts/build.mjs` creates each course route under `public/`. `npm run index` refreshes each course's committed `data/notes.json` locally before a push, so Vercel doesn't re-index or call Gemini during deployment.
- `api/` contains the main hub’s Vercel entry points: `/api/chat`, `/api/ai-chat`, and `/api/embedded-chat`. Each entry point forwards to the matching tutor inside its course folder. Those course-local handlers let the guides work when deployed as standalone Vercel projects too.

</details>

## Deployment and keys

The hub project uses `npm run build` and outputs `public`. Run `npm run index` before pushing changes to course material, then commit the refreshed course indexes. `GEMINI_API_KEY` is only used for tutor answers; `TAVILY_API_KEY` enables optional web fallback. Keep secrets in Vercel’s Environment Variables, never in this repo.

<details>
<summary><strong>What happens when a tutor gets a question?</strong></summary>

Each course has its own note index and API route. The tutor searches that course’s guide/notes, answers from matching excerpts first, and reports the source filenames. Paper uploads are sent as temporary request images for solving; the app does not save chat history on the server.
</details>

## Keep the notes useful

- Add new lecture material to the matching course’s `notes/` or source-material folder.
- Keep one selected guide as the course page; archive alternate drafts separately.
- Update that course’s README when the topic coverage or exam scope changes.
- Commit refreshed `data/notes.json` files when course content changes. Don’t commit `.env` files or generated `public/` course copies.
