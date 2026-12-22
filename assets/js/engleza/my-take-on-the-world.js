import { $, lesson, box, lay, layers, mountCards, mountEvidence, mountOrder, mountSort, mountWrite, tx } from './kit.js';
const quest = lesson('my-take-on-the-world');
const V = '#4ade80', A = '#a9b4c9', Y = '#ffd23f';
layers('hero', lay(0, tx(200, 150, "I'm worried…", Y, 30)) + lay(1, box(104, 206, 176, 'I can change it', V, 44, 18)) + lay(2, box(296, 206, 176, "I can't change it", A, 44, 18)) + lay(3, tx(104, 256, 'one small thing', V, 17) + tx(296, 256, 'let it go', A, 17)),
  [['O grijă', Y], ['Pot schimba', V], ['Nu pot schimba', A], ['Un pas mic pe zi', V]], [['A worry', 'worry about = a-ți face griji pentru'], ['I can change it', 'Testul: pot învăța, pot cere ajutor.'], ["I can't change it", 'Vremea: nu depinde de mine.'], ['One small thing', 'Din lista din stânga faci câte un lucru.']]);
mountCards($('#carti'), [
  ['to worry about', 'a-ți face griji pentru', '*worry, worried*'], ['a worry', 'o grijă', 'Plural: *worries*.'], ['to change', 'a schimba', ''], ['to decide', 'a hotărî', 'Substantivul: *a decision*.'], ['on the left', 'în stânga', 'Opusul: *on the right*.'],
  ['a list', 'o listă', ''], ['to ask for help', 'a cere ajutor', '*ask for*, nu doar *ask*'], ['to sleep', 'a dormi', '*sleep, slept, slept*'], ['funny', 'ciudat, amuzant', '*The funny thing is…*'], ['still', 'încă', '*I still worry.*'],
]);
mountEvidence($('#text'), $('#dovezi'), [
  ['What was Leo\'s problem last month?', 0, 'Nu putea să doarmă.'], ['Who had the idea?', 2, 'Bunica lui.'], ['Which list did the weather go on?', 4, 'În dreapta: nu o poate schimba.'],
  ['Why is the maths test on the left?', 6, 'Poate învăța și poate cere ajutor.'], ['Did the lists help?', 8, 'Da: a început să doarmă mai bine.'],
]);
mountSort($('#sort'), {
  bins: [['p', 'I can change it'], ['n', "I can't change it"]],
  items: [['How much I study for the test', 'p', 'Depinde de tine.'], ['When I go to bed', 'p', 'Poți stabili o oră.'], ['How I speak to my brother', 'p', 'Tu alegi cuvintele.'], ['The weather on Saturday', 'n', 'Nu depinde de nimeni.'], ['Something I said last year', 'n', 'Trecutul nu se schimbă. Dar poți cere scuze azi!'], ['How tall I am', 'n', 'Crești în ritmul tău.']],
});
mountOrder($('#ordine'), [
  { ro: 'Nu-ți face griji pentru test.', w: ["Don't", 'worry', 'about', 'the test'], x: ['for'], e: '*worry about*' },
  { ro: 'Poți cere oricând ajutor.', w: ['You', 'can', 'always', 'ask', 'for', 'help'], ok: ['you can ask for help always'], x: ['to'], e: '*ask for* + ce vrei.' },
]);
mountWrite($('#scrieQ'), [['Completează cu un cuvânt: *What are you worried …?*', ['about', 'What are you worried about?'], 'Prepoziția rămâne la sfârșit.'], ['Pluralul lui *worry*: *I\'ve got two …*', ['worries', "I've got two worries"], '*y* devine *ies*.'], ['Pune verbul *sleep* la past simple: *I … well last night.*', ['slept', 'I slept well last night'], 'Verb neregulat.']]);
quest();
