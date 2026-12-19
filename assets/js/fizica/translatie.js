import { $, fmt, seg, val, arrow, cap, swap, setAttrs, mountSteps, lesson } from './kit.js';
import { resultant } from './mech.js';
const quest = lesson('translatie');
const pt = (cx, cy, L, a) => [cx + L * Math.cos(a * Math.PI / 180), cy - L * Math.sin(a * Math.PI / 180)];

/* ---------- Hero: trei forțe egale la 120°, în pași ---------- */
{
  const C = [200, 190], F = 4, K = 26; // 4 N, 26 px pe newton
  const A = [30, 150, 270], [p1, p2, p3] = A.map(a => pt(...C, F * K, a));
  const r12 = resultant([[F, A[0]], [F, A[1]]]), a12 = Math.atan2(r12.y, r12.x) * 180 / Math.PI;
  const p12 = pt(...C, r12.R * K, a12), R = resultant(A.map(a => [F, a])).R;
  const lb = (id, [x, y], t, c, dx = 0, dy = 0) => `<text id="${id}" x="${x + dx}" y="${y + dy}" text-anchor="middle" font-size="17" font-weight="800" fill="${c}">${t}</text>`;
  $('#heroTr').innerHTML = `<g id="par" opacity="0" stroke="#a9b4c9" stroke-width="2" stroke-dasharray="6 6">
      <line x1="${p1[0]}" y1="${p1[1]}" x2="${p12[0]}" y2="${p12[1]}"/><line x1="${p2[0]}" y1="${p2[1]}" x2="${p12[0]}" y2="${p12[1]}"/></g>
    <g id="f1">${arrow(...C, ...p1, '#ff6b5e')}${lb('', p1, 'F₁', '#ff6b5e', 16, -4)}</g>
    <g id="f2">${arrow(...C, ...p2, '#ff6b5e')}${lb('', p2, 'F₂', '#ff6b5e', -16, -4)}</g>
    <g id="f3">${arrow(...C, ...p3, '#ffd23f')}${lb('', p3, 'F₃', '#ffd23f', 22, 0)}</g>
    <g id="f12" opacity="0">${arrow(...C, ...p12, '#5ad1ff', 6)}${lb('', p12, 'F₁₂', '#5ad1ff', 26, 8)}</g>
    <circle cx="${C[0]}" cy="${C[1]}" r="11" fill="none" stroke="#eef1f8" stroke-width="5"/>` +
    cap('o0', 'trei forțe egale, la 120°', '#eef1f8', 1) + cap('o1', 'paralelogramul pe F₁ și F₂', '#a9b4c9') +
    cap('o2', `F₁₂ = ${fmt(r12.R)} N, în sus`, '#5ad1ff') + cap('o3', 'F₁₂ și F₃: egale și opuse', '#ffd23f') + cap('o4', `R = ${fmt(R)}: inelul stă pe loc`, '#4ade9b');
  mountSteps($('#heroTr').parentElement, {
    steps: [
      ['Trei forțe', `Trei forțe de câte ${F} N trag de inel. Între oricare două sunt 120°.`],
      ['Paralelogramul', 'Pe F₁ și F₂ construiești un paralelogram. Laturile sunt egale, deci e un romb.'],
      ['F₁₂', `Diagonala rombului e rezultanta F₁₂. Triunghiurile sunt echilaterale, deci F₁₂ = ${fmt(r12.R)} N, cât fiecare forță.`],
      ['Față în față', 'F₁₂ trage în sus, F₃ trage în jos, cu aceeași mărime. Au aceeași direcție și sensuri contrare.'],
      ['R = 0', 'Rezultanta celor trei forțe e zero. Inelul e în echilibru de translație.'],
    ],
    build(tl) {
      tl.addLabel('s0').from(['#f1', '#f2', '#f3'], { opacity: 0, duration: .5, stagger: .25 }, 's0')
        .addLabel('s1', '+=.4').to('#par', { opacity: 1, duration: .6 }, 's1'); swap(tl, '#o0', '#o1', 's1');
      tl.addLabel('s2', '+=.5').to('#f12', { opacity: 1, duration: .6 }, 's2'); swap(tl, '#o1', '#o2', 's2');
      tl.addLabel('s3', '+=.5').to(['#f1', '#f2', '#par'], { opacity: .15, duration: .5 }, 's3'); swap(tl, '#o2', '#o3', 's3');
      tl.addLabel('s4', '+=.5').to(['#f12', '#f3'], { opacity: .35, duration: .5 }, 's4'); swap(tl, '#o3', '#o4', 's4');
      tl.addLabel('s5', '+=.6');
    },
    final() {
      setAttrs('#f1,#f2,#par', { opacity: .15 }); setAttrs('#f12,#f3', { opacity: .35 });
      setAttrs('#o0', { opacity: 0 }); setAttrs('#o4', { opacity: 1 });
    },
  });
}

/* ---------- Laborator: inelul tras de trei forțe ---------- */
{
  const START = [[4, 0], [4, 120], [2, 180]], K = 20, C = [160, 160];
  let F = START.map(f => [...f]);
  const COL = ['#ff6b5e', '#ff9f43', '#ffd23f'];
  function draw() {
    const r = resultant(F), sel = val('rPick');
    let grid = '';
    for (let i = 0; i <= 320; i += K) grid += `<line x1="${i}" y1="0" x2="${i}" y2="320"/><line x1="0" y1="${i}" x2="320" y2="${i}"/>`;
    $('#ring').innerHTML = `<g stroke="#a9b4c9" stroke-opacity=".14">${grid}</g>` +
      F.map(([m, a], i) => { const p = pt(...C, m * K, a);
        return `<g opacity="${i === sel ? 1 : .7}">${arrow(...C, ...p, COL[i], i === sel ? 6 : 4)}<text x="${pt(...C, m * K + 18, a)[0]}" y="${pt(...C, m * K + 18, a)[1] + 6}" text-anchor="middle" font-size="16" font-weight="800" fill="${COL[i]}">F${'₁₂₃'[i]}</text></g>`; }).join('') +
      (r.R > 0 ? arrow(...C, C[0] + r.x * K, C[1] - r.y * K, '#5ad1ff', 4, '6 5') : '') +
      `<circle cx="${C[0]}" cy="${C[1]}" r="9" fill="none" stroke="${r.R ? '#eef1f8' : '#4ade9b'}" stroke-width="4"/>`;
    const [m, a] = F[sel];
    $('#rRead').textContent = `F${'₁₂₃'[sel]} = ${fmt(m)} N, la ${a}°   ·   R = ${fmt(r.R, 2)} N`;
    $('#rTxt').textContent = r.R ? 'Săgeata punctată e rezultanta. Inelul ar fi tras în direcția ei. Fă-o să dispară.'
      : 'Echilibru! R = 0: F₃ e egală și opusă rezultantei lui F₁ și F₂.';
  }
  const change = (dm, da) => { const f = F[val('rPick')]; f[0] = Math.max(0, Math.min(7, f[0] + dm)); f[1] = (f[1] + da + 360) % 360; draw(); };
  seg('rPick', draw);
  $('#rMinus').onclick = () => change(-1, 0); $('#rPlus').onclick = () => change(1, 0);
  $('#rLeft').onclick = () => change(0, 15); $('#rRight').onclick = () => change(0, -15);
  $('#rReset').onclick = () => { F = START.map(f => [...f]); draw(); };
  draw();
}

quest();
