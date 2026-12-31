import fs from 'node:fs/promises';
await fs.mkdir('build', { recursive: true });
await fs.copyFile('index.html', 'build/index.html');
await import('./index.mjs');
