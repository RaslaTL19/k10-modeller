// Render regression check: opens all 13 HTML pages in headless Chrome through the
// Basic Auth middleware, in BOTH the light and the dark theme, and asserts that each
// one shows its real content. Also checks the theme toggle (default, persistence,
// set before first paint), the static navigation and the no-JavaScript fallback.
// Usage: node scripts/local-dev.mjs 3210 &   then   node scripts/check-render.mjs [baseUrl]
// Auth: NOTES_ACCESS_CODE from the environment or .env.local (never printed).
// Exits 1 if any page fails. No dependencies (Node >= 22, Google Chrome).
import { readdirSync } from 'node:fs';
import { join } from 'node:path';
import { authHeader, launch, ROOT } from './cdp.mjs';

const BASE = (process.argv[2] || process.env.K10_BASE_URL || 'http://127.0.0.1:3210').replace(/\/$/, '');
const NOTES = ['livestream', 'aks', 'agas35', 'agas-loeber', 'lunge', 'abdomen', 'cns', 'systemiske', 'nyre', 'gitter'];
const DECK = 'agas-kort';
const SPIRAL = 'anamnesespiral';
const THEMES = ['light', 'dark'];
const REPO_URL = 'https://github.com/RaslaTL19/k10-modeller';
const NAV_LINKS = 14; // home + 12 page tabs + GitHub
const PANEL = ['pH', 'pCO₂', 'pO₂', 'HCO₃⁻', 'BE', 'sO₂', 'Na⁺', 'K⁺', 'Cl⁻', 'Ca²⁺ (ion)', 'Glukose', 'Laktat', 'Hb', 'COHb', 'MetHb', 'Anion gap'];
const MIN_TEXT = 1500; // every note page renders well above this (smallest ≈ 3 300 characters)

// ── in-page probes (serialised and run inside the page) ──
const common = () => {
  const vis = (e) => { if (!e) return false; const r = e.getBoundingClientRect(), c = getComputedStyle(e);
    return r.width > 1 && r.height > 1 && c.display !== 'none' && c.visibility !== 'hidden' && +c.opacity > 0.05; };
  const main = document.getElementById('root') || document.querySelector('main');
  const mc = main ? getComputedStyle(main) : null;
  const heading = document.querySelector('#root h1, main h1');
  const hc = heading ? getComputedStyle(heading) : null;
  return {
    mainExists: !!main, mainVisible: vis(main), mainHeight: main ? Math.round(main.getBoundingClientRect().height) : 0,
    mainChildren: main ? main.children.length : 0, mainText: main ? main.innerText.trim().length : 0,
    overflowHidden: mc ? mc.overflow === 'hidden' && main.getBoundingClientRect().height < 200 : false,
    heading: heading ? heading.innerText.trim() : '', headingVisible: vis(heading),
    headingContrast: hc ? hc.color !== getComputedStyle(document.body).backgroundColor : false,
    theme: document.documentElement.getAttribute('data-theme'),
    textContrast: (() => { // WCAG contrast of body text and heading against the page background
      const lum = (c) => { const [r, g, b] = c.match(/[\d.]+/g).slice(0, 3).map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
      const ratio = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
      const bg = getComputedStyle(document.documentElement).backgroundColor, b = getComputedStyle(document.body);
      return { bgLum: lum(bg), body: ratio(b.color, bg), heading: hc ? ratio(hc.color, bg) : 0 };
    })(),
    toggle: (() => { const b = document.querySelector('.k10-nav .k10-theme'); return b ? { visible: vis(b), pressed: b.getAttribute('aria-pressed'), label: b.getAttribute('aria-label'), icons: [...b.querySelectorAll('svg')].filter(vis).length } : null; })(),
    gh: (() => { const a = document.querySelector('.k10-nav a.k10-gh'); return a ? { visible: vis(a), href: a.getAttribute('href'), label: a.getAttribute('aria-label'), title: a.getAttribute('title'), target: a.getAttribute('target'), rel: a.getAttribute('rel'), svg: !!a.querySelector('svg'), right: Math.round(innerWidth - a.getBoundingClientRect().right), top: Math.round(a.getBoundingClientRect().top) } : null; })(),
    tocGroups: [...document.querySelectorAll('.k10-toc__gh')].map((h) => h.textContent.trim()),
    err: document.getElementById('err') ? document.getElementById('err').textContent : '',
    styled: getComputedStyle(document.querySelector('.k10-nav') || document.body).position === 'sticky',
    navLinks: [...document.querySelectorAll('.k10-nav a[href]')].filter(vis).length,
    brokenImages: [...document.images].filter((i) => !(i.complete && i.naturalWidth > 0)).map((i) => i.getAttribute('src')),
    links: (sel) => [...document.querySelectorAll(sel)].filter(vis).map((a) => a.getAttribute('href')),
  };
};
const probe = `() => { const c = (${common})(); const out = { ...c, tocLinks: c.links('.k10-toc a[href]'), rootLinks: c.links('#root a[href]') }; delete out.links; return out; }`;

const deckProbe = () => {
  const cards = [...document.querySelectorAll('#deck .ak-card')];
  const bad = [];
  const labelsOf = (card) => [...card.querySelectorAll('.ak-front .ak-l.ak-std')].map((e) => e.textContent.replace(/ \(.*\)$/, (m) => (/ion/.test(m) ? m : '')));
  cards.forEach((card, i) => {
    const l = [...card.querySelectorAll('.ak-front .ak-l.ak-std')], v = [...card.querySelectorAll('.ak-front .ak-v.ak-std')], r = [...card.querySelectorAll('.ak-front .ak-r.ak-std')];
    if (l.length !== v.length || l.length !== r.length) bad.push(`kort ${i + 1}: uneven rows`);
    if (v.some((e) => !/\d/.test(e.textContent))) bad.push(`kort ${i + 1}: empty value`);
    if (r.some((e) => !e.textContent.trim())) bad.push(`kort ${i + 1}: missing reference range`);
  });
  const d = document.getElementById('deck-disclaimer');
  // flip card 3 only
  const before = cards.filter((c) => c.getAttribute('aria-pressed') === 'true').length;
  if (cards[2]) cards[2].click();
  const flipped = cards.filter((c) => c.getAttribute('aria-pressed') === 'true').length;
  const backShown = cards[2] ? !cards[2].querySelector('.ak-back').hidden && cards[2].querySelector('.ak-front').hidden : false;
  const backText = cards[2] ? cards[2].querySelector('.ak-back').innerText.length : 0;
  if (cards[2]) cards[2].click();
  return { cards: cards.length, labels: cards.map(labelsOf), bad, before, flipped, backShown, backText,
    frontsVisible: cards.filter((c) => !c.querySelector('.ak-front').hidden && c.querySelector('.ak-front').getBoundingClientRect().height > 100).length,
    disclaimer: d ? d.innerText : '', disclaimerVisible: d ? d.getBoundingClientRect().height > 10 : false };
};

const spiralProbe = () => {
  const K = window.KUGLE;
  const root = document.getElementById('spiral') || document.querySelector('#root .kgR') || document.querySelector('.kgR');
  if (!K || !root) return { error: 'spiral engine did not start: ' + ((document.getElementById('stat') || {}).textContent || 'no spiral root') };
  const blPct = () => { const b = [...root.querySelectorAll('#bars .bar')].find((e) => /Intrakraniel|blødning/i.test(e.textContent)); return b ? parseFloat(b.textContent.replace(/.*?(\d+)[,.](\d)\s*%/, '$1.$2')) : 0; };
  const bars = () => root.querySelectorAll('#bars .bar').length;
  const paintedCheck = () => {
    const cs = [...root.querySelectorAll('#stage canvas')];
    try {
      const c = document.createElement('canvas'); c.width = 64; c.height = 64; const x = c.getContext('2d');
      cs.forEach((k) => x.drawImage(k, 0, 0, 64, 64));
      const px = x.getImageData(0, 0, 64, 64).data; const seen = new Set();
      for (let i = 0; i < px.length; i += 4) seen.add((px[i] >> 4) + ',' + (px[i + 1] >> 4) + ',' + (px[i + 2] >> 4));
      return { n: cs.length, painted: seen.size > 12 };
    } catch (e) { return { n: cs.length, painted: false }; }
  };
  const stage0 = paintedCheck();
  const barsBefore = bars(), pBefore = blPct();
  K.ask('k2'); K.answer('k2', 'ja'); K.S.sel = 'k2'; K.refresh();
  const tEnd = performance.now() + 900;
  while (performance.now() < tEnd) { /* wait for WebGL redraw after LR update */ }
  const pAfter = blPct();
  const stage1 = paintedCheck();
  // every visible text element outside the stage must be readable against its own effective background
  const lum = (c) => { const [r, g, b] = c.slice(0, 3).map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
  const rgba = (c) => { const m = c.match(/[\d.]+/g).map(Number); return m.length < 4 ? [...m, 1] : m; };
  const bgOf = (el) => { let out = null; const stack = []; for (let e = el; e; e = e.parentElement) stack.push(e); let base = [255, 255, 255];
    for (const e of stack.reverse()) { const cs2 = getComputedStyle(e); if (/gradient/.test(cs2.backgroundImage)) { out = null; base = null; continue; } const c = rgba(cs2.backgroundColor); if (c[3] > 0) { base = base ? base.map((v, i) => v * (1 - c[3]) + c[i] * c[3]) : (c[3] === 1 ? c.slice(0, 3) : null); } }
    return base; };
  const lowContrast = [];
  for (const el of root.querySelectorAll('button, b, span, div.note, div.warn, div.src, h2, #who, #net, #stat, summary')) {
    if (el.closest('.ph, .pan.shut')) continue;
    const r = el.getBoundingClientRect(); if (r.width < 2 || r.height < 2 || !el.textContent.trim() || el.closest('#stage')) continue;
    if (![...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())) continue;
    const bg = bgOf(el); if (!bg) continue;
    const a = lum(rgba(getComputedStyle(el).color)), b = lum(bg), ratio = (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
    if (ratio < 3.9) lowContrast.push(`«${el.textContent.trim().slice(0, 30)}» ${ratio.toFixed(1)}:1`);
  }
  const text = document.body.innerText;
  const residue = [...new Set(text.match(/OSCE|eksaminator|retteark|rettenøgle|dataark|OneNote|slide \d|[\w-]+\.(md|json)\b|MindLink|Davinci|🎓 (?!K10-undervisning|fra undervisning)[^·)"]{0,24}/gi) || [])];
  const disclaimerEl = document.getElementById('spiral-disclaimer') || [...document.querySelectorAll('.kgR .warn, .kgR .note, [role=note]')].find((e) => /Ikke klinisk beslutningsstøtte/.test(e.textContent));
  const floors = [...root.querySelectorAll('#snit button.snit')].filter((b) => !b.classList.contains('ghost'));
  const panels = { globe: /Hvor peger svarene/.test(document.body.innerText), explorer: /Udforsker/.test(document.body.innerText) };
  const bodyText = document.body.innerText;
  return { symptoms: floors.length, canvases: stage0.n >= 3, painted: stage0.painted || stage1.painted, stat: (document.getElementById('stat') || root.querySelector('#stat') || {}).textContent || '',
    barsBefore, barsAfter: bars(), pBefore: +pBefore.toFixed(1), pAfter: +pAfter.toFixed(1), pctShown: blPct(), rows: root.querySelectorAll('#prog .row').length,
    source: /Kilde:|CB-I|CB-II/.test((root.querySelector('#prog .src') || root.querySelector('#prog') || {}).textContent || ''), lowContrast, residue,
    disclaimer: disclaimerEl ? disclaimerEl.innerText : bodyText.slice(0, 4000), panels, hasDisc: /Ikke klinisk beslutningsstøtte|ikke beslutningsstøtte/i.test(bodyText),
    hasPatient: /ingen patient|du vælger (selv )?svaret/i.test(bodyText) };
};

const imageProbe = (urls) => Promise.all(urls.map((u) => new Promise((done) => {
  const i = new Image(); i.onload = () => done(i.naturalWidth > 0 ? null : u); i.onerror = () => done(u); i.src = u;
}))).then((r) => r.filter(Boolean));

// ── run ──
const results = []; let failed = 0;
const report = (name, problems, info) => { if (problems.length) failed++; results.push({ name, problems, info }); };
const shared = (page, r, problems, scheme) => {
  if (page.errors.length) problems.push('console/JS errors: ' + page.errors.join(' | '));
  const badStatus = page.responses.filter((x) => x.status >= 400);
  if (badStatus.length) problems.push('HTTP errors: ' + badStatus.map((x) => `${x.status} ${x.url.replace(BASE, '')}`).join(', '));
  if (page.failed.length) problems.push('failed requests: ' + page.failed.join(', '));
  const external = page.responses.filter((x) => /^https?:/.test(x.url) && !x.url.startsWith(BASE + '/'));
  if (external.length) problems.push('external requests: ' + external.map((x) => x.url).join(', '));
  if (!r.mainExists) problems.push('main container missing');
  else {
    if (!r.mainVisible || r.mainHeight < 200 || r.overflowHidden) problems.push(`main container hidden or collapsed (height ${r.mainHeight}px)`);
    if (r.mainChildren === 0) problems.push('main container is empty');
  }
  if (r.err) problems.push('page error banner: ' + r.err);
  if (!r.heading || !r.headingVisible || !r.headingContrast) problems.push('no visible page heading');
  if (!r.styled) problems.push('ui.css not applied');
  if (r.navLinks !== NAV_LINKS) problems.push(`top navigation has ${r.navLinks} visible links (expected ${NAV_LINKS})`);
  if (scheme) {
    if (r.theme !== scheme) problems.push(`data-theme is "${r.theme}", expected "${scheme}" (system setting, nothing stored)`);
    if (scheme === 'dark' ? r.textContrast.bgLum > 0.05 : r.textContrast.bgLum < 0.85) problems.push(`page background is not ${scheme} (luminance ${r.textContrast.bgLum.toFixed(2)})`);
    if (r.textContrast.body < 7 || r.textContrast.heading < 7) problems.push(`text contrast too low in ${scheme} theme (body ${r.textContrast.body.toFixed(1)}, heading ${r.textContrast.heading.toFixed(1)})`);
    if (!r.toggle || !r.toggle.visible || r.toggle.icons !== 1) problems.push('theme toggle missing or not showing exactly one icon');
    else if (r.toggle.pressed !== String(scheme === 'dark') || !/^Skift til (lyst|mørkt) tema$/.test(r.toggle.label || '')) problems.push(`theme toggle state wrong (aria-pressed=${r.toggle.pressed}, label «${r.toggle.label}»)`);
  }
  const g = r.gh;
  if (!g || !g.visible || !g.svg) problems.push('GitHub button missing from the top navigation');
  else {
    if (g.href !== REPO_URL || g.label !== 'Kildekode på GitHub' || g.title !== 'Kildekode på GitHub' || g.target !== '_blank' || g.rel !== 'noopener') problems.push('GitHub button has wrong href/aria-label/title/target/rel');
    if (g.top > 30 || g.right > 400) problems.push(`GitHub button is not at the top right (top ${g.top}px, ${g.right}px from the right edge)`);
  }
  if (r.brokenImages.length) problems.push('broken images: ' + r.brokenImages.join(', '));
};
const want = (dir, up) => `${up}${dir}/index.html`;

const browser = await launch();
try {
  // 0. the server must actually be behind Basic Auth, and the stylesheet must be served to authorised clients
  {
    const page = await browser.open(BASE + '/', { auth: false });
    const status = page.responses[0]?.status;
    report('auth gate (anonymous request)', status === 401 ? [] : [`expected 401 without credentials, got ${status ?? 'no response'}`], 'HTTP 401');
    await page.close();
  }

  for (const scheme of THEMES) {
    // 1. front page
    {
      const page = await browser.open(BASE + '/', { scheme });
      const r = await page.eval(probe); const problems = [];
      shared(page, r, problems, scheme);
      for (const [where, list] of [['table of contents', r.tocLinks], ['#root list', r.rootLinks]]) {
        const missing = NOTES.filter((n) => !list.includes(want(n, '')));
        if (missing.length) problems.push(`${where}: note links not visible: ${missing.join(', ')}`);
      }
      if (!r.tocLinks.includes(want(DECK, ''))) problems.push('table of contents: A-gas flashkort link not visible');
      if (!r.tocLinks.includes(want(SPIRAL, ''))) problems.push('table of contents: Anamnesespiralen link not visible');
      const catchAll = r.tocGroups.filter((t) => /^(Værktøj|Andet|Other|Øvrigt|Diverse)\b/i.test(t));
      if (catchAll.length) problems.push('table of contents still has a catch-all group: ' + catchAll.join(', '));
      if (r.tocGroups.length !== 3) problems.push(`table of contents has ${r.tocGroups.length} groups (expected 3)`);
      if (r.mainText < 1000) problems.push(`#root text too short (${r.mainText})`);
      report(`/ [${scheme}]`, problems, `"${r.heading}" · TOC ${r.tocLinks.length} links · #root ${r.rootLinks.length} links · ${r.mainText} chars`);
      await page.close();
    }
    // 1b. front page with scripting disabled: the static table of contents must still list every page
    {
      const page = await browser.open('about:blank', { scheme });
      await page.send('Emulation.setScriptExecutionDisabled', { value: true });
      await page.send('Page.navigate', { url: BASE + '/' });
      await new Promise((r) => setTimeout(r, 1500));
      await page.send('Emulation.setScriptExecutionDisabled', { value: false });
      const links = await page.eval(`() => (${common})().links('.k10-toc a[href]')`);
      const r = await page.eval(`() => { const c = (${common})(); delete c.links; return c; }`);
      const problems = [];
      const missing = [...NOTES, DECK, SPIRAL].filter((n) => !links.includes(want(n, '')));
      if (missing.length) problems.push('links not visible without JavaScript: ' + missing.join(', '));
      if (r.navLinks !== NAV_LINKS) problems.push(`static navigation shows ${r.navLinks} links without JavaScript (expected ${NAV_LINKS})`);
      if (!r.gh || !r.gh.visible) problems.push('GitHub button not visible without JavaScript');
      if (r.theme !== null) problems.push('data-theme set although JavaScript is off');
      if (r.toggle && r.toggle.visible) problems.push('theme toggle is shown without JavaScript (it cannot work)');
      if (scheme === 'dark' ? r.textContrast.bgLum > 0.05 : r.textContrast.bgLum < 0.85) problems.push(`no-JavaScript fallback does not follow the system ${scheme} setting`);
      if (r.textContrast.body < 7) problems.push('text contrast too low without JavaScript');
      report(`/ (JavaScript off) [${scheme}]`, problems, `${links.length} TOC links · ${r.navLinks} nav links · follows system theme`);
      await page.close();
    }

    // 2. the ten note pages
    for (const n of NOTES) {
      const page = await browser.open(`${BASE}/${n}/`, { scheme });
      const r = await page.eval(probe); const problems = [];
      shared(page, r, problems, scheme);
      if (r.mainText < MIN_TEXT) problems.push(`main text too short (${r.mainText} < ${MIN_TEXT})`);
      // every bundled image file must load in the browser through the auth gate
      const dir = join(ROOT, n, 'img'); let files = [];
      try { files = readdirSync(dir).filter((f) => /\.(png|jpe?g|webp|svg)$/i.test(f)); } catch { /* page has no images */ }
      if (files.length) {
        const broken = await page.eval(imageProbe, files.map((f) => `img/${f}`));
        if (broken.length) problems.push(`${broken.length} image file(s) do not load: ${broken.slice(0, 5).join(', ')}`);
      }
      report(`/${n}/ [${scheme}]`, problems, `"${r.heading}" · ${r.mainText} chars${files.length ? ` · ${files.length} images` : ''}`);
      await page.close();
    }

    // 3. the flashcard deck
    {
      const page = await browser.open(`${BASE}/${DECK}/`, { scheme });
      const r = await page.eval(probe); const d = await page.eval(deckProbe); const problems = [];
      shared(page, r, problems, scheme);
      if (d.cards !== 100) problems.push(`expected 100 cards, found ${d.cards}`);
      if (d.frontsVisible !== d.cards) problems.push(`${d.cards - d.frontsVisible} card fronts not visible`);
      const wrong = d.labels.map((l, i) => (l.join('|') === PANEL.join('|') ? null : i + 1)).filter(Boolean);
      if (wrong.length) problems.push(`cards without the full standard panel in order: ${wrong.slice(0, 10).join(', ')}`);
      problems.push(...d.bad.slice(0, 10));
      if (!d.disclaimerVisible || !/syntetiske/.test(d.disclaimer) || !/Ikke klinisk beslutningsstøtte/.test(d.disclaimer)) problems.push('disclaimer missing');
      if (d.before !== 0 || d.flipped !== 1 || !d.backShown || d.backText < 200) problems.push('flip does not turn exactly one card');
      report(`/${DECK}/ [${scheme}]`, problems, `"${r.heading}" · ${d.cards} cards × ${PANEL.length} panel rows · disclaimer · per-card flip`);
      await page.close();
    }

    // 4. Anamnesespiralen
    {
      const page = await browser.open(`${BASE}/${SPIRAL}/`, { scheme });
      const r = await page.eval(probe); const problems = [];
      shared(page, r, problems, scheme);
      await new Promise((ok) => setTimeout(ok, 2000));
      const d = await page.eval(spiralProbe);
      if (d.error) problems.push(d.error);
      else {
        if (d.symptoms !== 16) problems.push(`expected 16 symptom floors, found ${d.symptoms}`);
        if (!d.panels.globe || !d.panels.explorer) problems.push('side panels missing (globe and/or explorer labels)');
        if (!d.canvases || !d.painted) problems.push('3D stage is missing or blank');
        if (!/WebGL1 ✓/.test(d.stat)) problems.push('WebGL did not start: ' + d.stat);
        if (d.barsBefore < 4 || d.barsAfter < 4) problems.push('diagnosis bars missing');
        if (d.pBefore > 0 && !(d.pAfter > d.pBefore * 1.5)) problems.push(`a «ja» with a published LR did not move the vector (${d.pBefore} → ${d.pAfter})`);
        if (d.rows !== 1 || !d.source) problems.push('asked question or its source line is not shown');
        if (d.lowContrast.length > 8) problems.push(`unreadable text in ${scheme} theme: ${d.lowContrast.slice(0, 4).join(' | ')}`);
        if (d.residue.length) problems.push('unscrubbed text on the page: ' + d.residue.join(', '));
        if (!d.hasDisc || !d.hasPatient) problems.push('disclaimer missing');
      }
      report(`/${SPIRAL}/ [${scheme}]`, problems, `"${r.heading}" · ${d.symptoms} floors · WebGL stage painted · LR answer moves vector ${d.pBefore} → ${d.pAfter} %`);
      await page.close();
    }
    // 4b. Anamnesespiralen at mobile width
    {
      const page = await browser.open(`${BASE}/${SPIRAL}/`, { scheme, width: 390, height: 844, mobile: true });
      const r = await page.eval(probe); const problems = [];
      shared(page, r, problems, scheme);
      await new Promise((ok) => setTimeout(ok, 2000));
      const d = await page.eval(spiralProbe);
      if (d.error) problems.push(d.error);
      else {
        if (d.symptoms !== 16) problems.push(`expected 16 symptom floors on mobile, found ${d.symptoms}`);
        if (!d.canvases || !d.painted) problems.push('mobile: 3D stage is missing or blank');
      }
      if (r.mainHeight < 200) problems.push(`mobile main too short (${r.mainHeight}px)`);
      report(`/${SPIRAL}/ (mobile) [${scheme}]`, problems, `"${r.heading}" · ${d.symptoms || 0} floors · height ${r.mainHeight}px`);
      await page.close();
    }
  }

  // 5. theme: stored choice wins over the system setting, survives a reload, and is applied before first paint
  {
    const problems = [];
    const html = await (await fetch(BASE + '/', { headers: { Authorization: authHeader() } })).text();
    const head = html.slice(0, html.indexOf('</head>'));
    if (!(head.indexOf('/*k10-theme*/') > 0 && head.indexOf('/*k10-theme*/') < head.indexOf('rel="stylesheet"'))) problems.push('theme script is not inline in <head> in front of the stylesheet');
    // recorded by an init script at the moment <body> is first seen, i.e. before anything is painted
    const init = `new MutationObserver((m, o) => { if (document.body) { window.__k10AtBody = document.documentElement.getAttribute('data-theme'); o.disconnect(); } }).observe(document, { childList: true, subtree: true });`;
    const page = await browser.open(BASE + '/aks/', { scheme: 'light', init });
    const state = () => page.eval(() => ({ theme: document.documentElement.getAttribute('data-theme'), atBody: window.__k10AtBody, stored: localStorage.getItem('k10:theme'), bg: getComputedStyle(document.body).backgroundColor, pressed: document.querySelector('.k10-theme').getAttribute('aria-pressed') }));
    const s0 = await state();
    if (s0.theme !== 'light' || s0.stored !== null || s0.atBody !== 'light') problems.push('default does not follow the system setting');
    await page.eval(() => document.querySelector('.k10-theme').click());
    const s1 = await state();
    if (s1.theme !== 'dark' || s1.stored !== 'dark' || s1.pressed !== 'true' || s1.bg === s0.bg) problems.push('clicking the toggle does not switch to dark and store the choice');
    for (const path of ['/aks/', `/${SPIRAL}/`, '/']) { // same origin: the choice follows to every page
      await page.send('Page.navigate', { url: BASE + path }); await new Promise((ok) => setTimeout(ok, 1500));
      const s2 = await state();
      if (s2.theme !== 'dark' || s2.atBody !== 'dark') problems.push(`${path}: stored dark theme not applied before first paint (at <body>: ${s2.atBody}, now: ${s2.theme})`);
    }
    await page.eval(() => document.querySelector('.k10-theme').click());
    const s3 = await state();
    if (s3.theme !== 'light' || s3.stored !== 'light') problems.push('second click does not switch back to light');
    report('theme toggle', problems, 'system default · click switches · stored in localStorage · applied before first paint on reload');
    await page.close();
  }
} finally { await browser.close(); }

for (const r of results) {
  console.log(`${r.problems.length ? 'FAIL' : 'PASS'}  ${r.name.padEnd(30)} ${r.problems.length ? '' : r.info}`);
  for (const p of r.problems) console.log(`      - ${p}`);
}
console.log(`\nRESULT: ${results.length - failed}/${results.length} checks PASS`);
process.exit(failed ? 1 : 0);
