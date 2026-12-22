import { $, lesson, layers, lay, box, mountSort, mountWrite, mountOrder } from './kit.js';
const quest = lesson('the-ways-we-learn', 10, ['for-since', 'tinkering-school', 'school-subjects', 'asking-permission', 'brain-change', 'verbs-thinking', 'articles', 'irregular-plurals', 'subject-verb', 'day-in-the-life', 'school-email']);
const C = ['#ffd23f', '#5ad1ff', '#4ade80', '#c084fc'];
const R = [['for a year', 'since May'], ['a dog', 'the dog'], ['one mouse', 'two mice'], ['carrots taste', 'sugar tastes']];

layers('hero', R.map(([a, b], i) => lay(i, box(112, 86 + i * 52, 160, a, C[i], 40, 17) + box(290, 86 + i * 52, 160, b, C[i], 40, 17))).join(''),
  [['Durată sau început?', C[0]], ['Unul oarecare sau știm care?', C[1]], ['Pluralul neregulat', C[2]], ['Unde stă s?', C[3]]],
  [['for / since', 'for + cât a durat, since + când a început.'], ['a / the', 'a la prima întâlnire, the când știm care.'], ['Plural', 'mice, children, knives, sheep.'], ['Acord', 'La he, she, it, verbul primește -s.']]);

mountSort($('#sort'), {
  bins: [['c', 'Corect'], ['g', 'Greșit']],
  items: [["She has been here since Monday.", 'c', 'Luni e începutul.'], ['I have an idea.', 'c', 'idea începe cu o vocală.'], ['The news is good.', 'c', 'news e la singular.'], ['Could I sit here?', 'c', 'could + verb simplu.'], ['We live here for ten years.', 'g', 'Corect: We have lived here for ten years.'], ['I need some informations.', 'g', 'Corect: some information, fără -s.'], ['Three sheeps are here.', 'g', 'Corect: three sheep.'], ['I am good in Maths.', 'g', 'Corect: good at Maths.']],
});
mountWrite($('#scrieQ'), [
  ['Corectează cuvântul greșit: *The childs are happy.* Scrie doar cuvântul corect.', ['children', 'The children are happy'], 'Pluralul lui *child*.'],
  ['Corectează cuvântul greșit: *He have a new bike.* (la prezent) Scrie doar cuvântul corect.', ['has', 'He has a new bike'], '*He* cere forma cu -s.'],
  ['Corectează cuvântul greșit: *Can I lend your ruler?* (vrei să iei rigla) Scrie doar cuvântul corect.', ['borrow', 'Can I borrow your ruler?'], 'Iei cu împrumut.'],
]);
mountOrder($('#ordine'), [
  { ro: 'Studiez chimia din septembrie.', w: ['I', 'have studied', 'Chemistry', 'since', 'September'], ok: ['since September I have studied Chemistry'], x: ['for'], e: 'Septembrie e începutul.' },
  { ro: 'Mă întreb dacă îi plac șoarecii.', w: ['I', 'wonder', 'if', 'she', 'likes', 'mice'], x: ['mouses'], e: '*She likes*, iar pluralul lui *mouse* e *mice*.' },
  { ro: 'Pot să împrumut un creion, te rog?', w: ['Can', 'I', 'borrow', 'a', 'pencil', 'please'], ok: ['Can I please borrow a pencil', 'please can I borrow a pencil'], x: ['lend'], e: 'Iei cu împrumut: *borrow*.' },
]);
quest();
