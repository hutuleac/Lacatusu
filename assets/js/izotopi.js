import { initPage, mountQuest, pickQuestions, $, $$ } from './common.js';
import { BANK } from '../data/bank.js';
import { nucleus, COL } from './draw.js';
import { fmt, sci } from './fmt.js';
initPage();

/* ---------- Hero: cei trei izotopi ai hidrogenului ---------- */
const H = [['protiu', 0, 'hidrogen ușor: 1 proton, 0 neutroni. Aproape tot hidrogenul din jurul tău.'], ['deuteriu', 1, 'hidrogen greu: 1 proton, 1 neutron. Din el se face apa grea.'], ['tritiu', 2, 'hidrogen supergreu: 1 proton, 2 neutroni. Radioactiv.']];
const trio = $('#hTrio');
trio.innerHTML = H.map(([name, n], i) => `<g class="iso" tabindex="0" data-i="${i}" transform="translate(${100 + i * 200},120)" style="cursor:pointer">
  <circle r="88" fill="none" stroke="${COL.acc}" stroke-opacity=".25" stroke-dasharray="4 6"/>
  <circle cx="0" cy="-88" r="7" fill="${COL.e}"/>${nucleus(1, n, 14)}
  <text y="122" text-anchor="middle" fill="#eef1f8" font-weight="700" font-size="18">${name}</text>
  <text y="-104" text-anchor="middle" fill="#a7b1c9" font-size="15">A = ${1 + n}</text></g>`).join('');
$$('.iso', trio).forEach(g => {
  const show = () => { $$('.iso', trio).forEach(x => x.style.opacity = x === g ? 1 : .45); $('#hTrioTxt').innerHTML = `<b>${H[g.dataset.i][0]}</b>: ${H[g.dataset.i][2]}`; };
  g.addEventListener('mouseenter', show); g.addEventListener('focus', show); g.addEventListener('click', show);
});

/* ---------- Neon-20 vs neon-22 ---------- */
$('#neon').innerHTML = [[10, 'neon-20'], [12, 'neon-22']].map(([n, l], i) => `<g transform="translate(${130 + i * 260},115)">${nucleus(10, n, 11)}
  <text y="110" text-anchor="middle" fill="#eef1f8" font-weight="700" font-size="18">${l}</text>
  <text y="134" text-anchor="middle" fill="#a7b1c9" font-size="15">10 p⁺ · ${n} n⁰</text></g>`).join('');

/* ---------- Fabrica de izotopi ---------- */
// [neutroni]: [procent în natură sau null, stare, nume special]
const ISO = {
  H: { z: 1, name: 'hidrogen', base: 0, d: { 0: [99.98, 'stabil', 'protiu'], 1: [0.02, 'stabil', 'deuteriu'], 2: [null, 'radioactiv', 'tritiu'] } },
  C: { z: 6, name: 'carbon', base: 6, d: { 6: [98.9, 'stabil'], 7: [1.1, 'stabil'], 8: [null, 'radioactiv', 'îl folosesc arheologii la datare'] } },
  Ne: { z: 10, name: 'neon', base: 10, d: { 10: [90.5, 'stabil'], 11: [0.3, 'stabil'], 12: [9.2, 'stabil'] } },
  Cl: { z: 17, name: 'clor', base: 18, d: { 18: [75.8, 'stabil'], 19: [null, 'radioactiv', 'urme în natură'], 20: [24.2, 'stabil'] } },
};
const MIS = [
  ['Fă deuteriul (hidrogenul greu).', s => s.el === 'H' && s.n === 1],
  ['Fă carbonul-14, cel folosit de arheologi.', s => s.el === 'C' && s.n === 8],
  ['Fă izotopul mai greu și stabil al clorului.', s => s.el === 'Cl' && s.n === 20],
];
const st = { el: 'C', n: 6 }; let mi = 0;
const seg = $('#isoEl');
for (const k in ISO) { const b = document.createElement('button'); b.textContent = ISO[k].name; b.dataset.el = k; seg.append(b); b.onclick = () => { st.el = k; st.n = ISO[k].base; drawIso(); }; }
$$('[data-n]').forEach(b => b.onclick = () => { st.n = Math.max(0, Math.min(ISO[st.el].z + 6, st.n + +b.dataset.n)); drawIso(); });
function drawIso() {
  const e = ISO[st.el], A = e.z + st.n, info = e.d[st.n];
  $$('button', seg).forEach(b => b.setAttribute('aria-pressed', b.dataset.el === st.el));
  $('#isoSvg').innerHTML = nucleus(e.z, st.n, Math.max(9, 18 - Math.sqrt(A) * 1.8));
  $('#isoN').value = st.n;
  $('#isoSym').innerHTML = `<sup style="font-size:.35em">${A}</sup>${st.el}`;
  $('#isoName').textContent = st.el === 'H' && info ? info[2] : `${e.name}-${A}`;
  $('#isoInfo').textContent = `Z = ${e.z} · neutroni = ${st.n} · A = ${A}`;
  $('#isoStatus').innerHTML = !info ? '<b style="color:var(--bad)">Nu există stabil în natură.</b> Un nucleu cu prea mulți sau prea puțini neutroni se destramă repede.'
    : info[1] === 'radioactiv' ? `<b style="color:var(--e)">Radioactiv.</b> Se transformă în timp în alt atom${info[2] && st.el !== 'H' ? ` (${info[2]})` : ''}.`
    : `<b style="color:var(--ok)">Stabil.</b> În natură: ${fmt(info[0])}% din atomii de ${e.name}.`;
  const m = $('#isoMission');
  if (mi < MIS.length && MIS[mi][1](st)) {
    m.classList.add('done'); m.textContent = '✓ Reușit!'; mi++;
    setTimeout(() => { m.classList.remove('done'); m.textContent = mi < MIS.length ? `Provocarea ${mi + 1}/${MIS.length}: ${MIS[mi][0]}` : '✓ Toate provocările rezolvate.'; if (mi === MIS.length) m.classList.add('done'); }, 1400);
  } else if (!m.classList.contains('done')) m.textContent = `Provocarea ${mi + 1}/${MIS.length}: ${MIS[mi][0]}`;
}
drawIso();

/* ---------- Balanța clorului ---------- */
const bal = $('#bal'), balR = $('#balR');
const x = m => 60 + (m - 35) / 2 * 520;
function drawBal() {
  const a = +balR.value, m = a / 100 * 35 + (100 - a) / 100 * 37;
  bal.innerHTML = `<line x1="60" x2="580" y1="80" y2="80" stroke="#2a3658" stroke-width="6" stroke-linecap="round"/>
    <circle cx="60" cy="80" r="${8 + a / 5}" fill="${COL.p}" opacity=".85"/><circle cx="580" cy="80" r="${8 + (100 - a) / 5}" fill="${COL.n}" opacity=".85"/>
    <text x="60" y="138" text-anchor="middle" fill="#eef1f8" font-weight="700">³⁵Cl · ${fmt(a, 1)}%</text>
    <text x="580" y="138" text-anchor="middle" fill="#eef1f8" font-weight="700">³⁷Cl · ${fmt(100 - a, 1)}%</text>
    <line x1="${x(35.45)}" x2="${x(35.45)}" y1="58" y2="102" stroke="#4ade9b" stroke-dasharray="3 4"/>
    <polygon points="${x(m) - 12},28 ${x(m) + 12},28 ${x(m)},52" fill="${COL.e}"/>
    <text x="${x(m)}" y="20" text-anchor="middle" fill="${COL.e}" font-weight="800">${fmt(m, 2)}</text>`;
  $('#balTxt').innerHTML = `mₐ = ${fmt(a, 2)}/100 · 35 + ${fmt(100 - a, 2)}/100 · 37 = <b>${fmt(m, 2)} u.a.m.</b>${Math.abs(a - 75.77) < .01 ? ' ≈ 35,5, exact valoarea din tabel!' : ''}`;
}
balR.oninput = drawBal; $('#balNat').onclick = () => { balR.value = 75.77; drawBal(); }; drawBal();

/* ---------- Câți atomi are un cui ---------- */
const cuiR = $('#cuiR');
function cui() {
  const g = +cuiR.value, mol = g / 56, at = mol * 6.022e23;
  $('#cuiG').textContent = fmt(g, 2) + ' g'; $('#cuiM').textContent = fmt(mol, 3) + ' mol'; $('#cuiA').innerHTML = sci(at);
  $('#cuiU').textContent = `Dacă ai număra câte un atom pe secundă de la începutul Universului până azi, ai fi abia la a ${fmt(Math.round(at / 4.35e17), 0)}-a parte din ei.`;
}
cuiR.oninput = cui; cui();

/* ---------- Misiunea ---------- */
mountQuest($('#quest'), 'izotopi', () => pickQuestions(BANK.izotopi, 7));
