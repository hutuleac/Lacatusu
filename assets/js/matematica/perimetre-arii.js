import { $, fmt, cap, swap, setAttrs, mountSteps, lesson, board, xy, vlabel } from './kit.js';
import { area, perimeter } from './geom.js';
const quest = lesson('perimetre-arii');

/* ---------- Hero: tai triunghiul și îl muți ---------- */
{
  const A = [50, 240], B = [250, 240], C = [340, 100], D = [140, 100], H = [140, 240], k = 8 / 200, pts = q => q.map(p => p.join(',')).join(' ');
  $('#heroA').innerHTML =
    `<polygon id="haRest" points="${pts([H, B, C, D])}" fill="#5ad1ff" fill-opacity=".18"/>
     <polygon id="haTri" points="${pts([A, H, D])}" fill="#ffd23f" fill-opacity=".55" stroke="#ffd23f" stroke-width="2.5" opacity="0"/>
     <polygon id="haPar" points="${pts([A, B, C, D])}" fill="none" stroke="#e8edf7" stroke-width="3" stroke-linejoin="round"/>
     <g id="haH" opacity="0"><line x1="${D[0]}" y1="${D[1]}" x2="${H[0]}" y2="${H[1]}" stroke="#ff6b5e" stroke-width="2.5" stroke-dasharray="7 5"/>
       <path d="M${H[0]},${H[1] - 14} h14 v14" fill="none" stroke="#ff6b5e" stroke-width="2"/><text x="${H[0] - 12}" y="${(D[1] + H[1]) / 2}" text-anchor="end" font-size="17" font-weight="800" fill="#ff6b5e">h</text></g>
     <text x="${(A[0] + B[0]) / 2}" y="${A[1] + 26}" text-anchor="middle" font-size="17" font-weight="800" fill="#5ad1ff">b = ${fmt(8)} cm</text>
     ${[A, B, C, D].map((V, i) => vlabel(V, [195, 170], 'ABCD'[i])).join('')}` +
    cap('h0', 'Paralelogramul ABCD', '#e8edf7', 1) + cap('h1', 'Înălțimea h', '#ff6b5e') + cap('h2', 'Tăiem triunghiul…', '#ffd23f') +
    cap('h3', '…și îl mutăm: dreptunghi', '#ffd23f') + cap('h4', `A = b · h = ${fmt(8)} · ${fmt((H[1] - D[1]) * k)} = ${fmt(8 * (H[1] - D[1]) * k)} cm²`, '#4ade9b');
  mountSteps($('#heroA').parentElement, {
    steps: [
      ['Paralelogramul', `Baza AB are ${fmt(8)} cm. Laturile oblice sunt mai lungi decât înălțimea.`],
      ['Înălțimea', `Din D coborâm perpendiculara pe AB: înălțimea h = ${fmt((H[1] - D[1]) * k)} cm.`],
      ['Tăiem', 'Înălțimea taie din paralelogram un triunghi dreptunghic.'],
      ['Mutăm', 'Mutăm triunghiul cu o bază mai la dreapta. Se potrivește exact lângă latura BC.'],
      ['Aria', 'Am obținut un dreptunghi cu aceeași bază și aceeași înălțime. Aria paralelogramului e b · h.'],
    ],
    build(tl) {
      tl.addLabel('s0').to({}, { duration: 1 });
      tl.addLabel('s1'); tl.to('#haH', { opacity: 1, duration: .6 }, 's1'); swap(tl, '#h0', '#h1', 's1');
      tl.addLabel('s2', '+=.5'); tl.to('#haTri', { opacity: 1, duration: .6 }, 's2').to('#haPar', { opacity: .25, duration: .6 }, 's2'); swap(tl, '#h1', '#h2', 's2');
      tl.addLabel('s3', '+=.5'); tl.to('#haTri', { x: B[0] - A[0], duration: 1.6, ease: 'power2.inOut' }, 's3'); swap(tl, '#h2', '#h3', 's3');
      tl.addLabel('s4', '+=.5'); swap(tl, '#h3', '#h4', 's4');
      tl.addLabel('s5', '+=.6');
    },
    final() { setAttrs('#haH,#haTri,#h4', { opacity: 1 }); setAttrs('#haPar', { opacity: .25 }); $('#haTri').setAttribute('transform', `translate(${B[0] - A[0]} 0)`); setAttrs('#h0', { opacity: 0 }); },
  });
}

/* ---------- Laborator: paralelogram cu baza fixă ---------- */
(async () => {
  const b = await board($('#aLab'), { boundingbox: [-1.5, 7.5, 9.5, -1.5] });
  if (!b) { $('#aRead1').textContent = 'Exemplu: aria = 5 · 4 = 20 cm², oricât de înclinat ar fi.'; return; }
  const grey = { fixed: true, fillColor: '#a9b4c9', strokeColor: '#a9b4c9' };
  const A = b.create('point', [0, 0], { name: 'A', ...grey }), B = b.create('point', [5, 0], { name: 'B', ...grey });
  const D = b.create('point', [1.5, 4], { name: 'D', snapToGrid: true, snapSizeX: 0.5, snapSizeY: 0.5 });
  const C = b.create('point', [() => D.X() + 5, () => D.Y()], { name: 'C', ...grey });
  b.create('polygon', [A, B, C, D], { vertices: { visible: false } });
  const H = b.create('point', [() => D.X(), 0], { visible: false });
  b.create('segment', [D, H], { strokeColor: '#ff6b5e', dash: 2 });
  // D rămâne deasupra bazei și în figură
  D.on('drag', () => { const x = Math.min(4, Math.max(-1, D.X())), y = Math.min(7, Math.max(0.5, D.Y())); if (x !== D.X() || y !== D.Y()) D.moveTo([x, y]); });
  const update = () => {
    const Q = [A, B, C, D].map(xy), S = area(Q), P = perimeter(Q), h = D.Y();
    $('#aRead1').textContent = `Aria = 5 · ${fmt(h, 1)} = ${fmt(S, 2)} cm²`;
    $('#aRead2').textContent = `Perimetrul = ${fmt(P, 2)} cm`;
    // comparația cu dreptunghiul de aceeași bază și înălțime: aceeași arie, perimetru mai mic sau egal
    $('#aTxt').textContent = `Dreptunghiul cu aceeași bază și înălțime: aria ${fmt(5 * h, 2)} cm², perimetrul ${fmt(2 * (5 + h), 2)} cm. ` +
      (Math.abs(D.X()) < 1e-9 ? 'Acum chiar e dreptunghi.' : 'Aceeași arie, dar paralelogramul are perimetrul mai mare.');
  };
  b.on('update', update); update();
})();

quest();
