# 📚 Final Papers – 5th Semester

Two exam-killers, one repo.

| | **🤖 AI Exam Preparation** | **🔣 Formal Methods** |
|---|---|---|
| **Live** | [`formal-methods-5th-sem.vercel.app`](https://formal-methods-5th-sem.vercel.app/AI_everything.html) · [ai-exam-prep-bahria.vercel.app](https://ai-exam-prep-bahria.vercel.app) | [`formal-methods-5th-sem.vercel.app`](https://formal-methods-5th-sem.vercel.app) |
| **What it is** | Everything for the AI final in one HTML file — GANs, numericals, vision, YOLO, NLP & VLMs, plus a hidden-answer practice deck | Full course walkthrough (LTL → Z → TLA+) **with an AI tutor** that answers from your own lecture notes, searches the web when notes run out, and solves question papers from photos |
| **Install?** | None. Download [`AI_everything.html`](AI_everything.html), open it, study. Works offline (fonts need internet). | None. It's a website. |

> ⚠️ Keep `AI_everything.html` at the repo root **and** in `public/` — the live sites are published from those paths. Don't move it.

---

## 🤖 AI Exam Preparation

One page, zero dependencies, all the answers:

- **GANs** — architecture, the four training steps, PyTorch-on-MNIST code, and BCE loss worked by hand
- **Numericals** — softmax and batch norm, the exact kinds of problems the teacher sets on slides
- **Image processing** — every filter (Gaussian/median/bilateral), sharpening, Canny/Sobel/Laplacian, LoG
- **YOLO** — v1 architecture from first principles, v5 detection code
- **Language & vision-language** — sentiment, QA, translation, summarization, chatbots, BLIP / LLaVA / CLIP / PaLI
- **The fun part:** a **Practice** section with "change the code" tasks and questions whose answers hide until you press reveal, plus a **Revision** sheet of key values and formulas

Try the code in [Google Colab](https://colab.research.google.com/) — the pages don't run it for you, so point image paths at your own files (e.g. `/content/cat1.PNG`).

## 🔣 Formal Methods — with a tutor that actually reads your notes

The guide at the [domain root](https://formal-methods-5th-sem.vercel.app) walks through **LTL (future, past, mixed), Z & Object-Z refinements, regex → automata determinization, model checking, BDDs and TLA+**, with past papers and their solutions.

The **AI tutor** isn't a generic chatbot. It:
1. **RAG-greps your own lecture PDFs** and cites the source in answers
2. **Falls back to the web** (Tavily search) when the notes don't cover it, showing where it found things
3. **Reads photos** — snap a question paper, get each question answered in order
4. **Runs on two free tiers**: everyday concept questions go to `gemini-3.5-flash-lite` (fast); proofs, past papers, images and formula-heavy questions go to `gemini-3.8-flash` with thinking on. Both run on the same key's free quota, so the stronger tier is rarely rate-limited into the ground. Override the model choices with `GEMINI_LITE_MODEL` / `GEMINI_MODEL` in Vercel's env vars.

### Put it to the test

Copy a question into the tutor and see it work:

> **Easy (notes + sources):** *"Explain the O formula (until) in Past LTL. Write the trace ⟨σ₋₁, σ₀, σ₁⟩ on which Ḡ F̄ p holds but F̄ Ḡ p fails."*
>
> **Medium (should cite lecture notes):** *"Show each of the six steps in a model checking run on the LTL formula (a → G b) with the states S₀ and S₁ we drew in class, and write which fairness condition applies."*
>
> **Web-fallback test (notes don't cover it):** *"What's the difference between a Büchi acceptance condition and a Streett (generalized Büchi) condition, with a tiny ω-word example on each acceptance set?"*
>
> **Image test:** upload a photo of a past-paper question → it should solve it question by question.

---

## 🛠️ Setup (for anyone rebuilding this)

1. Drop your lectures (PDF, DOCX, TXT or MD) into `docs/formalmethods/` — PPT files must be saved as PDF
2. Keep this repo **private**; the notes are yours
3. [Vercel](https://vercel.com) → **Add New Project** → import this repo → **keep the defaults**
   - Framework: *Other* · Build Command: `npm run build` (auto) · **Output Directory: `public`** (important — `/` must serve the Formal Methods page)
4. Environment Variables — create the **required** ones with scope that includes *Build* and *Production*, **no quotes** around values (optional model overrides below):

   | Variable | Needed for |
   |---|---|
   | `GEMINI_API_KEY` | ⭐ required — build transcribes scanned PDFs, and the tutor answers with it |
   | `TAVILY_API_KEY` | web search for the tutor (the app degrades gracefully without it) |
   | `GEMINI_LITE_MODEL` | optional — small/fast tutor tier (default `gemini-3.5-flash-lite`) |
   | `GEMINI_MODEL` | optional — strong tutor tier (default `gemini-3.8-flash`) |

5. Push → Vercel reruns `scripts/index.mjs`, re-indexes everything into `data/notes.json`, and ships it. New lecture files? Push them.

> 💡 The build talks to Gemini (it transcribes any PDF that comes back as a scanned image). Each deploy costs some of that quota — `GEMINI_API_KEY` is why it's a *build* variable, not just runtime.

## 📁 Repo layout

| Where | What |
|---|---|
| `AI_everything.html` + `public/AI_everything.html` | the AI guide, root copy for the repo, `public/` copy for this domain |
| `public/index.html` | Formal Methods guide + search + AI-tutor chat (served at `/`) |
| `api/chat.js` | the tutor: Gemini over notes, optional Tavily web search, image questions |
| `scripts/index.mjs` | deploy-time indexer: `docs/formalmethods/` → `data/notes.json` |
| `docs/formalmethods/` | **your** lecture files (the tutor's brain) |
| `vercel.json`, `package.json` | function config + build deps (`mammoth`, `unpdf`) |

**Making changes:** edit a file, open it locally if it's HTML, push — Vercel does the rest. No build step for the AI guide; the Formal Methods app rebuilds on every push.