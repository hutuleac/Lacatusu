import { $, lesson, heroRows, mountCards, mountLab, mountOrder, mountSort, mountWrite } from './kit.js';
const quest = lesson('about-to');
heroRows([
  ["I'm about to leave.", 'gata să plec', '#ffd23f', 'about to + verb', 'about to', 'Câteva clipe până atunci.'], ["I'm off to school!", 'plec la școală', '#4ade80', 'off to + loc', 'off to', 'Ce spui la ușă.'], ['on the point of leaving', 'pe punctul de a', '#5ad1ff', 'on the point of + -ing', 'on the point of', 'Mai formal.'],
]);
mountCards($('#carti'), [
  ['be about to', 'a fi gata să', '*I\'m about to eat.*'], ['be off to', 'a pleca la', '*She\'s off to Paris.*'], ['be on the point of', 'a fi pe punctul de a', '*on the point of crying*'], ['any minute now', 'din clipă în clipă', ''], ['just', 'chiar, tocmai', '*I\'m just about to…*'], ['I must be off.', 'Trebuie să plec.', ''], ['right away', 'imediat', ''],
], 7);
const P1 = [['I', "I'm", 'Eu'], ['Mara', "Mara's", 'Mara'], ['they', "they're", 'Ei']], cap1 = s => s[0].toUpperCase() + s.slice(1);
mountLab($('#lab'), [['Cine', ['*I*', '*Mara*', '*they*']], ['Expresia', ['about to', 'on the point of', 'off to']]], (p, e) => ({ t: `${cap1(P1[p][1])} ${['about to go home', 'on the point of going home', 'off to the station'][e]}.`, x: `${cap1(P1[p][1])} ${['about going home', 'on the point to go home', 'off at the station'][e]}.`, ro: [['Sunt gata să plec acasă.', 'Mara e gata să plece acasă.', 'Ei sunt gata să plece acasă.'], ['Sunt pe punctul de a pleca acasă.', 'Mara e pe punctul de a pleca acasă.', 'Ei sunt pe punctul de a pleca acasă.'], ['Plec la gară.', 'Mara pleacă la gară.', 'Ei pleacă la gară.']][e][p], e: ['*about to* + verb simplu', '*of* + -ing', '*off to* + loc'][e] }));
mountSort($('#sort'), {
  bins: [['v', 'verb simplu'], ['g', 'verb cu -ing'], ['l', 'un loc']],
  items: [["We're about to …", 'v', "We're about to eat."], ['Hurry! The bus is just about to …', 'v', 'just about to leave'], ["He's on the point of …", 'g', 'on the point of giving up'], ['I was on the point of …', 'g', 'on the point of calling you'], ["Bye! I'm off to …", 'l', "I'm off to the library."], ["They're off to … for a week.", 'l', "They're off to Greece."]],
});
mountOrder($('#ordine'), [
  { ro: 'Filmul e gata să înceapă.', w: ['The film', 'is', 'about', 'to', 'start'], x: ['starting'], e: '*about to* + verb simplu.' },
  { ro: 'Era pe punctul de a renunța.', w: ['She', 'was', 'on the point', 'of', 'giving up'], x: ['to'], e: 'După *of*: -ing.' },
  { ro: 'Pa! Plec la bibliotecă.', w: ['Bye', "I'm", 'off', 'to', 'the library'], x: ['at'], e: '*off to* + loc.' },
]);
mountWrite($('#scrieQ'), [
  ['Completează cu două cuvinte: *Look at those clouds. It\'s … … rain.*', ['about to', 'going to', "It's about to rain", "It's going to rain"], 'E gata să plouă.'],
  ['*He was on the point of … (leave) when I arrived.*', ['leaving', 'He was on the point of leaving when I arrived'], 'După *of*: -ing.'],
  ['Completează cu un cuvânt: *See you later, I\'m … to school!*', ['off', "I'm off to school!", 'going'], 'Trei litere, doi *f*.'],
]);
quest();
