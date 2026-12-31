// Index Embedded Systems lectures, exam guidance, and the selected guide.
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import mammoth from 'mammoth';
import { getDocumentProxy, extractText } from 'unpdf';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const NOTES = path.join(ROOT, 'notes');
const OUT = path.join(ROOT, 'data', 'notes.json');
const key = process.env.GEMINI_API_KEY;
const chunks = [];
const gemini503Count = Symbol.for('semfive-notes.gemini503Count');

function add(source, text) {
  const clean = text.replace(/[\t ]+/g, ' ').trim();
  for (let i = 0; i < clean.length; i += 1200) chunks.push({ source, text: clean.slice(i, i + 1400) });
}

async function transcribe(buffer) {
  const model = process.env.GEMINI_MODEL || 'gemini-3.8-flash';
  await new Promise(resolve => setTimeout(resolve, Number(process.env.INDEX_SCANNED_PDF_DELAY_MS || 8000)));
  for (let attempt = 0; attempt < 3; attempt++) {
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'x-goog-api-key': key },
      body: JSON.stringify({ contents: [{ parts: [
        { text: 'Transcribe these Embedded Systems lecture notes faithfully. Preserve equations, register names, code, wiring steps, and diagrams as concise descriptions.' },
        { inlineData: { mimeType: 'application/pdf', data: buffer.toString('base64') } },
      ] }] }),
    });
    if (response.ok) return (await response.json()).candidates?.[0]?.content?.parts?.map(part => part.text || '').join('') || '';
    if (response.status === 503) {
      globalThis[gemini503Count] = (globalThis[gemini503Count] || 0) + 1;
      console.warn(`Gemini 503 response ${globalThis[gemini503Count]}/3 for this indexing run`);
      if (globalThis[gemini503Count] >= 3) {
        const error = new Error('Paused after 3 Gemini 503 responses; replace the API key before resuming.');
        error.code = 'GEMINI_503_LIMIT';
        throw error;
      }
    }
    if (response.status === 401 || response.status === 403) {
      const error = new Error(`Gemini ${response.status}: key or project access was denied; stopping the indexing run.`);
      error.code = 'GEMINI_AUTH_ERROR';
      throw error;
    }
    if (response.status === 503 && attempt < 2) {
      await new Promise(resolve => setTimeout(resolve, 15000 * (attempt + 1)));
      continue;
    }
    throw new Error(`Gemini ${response.status}`);
  }
  throw new Error('Gemini 503 after retries');
}

for (const relative of await fs.readdir(NOTES, { recursive: true })) {
  const file = path.join(NOTES, relative);
  if ((await fs.stat(file)).isDirectory()) continue;
  const ext = path.extname(file).toLowerCase();
  if (ext === '.txt' && await fs.stat(file.replace(/\.txt$/i, '.md')).then(() => true, () => false)) continue;
  const source = path.relative(ROOT, file).replaceAll('\\', '/');
  try {
    const buffer = await fs.readFile(file);
    if (ext === '.pdf') {
      const { text, totalPages } = await extractText(await getDocumentProxy(new Uint8Array(buffer)));
      const scanned = text.join('').length < 200 * totalPages;
      if (scanned) {
        const transcriptFile = path.join(ROOT, 'data', 'transcripts', `${source}.md`);
        let transcript = await fs.readFile(transcriptFile, 'utf8').catch(() => '');
        if ((!transcript || process.env.REFRESH_SCANNED_PDFS === 'true') && key && process.env.INDEX_SCANNED_PDFS === 'true' && buffer.length < 14e6) {
          console.log('Transcribing scanned PDF:', source);
          try {
            const freshTranscript = await transcribe(buffer);
            if (freshTranscript.trim()) transcript = freshTranscript;
          } catch (error) {
            if (error.code === 'GEMINI_503_LIMIT' || error.code === 'GEMINI_AUTH_ERROR') throw error;
            if (!transcript) throw error;
            console.warn('Could not refresh transcript; keeping saved copy:', source, error.message);
          }
          if (transcript.trim()) {
            await fs.mkdir(path.dirname(transcriptFile), { recursive: true });
            if (!await fs.readFile(transcriptFile, 'utf8').then(saved => saved === transcript, () => false)) await fs.writeFile(transcriptFile, transcript);
            console.log('Saved transcript for', source);
          }
        }
        if (transcript.trim()) add(`${source} (transcript)`, transcript);
        else console.warn('Scanned PDF needs a checked transcript:', source);
      } else {
        text.forEach((page, index) => add(`${source}, page ${index + 1}`, page));
      }
    } else if (ext === '.md' || ext === '.txt') add(source, buffer.toString('utf8'));
    else if (ext === '.docx') add(source, (await mammoth.extractRawText({ buffer })).value);
  } catch (error) {
    if (error.code === 'GEMINI_503_LIMIT' || error.code === 'GEMINI_AUTH_ERROR') throw error;
    console.warn('Could not index', source, error.message);
  }
}

const guide = await fs.readFile(path.join(ROOT, 'index.html'), 'utf8');
for (const [, id, body] of guide.matchAll(/<section class="page" id="([\w-]+)">([\s\S]*?)<\/section>/g)) {
  if (id === 'ai') continue;
  const text = body.replace(/data:image\/[\w.+-]+;base64,[^"']+/g, '[embedded image]')
    .replace(/<svg[\s\S]*?<\/svg>/g, ' ').replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/\s+/g, ' ').trim();
  add(`Embedded guide: ${id}`, text);
}

await fs.mkdir(path.dirname(OUT), { recursive: true });
await fs.writeFile(OUT, JSON.stringify(chunks));
console.log('Indexed', chunks.length, 'Embedded Systems chunks');
