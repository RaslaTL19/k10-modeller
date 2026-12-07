// Writes the shared static "chrome" into every page: the pre-paint theme script in
// <head> and the top navigation (page tabs, theme toggle, GitHub link).
// Only touches the part of each file in front of the page content; idempotent.
// Usage: node scripts/apply-chrome.mjs [--check]   (--check: exit 1 if a file would change)
import { readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(fileURLToPath(new URL('..', import.meta.url)));
export const REPO_URL = 'https://github.com/RaslaTL19/k10-modeller';
// Order = order of the tabs. dir '' is the front page.
export const PAGES = [
  ['livestream', 'Livestream'], ['aks', 'AKS'], ['anamnesespiral', 'Spiral'],
  ['agas35', 'Lyntræning'], ['agas-loeber', 'Løberen'], ['agas-kort', 'Flashkort'],
  ['lunge', 'Lunge'], ['abdomen', 'Abdomen'], ['cns', 'CNS'], ['systemiske', 'Systemiske'], ['nyre', 'Nyre'], ['gitter', 'Gitter'],
];

// Runs before first paint: stored choice (localStorage "k10:theme") wins, otherwise the
// system setting. Also wires the toggle button by delegation, so it needs no other script.
export const THEME_JS = '(function(){var d=document.documentElement,K="k10:theme",m=window.matchMedia?window.matchMedia("(prefers-color-scheme: dark)"):null,s=null;'
  + 'try{s=window.localStorage.getItem(K)}catch(e){}'
  + 'function cur(){return s==="light"||s==="dark"?s:m&&m.matches?"dark":"light"}'
  + 'function set(){var t=cur(),b=document.querySelector(".k10-theme"),l=t==="dark"?"Skift til lyst tema":"Skift til mørkt tema";d.setAttribute("data-theme",t);'
  + 'if(b){b.setAttribute("aria-pressed",t==="dark"?"true":"false");b.setAttribute("aria-label",l);b.setAttribute("title",l)}}'
  + 'set();document.addEventListener("DOMContentLoaded",set);'
  + 'document.addEventListener("click",function(e){var b=e.target&&e.target.closest?e.target.closest(".k10-theme"):null;if(!b)return;s=cur()==="dark"?"light":"dark";try{window.localStorage.setItem(K,s)}catch(x){}set()});'
  + 'if(m&&m.addEventListener)m.addEventListener("change",set);'
  + 'window.addEventListener("storage",function(e){if(e.key===K){s=e.newValue;set()}})})();';
const THEME_TAG = `<script>/*k10-theme*/${THEME_JS}</script>`;

const ICON = 'width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" focusable="false"';
const SUN = `<svg class="k10-theme__sun" ${ICON} fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><circle cx="8" cy="8" r="3"/><path d="M8 1v1.5M8 13.5V15M1 8h1.5M13.5 8H15M3.05 3.05l1.06 1.06M11.89 11.89l1.06 1.06M3.05 12.95l1.06-1.06M11.89 4.11l1.06-1.06"/></svg>`;
const MOON = `<svg class="k10-theme__moon" ${ICON} fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M13.5 9.6A5.8 5.8 0 0 1 6.4 2.5a5.8 5.8 0 1 0 7.1 7.1z"/></svg>`;
const GITHUB = `<svg ${ICON} fill="currentColor"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0 0 16 8c0-4.42-3.58-8-8-8z"/></svg>`;

export function nav(dir) {
  const up = dir ? '../' : '';
  const home = dir
    ? `<a class="k10-nav__home" href="../index.html">← K10-træningssider</a>`
    : `<a class="k10-nav__home" href="index.html" aria-current="page">K10-træningssider</a>`;
  const tabs = PAGES.map(([d, label]) => `<a href="${up}${d}/index.html"${d === dir ? ' aria-current="page"' : ''}>${label}</a>`).join('');
  const actions = `<div class="k10-nav__actions">`
    + `<button type="button" class="k10-nav__icon k10-theme" aria-pressed="false" aria-label="Skift mellem lyst og mørkt tema" title="Skift mellem lyst og mørkt tema">${SUN}${MOON}</button>`
    + `<a class="k10-nav__icon k10-gh" href="${REPO_URL}" target="_blank" rel="noopener" aria-label="Kildekode på GitHub" title="Kildekode på GitHub">${GITHUB}</a>`
    + `</div>`;
  return `<nav class="k10-nav" aria-label="Sider"><div class="k10-nav__inner">${home}<div class="k10-nav__pages">${tabs}</div>${actions}</div></nav>`;
}

export function applyChrome(html, dir) {
  // Everything from the page content onwards is left byte-for-byte alone.
  const cut = html.search(/<div id="root">|<main[\s>]|<section class="k10-toc"/);
  if (cut < 0) throw new Error('no content anchor');
  let head = html.slice(0, cut);
  const rest = html.slice(cut);
  head = head.replace(/<script>\/\*k10-theme\*\/[\s\S]*?<\/script>/, '');
  if (!head.includes('<link rel="stylesheet"')) throw new Error('no stylesheet link');
  head = head.replace('<link rel="stylesheet"', () => THEME_TAG + '<link rel="stylesheet"');
  if (!/<nav class="k10-nav"[\s\S]*?<\/nav>/.test(head)) throw new Error('no nav');
  head = head.replace(/<nav class="k10-nav"[\s\S]*?<\/nav>/, () => nav(dir));
  return head + rest;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const check = process.argv.includes('--check');
  let changed = 0;
  for (const dir of ['', ...PAGES.map((p) => p[0])]) {
    const file = join(ROOT, dir, 'index.html');
    const before = readFileSync(file, 'utf8');
    const after = applyChrome(before, dir);
    if (after !== before) { changed++; if (!check) writeFileSync(file, after); console.log(`${check ? 'would update' : 'updated'}  ${dir || '.'}/index.html`); }
  }
  console.log(changed ? `${changed} file(s) ${check ? 'out of date' : 'updated'}` : 'all pages up to date');
  process.exit(check && changed ? 1 : 0);
}
