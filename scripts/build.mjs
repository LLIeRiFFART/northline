import { cpSync, mkdirSync, readdirSync, rmSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = fileURLToPath(new URL('../', import.meta.url));
const out = path.join(root, 'dist');

// Only the generated output is replaced; source files are never modified.
rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });

const pages = readdirSync(root).filter((file) => file.endsWith('.html'));
for (const entry of [...pages, 'css', 'js', 'img']) {
  cpSync(path.join(root, entry), path.join(out, entry), { recursive: true });
}

console.log(`Built ${pages.length} pages with css/, js/ and img/ in dist/.`);
