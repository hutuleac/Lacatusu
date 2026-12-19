import { $, fmt, cap, swap, setAttrs, mountSteps, lesson, board, xy, vlabel } from './kit.js';
import { dist, mid, polyAngles, isConvex } from './geom.js';
const quest = lesson('paralelogramul');

/* ---------- Hero: diagonala AC, două triunghiuri congruente, apoi O ---------- */
{
  const A = [50, 260], B = [270, 260], D = [130, 90], C = [B[0] + D[0] - A[0], B[1] + D[1] - A[1]], Q = [A, B, C, D];
  const O = mid(A, C), c = O, pts = q => q.map(p => p.join(',')).join(' ');
  const t1 = '#5ad1ff', t2 = '#ffd23f';
  const tick = (P, R, n, col) => { const M = mid(P, R), a = Math.atan2(R[1] - P[1], R[0] - P[0]) + Math.PI / 2;
    return Array.from({ length: n }, (_, k) => { const s = (k - (n - 1) / 2) * 6, x = M[0] + s * Math.cos(a - Math.PI / 2), y = M[1] + s * Math.sin(a - Math.PI / 2);
      return `<line x1="${x - 7 * Math.cos(a)}" y1="${y - 7 * Math.sin(a)}" x2="${x + 7 * Math.cos(a)}" y2="${y + 7 * Math.sin(a)}" stroke="${col}" stroke-width="3"/>`; }).join(''); };
  $('#heroP').innerHTML =
    `<polygon id="hpT1" points="${pts([A, B, C])}" fill="${t1}" opacity="0"/><polygon id="hpT2" points="${pts([A, C, D])}" fill="${t2}" opacity="0"/>
     <polygon points="${pts(Q)}" fill="none" stroke="#e8edf7" stroke-width="3" stroke-linejoin="round"/>
     <line id="hpAC" x1="${A[0]}" y1="${A[1]}" x2="${C[0]}" y2="${C[1]}" stroke="#ff6b5e" stroke-width="3" opacity="0"/>
     <line id="hpBD" x1="${B[0]}" y1="${B[1]}" x2="${D[0]}" y2="${D[1]}" stroke="#ff6b5e" stroke-width="3" opacity="0"/>
     <g id="hpEq" opacity="0">${tick(A, B, 1, t1)}${tick(D, C, 1, t1)}${tick(A, D, 2, t2)}${tick(B, C, 2, t2)}</g>
     <g id="hpO" opacity="0">${tick(A, O, 1, '#4ade9b')}${tick(O, C, 1, '#4ade9b')}${tick(B, O, 2, '#4ade9b')}${tick(O, D, 2, '#4ade9b')}<circle cx="${O[0]}" cy="${O[1]}" r="6" fill="#4ade9b"/><text x="${O[0]}" y="${O[1] + 26}" text-anchor="middle" font-size="18" font-weight="800" fill="#4ade9b">O</text></g>
     ${Q.map((V, i) => vlabel(V, c, 'ABCD'[i])).join('')}` +
    cap('h0', 'AB ∥ CD și AD ∥ BC', '#e8edf7', 1) + cap('h1', 'Diagonala AC', '#ff6b5e') + cap('h2', '△ABC ≡ △CDA (ULU)', '#e8edf7') +
    cap('h3', 'AB = CD și AD = BC', '#e8edf7') + cap('h4', 'AO = OC și BO = OD', '#4ade9b');
  mountSteps($('#heroP').parentElement, {
    steps: [
      ['Paralele', 'Paralelogramul ABCD: laturile opuse sunt paralele, două câte două.'],
      ['Diagonala', 'Trasăm diagonala AC. Ea e secantă pentru ambele perechi de paralele.'],
      ['Congruente', 'Unghiurile alterne interne sunt egale, iar AC e latură comună: △ABC ≡ △CDA, cazul unghi-latură-unghi.'],
      ['Laturile', 'Din triunghiurile congruente: AB = CD și AD = BC. Laturile opuse sunt egale.'],
      ['Diagonalele', 'A doua diagonală, BD, taie AC în O. Diagonalele se înjumătățesc: O e mijlocul amândurora.'],
    ],
    build(tl) {
      tl.addLabel('s0').to({}, { duration: 1 });
      tl.addLabel('s1'); tl.to('#hpAC', { opacity: 1, duration: .6 }, 's1'); swap(tl, '#h0', '#h1', 's1');
      tl.addLabel('s2', '+=.5'); tl.to(['#hpT1', '#hpT2'], { opacity: .25, duration: .6, stagger: .3 }, 's2'); swap(tl, '#h1', '#h2', 's2');
      tl.addLabel('s3', '+=.6'); tl.to('#hpEq', { opacity: 1, duration: .6 }, 's3'); swap(tl, '#h2', '#h3', 's3');
      tl.addLabel('s4', '+=.5'); tl.to(['#hpT1', '#hpT2', '#hpEq'], { opacity: 0, duration: .4 }, 's4').to(['#hpBD', '#hpO'], { opacity: 1, duration: .6 }, 's4'); swap(tl, '#h3', '#h4', 's4');
      tl.addLabel('s5', '+=.6');
    },
    final() { setAttrs('#hpAC,#hpBD,#hpO,#h4', { opacity: 1 }); setAttrs('#h0,#hpT1,#hpT2,#hpEq', { opacity: 0 }); },
  });
}

/* ---------- Laborator: paralelogramul articulat ---------- */
(async () => {
  const start = { A: [0.5, 0.8], B: [6, 0.8], D: [2.2, 5] };
  const b = await board($('#pLab'));
  if (!b) return;
  const A = b.create('point', start.A, { name: 'A' }), B = b.create('point', start.B, { name: 'B' }), D = b.create('point', start.D, { name: 'D' });
  const C = b.create('point', [() => B.X() + D.X() - A.X(), () => B.Y() + D.Y() - A.Y()], { name: 'C', fixed: true, fillColor: '#a9b4c9', strokeColor: '#a9b4c9' });
  b.create('polygon', [A, B, C, D], { vertices: { visible: false } });
  b.create('segment', [A, C], { strokeColor: '#ff6b5e', dash: 2 }); b.create('segment', [B, D], { strokeColor: '#ff6b5e', dash: 2 });
  b.create('point', [() => (A.X() + C.X()) / 2, () => (A.Y() + C.Y()) / 2], { name: 'O', fixed: true, size: 4, fillColor: '#4ade9b', strokeColor: '#4ade9b' });
  const f = x => fmt(x, 1);
  const update = () => {
    const [a, bb, c, d] = [A, B, C, D].map(xy);
    if (!isConvex([a, bb, c, d])) { $('#pRead1').textContent = 'Vârfurile s-au suprapus sau s-au încrucișat.'; $('#pRead2').textContent = $('#pRead3').textContent = ''; return; }
    const a0 = Math.round(polyAngles([a, bb, c, d])[0]), g = [a0, 180 - a0], o = mid(a, c);
    $('#pRead1').textContent = `AB = CD = ${f(dist(a, bb))} · AD = BC = ${f(dist(a, d))}`;
    $('#pRead2').textContent = `∢A = ∢C = ${g[0]}° · ∢B = ∢D = ${g[1]}° · sumă ${g[0] + g[1]}°`;
    $('#pRead3').textContent = `AO = OC = ${f(dist(a, o))} · BO = OD = ${f(dist(bb, o))}`;
  };
  b.on('update', update); update();
  $('#pReset').onclick = () => { A.moveTo(start.A); B.moveTo(start.B); D.moveTo(start.D); b.update(); };
})();

quest();
