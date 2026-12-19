import { initPage, mountQuest, pickQuestions, $, $$ } from './common.js';
import { BANK } from '../data/bank.js';
import { nucleus, COL } from './draw.js';
import { fmt, sci } from './fmt.js';
import { mountSteps } from './steps.js';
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

/* ---------- Pas cu pas: masa atomică a clorului ---------- */
{
  const a1 = 75.77, a2 = 100 - a1, A1 = 35, A2 = 37, c1 = a1 / 100 * A1, c2 = a2 / 100 * A2, m = c1 + c2, n1 = Math.round(a1);
  const L0 = 250, L1 = 580, xm = v => L0 + (v - A1) / (A2 - A1) * (L1 - L0);
  const cell = (i, f) => `<circle class="${i < n1 ? 'g35' : 'g37'}" cx="${30 + (i % 10) * 19}" cy="${30 + Math.floor(i / 10) * 19}" r="7.5" fill="${f}"/>`;
  const T = (id, x, y, t, fill, size = 19, o = 0, anchor = 'start') => `<text id="${id}" x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="800" fill="${fill}" opacity="${o}">${t}</text>`;
  $('#clSvg').innerHTML = Array.from({ length: 100 }, (_, i) => cell(i, i < n1 ? COL.acc : COL.p)).join('') +
    T('k1', 230, 40, `<tspan fill="${COL.acc}">³⁵Cl</tspan>: ${fmt(a1)}% (cam ${n1} din 100)`, '#eef1f8', 17, 1) +
    T('k2', 230, 68, `<tspan fill="${COL.p}">³⁷Cl</tspan>: ${fmt(a2)}% (cam ${100 - n1} din 100)`, '#eef1f8', 17, 1) +
    T('t1', 230, 112, `${fmt(a1)} / 100 · ${A1} = ${fmt(c1)}`, COL.acc) + T('t2', 230, 144, `${fmt(a2)} / 100 · ${A2} = ${fmt(c2)}`, COL.p) +
    T('t3', 230, 182, `mₐ = ${fmt(m)} ≈ ${fmt(m, 1)}`, '#4ade9b', 21) +
    `<g id="line" opacity="0"><line x1="${L0}" y1="236" x2="${L1}" y2="236" stroke="#7d88a6" stroke-width="3"/>` +
    [A1, 36, A2].map(v => `<line x1="${xm(v)}" y1="228" x2="${xm(v)}" y2="244" stroke="#7d88a6" stroke-width="3"/><text x="${xm(v)}" y="266" text-anchor="middle" fill="#a7b1c9" font-size="16">${v}</text>`).join('') +
    `<circle cx="${xm(m)}" cy="236" r="9" fill="#4ade9b"/><text x="${xm(m)}" y="218" text-anchor="middle" fill="#4ade9b" font-size="16" font-weight="800">${fmt(m, 1)}</text></g>` +
    `<text x="20" y="232" fill="#a7b1c9" font-size="15">100 de atomi de clor</text>`;
  mountSteps($('#clSvg').parentElement, {
    steps: [
      ['Datele', `Clorul din natură e un amestec: ${fmt(a1)}% atomi de ³⁵Cl și ${fmt(a2)}% atomi de ³⁷Cl. Din 100 de atomi, cam ${n1} sunt ³⁵Cl.`],
      ['Clor-35', `Partea lui ³⁵Cl: ${fmt(a1)} / 100 · ${A1} = ${fmt(c1)}.`],
      ['Clor-37', `Partea lui ³⁷Cl: ${fmt(a2)} / 100 · ${A2} = ${fmt(c2)}.`],
      ['Media', `Aduni părțile: ${fmt(c1)} + ${fmt(c2)} = ${fmt(m)} ≈ ${fmt(m, 1)} u.a.m. De aceea clorul are masa atomică ${fmt(m, 1)}.`],
      ['Verifică', `Media e între ${A1} și ${A2} și mai aproape de ${A1}, pentru că ³⁵Cl e mult mai răspândit. Corect.`],
    ],
    build(tl) {
      tl.addLabel('s0').to('#clSvg .g35', { scale: 1.25, transformOrigin: '50% 50%', yoyo: true, repeat: 1, duration: .3, stagger: .004 }, 's0')
        .addLabel('s1', '+=.3').to('#t1', { opacity: 1 }, 's1').to('#clSvg .g37', { opacity: .3, duration: .4 }, 's1')
        .addLabel('s2', '+=.5').to('#t2', { opacity: 1 }, 's2').to('#clSvg .g37', { opacity: 1, duration: .4 }, 's2').to('#clSvg .g35', { opacity: .3, duration: .4 }, 's2')
        .addLabel('s3', '+=.5').to('#clSvg .g35', { opacity: 1, duration: .4 }, 's3').to('#t3', { opacity: 1 }, 's3')
        .addLabel('s4', '+=.5').to('#line', { opacity: 1 }, 's4')
        .addLabel('s5', '+=.6');
    },
    final() { ['t1', 't2', 't3', 'line'].forEach(id => $('#' + id).setAttribute('opacity', 1)); },
  });
}
