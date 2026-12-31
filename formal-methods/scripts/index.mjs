// Turns everything in notes/ into searchable notes at deploy time.
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import mammoth from 'mammoth';
import { getDocumentProxy, extractText } from 'unpdf';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIR = path.join(ROOT, 'notes'), key = process.env.GEMINI_API_KEY, notes = [];
const add = (source, text) => { const t = text.replace(/[ \t]+/g, ' ').trim(); for (let i = 0; i < t.length; i += 1300) notes.push({ source, text: t.slice(i, i + 1500) }); };

async function transcribe(buf) {
  const model = process.env.GEMINI_MODEL || 'gemini-3.8-flash';
  const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
    method: 'POST', headers: { 'content-type': 'application/json', 'x-goog-api-key': key },
    body: JSON.stringify({ contents: [{ parts: [{ text: 'Transcribe all text in this document. Describe each diagram in words.' }, { inlineData: { mimeType: 'application/pdf', data: buf.toString('base64') } }] }] })
  });
  if (!r.ok) throw new Error('Gemini ' + r.status);
  return (await r.json()).candidates[0].content.parts.map(p => p.text || '').join('');
}

for (const name of await fs.readdir(DIR, { recursive: true })) {
  const file = path.join(DIR, name), ext = path.extname(name).toLowerCase();
  if ((await fs.stat(file)).isDirectory()) continue;
  try {
    const buf = await fs.readFile(file);
    if (ext === '.pdf') {
      const { text, totalPages } = await extractText(await getDocumentProxy(new Uint8Array(buf)));
      const scanned = text.join('').length < 200 * totalPages;
      if (scanned) {
        const transcriptFile = path.join(ROOT, 'data', 'transcripts', `${name}.md`);
        let transcript = await fs.readFile(transcriptFile, 'utf8').catch(() => '');
        if (!transcript && key && process.env.INDEX_SCANNED_PDFS === 'true' && buf.length < 14e6) {
          transcript = await transcribe(buf);
          if (transcript.trim()) {
            await fs.mkdir(path.dirname(transcriptFile), { recursive: true });
            await fs.writeFile(transcriptFile, transcript);
            console.log('Saved transcript for', name);
          }
        }
        if (transcript.trim()) add(`${name} (transcript)`, transcript);
        else console.warn('Scanned PDF needs a checked transcript:', name);
      } else text.forEach((t, i) => add(`${name}, page ${i + 1}`, t));
    } else if (ext === '.docx') add(name, (await mammoth.extractRawText({ buffer: buf })).value);
    else if (ext === '.txt' || ext === '.md') add(name, buf.toString());
    else console.warn('Skipped (use PDF, DOCX, TXT or MD):', name);
  } catch (e) { console.warn('Could not read', name, e.message); }
}
// The guide itself is also a source.
const html = await fs.readFile(path.join(ROOT, 'index.html'), 'utf8');
for (const [, id, body] of html.matchAll(/<section class="page" id="(\w+)">(.*?)<\/section>/gs))
  if (id !== 'ai' && id !== 'home') add('Guide: ' + id, body.replace(/<svg.*?<\/svg>/gs, '').replace(/<[^>]+>/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&'));
const DATA = path.join(ROOT, 'data');
await fs.mkdir(DATA, { recursive: true });
await fs.writeFile(path.join(DATA, 'notes.json'), JSON.stringify(notes));
console.log('Indexed', notes.length, 'chunks');
