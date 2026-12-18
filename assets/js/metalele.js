import { initPage, mountQuest, pickQuestions, $, $$, shuffle } from './common.js';
import { BANK } from '../data/bank.js';
import { shells } from './elements.js';
import { nucleus, shellsSVG, SPIN_CSS, lewis, COL } from './draw.js';
import { mountIonLab } from './ionlab.js';
initPage();
const L = ['K', 'L', 'M', 'N'];

/* ---------- Hero: Na pierde electronul, în buclă ---------- */
const hero = $('#heroIon');
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
function heroFrame(ion) {
  hero.innerHTML = SPIN_CSS + nucleus(11, 12, 7) + shellsSVG(ion ? [2, 8] : [2, 8, 1], { spin: !reduce }) +
    `<text x="0" y="196" text-anchor="middle" fill="#eef1f8" font-size="22" font-weight="800">${ion ? 'Na⁺ · 10 electroni · ca neonul' : 'Na · 11 electroni'}</text>`;
  if (!ion) return;
  const c = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
  c.setAttribute('r', 8); c.setAttribute('fill', COL.e); c.setAttribute('cy', -146); hero.append(c);
  c.animate([{ transform: 'translate(0,0)', opacity: 1 }, { transform: 'translate(120px,-60px)', opacity: 0 }], { duration: 1200, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'forwards' });
}
let ion = false; heroFrame(false);
if (!reduce) setInterval(() => { ion = !ion; heroFrame(ion); }, 2600);

/* ---------- Na, Na⁺, Ne ---------- */
$('#trio').innerHTML = [['atomul Na', 11, 11, '0'], ['ionul Na⁺', 11, 10, '+1'], ['atomul Ne', 10, 10, '0']].map(([t, p, e, q]) =>
  `<div class="case" style="text-align:center"><svg viewBox="-200 -200 400 400" style="max-width:180px;margin:auto">${nucleus(p, p === 11 ? 12 : 10, 7)}${shellsSVG(e, { spin: false })}</svg>
   <b>${t}</b><span>${p} protoni · ${e} electroni<br>${shells(e).map((k, i) => `${L[i]} ${k}`).join(', ')} · sarcina ${q}</span></div>`).join('');

/* ---------- Ecuațiile cu puncte ---------- */
$('#lewisEq').innerHTML = [['Na', 1, '⁺', ''], ['Mg', 2, '²⁺', '2'], ['Al', 3, '³⁺', '3']].map(([s, d, q, n], i) =>
  `<g transform="translate(0,${60 + i * 105})">
    <g transform="translate(90,0)">${lewis(s, d, { size: 44 })}</g>
    <text x="210" y="14" fill="#a7b1c9" font-size="34">→</text>
    <text x="330" y="16" text-anchor="middle" fill="#eef1f8" font-size="44" font-weight="800">${s}<tspan font-size="26" dy="-18">${q}</tspan></text>
    <text x="440" y="14" fill="#a7b1c9" font-size="30">+ ${n}e⁻</text>
    <text x="600" y="12" fill="#7d88a6" font-size="17">cedează ${d} electron${d > 1 ? 'i' : ''}</text></g>`).join('');

/* ---------- Laborator ---------- */
mountIonLab($('#ionlab'), {
  list: [3, 11, 12, 13, 19, 20], start: 11,
  missions: [
    ['Fă din sodiu ionul stabil.', (z, e) => z === 11 && e === 10, 'Na⁺: izoelectronic cu neonul.'],
    ['Alege magneziul și formează ionul lui.', (z, e) => z === 12 && e === 10, 'Mg²⁺: a cedat 2 electroni.'],
    ['Formează ionul aluminiului.', (z, e) => z === 13 && e === 10, 'Al³⁺: a cedat 3 electroni.'],
    ['Formează un ion izoelectronic cu argonul.', (z, e) => (z === 19 || z === 20) && e === 18, 'Exact! K⁺ sau Ca²⁺ au 18 electroni.'],
  ],
});

/* ---------- Clubul celor cu 10 electroni ---------- */
const SP = [['Na⁺', 10], ['Mg²⁺', 10], ['Al³⁺', 10], ['Ne', 10], ['K⁺', 18], ['Ca²⁺', 18], ['Li⁺', 2], ['Na', 11], ['Ar', 18]];
const pick = $('#izoPick');
shuffle(SP).forEach(([s, n]) => { const b = document.createElement('button'); b.className = 'chip'; b.textContent = s; b.dataset.n = n; b.setAttribute('aria-pressed', false);
  b.onclick = () => b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true'); pick.append(b); });
$('#izoGo').onclick = () => {
  const chosen = $$('.chip', pick).filter(b => b.getAttribute('aria-pressed') === 'true'), fb = $('#izoFb');
  const wrong = chosen.filter(b => b.dataset.n !== '10'), missed = $$('.chip', pick).filter(b => b.dataset.n === '10' && b.getAttribute('aria-pressed') !== 'true');
  if (!wrong.length && !missed.length) { fb.className = 'fb ok'; fb.textContent = 'Perfect! Na⁺, Mg²⁺, Al³⁺ și Ne au câte 10 electroni.'; return; }
  fb.className = 'fb no';
  fb.textContent = wrong.length ? `${wrong[0].textContent} are ${wrong[0].dataset.n} electroni. Numără: protoni minus sarcina.` : `Mai lipsește ${missed.length === 1 ? 'una' : missed.length}.`;
};

mountQuest($('#quest'), 'metalele', () => pickQuestions(BANK.metalele, 7));
