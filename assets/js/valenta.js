import { initPage, mountQuest, pickQuestions, $, $$, shuffle } from './common.js';
import { BANK } from '../data/bank.js';
import { ELEMENTS, position } from './elements.js';
import { buildTable } from './ptable.js';
import { COL } from './draw.js';
initPage();
const ROM = ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII'];

/* ---------- Hero: „mâinile” atomilor ---------- */
$('#hands').innerHTML = [['H', 1], ['O', 2], ['N', 3], ['C', 4]].map(([s, n], i) => {
  const cx = 80 + i * 160, arms = Array.from({ length: n }, (_, k) => { const a = (-90 + (n === 1 ? 0 : k * 360 / n)) * Math.PI / 180;
    return `<line x1="${cx + Math.cos(a) * 38}" y1="${120 + Math.sin(a) * 38}" x2="${cx + Math.cos(a) * 68}" y2="${120 + Math.sin(a) * 68}" stroke="${COL.acc}" stroke-width="7" stroke-linecap="round"><animate attributeName="stroke-width" values="7;10;7" dur="2s" begin="${k * .25}s" repeatCount="indefinite"/></line>`; }).join('');
  return `${arms}<circle cx="${cx}" cy="120" r="36" fill="#1a2440" stroke="${COL.acc}" stroke-opacity=".4"/><text x="${cx}" y="134" text-anchor="middle" font-size="38" font-weight="800" fill="#eef1f8">${s}</text><text x="${cx}" y="236" text-anchor="middle" font-size="20" font-weight="800" fill="${COL.e}">${ROM[n]}</text>`;
}).join('');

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
