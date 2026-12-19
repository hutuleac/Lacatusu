import { initPage, mountQuest, pickQuestions, $, $$, shuffle } from './common.js';
import { BANK } from '../data/bank.js';
import { MASS, molarMass, parseFormula, sub } from './elements.js';
import { fmt } from './fmt.js';
import { mountSteps } from './steps.js';
initPage();
const COLORS = { H: '#eef1f8', C: '#7d88a6', N: '#3a6dff', O: '#ff6b5e', S: '#ffd23f', Fe: '#d9823b', Al: '#a9b4c9', Ca: '#4ade9b', Cu: '#e07a5f', Mg: '#c08bff', Na: '#b48cff', Cl: '#3ddc84' };
const ink = el => ['H', 'S', 'Al'].includes(el) ? '#0b1020' : '#fff';

/* ---------- Hero: fierul dintr-o tonă de Fe₂O₃, în pași ---------- */
{
  const nFe = 2, nO = 3, mFe = nFe * MASS.Fe, mO = nO * MASS.O, M = mFe + mO, pc = mFe / M * 100, kg = 1000 * mFe / M;
  const X = 20, W = 516, G = 4, wA = W * nFe / (nFe + nO), wM = W * mFe / M; // lățimi după atomi și după masă
  const T = (id, x, y, t, o = 0, ex = '') => `<text id="${id}" x="${x}" y="${y}" opacity="${o}" ${ex}>${t}</text>`;
  $('#heroBar').innerHTML = `<g font-weight="800" text-anchor="middle">
    ${T('k0', X, 30, 'după numărul de atomi', 1, 'text-anchor="start" fill="#a7b1c9" font-size="16" font-weight="400"')}
    <rect x="${X}" y="42" width="${wA}" height="48" rx="8" fill="${COLORS.Fe}"/><rect x="${X + wA + G}" y="42" width="${W - wA}" height="48" rx="8" fill="${COLORS.O}"/>
    ${T('a1', X + wA / 2, 73, `Fe · ${nFe} atomi`, 1, 'fill="#0b1020"')}${T('a2', X + wA + G + (W - wA) / 2, 73, `O · ${nO} atomi`, 1, 'fill="#0b1020"')}
    ${T('k1', X, 140, 'după masă', 0, 'text-anchor="start" fill="#a7b1c9" font-size="16" font-weight="400"')}
    <rect id="mb1" x="${X}" y="152" width="${wA}" height="48" rx="8" fill="${COLORS.Fe}" opacity="0"/><rect id="mb2" x="${X + wA + G}" y="152" width="${W - wA}" height="48" rx="8" fill="${COLORS.O}" opacity="0"/>
    ${T('m1', X + wM / 2, 183, `Fe · ${nFe} · ${MASS.Fe} = ${mFe} g`, 0, 'fill="#0b1020"')}${T('m2', X + wM + G + (W - wM) / 2, 183, `${mO} g`, 0, 'fill="#0b1020"')}
    ${T('r0', 280, 236, `Fe₂O₃: ${mFe} + ${mO} = ${M} g`, 0, 'fill="#eef1f8" font-size="20"')}
    ${T('r1', 280, 236, `Fe: ${mFe} / ${M} = ${fmt(pc)}%`, 0, 'fill="#ffd23f" font-size="20"')}
    ${T('r2', 280, 236, `1 t Fe₂O₃ → ${fmt(kg)} kg de fier`, 0, 'fill="#4ade9b" font-size="20"')}</g>`;
  $('#heroBar').setAttribute('aria-label', `Fe₂O₃ are ${nFe} atomi de fier și ${nO} de oxigen, dar fierul e ${fmt(pc)}% din masă: o tonă dă ${fmt(kg)} kg de fier`);
  mountSteps($('#heroBar').parentElement, {
    steps: [
      ['Atomii', `Minereul de fier conține Fe₂O₃. În formulă sunt ${nFe} atomi de Fe și ${nO} de O: oxigenul pare mai mult.`],
      ['Masa', `Dar un atom de Fe cântărește ${MASS.Fe}, iar unul de O doar ${MASS.O}. Fierul: ${nFe} · ${MASS.Fe} = ${mFe}. Oxigenul: ${nO} · ${MASS.O} = ${mO}.`],
      ['Totalul', `Masa moleculară: ${mFe} + ${mO} = ${M}. Din ${M} g de Fe₂O₃, ${mFe} g sunt fier.`],
      ['Procentul', `Fier: ${mFe} / ${M} · 100 = ${fmt(pc)}%. Cu numărătoarea atomilor ar fi ieșit doar ${fmt(nFe / (nFe + nO) * 100)}%.`],
      ['O tonă', `Din 1000 kg de Fe₂O₃ pur scoți ${fmt(pc)}% din 1000 = ${fmt(kg)} kg de fier. Minereul adevărat are și steril, deci dă mai puțin.`],
    ],
    build(tl) {
      tl.addLabel('s0').to({}, { duration: .8 })
        .addLabel('s1').to('#k1, #mb1, #mb2', { opacity: 1, duration: .4 }, 's1')
        .to('#mb1', { attr: { width: wM }, duration: 1.2, ease: 'power3.out' }, 's1+=.3')
        .to('#mb2', { attr: { x: X + wM + G, width: W - wM }, duration: 1.2, ease: 'power3.out' }, '<')
        .to('#m1, #m2', { opacity: 1, duration: .4 })
        .addLabel('s2', '+=.4').to('#r0', { opacity: 1 }, 's2')
        .addLabel('s3', '+=.6').to('#r0', { opacity: 0, duration: .3 }, 's3').to('#r1', { opacity: 1, duration: .4 }, 's3+=.2')
        .addLabel('s4', '+=.6').to('#r1', { opacity: 0, duration: .3 }, 's4').to('#r2', { opacity: 1, duration: .4 }, 's4+=.2')
        .addLabel('s5', '+=.6');
    },
    final() { ['k1', 'mb1', 'mb2', 'm1', 'm2', 'r2'].forEach(id => $('#' + id).setAttribute('opacity', 1));
      $('#mb1').setAttribute('width', wM); $('#mb2').setAttribute('x', X + wM + G); $('#mb2').setAttribute('width', W - wM); },
  });
}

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
