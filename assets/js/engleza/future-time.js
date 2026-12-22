import { $, lesson, box, lay, layers, ln, mountCards, mountOrder, mountSeq, mountSort, mountWrite } from './kit.js';
const quest = lesson('future-time');
const C = ['#5ad1ff', '#4ade80', '#ffd23f', '#c084fc', '#ff6b5e'];
layers('hero', ln([44, 66], [44, 282], '#2a3557', 6) + [['tonight', 'diseară'], ['tomorrow', 'mâine'], ['the day after tomorrow', 'poimâine'], ['next week', 'săptămâna viitoare'], ['in a month', 'peste o lună']].map(([t, r], i) => lay(i, `<circle cx="44" cy="${82 + i * 46}" r="10" fill="${C[i]}"/>` + box(212, 82 + i * 46, 280, t, C[i], 38, 19))).join(''),
  [['diseară', C[0]], ['mâine', C[1]], ['poimâine', C[2]], ['săptămâna viitoare', C[3]], ['peste o lună', C[4]]], [['tonight', 'Fără prepoziție.'], ['tomorrow', 'tomorrow morning = mâine dimineață'], ['the day after tomorrow', 'Ziua de după mâine.'], ['next week', 'Fără in și fără the.'], ['in a month', 'in + durata: peste.']]);
mountCards($('#carti'), [
  ['tonight', 'diseară, la noapte', ''], ['tomorrow morning', 'mâine dimineață', ''], ['the day after tomorrow', 'poimâine', ''], ['next Friday', 'vinerea viitoare', 'Fără *on*.'], ['in two weeks', 'peste două săptămâni', ''], ['soon', 'curând', ''], ['later', 'mai târziu', '*See you later!*'], ['by Monday', 'cel târziu luni', ''], ['at the weekend', 'în weekend', 'În SUA: *on the weekend*.'], ['one day', 'într-o zi', 'Cândva, în viitor.'],
], 10);
mountSeq($('#ordine2'), ['tonight', 'tomorrow afternoon', 'the day after tomorrow', 'in four days', 'next week, on Wednesday', 'in a month'], 'Numără zilele: azi e luni.', 'Axa timpului e completă.');
mountSort($('#sort'), {
  bins: [['i', 'in'], ['o', 'on'], ['a', 'at'], ['z', '–']],
  items: [['… ten minutes', 'i', 'in ten minutes = peste zece minute'], ['… 2030', 'i', 'in + an'], ['… Tuesday', 'o', 'on + zi'], ['… 5 May', 'o', 'on + dată'], ['… half past six', 'a', 'at + oră'], ['… midnight', 'a', 'at midnight'], ['… next month', 'z', 'next month: fără prepoziție'], ['… tomorrow', 'z', 'tomorrow: fără prepoziție']],
});
mountOrder($('#ordine'), [
  { ro: 'Mă întorc peste zece minute.', w: ["I'll", 'be', 'back', 'in', 'ten minutes'], x: ['after'], e: '*in* + durata, de acum.' },
  { ro: 'Trebuie să termini până vineri. (cel târziu)', w: ['You', 'have to', 'finish', 'by', 'Friday'], x: ['until'], e: 'Un termen: *by*.' },
  { ro: 'Plecăm poimâine.', w: ["We're", 'leaving', 'the day', 'after', 'tomorrow'], x: ['next'], e: 'Poimâine: patru cuvinte.' },
]);
mountWrite($('#scrieQ'), [
  ['Completează cu un cuvânt: *The film starts … five minutes. Hurry!*', ['in', 'The film starts in five minutes'], '„Peste cinci minute”.'],
  ['Scrie într-un cuvânt, în engleză: „diseară”.', ['tonight'], '*to* + *night*.'],
  ['*by* sau *until*? *I\'ll wait here … you come back.*', ['until', "I'll wait here until you come back"], 'Tot timpul, până atunci.'],
]);
quest();
