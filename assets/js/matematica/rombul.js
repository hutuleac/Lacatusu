import { $, fmt, cap, swap, setAttrs, mountSteps, lesson, board, xy, wedge, vlabel } from './kit.js';
import { angleAt, mid } from './geom.js';
const quest = lesson('rombul');

// rombul cu latura s și unghiul t (grade) în A
const rhomb = (A, s, t) => { const r = t * Math.PI / 180, B = [A[0] + s, A[1]], D = [A[0] + s * Math.cos(r), A[1] - s * Math.sin(r)];
  return [A, B, [B[0] + D[0] - A[0], B[1] + D[1] - A[1]], D]; };
// pătrățelul unghiului drept în O, pe direcțiile spre P și Q
const rightMark = (O, P, Q, k = 12) => { const u = X => { const d = Math.hypot(X[0] - O[0], X[1] - O[1]); return [(X[0] - O[0]) / d * k, (X[1] - O[1]) / d * k]; };
  const a = u(P), b = u(Q); return `<path d="M${O[0] + a[0]},${O[1] + a[1]} L${O[0] + a[0] + b[0]},${O[1] + a[1] + b[1]} L${O[0] + b[0]},${O[1] + b[1]}" fill="none" stroke="#4ade9b" stroke-width="2.5"/>`; };

/* ---------- Hero: rombul se înclină, diagonalele rămân perpendiculare ---------- */
{
  const st = { t: 70, bis: 0 };
  const draw = () => {
    const s = 150, Q = rhomb([0, 0], s, st.t), cx = Q.reduce((a, p) => a + p[0], 0) / 4, cy = Q.reduce((a, p) => a + p[1], 0) / 4;
    const P = Q.map(p => [p[0] - cx + 200, p[1] - cy + 180]), [A, B, C, D] = P, O = mid(A, C);
    $('#hrF').innerHTML = `<polygon points="${P.map(p => p.join(',')).join(' ')}" fill="#5ad1ff" fill-opacity=".1" stroke="#e8edf7" stroke-width="3" stroke-linejoin="round"/>
      <g opacity="${st.bis}">${wedge(A, B, C, 44, '#ffd23f', 'opacity=".8"')}${wedge(A, C, D, 36, '#5ad1ff', 'opacity=".8"')}</g>
      <line x1="${A[0]}" y1="${A[1]}" x2="${C[0]}" y2="${C[1]}" stroke="#ff6b5e" stroke-width="2.5"/><line x1="${B[0]}" y1="${B[1]}" x2="${D[0]}" y2="${D[1]}" stroke="#ff6b5e" stroke-width="2.5"/>
      ${rightMark(O, C, D)}${P.map((V, i) => vlabel(V, [200, 180], 'ABCD'[i])).join('')}`;
    $('#hrR').textContent = `∢A = ${Math.round(st.t)}° · între diagonale: ${Math.round(angleAt(A, O, B))}°`;
  };
  $('#heroR').innerHTML = `<g id="hrF"></g><text id="hrR" x="200" y="308" text-anchor="middle" font-size="15" font-weight="800" fill="#e8edf7"></text>` +
    cap('h0', 'Patru laturi egale', '#e8edf7', 1) + cap('h1', 'Îl înclinăm: tot 90°', '#4ade9b') + cap('h2', 'Diagonala e bisectoare', '#ffd23f');
  draw();
  mountSteps($('#heroR').parentElement, {
    steps: [
      ['Rombul', 'Patru laturi egale. Diagonalele AC și BD se taie în O, în unghi drept.'],
      ['Înclinat', 'Schimbăm unghiul A de la 70° la 120°. Diagonalele își schimbă lungimile, dar rămân perpendiculare.'],
      ['Bisectoarea', 'Diagonala AC împarte unghiul A în două unghiuri egale: e bisectoare.'],
    ],
    build(tl) {
      tl.addLabel('s0').to({}, { duration: 1 });
      tl.addLabel('s1'); tl.to(st, { t: 120, duration: 1.6, ease: 'power2.inOut', onUpdate: draw }, 's1'); swap(tl, '#h0', '#h1', 's1');
      tl.addLabel('s2', '+=.4'); tl.to(st, { t: 80, bis: 1, duration: 1.2, ease: 'power2.inOut', onUpdate: draw }, 's2'); swap(tl, '#h1', '#h2', 's2');
      tl.addLabel('s3', '+=.6');
    },
    final() { st.t = 80; st.bis = 1; draw(); setAttrs('#h0', { opacity: 0 }); setAttrs('#h2', { opacity: 1 }); },
  });
}

/* ---------- Laborator: rombul articulat ---------- */
(async () => {
  const b = await board($('#rLab'), { boundingbox: [-0.5, 6.5, 9.5, -1.5] });
  if (!b) return;
  const grey = { fixed: true, fillColor: '#a9b4c9', strokeColor: '#a9b4c9' };
  const A = b.create('point', [0.5, 0], { name: 'A', ...grey }), B = b.create('point', [4.5, 0], { name: 'B', ...grey });
  const ring = b.create('circle', [A, 4], { strokeColor: '#2a3658', dash: 2, fixed: true, highlight: false });
  const D = b.create('glider', [0.5 + 4 * Math.cos(1.2), 4 * Math.sin(1.2), ring], { name: 'D' });
  const C = b.create('point', [() => B.X() + D.X() - A.X(), () => B.Y() + D.Y() - A.Y()], { name: 'C', ...grey });
  b.create('polygon', [A, B, C, D], { vertices: { visible: false } });
  b.create('segment', [A, C], { strokeColor: '#ff6b5e' }); b.create('segment', [B, D], { strokeColor: '#ff6b5e' });
  D.on('drag', () => { if (D.Y() < 0.5) { const r = D.X() > 0.5 ? 0.13 : Math.PI - 0.13; D.moveTo([0.5 + 4 * Math.cos(r), 4 * Math.sin(r)]); } });
  const update = () => {
    const [a, bb, c, d] = [A, B, C, D].map(xy), O = mid(a, c), ang = angleAt(d, a, bb);
    $('#rRead1').textContent = `AB = BC = CD = DA = 4 · ∢A = ${Math.round(ang)}°`;
    $('#rRead2').textContent = `∢AOB = ${Math.round(angleAt(a, O, bb))}° · ∢BAC = ∢CAD = ${fmt(Math.round(ang) / 2, 1)}°`;
    $('#rTxt').textContent = Math.round(ang) === 90 ? 'Unghi drept: rombul a devenit pătrat. Diagonalele sunt acum și egale.'
      : 'Diagonalele rămân perpendiculare, oricât de culcat ar fi rombul.';
  };
  b.on('update', update); update();
})();

quest();
