import { $, layers, lesson, lay, tx, wedge } from './kit.js';
import { fromProj, sq } from './metric.js';
import { coord, draw } from './triunghi.js';
import { mountSort } from '../sort.js';
const quest = lesson('metrice-recap', 10, ['metrice-recap', 'proiectii', 'teorema-catetei', 'pitagora', 'trigonometrie', 'rezolvare-triunghi']);

/* ---------- Hero: 15, 20, 25 ---------- */
{
  const m = 9, n = 16, r = fromProj(m, n), T = coord(m, n, 45, 222, 310), { A, B, C, D } = T, eq = (t, c) => tx(200, 292, t, c, 18);
  layers('heroU7',
    draw(T) + tx((A[0] + B[0]) / 2 - 18, (A[1] + B[1]) / 2, sq(r.ab), '#e8edf7', 18) + tx((A[0] + C[0]) / 2 + 18, (A[1] + C[1]) / 2 - 4, sq(r.ac), '#e8edf7', 18) +
    lay(1, tx((B[0] + D[0]) / 2, 246, m, '#ffd23f', 17) + tx((D[0] + C[0]) / 2, 246, n, '#5ad1ff', 17) ) + lay(0, eq('15² + 20² = 625 = 25²'), 1) + lay(1, eq('15² = 9 · 25', '#ffd23f'), 2) +
    lay(2, tx(D[0] + 18, 170, sq(r.ad), '#4ade9b', 18) + '') + lay(2, eq('12² = 9 · 16 = 144', '#4ade9b'), 3) + lay(3, wedge(B, C, A, 30, '#ff9f43', 'opacity=".8"') + eq('sin B = 20/25 = 0,8', '#ff9f43')),
    [['Pitagora'], ['Teorema catetei', '#ffd23f'], ['Teorema înălțimii', '#4ade9b'], ['Sinusul lui B', '#ff9f43']],
    [['Pitagora', 'Catetele au 15 și 20: 225 + 400 = 625, deci BC = 25.'], ['Cateta', 'AB² = BD · BC: 225 = BD · 25, deci BD = 9 și DC = 16.'],
      ['Înălțimea', 'AD² = BD · DC = 144, deci AD = 12. La fel iese din arie: 15 · 20 : 25 = 12.'], ['Sinusul', 'sin B = AC/BC = 20/25 = 0,8. În triunghiul mic ABD: AD/AB = 12/15 = 0,8, același raport.']]);
}

mountSort($('#sortU7'), {
  bins: [['p', 'Pitagora'], ['c', 'Teorema catetei'], ['h', 'Teorema înălțimii'], ['t', 'Trigonometrie']],
  items: [['știi AB și AC, ceri BC', 'p', 'BC² = AB² + AC².'], ['știi BC și AB, ceri AC', 'p', 'AC² = BC² − AB².'], ['verifici dacă 8, 15, 17 dă un unghi drept', 'p', 'Reciproca: 64 + 225 = 289.'],
    ['știi BD și DC, ceri AD', 'h', 'AD² = BD · DC.'], ['știi AD și BD, ceri DC', 'h', 'DC = AD² : BD.'], ['știi BD și BC, ceri AB', 'c', 'AB² = BD · BC.'], ['știi AC și BC, ceri DC', 'c', 'DC = AC² : BC.'],
    ['știi BC și ∢B, ceri AC', 't', 'AC = BC · sin B.'], ['știi AB și ∢B, ceri AC', 't', 'AC = AB · tg B.']],
});

quest();
