import { $, fmt, layers, lesson, plot, lay, tx, dot, ln, right, board, axes, SNAP } from './kit.js';
import { distExact } from './date.js';
import { nr } from './alg.js';
const quest = lesson('distanta-puncte');

/* ---------- Hero: A(1, 1), B(5, 4) ---------- */
{
  const { P, draw } = plot({ x0: 50, y0: 280, ux: 52, uy: 46, xs: [0, 1, 2, 3, 4, 5, 6], ys: [0, 1, 2, 3, 4], xl: 'x', yl: 'y' });
  const A = P(1, 1), B = P(5, 4), C = P(5, 1);
  layers('heroD',
    draw + dot(A, '#ffd23f', 8) + dot(B, '#5ad1ff', 8) + tx(A[0] - 6, A[1] - 16, 'A(1, 1)', '#ffd23f', 16) + tx(B[0], B[1] - 14, 'B(5, 4)', '#5ad1ff', 16) +
    lay(1, ln(A, C, '#ffd23f', 4) + ln(C, B, '#5ad1ff', 4) + right(C, A, B) + tx((A[0] + C[0]) / 2, A[1] + 24, '5 − 1 = 4', '#ffd23f', 16) + tx(C[0] + 34, (B[1] + C[1]) / 2 - 8, '4 − 1', '#5ad1ff', 16) + tx(C[0] + 34, (B[1] + C[1]) / 2 + 12, '= 3', '#5ad1ff', 16)) +
    lay(2, ln(A, B, '#4ade9b', 5) + tx((A[0] + B[0]) / 2 - 30, (A[1] + B[1]) / 2 - 12, 'AB = 5', '#4ade9b', 19)),
    [['Două puncte'], ['Două catete: 4 și 3'], ['AB = √(4² + 3²) = √25 = 5', '#4ade9b']],
    [['Punctele', 'Casa e în A(1, 1), școala e în B(5, 4).'],
      ['Catetele', 'Pe orizontală sunt 5 − 1 = 4 unități, pe verticală 4 − 1 = 3 unități. Unghiul dintre ele e drept.'],
      ['Ipotenuza', 'Teorema lui Pitagora: AB² = 4² + 3² = 25, deci AB = 5. Pe străzi ar fi fost 4 + 3 = 7.']]);
}

/* ---------- Laborator ---------- */
(async () => {
  const b = await board($('#diLab'), axes(6)); if (!b) return;
  const A = b.create('point', [-3, -1], { name: 'A', ...SNAP }), B = b.create('point', [3, 2], { name: 'B', ...SNAP });
  const C = () => [B.X(), A.Y()];
  b.create('segment', [A, C], { strokeColor: '#ffd23f', strokeWidth: 3, highlight: false, fixed: true }); b.create('segment', [C, B], { strokeColor: '#5ad1ff', strokeWidth: 3, highlight: false, fixed: true });
  b.create('segment', [A, B], { strokeColor: '#4ade9b', strokeWidth: 4, highlight: false, fixed: true });
  const update = () => {
    const a = [A.X(), A.Y()].map(Math.round), c = [B.X(), B.Y()].map(Math.round), dx = Math.abs(c[0] - a[0]), dy = Math.abs(c[1] - a[1]), { sq, text } = distExact(a, c), whole = !text.includes('√');
    $('#diOut').textContent = `AB = √(${dx}² + ${dy}²) = √${sq}${text === '√' + sq ? '' : ' = ' + text}${whole ? '' : ` ≈ ${fmt(Math.sqrt(sq), 2)}`}`;
    $('#diWhy').textContent = `A(${nr(a[0] || 0)}, ${nr(a[1] || 0)}), B(${nr(c[0] || 0)}, ${nr(c[1] || 0)}). ` + (sq === 0 ? 'Punctele coincid.' : !dx || !dy ? 'Punctele sunt pe aceeași linie a rețelei: ajunge modulul diferenței.' : sq === 25 ? 'Ai găsit distanța 5: catetele 3 și 4.' : `Catetele au ${dx} și ${dy}.`);
  };
  b.on('update', update); update();
})();

quest();
