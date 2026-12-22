import { $, lesson, layers, lay, ln, tx, mountCards, mountEvidence, mountSort, mountOrder } from './kit.js';
const quest = lesson('brain-change');
const B = '#5ad1ff', V = '#4ade80', P = '#c084fc';
const N = [[70, 110], [150, 80], [250, 96], [330, 130], [110, 200], [210, 170], [300, 226], [180, 248]];
const cell = ([x, y], c) => `<circle cx="${x}" cy="${y}" r="15" fill="${c}"/>`;
const link = (a, b, c, w, x = '') => ln(N[a], N[b], c, w, x);

layers('hero',
  lay(0, N.map(p => cell(p, P)).join('')) +
  `<g class="k1" opacity="0">${[[0, 1], [1, 5], [4, 5], [2, 3], [5, 6], [4, 7]].map(([a, b]) => link(a, b, '#46557f', 3, 'stroke-dasharray="5 7"')).join('')}</g>` +
  lay(2, [[0, 1], [1, 5], [5, 6]].map(([a, b]) => link(a, b, V, 9)).join('') + [0, 1, 5, 6].map(i => cell(N[i], V)).join('')) +
  lay(3, tx(200, 288, 'Use it or lose it!', '#ffd23f', 20)),
  [['Celule nervoase', P], ['Legături subțiri', B], ['Exersezi: se întăresc', V], ['Folosește-le', '#ffd23f']],
  [['Nerve cells', 'Creierul are cam 86 de miliarde de celule nervoase. Aici sunt opt.'], ['Connections', 'Celulele își trimit mesaje prin legături.'], ['Learning', 'Când exersezi, legăturile pe care le folosești des se întăresc.'], ['Use it or lose it', 'Expresie englezească: folosește-l sau îl pierzi. Ce nu exersezi slăbește.']]);

mountCards($('#carti'), [
  ['a brain', 'un creier', '/breɪn/'], ['a nerve cell', 'o celulă nervoasă', 'Se mai spune și *neuron*.'], ['a connection', 'o legătură', '*connections between cells*'], ['to grow', 'a crește', '*grow, grew, grown*'], ['tiny', 'foarte mic', 'Mai mic decât *small*.'],
  ['a path', 'o cărare', '/pɑːθ/'], ['a skill', 'o abilitate', '*Juggling is a skill.*'], ['to practise', 'a exersa', 'În engleza americană, verbul se scrie *practice*.'], ['to disappear', 'a dispărea', 'Opusul e *appear*.'], ['a scan', 'o imagine medicală', '*a brain scan*'],
]);
mountEvidence($('#text'), $('#dovezi'), [
  ['How many nerve cells are there in the brain?', 2, '*About 86 billion*: cam 86 de miliarde.'],
  ['What happens to paths you never use?', 5, '*They can slowly disappear.*'],
  ['How long did the people practise juggling?', 7, '*For three months*: o durată, deci *for*.'],
  ['What did the scans show after the practice?', 8, 'Zona care ne ajută să vedem mișcarea crescuse.'],
  ['What is the advice of the text?', 11, '*Keep using it*: continuă s-o folosești.'],
]);
mountSort($('#sort'), {
  bins: [['1', 'Paragraful 1'], ['2', 'Paragraful 2'], ['3', 'Paragraful 3'], ['4', 'Paragraful 4']],
  items: [['A wrong picture of the brain', '1', 'Imaginea greșită e hard diskul.'], ['Paths in a garden', '2', 'Legăturile sunt comparate cu niște cărări.'], ['An experiment with three balls', '3', 'E paragraful despre studiul cu jongleri.'], ['A piece of advice', '4', 'Paragraful îți spune ce să faci: exersează.']],
});
mountOrder($('#ordine'), [
  { ro: 'Creierul se schimbă când înveți.', w: ['The brain', 'changes', 'when', 'you learn'], ok: ['when you learn the brain changes'], x: ['change'], e: '*The brain* = *it*, deci *changes*.' },
  { ro: 'Au exersat timp de trei luni.', w: ['They', 'practised', 'for', 'three months'], ok: ['for three months they practised'], x: ['since'], e: 'Trei luni e o durată. Past simple, pentru că s-a terminat.' },
  { ro: 'Creierul nu este un calculator.', w: ['The brain', 'is not', 'a computer'], x: ['an'], e: '*Computer* începe cu o consoană: *a computer*.' },
]);
quest();
