// Publish the top-level course folders into Vercel's configured public directory.
import fs from 'node:fs/promises';

const courses = [
  ['artificial-intelligence', 'ai'],
  ['formal-methods', 'formal-methods'],
  ['embedded-system-design', 'embedded'],
];

for (const [source, route] of courses) {
  const destination = `public/${route}`;
  await fs.mkdir(destination, { recursive: true });
  await fs.copyFile(`${source}/index.html`, `${destination}/index.html`);
}

// Preserve the old AI URL for saved links and bookmarks.
await fs.copyFile('artificial-intelligence/index.html', 'public/AI_everything.html');

// Tutor indexes are generated locally with `npm run index` and committed beside
// their course materials. Vercel packages those files without calling Gemini.
