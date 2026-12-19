import { $, fmt, seg, val, arrow, cap, swap, setAttrs, mountSteps, lesson, reduce } from './kit.js';
import { work, components } from './mech.js';
const quest = lesson('lucrul-mecanic');

/* ---------- Hero: aria F · d ---------- */
{
  const st = { d: 0, area: 0 };
  const draw = () => {
    const x = 60 + st.d * 28;
    $('#lmScene').innerHTML = `<line x1="0" y1="150" x2="400" y2="150" stroke="#eef1f8" stroke-opacity=".5" stroke-width="2"/>
      <rect x="${x - 50}" y="110" width="50" height="40" rx="4" fill="#ffd23f"/>${arrow(x, 130, x + 60, 130, '#5ad1ff', 5)}<text x="${x + 30}" y="118" text-anchor="middle" font-size="13" font-weight="800" fill="#5ad1ff">50 N</text>
      <line x1="60" y1="285" x2="${60 + 10 * 28}" y2="285" stroke="#a9b4c9"/><line x1="60" y1="285" x2="60" y2="195" stroke="#a9b4c9"/>
      <text x="${60 + 10 * 28}" y="300" text-anchor="end" font-size="11" fill="#a9b4c9">d (m)</text><text x="64" y="200" font-size="11" fill="#a9b4c9">F (N)</text>
      <rect x="60" y="225" width="${st.d * 28}" height="60" fill="#5ad1ff" opacity="${.15 + st.area * .4}"/><line x1="60" y1="225" x2="${60 + st.d * 28}" y2="225" stroke="#5ad1ff" stroke-width="3"/>
      <text x="${60 + st.d * 14}" y="262" text-anchor="middle" font-size="16" font-weight="800" fill="#eef1f8" opacity="${st.area}">L = ${fmt(work(50, Math.round(st.d)))} J</text>`;
  };
  $('#heroLm').innerHTML = '<g id="lmScene"></g>' + cap('o0', 'forța de 50 N, lada pe loc: L = 0', '#eef1f8', 1) + cap('o1', 'forța deplasează lada', '#5ad1ff') +
    cap('o2', 'după 8 m: L = 50 · 8 = 400 J', '#ffd23f');
  draw();
  mountSteps($('#heroLm').parentElement, {
    steps: [
      ['Fără mișcare', 'Împingi cu 50 N, dar lada nu se mișcă: lucrul mecanic e zero.'],
      ['Deplasare', 'Lada pornește. Pe grafic, forța rămâne 50 N, iar distanța crește.'],
      ['Aria', 'După 8 m, lucrul mecanic e aria dreptunghiului de sub grafic: 50 N · 8 m = 400 J.'],
    ],
    build(tl) {
      tl.addLabel('s0').to({}, { duration: .6 });
      tl.addLabel('s1').to(st, { d: 8, duration: 2.4, ease: 'none', onUpdate: draw }, 's1'); swap(tl, '#o0', '#o1', 's1');
      tl.addLabel('s2', '+=.3').to(st, { area: 1, duration: .6, onUpdate: draw }, 's2'); swap(tl, '#o1', '#o2', 's2');
      tl.addLabel('s3', '+=.6');
    },
    final() { Object.assign(st, { d: 8, area: 1 }); draw(); setAttrs('#o0', { opacity: 0 }); setAttrs('#o2', { opacity: 1 }); },
  });
}

/* ---------- Laborator ---------- */
{
  let d = 0, raf = 0;
  function draw() {
    const a = val('lmA'), { x, y } = components(70, a), X = 75 + d * 13, ox = a === 180 ? X : X + 46, L = work(100, d, a);
    $('#lmLab').innerHTML = `<line x1="0" y1="150" x2="320" y2="150" stroke="#cfe8ff" stroke-opacity=".6" stroke-width="2"/>
      <rect x="${X}" y="126" width="46" height="20" rx="4" fill="#ff6b5e"/>${arrow(ox, 136, ox + x, 136 - y, '#ffd23f', 4)}
      ${arrow(30, 185, 30 + d * 13, 185, '#a9b4c9', 3)}<text x="30" y="205" font-size="12" fill="#a9b4c9">d = ${fmt(d, 1)} m</text>`;
    $('#lmRead').textContent = `L = 100 · ${fmt(d, 1)} · cos ${a}° = ${fmt(L, 0)} J`;
    $('#lmTxt').textContent = a === 0 ? 'Forța are sensul mișcării: lucru motor, maxim.' : a === 60 ? 'Lucrează doar componenta orizontală, jumătate din forță.'
      : a === 90 ? 'Forța e perpendiculară pe deplasare: nu efectuează lucru mecanic. (Sania merge pentru că o trage altcineva.)'
      : 'Forța e opusă mișcării, ca o frână: lucru rezistent, negativ.';
  }
  $('#lmGo').onclick = () => {
    cancelAnimationFrame(raf);
    if (reduce) { d = 10; draw(); return; }
    d = 0; const t0 = performance.now();
    const step = t => { d = Math.min(10, (t - t0) / 200); draw(); if (d < 10) raf = requestAnimationFrame(step); };
    raf = requestAnimationFrame(step);
  };
  seg('lmA', () => { d = 0; draw(); }); draw();
}
quest();
