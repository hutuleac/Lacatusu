import { initPage, mountQuest, pickQuestions, $, $$, shuffle } from './common.js';
import { BANK } from '../data/bank.js';
import { shells } from './elements.js';
import { nucleus, shellsSVG, SPIN_CSS, lewis, COL } from './draw.js';
import { mountIonLab } from './ionlab.js';
initPage();
const L = ['K', 'L', 'M', 'N'];
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- Hero: Cl primește un electron ---------- */
const hero = $('#heroIon');
function heroFrame(ion) {
  hero.innerHTML = SPIN_CSS + nucleus(17, 18, 6) + shellsSVG(ion ? [2, 8, 8] : [2, 8, 7], { spin: !reduce }) +
    `<text x="0" y="196" text-anchor="middle" fill="#eef1f8" font-size="22" font-weight="800">${ion ? 'Cl⁻ · 18 electroni · ca argonul' : 'Cl · 17 electroni'}</text>`;
  if (ion) return;
  const c = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
  c.setAttribute('r', 9); c.setAttribute('fill', COL.acc); hero.append(c);
  c.animate([{ transform: 'translate(190px,-170px)', opacity: 0 }, { transform: 'translate(103px,-103px)', opacity: 1 }], { duration: 1600, delay: 600, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'both' });
}
let ion = false; heroFrame(false);
if (!reduce) setInterval(() => { ion = !ion; heroFrame(ion); }, 2800);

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
