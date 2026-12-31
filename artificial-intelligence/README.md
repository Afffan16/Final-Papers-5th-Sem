# 🧠 Artificial Intelligence — Final Exam Guide

The selected course guide is [`index.html`](index.html). It keeps the AI final material in one searchable, offline-friendly page, with Ask AI available when deployed.

## Open the guide

- **In the semester hub:** `/ai/`
- **Standalone AI Vercel project:** the project domain root `/`
- **Locally:** open [`index.html`](index.html) in a browser. Search and study content work locally; Ask AI needs the deployed API and environment key.

## Study map

| Guide section | Focus |
|---|---|
| GAN theory, code and loss | Generator/discriminator roles, training flow, PyTorch and worked loss |
| Softmax and batch normalization | Formulas, calculations and numerical practice |
| Image processing | Noise filters, sharpening, brightness and edge detection |
| YOLO | Detection concepts and code examples |
| NLP and VLM | Language tasks, vision-language models and examples |
| Practice and revision | Exam-style prompts, reveal answers, key facts and formulas |

Use **Search** in the guide to jump to a term, example, code block or answer. In **Ask AI**, ask a question or attach a PDF/photo of a paper. Ask AI uses this guide and the supplied course files; its answers show source filenames when available.

<details>
<summary><strong>What is indexed for Ask AI?</strong></summary>

The build indexes the selected `index.html`, supported lecture PDFs, and supplied `.txt`/`.md` study notes under `AI Paper/`. Alternate HTML drafts in [`AI Paper/previous-guides/`](AI%20Paper/previous-guides/README.md) are kept for reference and are not deployed or used as tutor sources. Handwritten images remain available in `AI Paper/Handwritten Notes/`; attach a paper/photo in Ask AI when you want image-based help.
</details>

<details>
<summary><strong>Add or update AI study files</strong></summary>

Put lecture PDFs and text/Markdown notes under `AI Paper/`. Keep `index.html` as the selected guide page. After changing notes, the Vercel build re-indexes them automatically. Scanned PDFs can be transcribed during build when `GEMINI_API_KEY` is configured.
</details>

## Deployment

For the hub, the root project builds this guide to `/ai/`. For an independent site, create a Vercel project with Root Directory `artificial-intelligence`, Framework **Other**, Build Command `npm run build`, and Output Directory `build`. Add `GEMINI_API_KEY`; add `TAVILY_API_KEY` only if you want web fallback.

See the repo’s [deployment guide](../deployment.md) for project settings and environment variables.
