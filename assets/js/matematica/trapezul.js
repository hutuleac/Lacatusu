import { $, fmt, cap, swap, setAttrs, mountSteps, lesson, board, xy, vlabel } from './kit.js';
import { dist, mid, angleAt } from './geom.js';
const quest = lesson('trapezul');

/* ---------- Hero: trapezul și copia lui rotită fac un paralelogram ---------- */
{
  const A = [40, 250], B = [200, 250], C = [160, 130], D = [80, 130], E = mid(A, D), F = mid(B, C), M = F, st = { r: 0 };
  const poly = (Q, fill, o = 1) => `<polygon points="${Q.map(p => p.join(',')).join(' ')}" fill="${fill}" fill-opacity=".14" stroke="#e8edf7" stroke-width="3" stroke-linejoin="round" opacity="${o}"/>`;
  const ef = (P, R, col, w = 5) => `<line x1="${P[0]}" y1="${P[1]}" x2="${R[0]}" y2="${R[1]}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"/>`;
  $('#heroT').innerHTML = poly([A, B, C, D], '#5ad1ff') +
    `<g id="htEF" opacity="0">${ef(E, F, '#ffd23f')}<text x="${(E[0] + F[0]) / 2}" y="${E[1] - 10}" text-anchor="middle" font-size="16" font-weight="800" fill="#ffd23f">EF</text></g>
     <g id="htCopy" opacity="0">${poly([A, B, C, D], '#ff9f43')}${ef(E, F, '#ff9f43')}</g>
     <text x="120" y="276" text-anchor="middle" font-size="16" font-weight="800" fill="#5ad1ff">B</text><text x="120" y="122" text-anchor="middle" font-size="16" font-weight="800" fill="#5ad1ff">b</text>
     <text id="htSum" x="200" y="300" text-anchor="middle" font-size="16" font-weight="800" fill="#ff9f43" opacity="0">B + b</text>
     ${[A, B, C, D].map((V, i) => vlabel(V, [120, 190], 'ABCD'[i])).join('')}` +
    cap('h0', 'Bazele: B și b', '#5ad1ff', 1) + cap('h1', 'EF, linia mijlocie', '#ffd23f') + cap('h2', 'Copia rotită: un paralelogram', '#ff9f43') + cap('h3', '2 · EF = B + b', '#4ade9b');
  mountSteps($('#heroT').parentElement, {
    steps: [
      ['Trapezul', 'Trapezul ABCD are bazele AB = B și CD = b, paralele.'],
      ['EF', 'E și F sunt mijloacele laturilor neparalele. EF e linia mijlocie.'],
      ['Copia', 'Rotim o copie a trapezului cu 180° în jurul lui F. Cele două formează un paralelogram cu baza B + b.'],
      ['Semisuma', 'Linia mijlocie, dublată, străbate paralelogramul: 2 · EF = B + b, deci EF = (B + b) : 2.'],
    ],
    build(tl) {
      tl.addLabel('s0').to({}, { duration: 1 });
      tl.addLabel('s1'); tl.to('#htEF', { opacity: 1, duration: .6 }, 's1'); swap(tl, '#h0', '#h1', 's1');
      tl.addLabel('s2', '+=.5'); tl.to('#htCopy', { opacity: 1, duration: .3 }, 's2')
        .fromTo('#htCopy', { rotation: 0, svgOrigin: `${M[0]} ${M[1]}` }, { rotation: 180, svgOrigin: `${M[0]} ${M[1]}`, duration: 1.6, ease: 'power2.inOut' }, 's2'); swap(tl, '#h1', '#h2', 's2');
      tl.addLabel('s3', '+=.5'); tl.to('#htSum', { opacity: 1, duration: .5 }, 's3'); swap(tl, '#h2', '#h3', 's3');
      tl.addLabel('s4', '+=.6');
    },
    final() { setAttrs('#htEF,#htCopy,#htSum,#h3', { opacity: 1 }); $('#htCopy').setAttribute('transform', `rotate(180 ${M[0]} ${M[1]})`); setAttrs('#h0', { opacity: 0 }); },
  });
}

/* ---------- Laborator: trapezul cu baze paralele ---------- */
(async () => {
  const b = await board($('#tLab'), { boundingbox: [-0.5, 6.5, 9.5, -1.5] });
  if (!b) { $('#tRead').textContent = 'Exemplu: B = 8, b = 4, EF = (8 + 4) : 2 = 6'; return; }
  const opt = n => ({ name: n, snapToGrid: true, snapSizeX: 0.5, snapSizeY: 0.5 });
  const A = b.create('point', [0.5, 0], opt('A')), B = b.create('point', [8.5, 0], opt('B'));
  const D = b.create('point', [2.5, 4], opt('D')), C = b.create('point', [6, 4], opt('C'));
  b.create('polygon', [A, B, C, D], { vertices: { visible: false } });
  const mp = (P, R, n) => b.create('point', [() => (P.X() + R.X()) / 2, () => (P.Y() + R.Y()) / 2], { name: n, fixed: true, size: 4, fillColor: '#ffd23f', strokeColor: '#ffd23f' });
  b.create('segment', [mp(A, D, 'E'), mp(B, C, 'F')], { strokeColor: '#ffd23f', strokeWidth: 4 });
  // bazele rămân orizontale: B la înălțimea lui A, C la înălțimea lui D (corectat chiar la tragere, nu în update)
  A.on('drag', () => B.moveTo([B.X(), A.Y()])); B.on('drag', () => B.moveTo([B.X(), A.Y()]));
  D.on('drag', () => C.moveTo([C.X(), D.Y()])); C.on('drag', () => C.moveTo([C.X(), D.Y()]));
  const update = () => {
    const [a, bb, c, d] = [A, B, C, D].map(xy), Bb = Math.abs(bb[0] - a[0]), sb = Math.abs(c[0] - d[0]), h = Math.abs(d[1] - a[1]);
    const ok = h > 0 && Bb > 0 && sb > 0 && (bb[0] - a[0]) * (c[0] - d[0]) > 0;
    if (!ok) { $('#tRead').textContent = 'Nu e trapez'; $('#tTxt').textContent = 'Bazele trebuie să fie de aceeași parte și în același sens: A–B jos, D–C sus.'; return; }
    $('#tRead').textContent = `B = ${fmt(Bb, 1)} · b = ${fmt(sb, 1)} · EF = (${fmt(Bb, 1)} + ${fmt(sb, 1)}) : 2 = ${fmt((Bb + sb) / 2, 2)}`;
    const iso = Math.abs(dist(a, d) - dist(bb, c)) < 1e-9, rt = Math.abs(angleAt(d, a, bb) - 90) < 1e-9 || Math.abs(angleAt(c, bb, a) - 90) < 1e-9;
    $('#tTxt').textContent = Math.abs(Bb - sb) < 1e-9 ? 'Bazele sunt egale: e paralelogram, nu trapez (după definiția din manual).'
      : iso ? 'Trapez isoscel: laturile neparalele sunt egale, iar diagonalele la fel.'
      : rt ? 'Trapez dreptunghic: o latură neparalelă e perpendiculară pe baze.' : 'Trapez oarecare.';
  };
  b.on('update', update); update();
  const set = (pts) => { [A, B, C, D].forEach((p, i) => p.moveTo(pts[i])); b.update(); };
  $('#tIso').onclick = () => set([[0.5, 0], [8.5, 0], [6, 4], [3, 4]]);
  $('#tRight').onclick = () => set([[0.5, 0], [8.5, 0], [5, 4], [0.5, 4]]);
})();

quest();
