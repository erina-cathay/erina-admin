#!/usr/bin/env node
// Workaround for unfetch@5.0.0 broken `exports` field.
// The `exports."."` points to ./index.{mjs,js} but actual files live in ./dist/.
// Vite's strict ESM resolution fails; this patches it post-install.
// Tracking: developit/unfetch package.json bug.
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const pkgPath = resolve(here, '../node_modules/unfetch/package.json');

if (!existsSync(pkgPath)) {
  // unfetch isn't installed (e.g. during prune). Nothing to do.
  process.exit(0);
}

const pkg = JSON.parse(readFileSync(pkgPath, 'utf8'));
const want = { import: './dist/unfetch.mjs', default: './dist/unfetch.js' };
const cur = pkg.exports?.['.'];

if (cur?.import === want.import && cur?.default === want.default) {
  process.exit(0);
}

pkg.exports = { ...(pkg.exports ?? {}), '.': want };
writeFileSync(pkgPath, JSON.stringify(pkg, null, 2) + '\n');
console.log('[patch-unfetch] fixed exports["."] → ./dist/unfetch.{mjs,js}');
