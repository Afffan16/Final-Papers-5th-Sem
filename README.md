# Final Papers – 5th Semester

Study material for 5th-semester final exams. The repo holds two guides:

1. **Artificial Intelligence Exam Preparation** — theory, code and worked numericals on a single page (`AI_everything.html`).
2. **Formal Methods Exam Preparation** — a web app (`public/`) with topic notes, past-paper solutions, search and an AI tutor that solves uploaded question papers.

## AI Exam Preparation

- **Online:** <https://ai-exam-prep-bahria.vercel.app>
- **On your own device:** download [`AI_everything.html`](AI_everything.html) and open it in a browser. There is nothing to install. The images are inside the file, so it also works offline; only the web fonts need a connection.

GitHub shows the file's source code rather than the page, so download it to read it.

Don't move or rename `AI_everything.html` — the deployed site is published from that path.

### What it covers

| Group | Topic | Contents |
| --- | --- | --- |
| Generative models | GAN theory | Generator and discriminator, architecture, training steps |
| | GAN code | PyTorch GAN trained on MNIST |
| | GAN loss | Worked binary cross-entropy (BCE) loss cases |
| Numericals | Softmax | Teacher example and two slide problems |
| | Batch norm | Teacher example and slide problem |
| Vision | Noise filters | Gaussian, median and bilateral blur |
| | Sharpen, brightness | Sharpening kernel, unsharp mask, brightness |
| | Edge detection | Canny, Sobel, Laplacian, Laplacian of Gaussian |
| | YOLO | YOLOv1 architecture |
| | YOLO code | Object detection with YOLOv5 |
| Language | NLP | Sentiment analysis, question answering, translation, summarization, chatbot |
| | VLM | Vision-language models: BLIP, LLaVA, CLIP, PaLI (PaliGemma) |
| Before the exam | Practice | "Change the code" tasks and questions with hidden answers |
| | Revision | Key values and formulas in brief |

### Using the page

- Pick a topic from the side menu. On a phone, tap **Topics** to open it.
- Use **Copy** above a code block to copy the code.
- Use **Light / dark** in the bottom corner to switch theme.
- In **Practice**, try each question before opening its answer.

The code samples are for study and are not run by the page. To try them, use a Python notebook such as Google Colab, and change the image paths (for example `/content/cat1.PNG`) to your own files.

## Formal Methods app

`public/index.html` covers the course (LTL, Z and Object-Z, automata, Büchi, model checking, BDD, TLA+) and has an **AI tutor** built on Gemini: it answers from your own notes, can search the web through Tavily when the notes fall short, and can solve question papers from photos.

### Setup

1. Put your lectures (PDF, DOCX, TXT or MD) in `docs/formalmethods/`. Save PPT files as PDF.
2. Keep the repository **private** — it contains your lecture files.
3. In Vercel: **Add New Project**, import the repository, keep the default settings.
4. Add the environment variables, then **Deploy**:
   - `GEMINI_API_KEY` — required: the AI tutor, and transcoding of scanned PDFs during the build
   - `TAVILY_API_KEY` — optional: enables web search for the AI tutor
5. After adding lecture files, push to GitHub; Vercel rebuilds the notes automatically.

The build step (`scripts/index.mjs`) runs on every deploy: it extracts text from everything in `docs/formalmethods/` into `data/notes.json`, using Gemini to transcribe PDFs that are scanned images. That's why `GEMINI_API_KEY` is also needed at build time.

## Repository files

| File | Purpose |
| --- | --- |
| `AI_everything.html` | The complete AI guide, including its styles, script and images |
| `public/index.html` | Formal Methods guide, search and AI-tutor page |
| `api/chat.js` | Serverless function behind the AI tutor (Gemini, your notes; optional Tavily web search) |
| `scripts/index.mjs` | Build script that indexes `docs/formalmethods/` into `data/notes.json` |
| `docs/formalmethods/` | Your lecture files (PDF, DOCX, TXT or MD) |
| `data/` | Generated notes index — not committed (`.gitignore`) |
| `vercel.json` | Function configuration for the AI tutor |
| `package.json` | Build dependencies (`mammoth`, `unpdf`) |

## Making changes

- **AI guide:** edit `AI_everything.html` and open it in a browser to check the result. There is no build step.
- **Formal Methods app:** edit `public/index.html`; changes to `docs/formalmethods/` are re-indexed on the next deploy, so just push.