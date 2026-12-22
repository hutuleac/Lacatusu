import { $, fmt, cap, swap, setAttrs, mountSteps, lesson, board, xy, vlabel } from './kit.js';
import { dist, angleAt } from './geom.js';
const quest = lesson('dreptunghiul');

/* ---------- Hero: rama strâmbă se îndreaptă ---------- */
{
  const A = [100, 235], w = 200, h = 130, st = { t: 62, c: 0 }, c = [200, 170];
  const pts = () => { const r = st.t * Math.PI / 180, D = [A[0] + h * Math.cos(r), A[1] - h * Math.sin(r)];
    return [A, [A[0] + w, A[1]], [D[0] + w, D[1]], D]; };
  const draw = () => {
    const [a, b, cc, d] = pts(), O = [(a[0] + cc[0]) / 2, (a[1] + cc[1]) / 2];
    $('#hdF').innerHTML = `<polygon points="${[a, b, cc, d].map(p => p.join(',')).join(' ')}" fill="#c08a52" fill-opacity=".15" stroke="#c08a52" stroke-width="9" stroke-linejoin="round"/>
      <line x1="${a[0]}" y1="${a[1]}" x2="${cc[0]}" y2="${cc[1]}" stroke="#5ad1ff" stroke-width="3"/><line x1="${b[0]}" y1="${b[1]}" x2="${d[0]}" y2="${d[1]}" stroke="#ffd23f" stroke-width="3"/>
      <circle id="hdCirc" cx="${O[0]}" cy="${O[1]}" r="${dist(O, a)}" fill="none" stroke="#4ade9b" stroke-width="2.5" stroke-dasharray="6 6" opacity="${st.c}"/>
      ${[a, b, cc, d].map((V, i) => vlabel(V, c, 'ABCD'[i], '#e8edf7', 22)).join('')}`;
    const k = 6 / w; // 200 px = 6 dm
    $('#hdR').textContent = `AC = ${fmt(dist(a, cc) * k, 1)} dm · BD = ${fmt(dist(b, d) * k, 1)} dm · ∢A = ${Math.round(st.t)}°`;
  };
  $('#heroD').innerHTML = `<g id="hdF"></g><text id="hdR" x="200" y="310" text-anchor="middle" font-size="15" font-weight="800" fill="#e8edf7"></text>` +
    cap('h0', 'Rama strâmbă: AC ≠ BD', '#e8edf7', 1) + cap('h1', 'O îndreptăm…', '#e8edf7') + cap('h2', 'La 90°: AC = BD', '#4ade9b') + cap('h3', 'Vârfurile, pe un cerc', '#4ade9b');
  draw();
  mountSteps($('#heroD').parentElement, {
    steps: [
      ['Strâmbă', 'Rama are laturile opuse egale, deci e paralelogram. Dar diagonala albastră e mai lungă decât cea galbenă.'],
      ['Îndreptăm', 'Împingem colțul de sus. Unghiul A crește, iar diagonalele se apropie ca lungime.'],
      ['Egale', 'La 90° diagonalele devin egale: paralelogramul e dreptunghi.'],
      ['Cercul', 'Diagonalele egale se înjumătățesc în O, deci O e la aceeași distanță de toate vârfurile: un cerc trece prin toate patru.'],
    ],
    build(tl) {
      const go = (to, at, d = 1.4) => tl.to(st, { ...to, duration: d, ease: 'power2.inOut', onUpdate: draw }, at);
      tl.addLabel('s0').to({}, { duration: 1 });
      tl.addLabel('s1'); go({ t: 78 }, 's1'); swap(tl, '#h0', '#h1', 's1');
      tl.addLabel('s2', '+=.3'); go({ t: 90 }, 's2', .9); swap(tl, '#h1', '#h2', 's2');
      tl.addLabel('s3', '+=.5'); go({ c: 1 }, 's3', .7); swap(tl, '#h2', '#h3', 's3');
      tl.addLabel('s4', '+=.6');
    },
    final() { st.t = 90; st.c = 1; draw(); setAttrs('#h0', { opacity: 0 }); setAttrs('#h3', { opacity: 1 }); },
  });
}

/* ---------- Laborator: rama cu laturi fixe ---------- */
(async () => {
  const b = await board($('#dLab'), { boundingbox: [-0.5, 7.5, 9.5, -1.5] });
  if (!b) return;
  const A = b.create('point', [1, 0], { name: 'A', fixed: true, fillColor: '#a9b4c9', strokeColor: '#a9b4c9' });
  const B = b.create('point', [7, 0], { name: 'B', fixed: true, fillColor: '#a9b4c9', strokeColor: '#a9b4c9' });
  const ring = b.create('circle', [A, 4], { strokeColor: '#2a3658', dash: 2, fixed: true, highlight: false });
  const start = [1 + 4 * Math.cos(1.1), 4 * Math.sin(1.1)];
  const D = b.create('glider', [...start, ring], { name: 'D' });
  const C = b.create('point', [() => D.X() + 6, () => D.Y()], { name: 'C', fixed: true, fillColor: '#a9b4c9', strokeColor: '#a9b4c9' });
  b.create('polygon', [A, B, C, D], { vertices: { visible: false }, fillColor: '#c08a52', borders: { strokeColor: '#c08a52', strokeWidth: 6 } });
  b.create('segment', [A, C], { strokeColor: '#5ad1ff', strokeWidth: 2.5 }); b.create('segment', [B, D], { strokeColor: '#ffd23f', strokeWidth: 2.5 });
  const setAngle = deg => { const r = deg * Math.PI / 180; D.moveTo([1 + 4 * Math.cos(r), 4 * Math.sin(r)]); b.update(); };
  // rama nu se poate culca pe latura de jos
  D.on('drag', () => { if (D.Y() < 0.6) { const r = D.X() > 1 ? 0.16 : Math.PI - 0.16; D.moveTo([1 + 4 * Math.cos(r), 4 * Math.sin(r)]); } });
  const update = () => {
    const [a, bb, c, d] = [A, B, C, D].map(xy), ang = Math.round(angleAt(d, a, bb)), ac = dist(a, c), bd = dist(bb, d);
    $('#dRead').textContent = `AC = ${fmt(ac, 1)} · BD = ${fmt(bd, 1)} · ∢A = ${ang}°`;
    $('#dTxt').textContent = ang === 90 ? 'Diagonale egale: rama e dreptunghi, toate colțurile au 90°.'
      : `Diagonalele diferă cu ${fmt(Math.abs(ac - bd), 1)} dm: rama e doar paralelogram. Unghiul A are ${ang}°.`;
  };
  // aproape de 90°, colțul se „prinde” în unghi drept, ca un echer
  D.on('up', () => { const a = angleAt(xy(D), xy(A), xy(B)); if (Math.abs(a - 90) < 3) setAngle(90); });
  b.on('update', update); update();
  $('#dSquare').onclick = () => setAngle(90);
  $('#dReset').onclick = () => setAngle(63);
})();

quest();
