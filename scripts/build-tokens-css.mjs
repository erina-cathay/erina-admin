#!/usr/bin/env node
// Build a designer-friendly tokens.css from src/design-system/tokens/source.css
// Output: tokens-dist/tokens.css
//
// - .default__green_   →  :root                    (default; full set)
// - .blue              →  [data-palette="blue"]    (only --brand-* differs)
// - .purple            →  [data-palette="purple"]  (only --brand-* differs)
// - Adds spacing + typography vars

import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const projectRoot = resolve(here, '..');
const sourcePath = resolve(projectRoot, 'src/design-system/tokens/source.css');
const outDir = resolve(projectRoot, 'tokens-dist');
const outPath = resolve(outDir, 'tokens.css');

if (!existsSync(sourcePath)) {
  console.error(`[build-tokens] missing ${sourcePath}`);
  process.exit(1);
}

const css = readFileSync(sourcePath, 'utf8');

// Parse blocks: .name { decls }
const blocks = {};
const blockRe = /\.([\w_-]+)\s*\{([^}]+)\}/g;
let m;
while ((m = blockRe.exec(css))) {
  const decls = m[2]
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);
  blocks[m[1]] = decls;
}

const greenBlock = blocks['default__green_'] ?? blocks['default__green'];
const blueBlock = blocks['blue'];
const purpleBlock = blocks['purple'];

if (!greenBlock || !blueBlock || !purpleBlock) {
  console.error(
    `[build-tokens] expected 3 blocks (default__green_, blue, purple); got: ${Object.keys(
      blocks,
    ).join(', ')}`,
  );
  process.exit(1);
}

const indent = (lines) => lines.map((l) => '  ' + l).join('\n');
const onlyBrand = (lines) => lines.filter((l) => l.startsWith('--brand-'));

const SPACING = {
  xxs: 4, xs: 8, sm: 12, md: 16, lg: 24, xl: 32, xxl: 48,
};

const FONT_SIZE = {
  xs: 12, sm: 14, md: 16, lg: 18, xl: 20, h3: 24, h2: 30, h1: 38,
};

const FONT_FAMILY =
  '-apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang TC", "Helvetica Neue", Arial, sans-serif';
const FONT_FAMILY_MONO =
  'ui-monospace, SFMono-Regular, "SF Mono", Menlo, Consolas, monospace';

const RADIUS = { sm: 4, md: 6, lg: 8, xl: 12, full: 9999 };

const spacingDecls = Object.entries(SPACING).map(
  ([k, v]) => `--spacing-${k}: ${v}px;`,
);
const radiusDecls = Object.entries(RADIUS).map(
  ([k, v]) => `--radius-${k}: ${typeof v === 'number' ? `${v}px` : v};`,
);
const fontSizeDecls = Object.entries(FONT_SIZE).map(
  ([k, v]) => `--font-size-${k}: ${v}px;`,
);
const typoFamilyDecls = [
  `--font-family: ${FONT_FAMILY};`,
  `--font-family-mono: ${FONT_FAMILY_MONO};`,
];
const fontWeightDecls = [
  `--font-weight-regular: 400;`,
  `--font-weight-medium: 500;`,
  `--font-weight-semibold: 600;`,
  `--font-weight-bold: 700;`,
];

const banner = `/**
 * Erina Admin — design tokens
 * Auto-generated from src/design-system/tokens/source.css
 * Run: npm run build:tokens
 *
 * Usage:
 *   <link rel="stylesheet" href="tokens.css">
 *   <html data-palette="blue" data-theme="dark"> ← optional
 *
 *   .my-button { background: var(--brand-7); color: var(--neutral-white); }
 */
`;

const root = [
  '/* === Colors (default = green palette) === */',
  ...greenBlock,
  '',
  '/* === Spacing === */',
  ...spacingDecls,
  '',
  '/* === Radius === */',
  ...radiusDecls,
  '',
  '/* === Typography === */',
  ...typoFamilyDecls,
  ...fontSizeDecls,
  ...fontWeightDecls,
];

const blueOnly = onlyBrand(blueBlock);
const purpleOnly = onlyBrand(purpleBlock);

const out = `${banner}
:root {
${indent(root)}
}

[data-palette="blue"] {
${indent(blueOnly)}
}

[data-palette="purple"] {
${indent(purpleOnly)}
}
`;

mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, out);

const stats = {
  outPath: outPath.replace(projectRoot + '/', ''),
  bytes: Buffer.byteLength(out, 'utf8'),
  rules: 3,
  varsRoot: root.filter((l) => l.startsWith('--')).length,
  varsBlue: blueOnly.length,
  varsPurple: purpleOnly.length,
};
console.log(`[build-tokens] wrote ${stats.outPath} (${stats.bytes} bytes)`);
console.log(
  `  :root: ${stats.varsRoot} vars | [data-palette="blue"]: ${stats.varsBlue} vars | [data-palette="purple"]: ${stats.varsPurple} vars`,
);
