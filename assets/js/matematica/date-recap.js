import { $, layers, lesson, plot, lay, gone, tx, dot, ln, poly } from './kit.js';
import { mountSort } from '../sort.js';
const quest = lesson('date-recap', 10, ['date-recap', 'produs-cartezian', 'distanta-puncte', 'dependente', 'statistica']);

/* ---------- Hero: drumeția ---------- */
{
  const D = [[0, 0], [1, 4], [2, 8], [3, 8], [4, 12]], { P, draw } = plot({ x0: 60, y0: 275, ux: 70, uy: 16, xs: [0, 1, 2, 3, 4], ys: [0, 4, 8, 12], xl: 'ore', yl: 'km' });
  layers('heroU3',
    gone(1, D.map((p, i) => tx(200, 100 + i * 40, `(${p.join(', ')})`, '#ffd23f', 22)).join('')) +
    lay(1, draw + D.map(p => dot(P(...p), '#ffd23f', 7)).join('')) + lay(2, poly(D.map(p => P(...p)))) +
    lay(3, ln(P(2, 8), P(3, 8), '#ff6b5e', 6) + tx(P(2.5, 8)[0], P(2.5, 8)[1] - 14, 'pauză', '#ff6b5e', 17)),
    [['Perechi: (oră, km)', '#ffd23f'], ['Cinci puncte'], ['Graficul', '#5ad1ff'], ['12 km, cu o oră de pauză', '#ff6b5e']],
    [['Perechile', 'După 1 oră, 4 km. După 2 ore, 8 km. Fiecărei ore îi corespunde o singură distanță.'], ['Punctele', 'Timpul e abscisa, distanța e ordonata.'],
      ['Graficul', 'Între puncte, mersul a fost uniform: segmente înclinate la fel, 4 km pe oră.'], ['Pauza', 'Între orele 2 și 3 graficul e orizontal: distanța nu crește, deci au stat pe loc.']]);
}

mountSort($('#sortU3'), {
  bins: [['1', 'I'], ['2', 'II'], ['3', 'III'], ['4', 'IV']],
  items: [['(3, 5)', '1', 'Ambele coordonate sunt pozitive.'], ['(√2, 1)', '1', 'Ambele coordonate sunt pozitive.'], ['(−2, 3)', '2', 'Stânga, sus.'], ['x < 0, y > 0', '2', 'Stânga, sus.'], ['(−1, √3)', '2', 'Stânga, sus.'],
    ['(−4, −4)', '3', 'Ambele coordonate sunt negative.'], ['(−0,5, −2)', '3', 'Ambele coordonate sunt negative.'], ['(6, −1)', '4', 'Dreapta, jos.'], ['x > 0, y < 0', '4', 'Dreapta, jos.'], ['simetricul lui (2, 3) față de Ox', '4', 'E (2, −3).']],
});

quest();
