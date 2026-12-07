/* A-gas flashkort – rendering. Plain browser JS, no dependencies, no network.
   Reads window.AGAS_DECK (deck-data.js) and renders one flip card per entry.
   Each card keeps its own state: a press flips that card only. */
(function () {
  'use strict';
  var deck = window.AGAS_DECK || [];
  var root = document.getElementById('deck');
  var status = document.getElementById('deck-status');
  var reset = document.getElementById('deck-reset');
  if (!root) return;

  // Standard panel: every card shows these rows, in this order, each with its
  // reference range (🔍 gængse danske intervaller, SI-enheder – tjek eget laboratorium).
  // [gruppe, felt, label, decimaler, enhed, reference]
  var PANEL = [
    ['Syre-base og ilt', 'pH', 'pH', 2, '', '7,35–7,45'],
    ['', 'pCO2', 'pCO₂', 1, 'kPa', '4,7–6,0'],
    ['', 'pO2', 'pO₂', 1, 'kPa', '10–13'],
    ['', 'HCO3', 'HCO₃⁻', 1, 'mmol/l', '22–26'],
    ['', 'BE', 'BE', 1, 'mmol/l', '−3 – +3'],
    ['', 'sO2', 'sO₂', 0, '%', '95–99'],
    ['Elektrolytter', 'Na', 'Na⁺', 0, 'mmol/l', '137–145'],
    ['', 'K', 'K⁺', 1, 'mmol/l', '3,5–4,4'],
    ['', 'Cl', 'Cl⁻', 0, 'mmol/l', '98–108'],
    ['', 'Ca', 'Ca²⁺ (ion)', 2, 'mmol/l', '1,18–1,32'],
    ['Metabolitter', 'glukose', 'Glukose', 1, 'mmol/l', '4–7'],
    ['', 'laktat', 'Laktat', 1, 'mmol/l', '< 2'],
    ['Oximetri', 'Hb', 'Hb', 1, 'mmol/l', '7,3–10,5'],
    ['', 'COHb', 'COHb', 1, '%', '< 3'],
    ['', 'MetHb', 'MetHb', 1, '%', '< 1,5'],
    ['Beregnet', 'AG', 'Anion gap', 1, 'mmol/l', '8–12']
  ];
  var REF_ALBUMIN = '36–48';

  function dk(x, d) { return Number(x).toFixed(d).replace('.', ',').replace('-', '−'); }
  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text !== undefined && text !== null) e.textContent = text;
    return e;
  }
  function row(parent, label, value, unit, ref, cls) {
    var c = cls ? ' ' + cls : '';
    parent.appendChild(el('span', 'ak-l' + c, label));
    parent.appendChild(el('span', 'ak-v' + c, value));
    parent.appendChild(el('span', 'ak-u' + c, unit || ''));
    parent.appendChild(el('span', 'ak-r' + c, ref || ''));
  }
  function block(parent, title, text, cls) {
    if (!text) return;
    var b = el('div', 'ak-block' + (cls ? ' ' + cls : ''));
    b.appendChild(el('div', 'ak-block-t', title));
    b.appendChild(el('div', 'ak-block-b', text));
    parent.appendChild(b);
  }
  function sampleLabel(f, card) {
    var parts = [];
    if (f.prove === 'V') parts.push('V-gas (venøs)');
    if (f.fio2 > 0.21) parts.push('Ilttilskud · FiO₂ ≈ ' + dk(f.fio2, 2));
    else if (card.back.ilt) parts.push('A-gas · atm. luft');
    return parts.join(' · ');
  }

  function build(card, index) {
    var f = card.front, b = card.back, n = index + 1;
    var wrap = el('div', 'ak-card');
    wrap.setAttribute('role', 'button');
    wrap.setAttribute('tabindex', '0');
    wrap.setAttribute('aria-pressed', 'false');
    wrap.setAttribute('data-id', card.id);

    // ── front ──
    var front = el('div', 'ak-face ak-front');
    front.id = card.id + '-f';
    var head = el('div', 'ak-head');
    head.appendChild(el('span', 'ak-no', 'Kort ' + n));
    var sl = sampleLabel(f, card);
    if (sl) head.appendChild(el('span', 'ak-badge' + (f.prove === 'V' ? ' ak-badge-v' : ''), sl));
    front.appendChild(head);
    var rows = el('div', 'ak-rows');
    ['Analyse', 'Resultat', 'Enhed', 'Reference'].forEach(function (h, i) {
      rows.appendChild(el('span', 'ak-th' + (i ? ' ak-th-r' : ''), h));
    });
    function group(title) { rows.appendChild(el('span', 'ak-grp', title)); }
    PANEL.forEach(function (p) {
      if (p[0]) group(p[0]);
      var v = f[p[1]], lab = p[2], ref = p[5];
      if (p[1] === 'sO2' && f.sO2type) lab += ' (' + f.sO2type + ')';
      if (f.prove === 'V' && (p[1] === 'pO2' || p[1] === 'sO2')) ref = 'venøs';
      row(rows, lab, typeof v === 'number' ? dk(v, p[3]) : '–', p[4], ref, 'ak-std');
    });
    var supp = (typeof f.albumin === 'number' ? [{ navn: 'Albumin', vaerdi: String(f.albumin), enhed: 'g/l', ref: REF_ALBUMIN }] : [])
      .concat(f.ekstra || []);
    if (supp.length) group('Supplerende');
    supp.forEach(function (x) { row(rows, x.navn, x.vaerdi, x.enhed, x.ref, 'ak-supp'); });
    front.appendChild(rows);
    front.appendChild(el('div', 'ak-hint', 'Tryk for at vende'));

    // ── back ──
    var back = el('div', 'ak-face ak-back');
    back.id = card.id + '-b';
    back.hidden = true;
    var bh = el('div', 'ak-head');
    bh.appendChild(el('span', 'ak-no', 'Kort ' + n + ' · bagside'));
    bh.appendChild(el('span', 'ak-badge', card.moenster));
    back.appendChild(bh);
    back.appendChild(el('div', 'ak-mini', 'pH ' + dk(f.pH, 2) + ' · pCO₂ ' + dk(f.pCO2, 1) + ' · HCO₃⁻ ' + dk(f.HCO3, 1) + ' · BE ' + dk(f.BE, 1)));
    block(back, 'Primær forstyrrelse', b.primaer, 'ak-prim');
    block(back, 'Kompensation', b.kompensation.tekst);
    if (b.aniongap) block(back, 'Anion gap', b.aniongap.tekst);
    if (b.ilt) block(back, 'Iltning', b.ilt.tekst);
    if (b.note) block(back, 'Bemærk', b.note);
    var dx = el('div', 'ak-block ak-dx');
    dx.appendChild(el('div', 'ak-block-t', 'Mest sandsynlige diagnoser'));
    var ol = el('ol', 'ak-dxlist');
    b.diagnoser.forEach(function (d) { ol.appendChild(el('li', null, d)); });
    dx.appendChild(ol);
    back.appendChild(dx);
    if (b.faldgrube) block(back, 'Faldgrube', b.faldgrube, 'ak-pit');
    back.appendChild(el('div', 'ak-hint', 'Tryk for at vende tilbage'));

    wrap.appendChild(front);
    wrap.appendChild(back);
    label(wrap, n, false);
    return wrap;
  }

  function label(wrap, n, flipped) {
    var id = wrap.getAttribute('data-id');
    wrap.setAttribute('aria-label', 'Kort ' + n + ' af ' + deck.length + (flipped
      ? ', bagside. Tryk for at vende tilbage til tallene.'
      : ', forside. Tryk for at vende og se tolkning og diagnoser.'));
    wrap.setAttribute('aria-describedby', id + (flipped ? '-b' : '-f'));
  }

  function setFlipped(wrap, flipped) {
    var faces = wrap.children; // [front, back]
    wrap.setAttribute('aria-pressed', flipped ? 'true' : 'false');
    faces[0].hidden = flipped;
    faces[1].hidden = !flipped;
    var shown = faces[flipped ? 1 : 0];
    shown.classList.remove('ak-turn');
    void shown.offsetWidth; // restart the (optional) turn animation
    shown.classList.add('ak-turn');
    label(wrap, Array.prototype.indexOf.call(root.children, wrap) + 1, flipped);
  }
  function toggle(wrap) {
    setFlipped(wrap, wrap.getAttribute('aria-pressed') !== 'true');
    count();
  }
  function count() {
    if (!status) return;
    var n = root.querySelectorAll('.ak-card[aria-pressed="true"]').length;
    status.textContent = n + ' af ' + deck.length + ' kort vendt';
    if (reset) reset.disabled = n === 0;
  }
  function cardOf(target) {
    while (target && target !== root) {
      if (target.classList && target.classList.contains('ak-card')) return target;
      target = target.parentNode;
    }
    return null;
  }

  var frag = document.createDocumentFragment();
  deck.forEach(function (card, i) { frag.appendChild(build(card, i)); });
  root.appendChild(frag);

  root.addEventListener('click', function (e) {
    var c = cardOf(e.target);
    if (c) toggle(c);
  });
  root.addEventListener('keydown', function (e) {
    if (e.key !== 'Enter' && e.key !== ' ' && e.key !== 'Spacebar') return;
    var c = cardOf(e.target);
    if (!c || e.target !== c) return;
    e.preventDefault(); // Space must not scroll the page
    if (!e.repeat) toggle(c);
  });
  if (reset) reset.addEventListener('click', function () {
    Array.prototype.forEach.call(root.querySelectorAll('.ak-card[aria-pressed="true"]'), function (c) { setFlipped(c, false); });
    count();
  });
  count();
})();
