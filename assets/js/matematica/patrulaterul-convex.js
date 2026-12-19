import { $, fmt, cap, swap, setAttrs, mountSteps, lesson, board, xy, wedge, vlabel } from './kit.js';
import { polyAngles, roundSum, isConvex, isSimple, angleAt } from './geom.js';
const quest = lesson('patrulaterul-convex');

/* ---------- Hero: diagonala AC împarte patrulaterul în două triunghiuri ---------- */
{
  const A = [60, 270], B = [320, 290], C = [345, 110], D = [125, 85], Q = [A, B, C, D];
  const ang = roundSum(polyAngles(Q)), c = [0, 1].map(k => Q.reduce((s, p) => s + p[k], 0) / 4);
  const t1 = '#5ad1ff', t2 = '#ffd23f', pts = q => q.map(p => p.join(',')).join(' ');
  const deg = (V, k, i) => { const dx = c[0] - V[0], dy = c[1] - V[1], n = Math.hypot(dx, dy);
    return `<text class="hq-deg" x="${V[0] + 52 * dx / n}" y="${V[1] + 52 * dy / n + 6}" text-anchor="middle" font-size="16" font-weight="800" fill="#e8edf7">${ang[i]}°</text>`; };
  $('#heroQ').innerHTML =
    `<polygon id="hqT1" points="${pts([A, B, C])}" fill="${t1}" opacity="0"/><polygon id="hqT2" points="${pts([A, C, D])}" fill="${t2}" opacity="0"/>
     <g id="hqW1" opacity="0">${wedge(A, B, C, 30, t1)}${wedge(B, C, A, 30, t1)}${wedge(C, A, B, 30, t1)}</g>
     <g id="hqW2" opacity="0">${wedge(A, C, D, 30, t2)}${wedge(D, A, C, 30, t2)}${wedge(C, D, A, 30, t2)}</g>
     <polygon points="${pts(Q)}" fill="none" stroke="#e8edf7" stroke-width="3" stroke-linejoin="round"/>
     <line id="hqAC" x1="${A[0]}" y1="${A[1]}" x2="${C[0]}" y2="${C[1]}" stroke="#ff6b5e" stroke-width="3" stroke-dasharray="8 6" opacity="0"/>
     ${Q.map((V, i) => vlabel(V, c, 'ABCD'[i])).join('')}${Q.map(deg).join('')}` +
    cap('h0', `${ang.join('° + ')}° = 360°`, '#e8edf7', 1) + cap('h1', 'Trasăm diagonala AC', '#ff6b5e') +
    cap('h2', '△ABC: unghiurile fac 180°', t1) + cap('h3', '△ACD: unghiurile fac tot 180°', t2) + cap('h4', '180° + 180° = 360°', '#4ade9b');
  mountSteps($('#heroQ').parentElement, {
    steps: [
      ['Unghiurile', `Patrulaterul ABCD are unghiurile de ${ang.join('°, ')}°. Adunate: 360°.`],
      ['Diagonala', 'Trasăm diagonala AC. Ea taie patrulaterul în două triunghiuri.'],
      ['△ABC', `În triunghiul ABC, unghiurile fac 180°: ${fmt(angleAt(B, A, C), 0)}° + ${fmt(angleAt(A, B, C), 0)}° + ${fmt(angleAt(A, C, B), 0)}°, rotunjite.`],
      ['△ACD', 'În triunghiul ACD, unghiurile fac tot 180°. Bucățile din A și din C se lipesc la loc în unghiurile întregi.'],
      ['360°', 'Două triunghiuri: 180° + 180° = 360°. Merge la orice patrulater convex.'],
    ],
    build(tl) {
      tl.addLabel('s0').to({}, { duration: 1 });
      tl.addLabel('s1'); tl.to('#hqAC', { opacity: 1, duration: .6 }, 's1'); swap(tl, '#h0', '#h1', 's1');
      tl.addLabel('s2', '+=.5'); tl.to(['#hqT1', '#hqW1'], { opacity: i => i ? 1 : .22, duration: .6 }, 's2').to('.hq-deg', { opacity: 0, duration: .3 }, 's2'); swap(tl, '#h1', '#h2', 's2');
      tl.addLabel('s3', '+=.5'); tl.to(['#hqT2', '#hqW2'], { opacity: i => i ? 1 : .22, duration: .6 }, 's3'); swap(tl, '#h2', '#h3', 's3');
      tl.addLabel('s4', '+=.5'); swap(tl, '#h3', '#h4', 's4');
      tl.addLabel('s5', '+=.6');
    },
    final() { setAttrs('#hqAC,#hqW1,#hqW2,#h4', { opacity: 1 }); setAttrs('#hqT1,#hqT2', { opacity: .22 }); setAttrs('#h0,.hq-deg', { opacity: 0 }); },
  });
}

/* ---------- Laborator: trage de vârfuri ---------- */
(async () => {
  const start = [[1, 1], [7, 0.5], [7.6, 5.4], [2, 5.8]];
  const b = await board($('#qLab'));
  if (!b) { $('#qSum').textContent = '∢A + ∢B + ∢C + ∢D = 360°'; return; }
  const P = start.map((p, i) => b.create('point', p, { name: 'ABCD'[i], label: { offset: [-18, 0], autoPosition: true } }));
  b.create('polygon', P, { hasInnerPoints: false, vertices: { visible: false } });
  const diag = [[0, 2], [1, 3]].map(([i, j]) => b.create('segment', [P[i], P[j]], { strokeColor: '#ff6b5e', dash: 2, visible: false }));
  const q = () => P.map(xy);
  // gradul fiecărui unghi, așezat spre interior
  const pos = (i, k) => { const Q = q(), n = 4, V = Q[i], Pp = Q[(i + 3) % n], R = Q[(i + 1) % n];
    const u = (X) => { const d = Math.hypot(X[0] - V[0], X[1] - V[1]) || 1; return [(X[0] - V[0]) / d, (X[1] - V[1]) / d]; };
    let [x, y] = [u(Pp)[0] + u(R)[0], u(Pp)[1] + u(R)[1]]; const m = Math.hypot(x, y) || 1;
    if (polyAngles(Q)[i] > 180) { x = -x; y = -y; }
    return V[k] + 0.85 * (k ? y : x) / m; };
  const shown = () => roundSum(polyAngles(q()));
  P.forEach((_, i) => b.create('text', [() => pos(i, 0) - 0.35, () => pos(i, 1), () => isSimple(q()) ? shown()[i] + '°' : ''], { fontSize: 15, strokeColor: '#ffd23f', fixed: true }));
  const update = () => {
    const Q = q();
    if (!isSimple(Q)) { $('#qSum').textContent = 'Nu e patrulater'; $('#qTxt').textContent = 'Laturile opuse se taie (o „fundiță”) sau trei vârfuri sunt pe aceeași dreaptă. Mută un vârf.'; return; }
    const a = shown();
    $('#qSum').textContent = `${a.join('° + ')}° = ${a.reduce((s, x) => s + x)}°`;
    $('#qTxt').textContent = isConvex(Q) ? 'Patrulater convex: suma unghiurilor e 360°, oricum ai trage de vârfuri.'
      : `Patrulater concav: unghiul din ${'ABCD'[polyAngles(Q).findIndex(x => x > 180)]} are peste 180°. Suma e tot 360°, dar o diagonală iese din figură.`;
  };
  b.on('update', update); update();
  $('#qDiag').onclick = e => { const on = e.currentTarget.getAttribute('aria-pressed') !== 'true';
    e.currentTarget.setAttribute('aria-pressed', on); diag.forEach(d => d.setAttribute({ visible: on })); };
  $('#qReset').onclick = () => { P.forEach((p, i) => p.moveTo(start[i])); b.update(); };
})();

quest();
