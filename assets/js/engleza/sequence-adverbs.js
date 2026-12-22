import { $, lesson, box, lay, layers, mountCards, mountSeq, mountSort, mountWrite } from './kit.js';
const quest = lesson('sequence-adverbs');
const C = ['#5ad1ff', '#ffd23f', '#c084fc', '#ff6b5e', '#4ade80'];
layers('hero', ['At first', 'Then', 'After that', 'Suddenly', 'Finally'].map((t, i) => lay(i, box(84 + i * 58, 254 - i * 44, 128, t, C[i], 38, 18))).join(''),
  [['La început', C[0]], ['Apoi', C[1]], ['După aceea', C[2]], ['Deodată', C[3]], ['În cele din urmă', C[4]]],
  [['At first', 'At first the match was slow: la început.'], ['Then', 'Then it started to rain: apoi. Fără virgulă, de obicei.'], ['After that', 'After that, nobody could run: după aceea.'], ['Suddenly', 'Suddenly, Ana got the ball: deodată.'], ['Finally', 'Finally, she scored: în cele din urmă.']]);
mountCards($('#carti'), [
  ['At first', 'La început', 'Apoi se schimbă ceva.'], ['Then', 'Apoi', 'Cel mai folosit.'], ['After that', 'După aceea', 'Nu doar *After*.'], ['Suddenly', 'Deodată', 'O surpriză.'], ['Finally', 'În cele din urmă', 'Ultimul pas.'], ['Meanwhile', 'Între timp', 'Altceva, în același timp.'], ['In the end', 'Până la urmă', 'Rezultatul.'],
], 7);
mountSeq($('#ordine'), [['At first, I didn\'t want to climb the wall.', 'Caută *At first*.'], ['Then my coach showed me where to put my feet.', 'Urmează *Then*.'], ['After that, I started to climb slowly.', '*After that* vine după sfatul antrenorului.'], ['Suddenly, my foot slipped, and I nearly fell!', 'Acum vine surpriza: *Suddenly*.'], ['Finally, I touched the top and everybody clapped.', 'La sfârșit: *Finally*.']], '', 'Povestea curge.');
mountSort($('#sort'), {
  bins: [['i', 'Începutul'], ['m', 'Mijlocul'], ['s', 'Sfârșitul']],
  items: [['At first, we were very nervous.', 'i', 'At first = la început.'], ['First, we warmed up.', 'i', 'First = primul pas.'], ['After that, we ran two laps.', 'm', 'După un pas anterior.'], ['Then the coach called my name.', 'm', 'Apoi.'], ['Meanwhile, the others were stretching.', 'm', 'Între timp.'], ['Finally, we got our medals.', 's', 'În cele din urmă.'], ['In the end, we finished third.', 's', 'Rezultatul.']],
});
mountWrite($('#scrieQ'), [
  ['„Deodată”: *…, the lights went out.*', ['Suddenly', 'Suddenly, the lights went out'], 'De la *sudden* (brusc), cu *-ly*.'],
  ['Completează cu două cuvinte: *At … I hated running, but now I love it.*', ['first', 'At first', 'At first I hated running, but now I love it'], '„La început”.'],
  ['Completează cu un cuvânt: *We had lunch. After …, we went to the pool.*', ['that', 'lunch', 'After that, we went to the pool'], '„După aceea”.'],
]);
quest();
