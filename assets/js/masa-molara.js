import { initPage, mountQuest, pickQuestions, $, $$ } from './common.js';
import { BANK } from '../data/bank.js';
import { MASS, molarMass, sub } from './elements.js';
import { fmt, sci } from './fmt.js';
import { mountSteps } from './steps.js';
initPage();
const SUBS = ['Fe', 'H₂O', 'NaCl', 'H₂', 'NH₃', 'CO₂'];
const KIND = { Fe: 'atomi', 'H₂O': 'molecule', NaCl: 'perechi de ioni', 'H₂': 'molecule', 'NH₃': 'molecule', 'CO₂': 'molecule' };

/* ---------- Pas cu pas: n = m / M pe 36 g de apă ---------- */
{
  const NA = 6.022e23, M = molarMass('H₂O'), m = 2 * M, n = m / M, X = 20, W = 520, w = W / n;
  const T = (id, x, y, t, fill, size = 18, o = 0) => `<text id="${id}" x="${x}" y="${y}" text-anchor="middle" font-size="${size}" font-weight="800" fill="${fill}" opacity="${o}">${t}</text>`;
  $('#molSvg').innerHTML = `<rect x="${X}" y="40" width="${W}" height="64" rx="10" fill="#1d4f7a" stroke="#5ad1ff" stroke-opacity=".5"/>` +
    T('mw', 280, 80, `${m} g de apă`, '#eef1f8', 22, 1) +
    T('mm', 280, 150, `M(H₂O) = 2 · ${MASS.H} + ${MASS.O} = ${M} g/mol`, '#ffd23f', 20) +
    Array.from({ length: n - 1 }, (_, i) => `<line class="cut" x1="${X + w * (i + 1)}" y1="32" x2="${X + w * (i + 1)}" y2="112" stroke="#ffd23f" stroke-width="4" stroke-dasharray="8 6" opacity="0"/>`).join('') +
    Array.from({ length: n }, (_, i) => T('p' + i, X + w * (i + .5), 80, `1 mol · ${M} g`, '#eef1f8', 20) + T('q' + i, X + w * (i + .5), 130, `${sci(NA)} molecule`, '#5ad1ff', 15)).join('') +
    T('rn', 280, 196, `n = ${m} / ${M} = ${n} mol`, '#4ade9b', 24) +
    T('rN', 280, 234, `N = ${n} · ${sci(NA)} = ${sci(n * NA)} molecule`, '#4ade9b', 18);
  const parts = Array.from({ length: n }, (_, i) => `#p${i}`).join(', '), mols = Array.from({ length: n }, (_, i) => `#q${i}`).join(', ');
  mountSteps($('#molSvg').parentElement, {
    steps: [
      ['Masa', `Avem ${m} g de apă. Vrem să aflăm câți moli sunt, adică n.`],
      ['Masa molară', `Întâi masa molară: M(H₂O) = 2 · ${MASS.H} + ${MASS.O} = ${M} g/mol. Un mol de apă cântărește ${M} g.`],
      ['Împarte', `Tăiem cele ${m} g în pachete de câte ${M} g. Ies ${n} pachete: n = m / M = ${m} / ${M} = ${n} mol.`],
      ['Moleculele', `Fiecare mol are ${sci(NA)} molecule. Deci N = n · Nₐ = ${sci(n * NA)} molecule.`],
    ],
    build(tl) {
      tl.addLabel('s0').to({}, { duration: .8 })
        .addLabel('s1').to('#mm', { opacity: 1 }, 's1')
        .addLabel('s2', '+=.6').to('#mm', { opacity: 0, duration: .3 }, 's2').to('#mw', { opacity: 0, duration: .3 }, 's2')
        .to('#molSvg .cut', { opacity: 1, duration: .5 }, 's2+=.2').to(parts, { opacity: 1, stagger: .2 }).to('#rn', { opacity: 1 })
        .addLabel('s3', '+=.5').to(mols, { opacity: 1, stagger: .2 }, 's3').to('#rN', { opacity: 1 })
        .addLabel('s4', '+=.6');
    },
    final() { $$('#molSvg .cut').forEach(l => l.setAttribute('opacity', 1)); $('#mw').setAttribute('opacity', 0);
      [...parts.split(', '), ...mols.split(', '), '#rn', '#rN'].forEach(id => $(id).setAttribute('opacity', 1)); },
  });
}

/* ---------- Hero: cântarul ---------- */
let left = 'Fe', right = 'H₂O';
function drawScale() {
  const ml = molarMass(left), mr = molarMass(right), tilt = Math.max(-14, Math.min(14, (mr - ml) / 3));
  const rad = tilt * Math.PI / 180, dx = Math.cos(rad) * 180, dy = Math.sin(rad) * 180;
  // același număr de particule pe fiecare taler; mărimea bilei arată cât cântărește una
  const pile = (x, y, m, c) => { const r = 2.5 + Math.sqrt(m) * .9; return Array.from({ length: 6 }, (_, i) => `<circle cx="${x - 2.2 * r + (i % 3) * r * 2.2}" cy="${y - r - Math.floor(i / 3) * r * 2}" r="${r}" fill="${c}"/>`).join(''); };
  $('#scaleSvg').innerHTML = `<polygon points="280,300 250,300 265,120 295,120 310,300" fill="#2a3658"/>
    <line x1="${280 - dx}" y1="${120 - dy}" x2="${280 + dx}" y2="${120 + dy}" stroke="#a7b1c9" stroke-width="6" stroke-linecap="round"/>
    <g transform="translate(${280 - dx},${120 - dy})"><line y2="70" stroke="#7d88a6"/><path d="M-60 70 h120 l-16 18 h-88z" fill="#1a2440" stroke="#5ad1ff" stroke-opacity=".4"/>${pile(0, 70, ml, '#ffd23f')}<text y="118" text-anchor="middle" fill="#eef1f8" font-weight="800" font-size="20">1 mol ${left}</text><text y="140" text-anchor="middle" fill="#a7b1c9">${fmt(ml)} g</text></g>
    <g transform="translate(${280 + dx},${120 + dy})"><line y2="70" stroke="#7d88a6"/><path d="M-60 70 h120 l-16 18 h-88z" fill="#1a2440" stroke="#5ad1ff" stroke-opacity=".4"/>${pile(0, 70, mr, '#5ad1ff')}<text y="118" text-anchor="middle" fill="#eef1f8" font-weight="800" font-size="20">1 mol ${right}</text><text y="140" text-anchor="middle" fill="#a7b1c9">${fmt(mr)} g</text></g>`;
  $('#scaleTxt').textContent = `Pe fiecare taler: 6,022 · 10²³ ${KIND[left]} / ${KIND[right]}. Același număr, dar ${fmt(Math.max(ml, mr))} g față de ${fmt(Math.min(ml, mr))} g.`;
}
SUBS.filter(s => s !== 'Fe').forEach(s => { const b = document.createElement('button'); b.textContent = `Fe vs ${s}`; b.onclick = () => { right = s; $$('#heroSeg button').forEach(x => x.setAttribute('aria-pressed', x === b)); drawScale(); }; $('#heroSeg').append(b); });
$('#heroSeg button').setAttribute('aria-pressed', true); drawScale();

/* ---------- Constructorul de masă molară ---------- */
const ATOMS = ['H', 'C', 'N', 'O', 'Na', 'S', 'Cl', 'Ca', 'Fe'];
const GOALS = [['H₂O', 18], ['CO₂', 44], ['NH₃', 17], ['H₂SO₄', 98], ['CaCO₃', 100], ['Fe₂O₃', 160]];
let seq = [], gi = 0;
ATOMS.forEach(a => { const b = document.createElement('button'); b.className = 'chip'; b.textContent = a; b.onclick = () => { seq.push(a); drawMM(); }; $('#atomBtns').append(b); });
$('#mmUndo').onclick = () => { seq.pop(); drawMM(); }; $('#mmClear').onclick = () => { seq = []; drawMM(); };
function counts() { const c = new Map(); seq.forEach(a => c.set(a, (c.get(a) || 0) + 1)); return [...c]; }
function drawMM() {
  const c = counts(), f = c.map(([a, n]) => a + sub(n)).join(''), M = c.reduce((s, [a, n]) => s + MASS[a] * n, 0);
  $('#mmF').textContent = f || '—';
  $('#mmCalc').textContent = c.length ? 'M = ' + c.map(([a, n]) => n > 1 ? `${n} · ${fmt(MASS[a])}` : fmt(MASS[a])).join(' + ') + ` = ${fmt(M)} g/mol` : 'Apasă pe un atom.';
  $('#mmM').textContent = fmt(M);
  const m = $('#mmMission');
  if (gi < GOALS.length && f === GOALS[gi][0]) { m.classList.add('done'); m.textContent = `✓ ${GOALS[gi][0]}: ${GOALS[gi][1]} g/mol.`; gi++;
    setTimeout(() => { seq = []; m.classList.remove('done'); drawMM(); }, 1800); return; }
  if (!m.classList.contains('done')) m.textContent = gi < GOALS.length ? `Provocarea ${gi + 1}/${GOALS.length}: construiește ${GOALS[gi][0]}. Atenție la ordinea atomilor din formulă.` : '✓ Toate provocările rezolvate.';
}
drawMM();

/* ---------- Grame ↔ moli ---------- */
let cs = 'H₂O'; const cN = $('#cN');
SUBS.forEach(s => { const b = document.createElement('button'); b.textContent = s; b.onclick = () => { cs = s; $$('#cSub button').forEach(x => x.setAttribute('aria-pressed', x === b)); conv(); }; $('#cSub').append(b); });
$$('#cSub button')[1].setAttribute('aria-pressed', true);
function conv() {
  const n = +cN.value, M = molarMass(cs);
  $('#cNv').textContent = fmt(n, 1) + ' mol'; $('#cn').textContent = fmt(n, 1) + ' mol';
  $('#cm').textContent = `${fmt(n * M, 2)} g`; $('#cp').innerHTML = sci(n * 6.022e23, 3);
}
cN.oninput = conv; conv();

mountQuest($('#quest'), 'masa-molara', () => pickQuestions(BANK['masa-molara'], 7));
