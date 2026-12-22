import { $, layers, lesson, tx, lay, ln } from './kit.js';
import { system } from './alg.js';
import { mountSort } from '../sort.js';
const quest = lesson('ecuatii-recap', 10, ['ecuatii-recap', 'ecuatii', 'sisteme', 'probleme-ecuatii']);

/* ---------- Hero: 50 de bilete, 1 200 lei, în două feluri ---------- */
{
  const [a, b] = system(1, 1, 50, 20, 30, 1200), L = 105, R = 298;
  layers('heroU2',
    ln([200, 70], [200, 250], '#a9b4c9', 1.5) + tx(L, 86, 'cu o ecuație', '#ffd23f', 16) + tx(R, 86, 'cu un sistem', '#5ad1ff', 16) +
    lay(1, tx(L, 122, 'x de 20 lei', '#e8edf7', 15) + tx(L, 146, '50 − x de 30 lei', '#e8edf7', 15) + tx(L, 180, '20x + 30(50 − x)', '#ffd23f', 16) + tx(L, 204, '= 1 200', '#ffd23f', 16)) +
    lay(2, tx(R, 122, 'x + y = 50', '#e8edf7', 16) + tx(R, 146, '20x + 30y = 1 200', '#e8edf7', 16) + tx(R, 180, 'reduci x:', '#a9b4c9', 15) + tx(R, 204, '10y = 200', '#5ad1ff', 16)) +
    lay(3, tx(L, 238, `x = ${a}`, '#4ade9b', 20) + tx(R, 238, `y = ${b}, x = ${a}`, '#4ade9b', 20) + tx(200, 290, `${a} · 20 + ${b} · 30 = 1 200`, '#4ade9b', 18)),
    [['50 de bilete, 1 200 lei'], ['O necunoscută', '#ffd23f'], ['Două necunoscute', '#5ad1ff'], ['Același răspuns', '#4ade9b']],
    [['Problema', '50 de bilete, de 20 și de 30 de lei, vândute cu 1 200 de lei.'],
      ['Ecuația', 'x bilete de 20 de lei, restul 50 − x de 30: 20x + 1 500 − 30x = 1 200, deci 10x = 300.'],
      ['Sistemul', 'Înmulțești prima ecuație cu 20 și o scazi din a doua: 10y = 200.'],
      ['Proba', '30 de bilete de 20 de lei și 20 de bilete de 30 de lei: 600 + 600 = 1 200.']]);
}

mountSort($('#sortU2'), {
  bins: [['2', 'x = 2'], ['m', 'x = −2'], ['0', 'S = ∅'], ['r', 'S = ℝ']],
  items: [['3x − 6 = 0', '2', '3x = 6.'], ['5x = x + 8', '2', '4x = 8.'], ['x/2 + 1 = 2', '2', 'x/2 = 1.'],
    ['−4x = 8', 'm', '8 : (−4) = −2.'], ['2x + 9 = 5', 'm', '2x = −4.'], ['3 − x = 5', 'm', '−x = 2.'],
    ['x + 1 = x', '0', '1 = 0 e fals.'], ['0 · x = 7', '0', '0 nu poate fi 7.'],
    ['2(x + 1) = 2x + 2', 'r', 'E o identitate.'], ['x − x = 0', 'r', '0 = 0 pentru orice x.']],
});

quest();
