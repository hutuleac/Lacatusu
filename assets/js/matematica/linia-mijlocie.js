import { $, fmt, cap, swap, setAttrs, mountSteps, lesson, board, xy, vlabel } from './kit.js';
import { dist, mid, centroid } from './geom.js';
const quest = lesson('linia-mijlocie');

/* ---------- Hero: MN încape de două ori în BC; apoi medianele și G ---------- */
{
  const A = [150, 70], B = [40, 280], C = [360, 280], M = mid(A, B), N = mid(A, C), G = centroid(A, B, C);
  const c = G, d = N[0] - M[0], seg = (P, R, col, id, w = 4, o = 0) => `<line id="${id}" x1="${P[0]}" y1="${P[1]}" x2="${R[0]}" y2="${R[1]}" stroke="${col}" stroke-width="${w}" stroke-linecap="round" opacity="${o}"/>`;
  const dot = (P, col, id, t, dx = 0, dy = -12) => `<g id="${id}" opacity="0"><circle cx="${P[0]}" cy="${P[1]}" r="6" fill="${col}"/><text x="${P[0] + dx}" y="${P[1] + dy}" text-anchor="middle" font-size="17" font-weight="800" fill="${col}">${t}</text></g>`;
  $('#heroL').innerHTML =
    `<polygon points="${[A, B, C].map(p => p.join(',')).join(' ')}" fill="none" stroke="#e8edf7" stroke-width="3" stroke-linejoin="round"/>
     ${seg(M, N, '#ffd23f', 'hlMN', 5)}
     <g id="hlCopy" opacity="0">${seg([B[0], B[1]], [B[0] + d, B[1]], '#ffd23f', 'hlC1', 7, 1)}${seg([B[0] + d, B[1]], [C[0], C[1]], '#ff9f43', 'hlC2', 7, 1)}</g>
     <g id="hlMed" opacity="0">${seg(A, mid(B, C), '#5ad1ff', 'm1', 2.5, 1)}${seg(B, N, '#5ad1ff', 'm2', 2.5, 1)}${seg(C, M, '#5ad1ff', 'm3', 2.5, 1)}</g>
     ${dot(M, '#ffd23f', 'hlM', 'M', -18, 0)}${dot(N, '#ffd23f', 'hlN', 'N', 18, 0)}${dot(G, '#4ade9b', 'hlG', 'G', 0, 26)}
     ${[A, B, C].map((V, i) => vlabel(V, c, 'ABC'[i])).join('')}` +
    cap('h0', 'Triunghiul ABC', '#e8edf7', 1, 280) + cap('h1', 'M și N, mijloacele', '#ffd23f', 0, 280) + cap('h2', 'MN ∥ BC', '#ffd23f', 0, 280) +
    cap('h3', 'BC = 2 · MN', '#ff9f43', 0, 280) + cap('h4', 'Medianele: G', '#4ade9b', 0, 280);
  mountSteps($('#heroL').parentElement, {
    steps: [
      ['Triunghiul', 'Pornim de la un triunghi oarecare ABC.'],
      ['Mijloacele', 'M e mijlocul lui AB, N e mijlocul lui AC.'],
      ['MN', 'Unim M cu N: linia mijlocie. E paralelă cu BC.'],
      ['De două ori', 'Două copii ale lui MN, puse cap la cap, acoperă exact latura BC: BC = 2 · MN.'],
      ['G', 'Cele trei mediane se întâlnesc în G, centrul de greutate, la o treime de fiecare bază.'],
    ],
    build(tl) {
      tl.addLabel('s0').to({}, { duration: 1 });
      tl.addLabel('s1'); tl.to(['#hlM', '#hlN'], { opacity: 1, duration: .5, stagger: .2 }, 's1'); swap(tl, '#h0', '#h1', 's1');
      tl.addLabel('s2', '+=.5'); tl.to('#hlMN', { opacity: 1, duration: .6 }, 's2'); swap(tl, '#h1', '#h2', 's2');
      tl.addLabel('s3', '+=.5'); tl.fromTo('#hlCopy', { opacity: 0, y: -(B[1] - M[1]) }, { opacity: 1, y: 0, duration: 1.2, ease: 'power2.inOut' }, 's3'); swap(tl, '#h2', '#h3', 's3');
      tl.addLabel('s4', '+=.5'); tl.to('#hlCopy', { opacity: 0, duration: .4 }, 's4').to(['#hlMed', '#hlG'], { opacity: 1, duration: .6 }, 's4'); swap(tl, '#h3', '#h4', 's4');
      tl.addLabel('s5', '+=.6');
    },
    final() { setAttrs('#hlM,#hlN,#hlMN,#hlMed,#hlG,#h4', { opacity: 1 }); setAttrs('#h0,#hlCopy', { opacity: 0 }); },
  });
}

/* ---------- Laborator ---------- */
(async () => {
  const start = [[2, 6], [0.3, 0.8], [7.5, 0.8]];
  const b = await board($('#lLab'));
  if (!b) return;
  const [A, B, C] = start.map((p, i) => b.create('point', p, { name: 'ABC'[i] }));
  b.create('polygon', [A, B, C], { vertices: { visible: false } });
  const mp = (P, R, name, o = {}) => b.create('point', [() => (P.X() + R.X()) / 2, () => (P.Y() + R.Y()) / 2], { name, fixed: true, size: 4, fillColor: '#ffd23f', strokeColor: '#ffd23f', ...o });
  const M = mp(A, B, 'M'), N = mp(A, C, 'N');
  b.create('segment', [M, N], { strokeColor: '#ffd23f', strokeWidth: 4 });
  const A1 = mp(B, C, 'A′', { visible: false }), B1 = mp(A, C, '', { visible: false }), C1 = mp(A, B, '', { visible: false });
  const meds = [[A, A1], [B, B1], [C, C1]].map(s => b.create('segment', s, { strokeColor: '#5ad1ff', strokeWidth: 1.5, visible: false }));
  const G = b.create('point', [() => (A.X() + B.X() + C.X()) / 3, () => (A.Y() + B.Y() + C.Y()) / 3], { name: 'G', fixed: true, size: 5, fillColor: '#4ade9b', strokeColor: '#4ade9b', visible: false });
    const update = () => {
    // rotunjim latura și mediana, apoi împărțim: numerele afișate respectă exact relația
    const [a, bb, c] = [A, B, C].map(xy), r = x => Math.round(x * 10) / 10, bc = r(dist(bb, c)), m = r(dist(a, mid(bb, c)));
    $('#lRead1').textContent = `BC = ${fmt(bc, 1)} · MN = ${fmt(bc / 2, 2)} = BC : 2`;
    $('#lRead2').textContent = `AA′ = ${fmt(m, 1)} · AG = ${fmt(2 * m / 3, 2)} · GA′ = ${fmt(m / 3, 2)}`;
  };
  b.on('update', update); update();
  $('#lMed').onclick = e => { const on = e.currentTarget.getAttribute('aria-pressed') !== 'true';
    e.currentTarget.setAttribute('aria-pressed', on); [...meds, G, A1].forEach(x => x.setAttribute({ visible: on })); };
  $('#lReset').onclick = () => { [A, B, C].forEach((p, i) => p.moveTo(start[i])); b.update(); };
})();

quest();
