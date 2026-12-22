import { $, lesson, heroRows, mountCards, mountOrder, mountSort, mountWrite } from './kit.js';
const quest = lesson('do-expressions');
heroRows([
  ['do', 'your best', '#5ad1ff', 'activitate, efort', 'do your best', 'Fă tot ce poți.'], ['do', 'exercise', '#5ad1ff', 'mișcare', 'do exercise', 'La fel: do sport, do yoga.'],
  ['make', 'a mistake', '#ffd23f', 'apare ceva nou', 'make a mistake', 'Greșeala nu exista înainte.'], ['make', 'a decision', '#ffd23f', 'apare o hotărâre', 'make a decision', 'La fel: make a plan, make a cake.'],
]);
mountCards($('#carti'), [
  ['do your best', 'a face tot posibilul', '*I did my best.*'], ['do exercise', 'a face mișcare', 'Și *take exercise*.'], ['do well', 'a se descurca bine', '*She did well in the test.*'], ['do badly', 'a se descurca prost', ''], ['do someone a favour', 'a face cuiva un serviciu', '*Can you do me a favour?*'], ['do your hair', 'a se coafa', ''], ['do harm', 'a face rău, a dăuna', '*It does more harm than good.*'], ['do without', 'a se descurca fără', "*I can't do without sleep.*"],
]);
mountSort($('#sort'), {
  bins: [['d', 'do'], ['m', 'make']],
  items: [['your best', 'd', 'do your best'], ['exercise', 'd', 'do exercise'], ['someone a favour', 'd', 'do someone a favour'], ['well in a test', 'd', 'do well in a test'], ['a mistake', 'm', 'make a mistake'], ['a decision', 'm', 'make a decision'], ['a noise', 'm', 'make a noise'], ['friends', 'm', 'make friends'], ['an appointment', 'm', 'make an appointment']],
});
mountOrder($('#ordine'), [
  { ro: 'Poți să-mi faci un serviciu?', w: ['Can', 'you', 'do', 'me', 'a favour'], x: ['make'], e: '*do someone a favour*' },
  { ro: 'Dacă dai tot ce poți, o să te descurci bine.', w: ['If', 'you', 'do', 'your best', "you'll", 'do', 'well'], ok: ["you'll do well if you do your best"], x: ['make'], e: 'Două expresii cu *do*.' },
  { ro: 'Toți facem greșeli.', w: ['We', 'all', 'make', 'mistakes'], x: ['do'], e: '*make a mistake*' },
]);
mountWrite($('#scrieQ'), [
  ['*do* sau *make*, la past simple: *She … friends on her first day.*', ['made', 'She made friends on her first day'], '*make friends*'],
  ['*do* sau *make*, la past simple: *I … badly in the race.*', ['did', 'I did badly in the race'], '*do well, do badly*'],
  ['Completează cu un cuvânt: *You don\'t have to win. Just do your ….*', ['best', 'Just do your best'], '„Tot ce poți”.'],
]);
quest();
