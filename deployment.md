# Vercel deployment

This repository can run as one semester hub or as a hub plus standalone course projects connected to the same GitHub repository. Vercel supports multiple projects from a monorepo by setting a different Root Directory for each project ([monorepo guide](https://vercel.com/docs/monorepos)).

## Main semester hub

This is the recommended project. It serves the course selector and all three course routes from one deployment:

- `/` — semester hub
- `/ai/` — Artificial Intelligence
- `/formal-methods/` — Formal Methods, including its tutor
- `/embedded/` — Embedded Systems

In Vercel, import the repository and use:

| Setting | Value |
|---|---|
| Project name | `final-papers-hub` (suggested) |
| Root Directory | repository root (`./`) |
| Framework Preset | Other |
| Build Command | `npm run build` |
| Output Directory | `public` |
| Install Command | `npm install` or the detected default |

Add these environment variables to the Production and Preview environments as needed:

| Variable | Use |
|---|---|
| `GEMINI_API_KEY` | Course tutors; one-time scan transcription only when explicitly enabled |
| `TAVILY_API_KEY` | Optional web search fallback for course tutors |
| `GEMINI_MODEL` | Optional model override used for the tutor and scanned-PDF transcription |
| `GEMINI_LITE_MODEL` | Optional fast tutor model override |

Keep the keys in Vercel's Environment Variables settings. Do not put them in the repository. The root Vercel build reads the committed indexes in each course's `data/notes.json`; it does not run indexers or call Gemini. Run `npm run index` locally after changing course materials and commit the refreshed JSON with your changes. Native PDF text is extracted locally. Scanned PDFs need a transcript under that course's `data/transcripts/` folder.

To create transcripts once from your computer, keep `GEMINI_API_KEY` in the ignored root `.env`, then run this in PowerShell from the repository root:

```powershell
$env:INDEX_SCANNED_PDFS = 'true'
node --env-file=.env scripts/index-all.mjs
Remove-Item Env:INDEX_SCANNED_PDFS
```

Check the generated Markdown under each course's `data/transcripts/`, correct OCR mistakes, then run `npm run index` and commit both the transcripts and refreshed indexes. Leave `INDEX_SCANNED_PDFS` unset in Vercel for ordinary deployments.

## Separate course projects

Create another Vercel project for the same GitHub repo for each course you want on its own domain. Set the project's Root Directory to the folder in the table. Leave the hub project rooted at the repository root.

| Project name (suggested) | Root Directory | Framework | Build Command | Output Directory |
|---|---|---|---|---|
| `final-papers-ai` | `artificial-intelligence` | Other | `npm run build` | `build` |
| `final-papers-formal-methods` | `formal-methods` | Other | `npm run build` | `build` |
| `final-papers-embedded` | `embedded-system-design` | Other | `npm run build` | `build` |

### AI

The AI project builds the selected guide into `build/` and exposes its tutor as `/api/chat`. Add `GEMINI_API_KEY`; `TAVILY_API_KEY` is optional. Its build indexes the selected guide, PDFs in `AI Paper/`, and the supplied text/Markdown exam notes. It ignores the alternate HTML drafts as tutor sources.

### Formal Methods

The `formal-methods/` folder includes its own `api/`, `scripts/`, `package.json`, `vercel.json`, and notes index. Add `GEMINI_API_KEY` for the tutor and scanned-PDF transcription. `TAVILY_API_KEY` remains optional. The build copies the course guide to `build/` and writes the notes file used by the tutor.

### Embedded Systems

The Embedded project builds `embedded-system-design/index.html` into `build/` and exposes its tutor as `/api/chat`. Add `GEMINI_API_KEY`; `TAVILY_API_KEY` is optional. Its build indexes the Embedded guide, lecture PDFs and exam-focus note. The PDFs, paper photos and archived chat history stay in the GitHub repo and are not published as static files.

## Deploy after a change

1. Commit and push the changes to GitHub.
2. Open **Deployments** in Vercel and confirm each connected project has a new deployment.
3. Open each deployment's URL and check the course page. For the hub, check `/`, `/ai/`, `/formal-methods/`, and `/embedded/`.
4. In each course project with Ask AI, send a short tutor question to confirm its API key and course-specific indexed notes are available.
5. Add a custom domain under **Settings → Domains** for each project you want to use directly.

For a static site with no build output directory, Vercel's Other preset serves `.` by default. The standalone AI project uses that behavior; the hub and other course projects specify build output folders ([Vercel build settings](https://vercel.com/docs/builds/configure-a-build)).
