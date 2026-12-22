import { $, fmt, layers, lesson, lay, tx, dot, ln, pg, board, xy } from './kit.js';
import { fourth, at } from './asem.js';
import { dist } from './geom.js';
import { frac } from './alg.js';
const quest = lesson('thales');

/* ---------- Hero: lacul dintre M și B ---------- */
{
  const am = 40, an = 30, nc = 45, mb = fourth(an, am, nc); // AN/AM = NC/MB
  // la scară: AB = 100 m, AC = 75 m
  const u = 2.95, h = 218, A = [232, 62], B = [232 - Math.sqrt(((am + mb) * u) ** 2 - h * h), 280], C = [232 + Math.sqrt(((an + nc) * u) ** 2 - h * h), 280], M = at(A, B, am / (am + mb)), N = at(A, C, an / (an + nc)), O = at(M, B, .52);
  const lab = (P, Q, t, c, dx) => tx((P[0] + Q[0]) / 2 + dx, (P[1] + Q[1]) / 2 + 4, t, c, 16);
  layers('heroT',
    `<ellipse cx="${O[0]}" cy="${O[1]}" rx="60" ry="28" transform="rotate(${-Math.atan2(h, A[0] - B[0]) * 180 / Math.PI} ${O[0]} ${O[1]})" fill="#1d5f8a" opacity=".55"/>` + pg([A, B, C]) + dot(M, '#ffd23f') +
    tx(A[0], A[1] - 8, 'A', '#e8edf7', 17) + tx(B[0], B[1] + 24, 'B', '#e8edf7', 17) + tx(C[0], C[1] + 24, 'C', '#e8edf7', 17) + tx(M[0] - 18, M[1], 'M', '#ffd23f', 17) +
    lay(1, ln(M, N, '#ffd23f', 4) + dot(N, '#ffd23f') + tx(N[0] + 18, N[1], 'N', '#ffd23f', 17)) +
    lay(2, lab(A, M, '40 m', '#a9b4c9', -32) + lab(A, N, '30 m', '#a9b4c9', 32) + lab(N, C, '45 m', '#a9b4c9', 32)) +
    lay(3, tx(326, 172, '40/MB = 30/45', '#e8edf7', 18) + tx(326, 200, `MB = ${mb} m`, '#4ade9b', 20)),
    [['Lacul e între M și B', '#5ad1ff'], ['MN ∥ BC', '#ffd23f'], ['Măsori pe uscat'], ['Lacul: 60 m', '#4ade9b']],
    [['Lacul', 'A, M și B sunt în linie dreaptă, dar între M și B e apă.'], ['Paralela', 'Alegi C pe mal și duci prin M paralela la BC. Ea taie AC în N.'],
      ['Măsurători', 'Pe uscat măsori AM = 40 m, AN = 30 m și NC = 45 m.'], ['Thales', 'AM/MB = AN/NC: 40/MB = 30/45, deci MB = 40 · 45 : 30 = 60 m.']]);
}

/* ---------- Laborator ---------- */
(async () => {
  const b = await board($('#thLab')); if (!b) return;
  const [A, B, C] = [[3, 6], [.5, .8], [7.5, .8]].map((p, i) => b.create('point', p, { name: 'ABC'[i] }));
  b.create('polygon', [A, B, C], { vertices: { visible: false } });
  const k = () => +$('#thK').value / 10, on = (P, Q, name) => b.create('point', [() => P.X() + (Q.X() - P.X()) * k(), () => P.Y() + (Q.Y() - P.Y()) * k()], { name, fixed: true, size: 4, fillColor: '#ffd23f', strokeColor: '#ffd23f' });
  const M = on(A, B, 'M'), N = on(A, C, 'N'); b.create('segment', [M, N], { strokeColor: '#ffd23f', strokeWidth: 4, highlight: false });
  const update = () => { const n = +$('#thK').value, r = x => Math.round(x * 10) / 10, ab = r(dist(xy(A), xy(B))), ac = r(dist(xy(A), xy(C))), f = v => fmt(v, 2); $('#thKv').textContent = n;
    $('#thOut').textContent = `AM/MB = AN/NC = ${frac(n, 10 - n)}`; // lungimile afișate vin din laturile rotunjite, ca raportul să iasă exact
    $('#thWhy').textContent = `AM = ${f(ab * n / 10)}, MB = ${f(ab * (10 - n) / 10)}, AN = ${f(ac * n / 10)}, NC = ${f(ac * (10 - n) / 10)}.` + (n === 5 ? ' M și N sunt mijloace: MN e linie mijlocie.' : ''); };
  $('#thK').oninput = () => { b.update(); update(); }; b.on('update', update); update();
})();

quest();
