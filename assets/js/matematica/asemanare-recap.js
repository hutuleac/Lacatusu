import { $, layers, lesson, lay, tx, dot, ln, pg } from './kit.js';
import { at } from './asem.js';
import { mountSort } from '../sort.js';
const quest = lesson('asemanare-recap', 10, ['asemanare-recap', 'segmente-proportionale', 'thales', 'triunghiuri-asemenea', 'criterii-asemanare']);

/* ---------- Hero: AM = 4, MB = 2, AN = 6, NC = 3, MN = 6, BC = 9 ---------- */
{
  const s = 22, B = [100, 236], C = [100 + 9 * s, 236], ab = 6 * s, ac = 9 * s, bc = 9 * s; // laturi 6, 9, 9: desen la scară
  const x = (ab * ab - ac * ac + bc * bc) / (2 * bc), A = [B[0] + x, B[1] - Math.sqrt(ab * ab - x * x)], M = at(A, B, 4 / 6), N = at(A, C, 6 / 9);
  const m = (P, Q, t, c, dx, dy = 5) => tx((P[0] + Q[0]) / 2 + dx, (P[1] + Q[1]) / 2 + dy, t, c, 16);
  layers('heroU6',
    pg([A, B, C]) + ln(M, N, '#ffd23f', 4) + dot(M, '#ffd23f', 5) + dot(N, '#ffd23f', 5) + tx(A[0], A[1] - 10, 'A', '#e8edf7', 17) + tx(B[0] - 14, B[1] + 16, 'B', '#e8edf7', 17) + tx(C[0] + 14, C[1] + 16, 'C', '#e8edf7', 17) + tx(M[0] - 16, M[1] + 4, 'M', '#ffd23f', 17) + tx(N[0] + 16, N[1] - 4, 'N', '#ffd23f', 17) +
    lay(1, m(A, M, '4', '#5ad1ff', -14) + m(M, B, '2', '#5ad1ff', -14) + m(A, N, '6', '#5ad1ff', 12, -4) + m(N, C, '3', '#5ad1ff', 12, -4) + tx(200, 290, '4/2 = 6/3', '#5ad1ff'), 2) +
    lay(2, m(M, N, '6', '#ffd23f', 0, -8) + m(B, C, '9', '#ffd23f', 0, 22) + tx(200, 290, '4/6 = 6/9 = 6/9', '#ffd23f'), 3) +
    lay(3, pg([A, M, N], '#4ade9b', '#1d4a3a') + tx(200, 290, '(2/3)² = 4/9', '#4ade9b')),
    [['MN ∥ BC'], ['Thales: AM/MB = AN/NC', '#5ad1ff'], ['ΔAMN ∼ ΔABC, k = 2/3', '#ffd23f'], ['Raportul ariilor: 4/9', '#4ade9b']],
    [['Paralela', 'M pe AB, N pe AC, iar MN e paralelă cu BC.'], ['Thales', 'AM = 4, MB = 2, AN = 6, NC = 3: ambele rapoarte sunt 2.'],
      ['Asemănarea', 'AM/AB = AN/AC = MN/BC: 4/6, 6/9 și 6/9 sunt toate 2/3.'], ['Ariile', 'Triunghiul AMN ocupă (2/3)² = 4/9 din aria lui ABC.']]);
}

mountSort($('#sortU6'), {
  bins: [['a', '1/2'], ['b', '2/3'], ['c', '3/4']],
  items: [['AM = 3, MB = 3: AM/AB', 'a', 'AB = 6, 3/6 = 1/2.'], ['ariile 1 și 4: raportul laturilor', 'a', '√(1/4) = 1/2.'], ['perimetrele 10 și 20', 'a', '10/20.'],
    ['AM = 4, MB = 2: AM/AB', 'b', 'AB = 6, 4/6 = 2/3.'], ['laturile 6, 8, 10 și 9, 12, 15', 'b', '6/9 = 2/3.'], ['ariile 4 și 9: raportul laturilor', 'b', '√(4/9) = 2/3.'],
    ['AM = 3, MB = 1: AM/AB', 'c', 'AB = 4.'], ['umbre de 1,5 m și 2 m', 'c', '1,5/2 = 3/4.'], ['ariile 9 și 16: raportul laturilor', 'c', '√(9/16) = 3/4.']],
});

quest();
