import { $, lesson, box, lay, layers, mountLab, mountSort, mountWrite, tx } from './kit.js';
import { maj, nombre } from './gram.js';
const quest = lesson('nombres-60-100');
layers('hero', lay(0, box(95, 100, 130, '4 × 20', '#5ad1ff', 50, 22) + tx(95, 152, 'quatre-vingt', '#5ad1ff', 18)) + lay(1, tx(196, 108, '+', '#e8edf7', 28) + box(294, 100, 130, '19', '#ffd23f', 50, 22) + tx(294, 152, 'dix-neuf', '#ffd23f', 18)) + lay(2, tx(200, 222, '= 99', '#4ade80', 40) + tx(200, 262, 'quatre-vingt-dix-neuf', '#4ade80', 20)),
  [['Patru de douăzeci', '#5ad1ff'], ['plus nouăsprezece', '#ffd23f'], ['nouăzeci și nouă', '#4ade80']], [['4 × 20', '= 80, quatre-vingts'], ['+ 19', 'dix-neuf'], ['= 99', 'quatre-vingt-dix-neuf']]);
const Z = [60, 70, 80, 90];
mountLab($('#lab'), [['Zecea', Z.map(String)], ['Unitatea', Array.from({ length: 10 }, (_, i) => String(i))]], (i, u) => { const n = Z[i] + u, b = n < 80 ? 60 : 80; return { t: maj(nombre(n)), ro: `${n} = ${b === 80 ? '4 × 20' : '60'}${n - b ? ` + ${n - b}` : ''}`, e: n === 80 ? '80 rotund are *-s*.' : n === 61 || n === 71 ? 'Aici apare *et*.' : n === 81 || n === 91 ? 'Aici nu apare *et*.' : `${n - b ? `Adaugi *${nombre(n - b)}*.` : 'Număr de bază.'}` }; });
mountSort($('#sort'), {
  bins: [['6', '60–69'], ['7', '70–79'], ['8', '80–89'], ['9', '90–99']],
  items: [['soixante-huit', '6', '60 + 8 = 68'], ['soixante et un', '6', '60 + 1 = 61'], ['soixante-douze', '7', '60 + 12 = 72'], ['soixante-dix-huit', '7', '60 + 18 = 78'], ['quatre-vingt-six', '8', '80 + 6 = 86'], ['quatre-vingts', '8', '4 × 20 = 80'], ['quatre-vingt-seize', '9', '80 + 16 = 96'], ['quatre-vingt-onze', '9', '80 + 11 = 91']],
});
mountWrite($('#scrieQ'), [70, 71, 80, 84, 95].map(n => [`Scrie în litere: *${n}*`, [nombre(n), nombre(n).replace(/ /g, '-'), nombre(n).replace(/-/g, ' ')], n < 80 ? `60 + ${n - 60}` : n === 80 ? '4 × 20, cu *-s*' : `80 + ${n - 80}`]).concat([
  ['Scrie cu cifre: *quatre-vingt-dix-sept*', ['97'], '80 + 17'],
  ['Scrie cu cifre: *soixante-treize*', ['73'], '60 + 13'],
]));
quest();
