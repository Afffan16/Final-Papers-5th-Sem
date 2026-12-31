# 🔌 Embedded Systems — Final Exam Guide

The selected study page is [`index.html`](index.html). It organizes the course around exam topics, with searchable explanations, lecture figures, expandable source material, past-paper practice and an Embedded-only AI tutor.

## Open the guide

- **In the semester hub:** `/embedded/`
- **Standalone Embedded Vercel project:** the project domain root `/`
- **Locally:** open [`index.html`](index.html) to study. Ask AI needs the deployed API and environment key.

## Study map

| Topic | What to review |
|---|---|
| Controllers and digital I/O | AVR, Arduino Uno and STM32 differences; ports, pin direction and device interfacing |
| Timers and counters | Internal ticks, external events, prescalers, overflow and compare calculations |
| PWM and motors | Duty cycle, H-bridge direction, motor-driver wiring and code sequence |
| UART, I²C and SPI | Signal names, clocking, transfer roles, frames, addressing and worked questions |
| ADC and sensors | Resolution, reference voltage, conversion steps, scaling and displaying readings |
| Operating systems | Exam-focus definitions and the named OS types |
| Exam practice | 2025 paper, predicted 2026 questions and code patterns |

Use **Search** to find a topic, register, formula or question. **Ask AI** answers from Embedded notes and can read attached question-paper PDFs or photos. It reports source filenames when available; check board-specific pinouts and values against the lecture material.

<details>
<summary><strong>Exam scope recorded in the supplied focus note</strong></summary>

The guide follows `notes/2026-exam-focus.md`. It emphasizes controller comparisons, communication protocols, DC-motor interfacing, STM32 seven-segment and serial work, SPI master/slave code, and ADC sensor readings. The note marks Week 10 interrupts and Week 16 STM32 timers out of scope. Week 17 slides were not supplied, so the OS review is identified as a short summary from the focus note rather than lecture-derived material.
</details>

<details>
<summary><strong>Files and tutor indexing</strong></summary>

- `notes/lectures/` — supplied lecture PDFs.
- `notes/past-papers/` — 2025 paper photos.
- `notes/2026-exam-focus.md` — readable exam-topic transcription; the original note is preserved beside it.
- `source/` — supplied conversation history kept for reference.

The committed `data/notes.json` index includes the selected guide, lecture PDFs and exam-focus note. Scanned PDFs need a reviewed transcript under `data/transcripts/`. Past-paper photos can be attached directly in Ask AI. Alternate lecture material stays in this course folder and is not published as static site files.
</details>

## Deployment

The hub publishes this guide at `/embedded/`. For an independent site, use Root Directory `embedded-system-design`, Framework **Other**, Build Command `npm run build`, and Output Directory `build`. Add `GEMINI_API_KEY` for Ask AI and optional `TAVILY_API_KEY` for web fallback. The build publishes the guide only; notes remain in the repo and feed the tutor index.

See the repo’s [deployment guide](../deployment.md) for the full setup.
