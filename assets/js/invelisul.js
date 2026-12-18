import { initPage, mountQuest, pickQuestions, $, $$, shuffle } from './common.js';
import { BANK } from '../data/bank.js';
import { ELEMENTS, element, shells } from './elements.js';
import { nucleus, shellsSVG, SPIN_CSS, COL } from './draw.js';
initPage();

const L = ['K', 'L', 'M', 'N'];
const cfgText = z => shells(z).map((k, i) => `${L[i]} ${k}`).join(', ');

/* ---------- Hero 3D + cursor ---------- */
const z3d = $('#z3d'); let atom3d;
const show = el => { $('#t3sym').textContent = el.sym; $('#t3name').textContent = `${el.name} · Z = ${el.z}`; $('#z3dv').textContent = el.z; $('#cfg3d').textContent = cfgText(el.z); };
z3d.oninput = () => atom3d ? atom3d.set(+z3d.value) : show(element(+z3d.value));
show(element(11));
import('./atom3d.js').then(m => { atom3d = m.mountAtom($('#stage3d'), { z: 11, onChange: show }); })
  .catch(() => { $('#stage3d .hint').textContent = 'Modelul 3D nu s-a putut încărca pe acest dispozitiv.'; });

/* ---------- Regula 2n² ---------- */
const nSeg = $('#nSeg');
L.forEach((l, i) => { const b = document.createElement('button'); b.textContent = `${l} (n = ${i + 1})`; b.onclick = () => n2(i + 1); nSeg.append(b); });
function n2(n) {
  $$('button', nSeg).forEach((b, i) => b.setAttribute('aria-pressed', i === n - 1));
  const max = 2 * n * n;
  $('#nOut').innerHTML = `2 · ${n}² = ${max} <span class="mute" style="font-size:.5em">electroni</span>`;
  const dots = Array.from({ length: max }, (_, i) => { const a = i / max * Math.PI * 2, r = 80; return `<circle cx="${r * Math.cos(a)}" cy="${r * Math.sin(a)}" r="${max > 18 ? 4 : 6}" fill="${COL.e}"/>`; }).join('');
  $('#nSvg').innerHTML = `<circle r="80" fill="none" stroke="${COL.acc}" stroke-opacity=".3" stroke-dasharray="4 6"/><circle r="10" fill="${COL.p}"/>${dots}`;
}
n2(1);

/* ---------- Configurații: electronul distinctiv ---------- */
const strip = $('#cfgStrip');
function cfg(z) {
  const s = shells(z), last = s.length - 1;
  $$('.chip', strip).forEach((c, i) => c.setAttribute('aria-pressed', i + 1 === z));
  $('#cfgSvg').innerHTML = SPIN_CSS + nucleus(z, element(z).n, 6) + shellsSVG(s, { spin: false, hl: last }) +
    // electronul distinctiv: ultimul de pe ultimul strat
    (() => { const R = [62, 104, 146, 184][last], k = s[last], a = ((k - 1) / k) * Math.PI * 2 - Math.PI / 2; return `<circle cx="${R * Math.cos(a)}" cy="${R * Math.sin(a)}" r="9" fill="${COL.acc}"/>`; })();
  $('#cfgSym').innerHTML = `${element(z).sym} <span class="mute" style="font-size:.45em">Z = ${z}</span>`;
  $('#cfgTxt').innerHTML = `<b>${cfgText(z)}</b>. Ultimul strat (${L[last]}) are ${s[last]} electron${s[last] > 1 ? 'i' : ''}.`;
}
ELEMENTS.forEach((e, z) => { if (!e) return; const b = document.createElement('button'); b.className = 'chip'; b.textContent = e[0]; b.title = e[1]; b.onmouseenter = b.onfocus = b.onclick = () => cfg(z); strip.append(b); });
cfg(11);

/* ---------- Laborator: așază electronii ---------- */
const CAP = [2, 8, 8, 2];
let target, placed, solved = 0;
function newEl() { target = shuffle([3, 5, 7, 9, 11, 12, 13, 15, 16, 17, 19, 20])[0]; placed = []; drawPlace(''); }
function counts() { const c = [0, 0, 0, 0]; placed.forEach(s => c[s]++); return c; }
function drawPlace(msg, ok) {
  const c = counts(), e = element(target);
  $('#plSym').textContent = e.sym; $('#plName').textContent = e.name;
  $('#plInfo').textContent = `Z = ${target} · ai așezat ${placed.length} din ${target} electroni`;
  $('#placeSvg').innerHTML = nucleus(target, e.n, 5) + [62, 104, 146, 184].map((R, s) =>
    `<circle r="${R}" fill="none" stroke="${COL.acc}" stroke-opacity=".35" stroke-dasharray="4 6"/><circle r="${R}" fill="none" stroke="transparent" stroke-width="22" data-s="${s}" class="hit"/>` +
    `<text x="${R + 4}" y="-6" fill="#7d88a6" font-size="14" font-weight="700">${L[s]}</text>` +
    Array.from({ length: c[s] }, (_, i) => { const a = i / CAP[s] * Math.PI * 2 - Math.PI / 2; return `<circle cx="${R * Math.cos(a)}" cy="${R * Math.sin(a)}" r="7" fill="${COL.e}" pointer-events="none"/>`; }).join('')).join('');
  $$('#placeSvg [data-s]').forEach(r => r.onclick = () => add(+r.dataset.s));
  const fb = $('#plFb'); fb.className = 'fb ' + (ok === undefined ? '' : ok ? 'ok' : 'no'); fb.textContent = msg;
  $('#plScore').textContent = solved ? `Elemente rezolvate: ${solved}` : '';
}
function add(s) {
  if (placed.length >= target) return;
  const c = counts();
  if (c[s] >= CAP[s]) return drawPlace(`Stratul ${L[s]} e deja plin: primește cel mult ${CAP[s]} electroni${s === 2 ? ' (la clasa a VII-a, M se oprește la 8)' : ''}.`, false);
  const firstFree = c.findIndex((k, i) => k < CAP[i]);
  if (s !== firstFree) return drawPlace(`Încă nu. Stratul ${L[firstFree]} mai are loc, iar electronii umplu întâi straturile din interior.`, false);
  placed.push(s);
  if (placed.length === target) { solved++; return drawPlace(`Perfect! ${element(target).name}: ${cfgText(target)}.`, true); }
  drawPlace('');
}
L.forEach((l, s) => { const b = document.createElement('button'); b.className = 'chip'; b.textContent = '+ ' + l; b.onclick = () => add(s); $('#plBtns').append(b); });
$('#plUndo').onclick = () => { placed.pop(); drawPlace(''); };
$('#plNew').onclick = newEl;
newEl();

/* ---------- Dublet și octet ---------- */
ELEMENTS.forEach((e, z) => { if (!e) return; const b = document.createElement('span'); b.className = 'chip'; b.style.display = 'inline-grid'; b.style.placeItems = 'center'; b.textContent = e[0];
  if ([2, 10, 18].includes(z)) { b.style.background = 'var(--ok)'; b.style.color = '#06281a'; b.style.borderColor = 'var(--ok)'; } $('#stableStrip').append(b); });

mountQuest($('#quest'), 'invelisul', () => pickQuestions(BANK.invelisul, 7));
