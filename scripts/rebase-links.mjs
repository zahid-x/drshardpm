// Rewrites root-relative links ("/about/", "/img/...") in the built site so it
// works when served from a subfolder, e.g. GitHub Pages at /drshardpm/artisan/.
// Usage: node scripts/rebase-links.mjs /drshardpm/artisan
import { readdirSync, readFileSync, writeFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const base = (process.argv[2] || '').replace(/\/$/, '');
if (!base) { console.error('Pass a base path, e.g. /drshardpm/artisan'); process.exit(1); }

const walk = (dir) => readdirSync(dir).flatMap((f) => {
  const p = join(dir, f);
  return statSync(p).isDirectory() ? walk(p) : [p];
});

let changed = 0;
for (const file of walk('dist').filter((f) => /\.(html|css)$/.test(f))) {
  const src = readFileSync(file, 'utf8');
  const out = src
    // href/src/srcset/content attributes that start with a single "/" and aren't already based
    .replace(/(\s(?:href|src|srcset)=")\/(?!\/)/g, (m, a, off, s) => (s.startsWith(base, off + a.length) ? m : `${a}${base}/`))
    .replace(/url\(\/(?!\/)/g, `url(${base}/`);
  if (out !== src) { writeFileSync(file, out); changed++; }
}
console.log(`Rebased links in ${changed} files to ${base}/`);
