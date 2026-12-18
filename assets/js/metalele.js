import { initPage, mountQuest, pickQuestions, $, $$, shuffle } from './common.js';
import { BANK } from '../data/bank.js';
import { shells } from './elements.js';
import { nucleus, shellsSVG, SPIN_CSS, lewis, COL } from './draw.js';
import { mountIonLab } from './ionlab.js';
import { mountSteps } from './steps.js';
initPage();
const L = ['K', 'L', 'M', 'N'];

/* ---------- Hero: Na pierde electronul, în pași ---------- */
const hero = $('#heroIon');
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const lbl = (id, t, o) => `<text id="${id}" x="0" y="196" text-anchor="middle" fill="#eef1f8" font-size="22" font-weight="800" opacity="${o}">${t}</text>`;
hero.innerHTML = SPIN_CSS + nucleus(11, 12, 7) + shellsSVG([2, 8], { spin: !reduce }) +
  `<circle id="oct" r="104" fill="none" stroke="${COL.e}" stroke-width="3" opacity="0"/>
   <circle id="orbM" r="146" fill="none" stroke="${COL.acc}" stroke-opacity=".3" stroke-dasharray="4 6"/>
   <circle id="ex" cx="0" cy="-146" r="9" fill="${COL.e}"/>
   <text id="q" x="-150" y="-140" text-anchor="middle" fill="${COL.p}" font-size="44" font-weight="800" opacity="0">+</text>` +
  lbl('t0', 'Na · 11 electroni', 1) + lbl('t1', 'Na⁺ · 10 electroni', 0) + lbl('t2', 'Na⁺ · 2, 8 · ca neonul', 0);
mountSteps(hero.parentElement, {
  steps: [
    ['Atomul Na', 'Sodiul are 11 protoni și 11 electroni, pe trei straturi: 2, 8, 1.'],
    ['Ultimul strat', 'Pe stratul M stă un singur electron, departe de nucleu. E ținut slab.'],
    ['Pleacă', 'Electronul pleacă. Stratul M rămâne gol, deci dispare.'],
    ['Ionul Na⁺', 'Au rămas 11 protoni și 10 electroni. Un plus în plus: sarcina +1.'],
    ['Ca neonul', 'Ultimul strat, L, are acum 8 electroni, la fel ca neonul. De aceea Na⁺ e stabil.'],
  ],
  build(tl) {
    tl.addLabel('s0').to('#ex', { opacity: 1, duration: .8 })
      .addLabel('s1')
      .to('#orbM', { attr: { stroke: COL.e, 'stroke-opacity': .9 } }, 's1')
      .to('#ex', { scale: 1.5, transformOrigin: '50% 50%', yoyo: true, repeat: 3, duration: .3 }, 's1')
      .addLabel('s2', '+=.3')
      .to('#ex', { x: 140, y: -60, opacity: 0, duration: 1.2, ease: 'power2.in' }, 's2')
      .to('#orbM', { opacity: 0, scale: .8, transformOrigin: '50% 50%', duration: .8 }, 's2+=.6')
      .addLabel('s3', '+=.3')
      .to('#t0', { opacity: 0, duration: .3 }, 's3').to('#t1', { opacity: 1, duration: .3 }, '<.2')
      .to('#q', { opacity: 1, scale: 1, startAt: { scale: 0 }, transformOrigin: '50% 50%', ease: 'back.out(3)' }, '<')
      .addLabel('s4', '+=.6')
      .to('#oct', { opacity: .9 }, 's4')
      .to('#t1', { opacity: 0, duration: .3 }, 's4').to('#t2', { opacity: 1, duration: .3 }, '<.2')
      .addLabel('s5', '+=.6');
  },
  final() {
    ['#ex', '#orbM', '#t0'].forEach(s => hero.querySelector(s).setAttribute('opacity', 0));
    ['#q', '#t2', '#oct'].forEach(s => hero.querySelector(s).setAttribute('opacity', 1));
  },
});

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
