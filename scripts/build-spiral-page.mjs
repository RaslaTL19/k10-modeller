// One-shot: wrap tmp/spiral-v5/index.html (read-only) with K10 shared chrome.
import { readFileSync, writeFileSync, unlinkSync, existsSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { applyChrome, nav, THEME_JS } from './apply-chrome.mjs';

const ROOT = resolve(fileURLToPath(new URL('..', import.meta.url)));
const SRC = join(ROOT, 'tmp/spiral-v5/index.html');
const OUT = join(ROOT, 'anamnesespiral/index.html');

const v5 = readFileSync(SRC, 'utf8');
const rootAt = v5.indexOf('<div id="root">');
if (rootAt < 0) throw new Error('source missing #root');
const rest = v5.slice(rootAt);
const THEME_TAG = `<script>/*k10-theme*/${THEME_JS}</script>`;
const prefix =
  `<!doctype html><html lang="da"><head><meta charset="utf-8"><meta name="robots" content="noindex, nofollow, noarchive">`
  + `<meta name="referrer" content="no-referrer"><meta name="viewport" content="width=device-width,initial-scale=1">`
  + `<title>Anamnese Spiralen · K10</title><link rel="icon" href="data:,">${THEME_TAG}`
  + `<link rel="stylesheet" href="../ui.css"><style>body{margin:0}</style></head><body>${nav('anamnesespiral')}`;

const html = applyChrome(prefix + rest, 'anamnesespiral');
writeFileSync(OUT, html);

for (const f of ['spiral.js', 'spiral-data.js']) {
  const p = join(ROOT, 'anamnesespiral', f);
  if (existsSync(p)) unlinkSync(p);
}
console.log(`wrote ${OUT} (${html.length} bytes)`);