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

// Build the AI tutor's private retrieval index from its own guide and notes.
await import('../artificial-intelligence/scripts/index.mjs');

// Build the Embedded Systems tutor's private retrieval index from its own materials.
await import('../embedded-system-design/scripts/index.mjs');

// Build the Formal Methods index beside its own course material.
await import('../formal-methods/scripts/index.mjs');
