import { initPage, mountQuest, pickQuestions, $, $$, shuffle } from './common.js';
import { BANK } from '../data/bank.js';
import { ELEMENTS, position } from './elements.js';
import { buildTable } from './ptable.js';
import { COL } from './draw.js';
import { mountSteps } from './steps.js';
initPage();
const ROM = ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII'];

/* ---------- Hero: „mâinile” atomilor, apoi apa în pași ---------- */
const arm = (cx, cy, deg) => { const a = deg * Math.PI / 180;
  return `<line x1="${cx + Math.cos(a) * 38}" y1="${cy + Math.sin(a) * 38}" x2="${cx + Math.cos(a) * 68}" y2="${cy + Math.sin(a) * 68}" stroke="${COL.acc}" stroke-width="7" stroke-linecap="round"/>`; };
const atom = (cx, cy, sym, degs) => degs.map(d => arm(cx, cy, d)).join('') +
  `<circle cx="${cx}" cy="${cy}" r="36" fill="#1a2440" stroke="${COL.acc}" stroke-opacity=".4"/><text x="${cx}" y="${cy + 14}" text-anchor="middle" font-size="38" font-weight="800" fill="#eef1f8">${sym}</text>`;
const lbl = (id, t, o) => `<text id="${id}" x="320" y="236" text-anchor="middle" fill="#eef1f8" font-size="22" font-weight="800" opacity="${o}">${t}</text>`;
// rândul H, O, N, C: mâinile împărțite egal în jurul atomului
const row = [['H', 1], ['O', 2], ['N', 3], ['C', 4]].map(([sym, n], i) =>
  atom(80 + i * 160, 110, sym, Array.from({ length: n }, (_, k) => -90 + (n === 1 ? 0 : k * 360 / n)))).join('');
// apa e îndoită (≈104,5°): mâinile lui O la 38° și 142°; legat, centrul lui H stă la 68 + 68 = 136 de O, pe direcția mâinii
const D = 124, hx = d => (320 + 136 * Math.cos(d * Math.PI / 180)).toFixed(1), hy = d => (70 + 136 * Math.sin(d * Math.PI / 180)).toFixed(1);
$('#hands').innerHTML = `<g id="hRow">${row}</g><g id="hMol" opacity="0">${atom(320, 70, 'O', [142, 38])}` +
  `<g id="hL" transform="translate(${-D} 0)">${atom(+hx(142), +hy(142), 'H', [-38])}</g><g id="hR" transform="translate(${D} 0)">${atom(+hx(38), +hy(38), 'H', [-142])}</g></g>` +
  lbl('v0', 'H I · O II · N III · C IV', 1) + lbl('v1', 'O are 2 mâini libere', 0) + lbl('v2', 'O are 1 mână liberă', 0) + lbl('v3', 'H₂O · toate mâinile ocupate', 0);
mountSteps($('#hands').parentElement, {
  steps: [
    ['Mâinile', 'H are o mână, O două, N trei, C patru. Numărul de mâini e valența: I, II, III, IV.'],
    ['O și H', 'Construim apa. Oxigenul are valența II, deci două mâini. Fiecare hidrogen are una.'],
    ['Prima legătură', 'Un hidrogen apucă o mână a oxigenului. Oxigenului îi mai rămâne una liberă.'],
    ['A doua legătură', 'Al doilea hidrogen apucă ultima mână liberă. Nicio mână nu mai rămâne liberă.'],
    ['H₂O', 'Un O cu valența II leagă doi H cu valența I. De aici vine formula: H₂O.'],
  ],
  build(tl) {
    tl.addLabel('s0').to({}, { duration: 1 })
      .addLabel('s1')
      .to('#hRow', { opacity: 0, duration: .4 }, 's1').to('#v0', { opacity: 0, duration: .3 }, 's1')
      .to('#hMol', { opacity: 1, duration: .5 }, 's1+=.3').to('#v1', { opacity: 1, duration: .3 }, '<')
      .addLabel('s2', '+=.4')
      .to('#hL', { x: 0, duration: .9 }, 's2')
      .to('#v1', { opacity: 0, duration: .3 }, 's2+=.6').to('#v2', { opacity: 1, duration: .3 }, '<')
      .addLabel('s3', '+=.4')
      .to('#hR', { x: 0, duration: .9 }, 's3')
      .to('#v2', { opacity: 0, duration: .3 }, 's3+=.6').to('#v3', { opacity: 1, duration: .3 }, '<')
      .addLabel('s4', '+=.3')
      .to('#hMol line', { attr: { stroke: COL.e }, duration: .5 }, 's4')
      .addLabel('s5', '+=.6');
  },
  final() {
    $('#hRow').setAttribute('opacity', 0); $('#hMol').setAttribute('opacity', 1);
    ['#hL', '#hR'].forEach(id => $(id).removeAttribute('transform'));
    ['v0', 'v1', 'v2'].forEach(id => $('#' + id).setAttribute('opacity', 0)); $('#v3').setAttribute('opacity', 1);
  },
});

/* ---------- Valențe pentru Z ≤ 20 ---------- */
const VO = { 6: 'IV, II', 7: 'V, IV, III, II, I', 8: 'II', 9: 'I', 14: 'IV', 15: 'V, III', 16: 'VI, IV, II', 17: 'VII, V, III, I' };
const METAL = new Set([3, 4, 11, 12, 13, 19, 20]);
function val(z, mode) {
  const p = position(z);
  if (p.group === 18 || z === 5) return null;
  if (z === 1) return 'I';
  if (METAL.has(z)) return ROM[p.group % 10];
  return mode === 'h' ? ROM[18 - p.group] : VO[z];
}
function why(z, mode) {
  const p = position(z), e = ELEMENTS[z];
  if (p.group === 18) return `<b>${e[1]}</b> e gaz nobil: nu formează compuși la clasa a VII-a.`;
  if (z === 5) return '<b>Borul</b> nu e cerut în manual.';
  if (z === 1) return '<b>Hidrogenul</b> are valența I: pune în comun un singur electron.';
  if (METAL.has(z)) return `<b>${e[1]}</b> e metal din grupa ${p.group}: valența = cifra unităților = <b>${ROM[p.group % 10]}</b>.`;
  return mode === 'h' ? `<b>${e[1]}</b>, grupa ${p.group}: față de H, 18 − ${p.group} = <b>${ROM[18 - p.group]}</b>.`
    : `<b>${e[1]}</b>, grupa ${p.group}: față de O are <b>${VO[z]}</b>${z === 8 ? ' (excepție: numai II)' : z === 9 ? ' (excepție: numai I)' : `, maxima = cifra unităților (${ROM[p.group % 10]})`}.`;
}
let mode = 'h';
function drawTable() { buildTable($('#vTable'), { label: z => (val(z, mode) ?? '—').split(',')[0], onPick: z => $('#vInfo').innerHTML = why(z, mode) }); }
$$('#vMode button').forEach(b => b.onclick = () => { mode = b.dataset.m; $$('#vMode button').forEach(x => x.setAttribute('aria-pressed', x === b)); drawTable(); });
drawTable();

/* ---------- Joc: ghicește valența ---------- */
const POOL = [
  ['Na', 'în NaCl', 'I', 'Grupa 1 → I.'], ['Mg', 'în MgO', 'II', 'Grupa 2 → II.'], ['Al', 'în Al₂O₃', 'III', 'Grupa 13 → cifra unităților, III.'],
  ['Cl', 'față de hidrogen (HCl)', 'I', '18 − 17 = I.'], ['N', 'față de hidrogen (NH₃)', 'III', '18 − 15 = III.'], ['C', 'față de hidrogen (CH₄)', 'IV', '18 − 14 = IV.'],
  ['S', 'valența maximă față de oxigen', 'VI', 'Grupa 16 → maxim VI.'], ['O', 'în orice compus', 'II', 'Oxigenul are numai valența II.'],
  ['Ag', 'în compușii lui', 'I', 'Argintul: numai I, se reține.'], ['Zn', 'în compușii lui', 'II', 'Zincul: numai II, se reține.'],
  ['Fe', 'în FeCl₃', 'III', 'Fierul are II și III. Cu 3 atomi de Cl (valența I), aici e III.'], ['Cl', 'valența maximă față de oxigen', 'VII', 'Grupa 17 → maxim VII.'],
];
const game = $('#vGame'); let rounds, gi, gs;
function gStart() { rounds = shuffle(POOL).slice(0, 8); gi = 0; gs = 0; gDraw(); }
function gDraw() {
  if (gi === rounds.length) { game.innerHTML = `<div class="result"><div class="score">${gs}/8</div><p>${gs >= 7 ? 'Ai mâini de chimist.' : 'Mai încearcă: regula grupei te salvează.'}</p><button class="btn" id="gAgain">Din nou</button></div>`; $('#gAgain').onclick = gStart; return; }
  const [s, ctx, ans, ex] = rounds[gi];
  game.innerHTML = `<div class="locks">${rounds.map((_, i) => `<i class="${i < gi ? 'ok' : i === gi ? 'cur' : ''}"></i>`).join('')}</div>
    <div class="qtext"><span class="formula" style="font-size:2.4rem">${s}</span> ${ctx}</div>
    <div class="row">${['I', 'II', 'III', 'IV', 'VI', 'VII'].map(r => `<button class="chip" data-r="${r}" style="min-width:64px">${r}</button>`).join('')}</div><div class="fb" aria-live="polite"></div>`;
  $$('[data-r]', game).forEach(b => b.onclick = () => {
    const ok = b.dataset.r === ans; if (ok) gs++;
    $$('[data-r]', game).forEach(x => { x.disabled = true; if (x.dataset.r === ans) x.setAttribute('aria-pressed', true); });
    const fb = $('.fb', game); fb.className = 'fb ' + (ok ? 'ok' : 'no'); fb.textContent = (ok ? 'Corect! ' : `Nu, e ${ans}. `) + ex;
    setTimeout(() => { gi++; gDraw(); }, 1900);
  });
}
gStart();

mountQuest($('#quest'), 'valenta', () => pickQuestions(BANK.valenta, 7));
