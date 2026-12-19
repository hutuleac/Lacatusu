import { $, seg, val, cap, swap, setAttrs, mountSteps, lesson, board, xy } from './kit.js';
import { classify, isKind, isSimple } from './geom.js';
const quest = lesson('patratul');

/* ---------- Hero: pătratul se rotește și devine indicatorul ---------- */
{
  const st = { a: 0, y: 0, m: 0 }, s = 150, c = [200, 175];
  const draw = () => {
    const r = st.a * Math.PI / 180, P = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([x, y]) => [c[0] + s / 2 * (x * Math.cos(r) - y * Math.sin(r)), c[1] + s / 2 * (x * Math.sin(r) + y * Math.cos(r))]);
    const inner = P.map(([x, y]) => [c[0] + (x - c[0]) * .72, c[1] + (y - c[1]) * .72]);
    const mark = (i) => { const V = P[i], A = P[(i + 1) % 4], B = P[(i + 3) % 4], u = X => [(X[0] - V[0]) / s * 18, (X[1] - V[1]) / s * 18], a = u(A), b = u(B);
      return `<path d="M${V[0] + a[0]},${V[1] + a[1]} l${b[0]},${b[1]} l${-a[0]},${-a[1]}" fill="none" stroke="#4ade9b" stroke-width="2.5"/>`; };
    const tick = (i) => { const A = P[i], B = P[(i + 1) % 4], M = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2], n = [-(B[1] - A[1]) / s * 9, (B[0] - A[0]) / s * 9];
      return `<line x1="${M[0] - n[0]}" y1="${M[1] - n[1]}" x2="${M[0] + n[0]}" y2="${M[1] + n[1]}" stroke="#ff6b5e" stroke-width="3"/>`; };
    $('#hsF').innerHTML = `<polygon points="${P.map(p => p.join(',')).join(' ')}" fill="#ffd23f" fill-opacity="${st.y * .95}" stroke="${st.y > .5 ? '#f4f6fb' : '#e8edf7'}" stroke-width="${3 + st.y * 9}" stroke-linejoin="round"/>
      <polygon points="${inner.map(p => p.join(',')).join(' ')}" fill="none" stroke="#0b1020" stroke-width="3" opacity="${st.y}"/>
      <g opacity="${st.m}">${[0, 1, 2, 3].map(mark).join('')}${[0, 1, 2, 3].map(tick).join('')}</g>`;
  };
  $('#heroS').innerHTML = `<g id="hsF"></g>` + cap('h0', 'Un pătrat', '#e8edf7', 1) + cap('h1', 'Rotit cu 45°', '#ffd23f') + cap('h2', 'Unghiuri drepte, laturi egale', '#4ade9b');
  draw();
  mountSteps($('#heroS').parentElement, {
    steps: [
      ['Pătratul', 'Un pătrat obișnuit, așezat pe o latură.'],
      ['Rotit', 'Îl rotim cu 45° și îl colorăm: e indicatorul „Drum cu prioritate”.'],
      ['Tot pătrat', 'Unghiurile au rămas drepte (verde), laturile au rămas egale (roșu). E pătrat, deci și romb, și dreptunghi.'],
    ],
    build(tl) {
      tl.addLabel('s0').to({}, { duration: 1 });
      tl.addLabel('s1'); tl.to(st, { a: 45, y: 1, duration: 1.4, ease: 'power2.inOut', onUpdate: draw }, 's1'); swap(tl, '#h0', '#h1', 's1');
      tl.addLabel('s2', '+=.4'); tl.to(st, { m: 1, duration: .6, onUpdate: draw }, 's2'); swap(tl, '#h1', '#h2', 's2');
      tl.addLabel('s3', '+=.6');
    },
    final() { Object.assign(st, { a: 45, y: 1, m: 1 }); draw(); setAttrs('#h0', { opacity: 0 }); setAttrs('#h2', { opacity: 1 }); },
  });
}

/* ---------- Laborator: clasificarea, pe rețea ---------- */
(async () => {
  const start = [[1, 1], [6, 1], [7, 5], [2, 4]];
  const b = await board($('#sLab'), { boundingbox: [-0.5, 8.5, 8.5, -0.5] });
  if (!b) return;
  b.create('grid', [], { strokeColor: '#2a3658', strokeOpacity: 1, majorStep: 1, minorElements: 0 });
  const P = start.map((p, i) => b.create('point', p, { name: 'ABCD'[i], snapToGrid: true, snapSizeX: 1, snapSizeY: 1 }));
  b.create('polygon', P, { vertices: { visible: false } });
  const goals = [null, 'romb', 'dreptunghi', 'pătrat', 'trapez'];
  const why = { 'oarecare': 'Nicio pereche de laturi paralele.', 'trapez': 'Exact o pereche de laturi paralele.', 'paralelogram': 'Laturile opuse paralele, dar fără unghi drept și cu laturi alăturate diferite.',
    'dreptunghi': 'Paralelogram cu unghiuri drepte.', 'romb': 'Paralelogram cu toate laturile egale.', 'pătrat': 'Toate laturile egale și toate unghiurile drepte: e și romb, și dreptunghi.', 'concav': 'Are un colț „scobit”: nu e convex.' };
  const update = () => {
    const Q = P.map(xy), g = goals[val('sGoal')];
    if (!isSimple(Q) || new Set(Q.map(String)).size < 4) { $('#sName').textContent = 'Nu e patrulater'; $('#sTxt').textContent = 'Două vârfuri s-au suprapus sau laturile se taie.'; return; }
    const f = classify(Q);
    $('#sName').textContent = f[0].toUpperCase() + f.slice(1);
    $('#sTxt').textContent = !g ? why[f] : isKind(f, g) ? `Reușit! ${why[f]}${f !== g ? ` Un ${f} e și ${g}.` : ''}` : `Încă nu e ${g}. ${why[f]}`;
  };
  b.on('update', update);
  seg('sGoal', update); update();
  $('#sReset').onclick = () => { P.forEach((p, i) => p.moveTo(start[i])); b.update(); };
})();

quest();
