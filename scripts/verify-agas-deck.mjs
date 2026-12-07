// Numeric + structural verification of agas-kort/deck-data.js.
// Usage: node scripts/verify-agas-deck.mjs      (plain Node, no dependencies)
// Recomputes everything from the stated card values; exits 1 if any card fails.
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const file = fileURLToPath(new URL('../agas-kort/deck-data.js', import.meta.url));
const sandbox = { window: {} };
vm.runInNewContext(readFileSync(file, 'utf8'), sandbox);
const deck = sandbox.window.AGAS_DECK;

// ── Tolerances and rules (all pCO2 in kPa, HCO3/BE/AG in mmol/l) ──
const TOL_PH = 0.02;      // 1. Henderson-Hasselbalch: pH = 6.1 + log10(HCO3 / (0.23 × pCO2))
const TOL_BE = 0.5;       // 2. Standard BE (Van Slyke): 0.9287 × (HCO3 − 24.4 + 14.83 × (pH − 7.40))
const TOL_AG = 0.05;      // 4. AG, albumin-corrected AG, delta ratio, A-a gradient (rounding only)
const V_PCO2 = 0.6, V_PH = 0.05; // venous → arterial estimate used for rule checks on V-gas cards
const RULES = {
  winters:        { of: 'pCO2', tol: 0.3, exp: (p, h) => (1.5 * h + 8) / 7.5 },
  met_alk:        { of: 'pCO2', tol: 0.7, exp: (p, h) => (40 + 0.7 * (h - 24)) / 7.5 },
  resp_acid_akut: { of: 'HCO3', tol: 2,   exp: (p) => 24 + 1.0 * (p - 5.3) / 1.33 },
  resp_acid_kron: { of: 'HCO3', tol: 2,   exp: (p) => 24 + 3.5 * (p - 5.3) / 1.33 },
  resp_alk_akut:  { of: 'HCO3', tol: 2,   exp: (p) => 24 - 2.0 * (5.3 - p) / 1.33 },
  resp_alk_kron:  { of: 'HCO3', tol: 2,   exp: (p) => 24 - 4.0 * (5.3 - p) / 1.33 },
};
const REF = { pH: [7.35, 7.45], pCO2: [4.7, 6.0], HCO3: [22, 26] };
const PRIMARY = { // the primary value must actually be abnormal in the direction the rule assumes
  winters: (p, h) => h < 22, met_alk: (p, h) => h > 26,
  resp_acid_akut: (p) => p > 6.0, resp_acid_kron: (p) => p > 6.0,
  resp_alk_akut: (p) => p < 4.7, resp_alk_kron: (p) => p < 4.7,
};
// Full standard panel (every card, same order) and hard plausibility limits per field.
const PANEL = ['pH', 'pCO2', 'pO2', 'HCO3', 'BE', 'sO2', 'Na', 'K', 'Cl', 'Ca', 'glukose', 'laktat', 'Hb', 'COHb', 'MetHb', 'AG'];
const LIMITS = { pH: [6.8, 7.8], pCO2: [1.5, 14], pO2: [3, 70], HCO3: [3, 50], BE: [-30, 30], sO2: [40, 100], Na: [120, 160], K: [2, 7.5],
  Cl: [70, 125], Ca: [0.8, 1.8], glukose: [2, 60], laktat: [0.3, 25], Hb: [4, 13], COHb: [0, 60], MetHb: [0, 50], AG: [2, 45] };
const OTHER_FRONT = ['prove', 'fio2', 'sO2type', 'albumin', 'ekstra'];
const STD_NAMES = [/^K⁺/, /^Na⁺/, /^Cl⁻/, /^Ca²⁺/, /^COHb/, /^MetHb/, /^sO₂/, /^Hb\b/, /^Glukose/i, /^Laktat/i, /^pH$/, /^pCO₂/, /^pO₂/, /^HCO₃/, /^BE$/];
const TOL_SO2 = 1.5;     // sO2 vs Severinghaus (pO2 in kPa, Bohr-corrected for pH), rounded to whole %
const TAGS = ['resp_acid_akut', 'resp_acid_kron', 'resp_acid_akut_paa_kron', 'resp_alk_akut', 'resp_alk_kron',
  'met_acid_hoej_ag', 'met_acid_normal_ag', 'met_alk_cl_responsiv', 'met_alk_cl_resistent', 'blandet', 'tripel',
  'normal', 'hypoksaemi', 'co_methb', 'venoes'];

const near = (a, b, tol) => Math.abs(a - b) <= tol + 1e-9;
const num = (x) => typeof x === 'number' && Number.isFinite(x);
const f = (x, d = 2) => (x === null || x === undefined ? '–' : Number(x).toFixed(d));

const rows = []; let pass = 0; let sat = '–';
const ids = new Set(), fronts = new Set(); const dist = {};
if (!Array.isArray(deck)) { console.log('FAIL: window.AGAS_DECK is not an array'); process.exit(1); }

deck.forEach((c, i) => {
  const err = []; const F = c.front || {}, B = c.back || {};
  // 5. structure
  if (!c.id || ids.has(c.id)) err.push('id missing/duplicate'); ids.add(c.id);
  if (!TAGS.includes(c.tag)) err.push('unknown tag'); dist[c.tag] = (dist[c.tag] || 0) + 1;
  // 5b. full standard panel: every field present, numeric and physiologically possible
  for (const k of PANEL) {
    if (!num(F[k])) { err.push(`front.${k} missing`); continue; }
    const [lo, hi] = LIMITS[k]; if (F[k] < lo || F[k] > hi) err.push(`front.${k} ${F[k]} outside ${lo}–${hi}`);
  }
  for (const k of Object.keys(F)) if (!PANEL.includes(k) && !OTHER_FRONT.includes(k)) err.push(`unexpected front.${k}`);
  for (const x of F.ekstra || []) if (STD_NAMES.some((re) => re.test(x.navn))) err.push(`"${x.navn}" belongs in the standard panel, not in ekstra`);
  if (!['A', 'V'].includes(F.prove)) err.push('front.prove');
  if (!B.primaer || !B.kompensation || !B.kompensation.tekst) err.push('back interpretation missing');
  if (!Array.isArray(B.diagnoser) || B.diagnoser.length < 4) err.push('fewer than 4 diagnoses');
  if (new Set(B.diagnoser || []).size !== (B.diagnoser || []).length) err.push('duplicate diagnosis on card');
  const fk = JSON.stringify(F); if (fronts.has(fk)) err.push('duplicate front value set'); fronts.add(fk);
  if (i > 0 && deck[i - 1].tag === c.tag) err.push('same tag as previous card');

  // 1. Henderson-Hasselbalch
  const pHcalc = 6.1 + Math.log10(F.HCO3 / (0.23 * F.pCO2));
  if (!near(pHcalc, F.pH, TOL_PH)) err.push(`pH ${F.pH} vs HH ${pHcalc.toFixed(3)}`);
  // 2. standard base excess
  const BEcalc = 0.9287 * (F.HCO3 - 24.4 + 14.83 * (F.pH - 7.4));
  if (!near(BEcalc, F.BE, TOL_BE)) err.push(`BE ${F.BE} vs ${BEcalc.toFixed(2)}`);

  // 3. compensation claim
  const K = B.kompensation || {}; const ven = F.prove === 'V';
  const p = ven ? F.pCO2 - V_PCO2 : F.pCO2, pHe = ven ? F.pH + V_PH : F.pH, h = F.HCO3;
  let expS = '–', actS = '–';
  if (K.regel === 'ingen') {
    const inRef = pHe >= REF.pH[0] - 1e-9 && pHe <= REF.pH[1] + 1e-9 && p >= REF.pCO2[0] - 1e-9 && p <= REF.pCO2[1] + 1e-9 && h >= REF.HCO3[0] && h <= REF.HCO3[1];
    if (!inRef) err.push('rule "ingen" but pH/pCO2/HCO3 outside reference');
    if (K.status !== 'adekvat') err.push('rule "ingen" must have status adekvat');
  } else if (RULES[K.regel]) {
    const R = RULES[K.regel]; const exp = R.exp(p, h); const act = R.of === 'pCO2' ? p : h; const diff = act - exp;
    expS = exp.toFixed(2); actS = act.toFixed(1);
    if (K.maalt !== R.of) err.push('kompensation.maalt wrong');
    if (!near(K.forventet, exp, 0.06)) err.push(`stated expected ${K.forventet} vs ${exp.toFixed(2)}`);
    if (K.tolerance !== R.tol) err.push('stated tolerance differs from rule');
    if (!PRIMARY[K.regel](p, h)) err.push(`rule ${K.regel} but primary value not abnormal`);
    if (K.status === 'adekvat') {
      if (Math.abs(diff) > R.tol) err.push(`claims adequate but off by ${diff.toFixed(2)} (tol ${R.tol})`);
      if (K.retning !== null) err.push('adequate must not state a direction');
      const acid = K.regel === 'winters' || K.regel.startsWith('resp_acid');
      if (c.tag !== 'blandet' && c.tag !== 'tripel' && (acid ? !(pHe < 7.40) : !(pHe > 7.40))) err.push(`pH ${pHe.toFixed(2)} on wrong side for a simple ${K.regel}`);
    } else if (K.status === 'afviger') {
      if (K.retning === 'hoej' ? !(diff > R.tol) : K.retning === 'lav' ? !(diff < -R.tol) : true) err.push(`claims deviation "${K.retning}" but diff ${diff.toFixed(2)} (tol ${R.tol})`);
    } else err.push('unknown status');
  } else err.push('unknown rule');

  // 4. anion gap, albumin correction, delta ratio
  const A = B.aniongap; let agS = '–', dS = '–'; let delta = null;
  const hasNaCl = num(F.Na) && num(F.Cl);
  if (hasNaCl !== !!A) err.push('aniongap block must exist exactly when Na and Cl are given');
  if (hasNaCl && !near(F.AG, F.Na - (F.Cl + F.HCO3), TOL_AG)) err.push(`displayed AG ${F.AG} vs Na − (Cl + HCO3) = ${(F.Na - (F.Cl + F.HCO3)).toFixed(1)}`);
  if (A && !near(A.ag, F.AG, TOL_AG)) err.push(`back AG ${A.ag} differs from displayed AG ${F.AG}`);
  if (A && hasNaCl) {
    const ag = F.Na - (F.Cl + F.HCO3); agS = ag.toFixed(1);
    if (!near(A.ag, ag, TOL_AG)) err.push(`AG ${A.ag} vs ${ag.toFixed(1)}`);
    let agx = ag;
    if (num(F.albumin)) { agx = ag + 0.25 * (40 - F.albumin); if (!near(A.korrigeret, agx, TOL_AG)) err.push(`corrected AG ${A.korrigeret} vs ${agx.toFixed(2)}`); agS += '/' + agx.toFixed(1); }
    else if (A.korrigeret !== null) err.push('corrected AG shown without albumin');
    const may = agx > 12 && F.HCO3 < 24;
    if (may) { delta = (agx - 12) / (24 - F.HCO3); dS = delta.toFixed(2);
      if (!num(A.delta) || !near(A.delta, delta, TOL_AG)) err.push(`delta ${A.delta} vs ${delta.toFixed(2)}`);
      const t = delta > 2 ? 'hoej' : delta < 0.8 ? 'lav' : 'ren'; if (A.deltaTolkning !== t) err.push(`delta interpretation ${A.deltaTolkning} vs ${t}`);
    } else if (A.delta !== null) err.push('delta ratio shown but not computable (needs AG > 12 and HCO3 < 24)');
    for (const s of [String(F.Na), String(F.Cl), f(A.ag, 1).replace('.', ',')]) if (!A.tekst.includes(s)) err.push(`AG text lacks ${s}`);
  }
  // oxygenation (arterial): alveolar gas equation, FiO2 × 95 − pCO2 × 1.25
  if (!ven) { const PAO2 = F.fio2 * 95 - F.pCO2 * 1.25; if (F.pO2 > PAO2 + 0.05) err.push(`pO2 ${F.pO2} above alveolar ${PAO2.toFixed(1)}`);
    if (B.ilt && (!near(B.ilt.PAO2, PAO2, 0.06) || !near(B.ilt.gradient, PAO2 - F.pO2, 0.11))) err.push('A-a gradient mismatch'); }
  else if (B.ilt) err.push('A-a gradient on venous sample');

  // 6. simulated/supplementary values ↔ stated diagnoses
  const dx = B.diagnoser || [], dx1 = dx[0] || '', any = (re) => dx.some((d) => re.test(d));
  const sO2calc = 100 / (1 + 23400 / (Math.pow(F.pO2 * 7.5 * Math.pow(10, 0.48 * (F.pH - 7.4)), 3) + 150 * F.pO2 * 7.5 * Math.pow(10, 0.48 * (F.pH - 7.4))));
  sat = sO2calc.toFixed(0);
  const co = /kulilte/i.test(dx1), met = /meth(æ|ae)moglobin|dapson/i.test(dx1);
  if (F.sO2type === 'målt, CO-oximetri') { if (!near(F.sO2, (100 - F.COHb - F.MetHb) * sO2calc / 100, 3)) err.push(`measured sO2 ${F.sO2} does not fit COHb/MetHb`); }
  else if (!near(F.sO2, Math.min(100, sO2calc), TOL_SO2)) err.push(`sO2 ${F.sO2} vs ${sO2calc.toFixed(1)} from pO2/pH`);
  if (F.sO2type && c.tag !== 'co_methb') err.push('sO2 qualifier outside CO/MetHb cards');
  if (co ? !(F.COHb >= 10) : !(F.COHb < 3)) err.push(`COHb ${F.COHb} ${co ? 'too low for a CO card' : 'high on a non-CO card'}`);
  if (met ? !(F.MetHb >= 10) : !(F.MetHb < 1.5)) err.push(`MetHb ${F.MetHb} ${met ? 'too low for a MetHb card' : 'high on a non-MetHb card'}`);
  if ((c.tag === 'co_methb') !== (co || met)) err.push('co_methb tag ↔ first diagnosis mismatch');
  // glucose: high (≥ 14) exactly on hyperglycaemic DKA cards
  const dka = /^(Diabetisk ketoacidose|DKA)/.test(dx1) && !/behandlingsfasen/.test(dx1);
  if (dka ? !(F.glukose >= 14) : !(F.glukose < 14)) err.push(`glucose ${F.glukose} ${dka ? 'too low for DKA' : 'in DKA range without DKA as first diagnosis'}`);
  if (/Euglyk/.test(dx1) && !(F.glukose < 14)) err.push('euglycaemic ketoacidosis with high glucose');
  if (F.glukose < 3.5 && !any(/lever|alkohol|sult/i)) err.push(`glucose ${F.glukose} low without a matching diagnosis`);
  // lactate: ≥ 4 when lactic acidosis is the leading diagnosis; never ≥ 4 without a lactate-producing diagnosis
  const LACT = /laktat|sepsis|shock|krampe|hjertestop|isk(æ|ae)mi|kulilte|cyanid|metformin/i;
  if (/laktat/i.test(dx1) && !(F.laktat >= 4)) err.push(`lactate ${F.laktat} too low for "${dx1}"`);
  if (F.laktat >= 4 && !any(LACT)) err.push(`lactate ${F.laktat} without a lactate diagnosis`);
  if (F.laktat >= 4 && !(F.AG > 12 || (num(F.albumin) && F.AG + 0.25 * (40 - F.albumin) > 12))) err.push(`lactate ${F.laktat} with normal anion gap`);
  if (F.laktat > F.AG) err.push('lactate exceeds anion gap');
  // potassium
  const kRule = (re, ok, what) => { if (re.test(dx1) && !ok) err.push(`K ${F.K} does not fit "${dx1}" (${what})`); };
  kRule(/^Diarr|ileostomi|Distal renal tubul|Bartter|Gitelman|Conn|Cushing|ACTH|^Opkastninger$|Pylorus|Ventrikelsonde|Bulimi|Hyperemesis/i, F.K < 3.5, 'expected < 3,5');
  kRule(/type 4|hypoaldosteron|Ur(æ|ae)mi \/|Kronisk nyresygdom|Metformin/i, F.K >= 5.0, 'expected ≥ 5,0');
  if (dka && !(F.K >= 4.0)) err.push(`K ${F.K} low for untreated DKA`);
  if (c.tag.startsWith('met_alk') && !(F.K <= 3.6)) err.push(`K ${F.K} high for metabolic alkalosis`);
  if (['normal', 'hypoksaemi'].includes(c.tag) && !(F.K >= 3.5 && F.K <= 4.6)) err.push(`K ${F.K} abnormal on a ${c.tag} card`);
  if (c.tag === 'normal') {
    if (!(F.AG >= 8 && F.AG <= 12)) err.push('normal card with abnormal AG');
    if (!(F.laktat < 2 && F.glukose >= 4 && F.glukose <= 7.5 && F.Ca >= 1.18 && F.Ca <= 1.32)) err.push('normal card with abnormal lactate/glucose/Ca');
  }

  // tag ↔ numbers
  const dev = K.status === 'afviger', dOut = delta !== null && (delta > 2 || delta < 0.8);
  if (c.tag === 'blandet' && !(dev || dOut)) err.push('mixed card without violated rule or abnormal delta');
  if (c.tag === 'tripel' && !(dev && dOut)) err.push('triple card needs violated rule AND abnormal delta');
  if (c.tag === 'resp_acid_akut_paa_kron' && !(K.regel === 'resp_acid_kron' && K.retning === 'lav' && h > RULES.resp_acid_akut.exp(p))) err.push('acute-on-chronic must lie between acute and chronic expectation');
  if (!['blandet', 'tripel', 'resp_acid_akut_paa_kron'].includes(c.tag) && dev) err.push('simple-pattern card with violated rule');
  if (c.tag === 'met_acid_hoej_ag' && !(A && (A.korrigeret ?? A.ag) > 12)) err.push('high-AG tag without high AG');
  if (c.tag === 'met_acid_normal_ag' && !(A && (A.korrigeret ?? A.ag) <= 12.5)) err.push('normal-AG tag with high AG');
  if ((c.tag === 'venoes') !== ven) err.push('venous tag/sample mismatch');
  if (c.tag === 'normal' && K.regel !== 'ingen') err.push('normal tag needs rule ingen');

  const ok = err.length === 0; if (ok) pass++;
  rows.push([c.id, c.tag, f(F.pH), pHcalc.toFixed(3), f(F.BE, 1), BEcalc.toFixed(1), K.regel || '?', expS, actS, K.status + (K.retning ? ':' + K.retning : ''), agS, dS, `${f(F.sO2, 0)}/${sat}`, f(F.K, 1), f(F.glukose, 1), f(F.laktat, 1), f(F.COHb, 1), ok ? 'PASS' : 'FAIL  ' + err.join('; ')]);
});

const head = ['id', 'tag', 'pH', 'pH(HH)', 'BE', 'BE(calc)', 'rule', 'expected', 'actual', 'claim', 'AG', 'delta', 'sO2/calc', 'K', 'glu', 'lac', 'COHb', 'result'];
const w = head.map((h, i) => Math.max(h.length, ...rows.map((r) => String(r[i]).length)));
const line = (r) => r.map((x, i) => String(x).padEnd(w[i])).join('  ');
console.log(`Tolerances: pH ±${TOL_PH} (Henderson-Hasselbalch, pCO2 in kPa) · BE ±${TOL_BE} mmol/l (Van Slyke standard BE) · AG/delta ±${TOL_AG}`);
console.log(`Full panel on every card: ${PANEL.join(', ')} · displayed AG = Na − (Cl + HCO3) ±${TOL_AG} · sO2 ±${TOL_SO2} % · K/glucose/lactate/COHb/MetHb checked against the first diagnosis`);
console.log('Rules: Winters ±0.3 kPa · met. alkalosis ±0.7 kPa · respiratory rules ±2 mmol/l HCO3 · V-gas checked on A-estimate (pCO2 −0.6, pH +0.05)\n');
console.log(line(head)); console.log(w.map((n) => '-'.repeat(n)).join('  '));
rows.forEach((r) => console.log(line(r)));
console.log('\nPattern distribution:');
for (const t of TAGS) console.log(`  ${t.padEnd(26)} ${dist[t] || 0}`);
const missing = TAGS.filter((t) => !dist[t]);
const atyp = deck.filter((c) => c.atypisk).length;
console.log(`  atypical/mixed cards (atypisk=true): ${atyp}`);
const structural = [];
if (deck.length !== 100) structural.push(`expected 100 cards, found ${deck.length}`);
if (ids.size !== deck.length) structural.push('ids not unique');
if (fronts.size !== deck.length) structural.push('front value sets not unique');
if (missing.length) structural.push('patterns without cards: ' + missing.join(', '));
console.log(`\nStructural: ${structural.length ? 'FAIL – ' + structural.join('; ') : `PASS (100 unique ids, ${fronts.size} unique front sets, ${PANEL.length}/${PANEL.length} panel fields on every card, no adjacent identical tags, all ${TAGS.length} patterns present)`}`);
console.log(`RESULT: ${pass}/${deck.length} cards PASS`);
process.exit(pass === deck.length && !structural.length ? 0 : 1);
