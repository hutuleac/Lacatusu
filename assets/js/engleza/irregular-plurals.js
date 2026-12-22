import { $, lesson, layers, lay, tx, box, ln, mountCards, mountSort, mountWrite } from './kit.js';
import { NEREG, plural } from './gram.js';
const quest = lesson('irregular-plurals');
const C = ['#ffd23f', '#5ad1ff', '#4ade80', '#c084fc'];
const row = (i, a) => box(110, 84 + i * 52, 130, a, '#a9b4c9', 38, 18) + ln([184, 84 + i * 52], [214, 84 + i * 52], C[i], 4) + box(292, 84 + i * 52, 130, plural(a), C[i], 38, 18);

layers('hero', [0, 1, 2, 3].map(i => lay(i, row(i, ['mouse', 'child', 'knife', 'sheep'][i]))).join(''),
  [['Se schimbă vocala', C[0]], ['Alt final', C[1]], ['-fe devine -ves', C[2]], ['Rămâne la fel', C[3]]],
  [['mouse, mice', 'La fel: man, men; foot, feet; tooth, teeth.'], ['child, children', 'Final vechi, rămas la foarte puține cuvinte.'], ['knife, knives', 'La fel: wife, wives; leaf, leaves; wolf, wolves.'], ['sheep, sheep', 'One sheep, ten sheep. La fel: deer și, de obicei, fish.']]);

const RO = { man: 'bărbați', woman: 'femei', foot: 'picioare (labe)', tooth: 'dinți', goose: 'gâște', mouse: 'șoareci', child: 'copii', person: 'oameni', sheep: 'oi', deer: 'căprioare, cerbi', leaf: 'frunze', knife: 'cuțite', wolf: 'lupi', shelf: 'rafturi', life: 'vieți' };
mountCards($('#carti'), Object.keys(RO).map(k => [NEREG[k], RO[k], `*one ${k}, two ${NEREG[k]}*${k === 'woman' ? ', citit /ˈwɪmɪn/' : ''}`]), 10);
mountSort($('#sort'), {
  bins: [['v', 'Se schimbă vocala'], ['f', '-ves'], ['l', 'La fel']],
  items: [['tooth', 'v', 'teeth'], ['goose', 'v', 'geese'], ['woman', 'v', 'women'], ['mouse', 'v', 'mice'], ['leaf', 'f', 'leaves'], ['shelf', 'f', 'shelves'], ['wolf', 'f', 'wolves'], ['sheep', 'l', 'sheep'], ['deer', 'l', 'deer']],
});
mountWrite($('#scrieQ'), [
  ['*one foot, two …*', ['feet', 'two feet'], '*oo* devine *ee*.'], ['*one child, three …*', ['children', 'three children'], 'Finalul e *-ren*, fără -s după el.'], ['*one knife, six …*', ['knives', 'six knives'], '*-fe* devine *-ves*.'],
  ['*one person, a lot of …*', ['people', 'persons', 'a lot of people'], 'De obicei se folosește alt cuvânt.'], ['*one city, two …* (regulat, dar atenție la scriere)', ['cities', 'two cities'], 'Consoană + *y* devine *-ies*.'],
]);
quest();
