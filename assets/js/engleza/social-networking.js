import { $, lesson, layers, lay, box, mountSort, mountWrite, mountOrder } from './kit.js';
const quest = lesson('social-networking', 10, ['online-behaviour', 'indefinite-pronouns', 'it-terms', 'all-some-none-of-them', 'messages', 'prepositional-verbs', 'phrasal-verbs', 'phrases-for-fluency', 'offering-encouragement', 'communication-history', 'web-page-advice']);
const C = ['#ffd23f', '#5ad1ff', '#4ade80', '#c084fc'];
const R = [['someone', 'not … anyone'], ['none of them', 'not … any'], ['listen to it', 'wait for it'], ['turn it off', 'give it back']];

layers('hero', R.map(([a, b], i) => lay(i, box(108, 86 + i * 52, 168, a, C[i], 40, 17) + box(292, 86 + i * 52, 168, b, C[i], 40, 17))).join(''),
  [['Cineva sau nimeni?', C[0]], ['Cât din grup?', C[1]], ['Prepoziția, apoi obiectul', C[2]], ['Pronumele la mijloc', C[3]]],
  [['Pronume', 'Afirmativ: someone. Cu verbul negativ: anyone.'], ['of them', 'all, some, none. Cu verbul negativ: any of them.'], ['Prepoziție', 'Obiectul stă după prepoziție: listen to it.'], ['Verb frazal', 'Pronumele stă la mijloc: turn it off.']]);

mountSort($('#sort'), {
  bins: [['c', 'Corect'], ['g', 'Greșit']],
  items: [['Everyone is online.', 'c', 'everyone + verb la singular.'], ["I haven't read any of them.", 'c', 'Verb negativ + any.'], ['Please turn it off.', 'c', 'Pronumele la mijloc.'], ["She's just arrived.", 'c', 'just înaintea participiului.'], ["I don't know nobody here.", 'g', "Corect: I don't know anybody here."], ['Listen me, please!', 'g', 'Corect: Listen to me, please!'], ['Throw away it.', 'g', 'Corect: Throw it away.'], ['You should to try.', 'g', 'Corect: You should try.']],
});
mountWrite($('#scrieQ'), [
  ['Corectează cuvântul greșit: *Everybody have a phone.* Scrie doar cuvântul corect.', ['has', 'Everybody has a phone'], '*Everybody* cere verbul la singular.'],
  ['Corectează cuvântul greșit: *It depends of the weather.* Scrie doar cuvântul corect.', ['on', 'It depends on the weather'], 'Prepoziția lui *depend* nu e ca în română.'],
  ['Corectează cuvântul greșit: *I didn\'t like none of them.* Scrie doar cuvântul corect.', ['any', "I didn't like any of them"], 'O singură negație în propoziție.'],
]);
mountOrder($('#ordine'), [
  { ro: 'Cineva te așteaptă.', w: ['Someone', 'is', 'waiting', 'for', 'you'], x: ['are'], e: '*Someone is*, apoi *wait for*.' },
  { ro: 'Tocmai le-am dat înapoi.', w: ['I', 'have', 'just', 'given', 'them', 'back'], x: ['gave'], e: '*have just* + participiu, iar *them* stă la mijloc.' },
  { ro: 'Niciunul dintre ei nu ascultă muzică.', w: ['None', 'of them', 'listen', 'to', 'music'], x: ["don't"], e: '*None* e deja negativ, iar *listen* cere *to*.' },
]);
quest();
