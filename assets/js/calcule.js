import { initPage, mountQuest, pickQuestions, $, $$, shuffle } from './common.js';
import { BANK } from '../data/bank.js';
import { MASS, molarMass, parseFormula, sub } from './elements.js';
import { fmt } from './fmt.js';
initPage();
const COLORS = { H: '#eef1f8', C: '#7d88a6', N: '#3a6dff', O: '#ff6b5e', S: '#ffd23f', Fe: '#d9823b', Al: '#a9b4c9', Ca: '#4ade9b', Cu: '#e07a5f', Mg: '#c08bff', Na: '#b48cff', Cl: '#3ddc84' };
const ink = el => ['H', 'S', 'Al'].includes(el) ? '#0b1020' : '#fff';

/* ---------- Hero: atomi vs masă în apă ---------- */
$('#heroBar').innerHTML = `
  <text x="20" y="30" fill="#a7b1c9" font-size="16">după numărul de atomi</text>
  <rect x="20" y="42" width="347" height="48" rx="8" fill="${COLORS.H}"/><rect x="371" y="42" width="169" height="48" rx="8" fill="${COLORS.O}"/>
  <text x="193" y="73" text-anchor="middle" font-weight="800" fill="#0b1020">H · 2 atomi</text><text x="455" y="73" text-anchor="middle" font-weight="800" fill="#fff">O · 1</text>
  <text x="20" y="140" fill="#a7b1c9" font-size="16">după masă</text>
  <rect x="20" y="152" width="58" height="48" rx="8" fill="${COLORS.H}"><animate attributeName="width" from="347" to="58" dur="1.6s" fill="freeze" calcMode="spline" keySplines=".16 1 .3 1"/></rect>
  <rect x="82" y="152" width="458" height="48" rx="8" fill="${COLORS.O}"><animate attributeName="x" from="371" to="82" dur="1.6s" fill="freeze" calcMode="spline" keySplines=".16 1 .3 1"/><animate attributeName="width" from="169" to="458" dur="1.6s" fill="freeze" calcMode="spline" keySplines=".16 1 .3 1"/></rect>
  <text x="311" y="183" text-anchor="middle" font-weight="800" fill="#fff">O · 16 g din 18 g = 88,9%</text>
  <text x="20" y="232" fill="#eef1f8" font-weight="700">H: 2 g din 18 g = 11,1%</text>`;

/* ---------- Laborator: compoziție ---------- */
const SUBS = ['H₂O', 'CO₂', 'Fe₂O₃', 'CaCO₃', 'Al₂S₃', 'CuO', 'MgO', 'H₂SO₄'];
let cur = 'Fe₂O₃';
SUBS.forEach(s => { const b = document.createElement('button'); b.textContent = s; b.onclick = () => { cur = s; $$('#subSeg button').forEach(x => x.setAttribute('aria-pressed', x === b)); comp(); }; $('#subSeg').append(b); });
$$('#subSeg button')[2].setAttribute('aria-pressed', true);
function comp() {
  const parts = parseFormula(cur), M = molarMass(cur), m = +$('#mass').value;
  $('#massV').textContent = `${m} g`;
  $('#compBar').innerHTML = `<div style="display:flex;height:56px;border-radius:12px;overflow:hidden">${parts.map(([e, n]) => { const p = MASS[e] * n / M * 100;
    return `<div style="width:${p}%;background:${COLORS[e]};color:${ink(e)};display:grid;place-items:center;font:800 15px var(--disp);transition:width .6s var(--ease);white-space:nowrap;overflow:hidden" data-tip="${e}: ${fmt(p, 1)}% din masa substanței, adică ${fmt(MASS[e] * n)} g din ${fmt(M)} g într-un mol.">${p > 8 ? `${e} ${fmt(p, 1)}%` : ''}</div>`; }).join('')}</div>`;
  $('#compTbl').innerHTML = `<tr><th>Element</th><th>În 1 mol (${fmt(M)} g)</th><th>Procent</th><th>În ${m} g de probă</th></tr>` +
    parts.map(([e, n]) => { const g = MASS[e] * n; return `<tr><td><b>${e}</b></td><td>${n > 1 ? `${n} · ${MASS[e]} = ` : ''}${fmt(g)} g</td><td>${fmt(g / M * 100, 1)}%</td><td><b>${fmt(m * g / M, 2)} g</b></td></tr>`; }).join('');
}
$('#mass').oninput = comp; comp();

/* ---------- Trei căi ---------- */
const WAYS = [
  'M(Fe₂O₃) = 160 g/mol, iar în 160 g sunt 112 g Fe.<br>160 g … 112 g Fe; 80 g … x → x = 80 · 112 / 160 = <b>56 g Fe</b>.',
  'n = 80 / 160 = 0,5 mol Fe₂O₃.<br>Un mol de Fe₂O₃ conține 112 g Fe, deci 0,5 mol conțin 0,5 · 112 = <b>56 g Fe</b>.',
  'Fe₂O₃ are 70% fier (ai calculat mai sus).<br>70% din 80 g = 0,7 · 80 = <b>56 g Fe</b>.',
];
$$('#waySeg button').forEach(b => b.onclick = () => { $$('#waySeg button').forEach(x => x.setAttribute('aria-pressed', x === b)); $('#wayTxt').innerHTML = WAYS[b.dataset.w]; });
$('#wayTxt').innerHTML = WAYS[0];

/* ---------- Detectivul de formule ---------- */
const CASES = [['CaCO₃', 'carbonat de calciu, din calcar și cretă'], ['SO₂', 'dioxid de sulf'], ['Fe₂O₃', 'oxid de fier (III), rugina'], ['CuO', 'oxid de cupru (II)'], ['MgO', 'oxid de magneziu'], ['Al₂S₃', 'sulfură de aluminiu']];
let ds, di;
function detNew() {
  const [f, name] = shuffle(CASES)[0], parts = parseFormula(f), M = molarMass(f);
  const pct = parts.map(([e, n]) => [e, Math.round(MASS[e] * n / M * 1000) / 10]);
  const mol = pct.map(([e, p]) => [e, p, p / MASS[e]]), min = Math.min(...mol.map(x => x[2]));
  const ratio = mol.map(([e, , m]) => [e, m / min]);
  // dacă raportul nu iese întreg, se înmulțește cu 2 (ca la Fe₂O₃: 1 : 1,5)
  const k = ratio.some(([, r]) => Math.abs(r - Math.round(r)) > .2) ? 2 : 1;
  $('#detQ').innerHTML = `O substanță conține ${pct.map(([e, p]) => `<b>${fmt(p, 1)}% ${e}</b>`).join(', ')}. Ce formulă are?`;
  ds = [
    `Consideri 100 g: ${pct.map(([e, p]) => `${fmt(p, 1)} g ${e}`).join(', ')}.`,
    `Împarți la masele atomice: ${mol.map(([e, p, m]) => `${e}: ${fmt(p, 1)} / ${MASS[e]} = ${fmt(m, 3)} mol`).join('; ')}.`,
    `Împarți la cel mai mic (${fmt(min, 3)}): ${ratio.map(([e, r]) => `${e} = ${fmt(r, 2)}`).join(', ')}${k > 1 ? '. Nu iese întreg, așa că înmulțești totul cu 2' : ''}.`,
    `Formula: <b>${ratio.map(([e, r]) => e + sub(Math.round(r * k))).join('')}</b>, ${name}.`,
  ];
  di = 0; $('#detSteps').innerHTML = ds.map((s, i) => `<li class="${i ? '' : 'on'}">${s}</li>`).join(''); $('#detNext').disabled = false;
}
$('#detNext').onclick = () => { if (di < ds.length - 1) $$('#detSteps li')[++di].classList.add('on'); if (di === ds.length - 1) $('#detNext').disabled = true; };
$('#detNew').onclick = detNew; detNew();

mountQuest($('#quest'), 'calcule', () => pickQuestions(BANK.calcule, 7));
