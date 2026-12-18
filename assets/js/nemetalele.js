import { initPage, mountQuest, pickQuestions, $, $$, shuffle } from './common.js';
import { BANK } from '../data/bank.js';
import { shells } from './elements.js';
import { nucleus, shellsSVG, SPIN_CSS, lewis, COL } from './draw.js';
import { mountIonLab } from './ionlab.js';
import { mountSteps } from './steps.js';
initPage();
const L = ['K', 'L', 'M', 'N'];
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- Hero: Cl primește un electron, în pași ---------- */
const hero = $('#heroIon');
const lbl = (id, t, o) => `<text id="${id}" x="0" y="196" text-anchor="middle" fill="#eef1f8" font-size="22" font-weight="800" opacity="${o}">${t}</text>`;
// 7 electroni pe 8 locuri ale stratului M; locul 1 (dreapta-sus) e cel gol
const slot = i => { const a = i / 8 * Math.PI * 2 - Math.PI / 2; return [(146 * Math.cos(a)).toFixed(1), (146 * Math.sin(a)).toFixed(1)]; };
const [hx, hy] = slot(1);
hero.innerHTML = SPIN_CSS + nucleus(17, 18, 6) + shellsSVG([2, 8], { spin: !reduce }) +
  `<circle id="orbM" r="146" fill="none" stroke="${COL.acc}" stroke-opacity=".3" stroke-dasharray="4 6"/>
   ${[0, 2, 3, 4, 5, 6, 7].map(i => `<circle cx="${slot(i)[0]}" cy="${slot(i)[1]}" r="7" fill="${COL.e}"/>`).join('')}
   <circle id="hole" cx="${hx}" cy="${hy}" r="10" fill="none" stroke="${COL.e}" stroke-width="2" stroke-dasharray="3 3" opacity="0"/>
   <circle id="ex" cx="${hx}" cy="${hy}" r="9" fill="${COL.acc}" opacity="0"/>
   <text id="q" x="-150" y="-140" text-anchor="middle" fill="${COL.acc}" font-size="48" font-weight="800" opacity="0">−</text>` +
  lbl('t0', 'Cl · 17 electroni', 1) + lbl('t1', 'Cl⁻ · 18 electroni', 0) + lbl('t2', 'Cl⁻ · 2, 8, 8 · ca argonul', 0);
mountSteps(hero.parentElement, {
  steps: [
    ['Atomul Cl', 'Clorul are 17 protoni și 17 electroni, pe trei straturi: 2, 8, 7.'],
    ['Locul gol', 'Pe stratul M are 7 electroni. Îi lipsește unul ca să ajungă la 8.'],
    ['Vine electronul', 'Un electron venit de la un metal ocupă locul gol.'],
    ['Ionul Cl⁻', 'Acum are 17 protoni și 18 electroni. Un electron în plus: sarcina −1.'],
    ['Ca argonul', 'Ultimul strat are 8 electroni, la fel ca argonul. De aceea Cl⁻ e stabil.'],
  ],
  build(tl) {
    tl.addLabel('s0').to('#orbM', { attr: { 'stroke-opacity': .5 }, duration: .8 })
      .addLabel('s1')
      .to('#orbM', { attr: { stroke: COL.e, 'stroke-opacity': .9 } }, 's1')
      .to('#hole', { opacity: 1, scale: 1.4, transformOrigin: '50% 50%', yoyo: true, repeat: 3, duration: .3 }, 's1')
      .addLabel('s2', '+=.3')
      .fromTo('#ex', { x: 90, y: -70, opacity: 0 }, { x: 0, y: 0, opacity: 1, duration: 1.4, ease: 'power3.out' }, 's2')
      .to('#hole', { opacity: 0, duration: .3 }, 's2+=1')
      .addLabel('s3', '+=.3')
      .to('#t0', { opacity: 0, duration: .3 }, 's3').to('#t1', { opacity: 1, duration: .3 }, '<.2')
      .to('#q', { opacity: 1, scale: 1, startAt: { scale: 0 }, transformOrigin: '50% 50%', ease: 'back.out(3)' }, '<')
      .addLabel('s4', '+=.6')
      .to('#orbM', { attr: { 'stroke-dasharray': '0 0', 'stroke-width': 3 } }, 's4')
      .to('#t1', { opacity: 0, duration: .3 }, 's4').to('#t2', { opacity: 1, duration: .3 }, '<.2')
      .addLabel('s5', '+=.6');
  },
  final() {
    ['#t0', '#hole'].forEach(s => hero.querySelector(s).setAttribute('opacity', 0));
    ['#ex', '#q', '#t2'].forEach(s => hero.querySelector(s).setAttribute('opacity', 1));
  },
});

/* ---------- Cl, Cl⁻, Ar ---------- */
$('#trio').innerHTML = [['atomul Cl', 17, 17, '0'], ['ionul Cl⁻', 17, 18, '−1'], ['atomul Ar', 18, 18, '0']].map(([t, p, e, q]) =>
  `<div class="case" style="text-align:center"><svg viewBox="-200 -200 400 400" style="max-width:180px;margin:auto">${nucleus(p, p === 17 ? 18 : 22, 6)}${shellsSVG(e, { spin: false })}</svg>
   <b>${t}</b><span>${p} protoni · ${e} electroni<br>${shells(e).map((k, i) => `${L[i]} ${k}`).join(', ')} · sarcina ${q}</span></div>`).join('');

/* ---------- Puncte: electronii primiți cu albastru ---------- */
$('#lewisEq').innerHTML = [['Cl', 7, 1, '⁻'], ['O', 6, 2, '²⁻'], ['N', 5, 3, '³⁻']].map(([s, d, k, q], i) =>
  `<g transform="translate(0,${60 + i * 105})">
    <g transform="translate(80,0)">${lewis(s, d, { size: 40 })}</g>
    <text x="150" y="14" fill="#a7b1c9" font-size="28">+ ${k > 1 ? k : ''}e⁻ →</text>
    <g transform="translate(360,0)">${lewis(s, d, { size: 40, extra: k })}</g>
    <text x="410" y="-14" fill="#eef1f8" font-size="26" font-weight="800">${q}</text>
    <text x="520" y="12" fill="#7d88a6" font-size="17">acceptă ${k} → 8 în jur</text></g>`).join('');

/* ---------- Laborator ---------- */
mountIonLab($('#ionlab'), {
  list: [7, 8, 9, 15, 16, 17], start: 17, accept: true,
  missions: [
    ['Fă din clor ionul stabil.', (z, e) => z === 17 && e === 18, 'Cl⁻: izoelectronic cu argonul.'],
    ['Alege oxigenul și formează ionul lui.', (z, e) => z === 8 && e === 10, 'O²⁻: a acceptat 2 electroni.'],
    ['Formează ionul azotului.', (z, e) => z === 7 && e === 10, 'N³⁻: a acceptat 3 electroni.'],
    ['Formează un ion izoelectronic cu argonul, din alt element decât clorul.', (z, e) => (z === 16 || z === 15) && e === 18, 'S²⁻ sau P³⁻: 18 electroni.'],
  ],
});

/* ---------- Găsește greșeala ---------- */
const EQ = [
  ['Cl + 2e⁻ → Cl²⁻', false, 'Clorul are nevoie de un singur electron: Cl + e⁻ → Cl⁻.'],
  ['K → K²⁺ + 2e⁻', false, 'Potasiul are 1 electron de valență: K → K⁺ + e⁻.'],
  ['Mg → Mg²⁺ + 2e⁻', true, 'Magneziul are 2 electroni de valență și îi cedează.'],
  ['O + 2e⁻ → O²⁻', true, 'Oxigenul are 6 electroni de valență și acceptă 2.'],
  ['S → S²⁺ + 2e⁻', false, 'Sulful e nemetal (6 e⁻): acceptă 2, S + 2e⁻ → S²⁻.'],
  ['F + e⁻ → F⁻', true, 'Fluorul e halogen: acceptă 1 electron.'],
];
const eg = $('#eqGame'); let eqI, eqS, order;
function eqStart() { order = shuffle(EQ); eqI = 0; eqS = 0; eqDraw(); }
function eqDraw() {
  if (eqI === order.length) { eg.innerHTML = `<div class="result"><div class="score">${eqS}/${order.length}</div><button class="btn" id="eqAgain" style="margin-top:14px">Din nou</button></div>`; $('#eqAgain').onclick = eqStart; return; }
  const [eq, ok, why] = order[eqI];
  eg.innerHTML = `<p class="mute" style="margin:0">${eqI + 1} din ${order.length}</p><p class="formula" style="font-size:clamp(1.8rem,5vw,2.6rem)">${eq}</p>
    <div class="row"><button class="btn" data-a="1">Corect</button><button class="btn ghost" data-a="0">Greșit</button></div><div class="fb" aria-live="polite"></div>`;
  $$('[data-a]', eg).forEach(b => b.onclick = () => {
    const r = (b.dataset.a === '1') === ok; if (r) eqS++;
    $$('[data-a]', eg).forEach(x => x.disabled = true);
    const fb = $('.fb', eg); fb.className = 'fb ' + (r ? 'ok' : 'no'); fb.textContent = (r ? 'Da! ' : 'Nu. ') + why;
    setTimeout(() => { eqI++; eqDraw(); }, 2200);
  });
}
eqStart();

/* ---------- Cluburi izoelectronice ---------- */
const IONS = [['K⁺', 18], ['Ca²⁺', 18], ['Cl⁻', 18], ['Mg²⁺', 10], ['N³⁻', 10], ['F⁻', 10], ['S²⁻', 18], ['Na⁺', 10]];
const where = {};
shuffle(IONS).forEach(([s, n]) => { where[s] = 'pool'; const b = document.createElement('button'); b.className = 'chip'; b.textContent = s; b.dataset.n = n;
  b.onclick = () => { where[s] = where[s] === 'Ne' ? 'Ar' : 'Ne'; (where[s] === 'Ne' ? $('#clubNe') : $('#clubAr')).append(b); $('#clubFb').textContent = ''; };
  $('#clubPool').append(b); });
$('#clubGo').onclick = () => {
  const fb = $('#clubFb'), left = Object.values(where).filter(v => v === 'pool').length;
  if (left) { fb.className = 'fb no'; fb.textContent = `Mai ai ${left} ioni nesortați.`; return; }
  const bad = $$('#clubNe .chip, #clubAr .chip').filter(b => (b.parentElement.id === 'clubNe' ? 10 : 18) !== +b.dataset.n);
  fb.className = 'fb ' + (bad.length ? 'no' : 'ok');
  fb.textContent = bad.length ? `${bad[0].textContent} e în clubul greșit. Numără: protoni − sarcină.` : 'Perfect! K⁺, Ca²⁺, Cl⁻, S²⁻ au 18 electroni. Mg²⁺, N³⁻, F⁻, Na⁺ au 10.';
};

mountQuest($('#quest'), 'nemetalele', () => pickQuestions(BANK.nemetalele, 7));
