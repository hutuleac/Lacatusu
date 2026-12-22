import { $, lesson, lay, layers, ln, mountCards, mountEvidence, mountOrder, mountSort, mountWrite, tx } from './kit.js';
const quest = lesson('non-stop-traveller');
const Y = '#ffd23f', B = '#5ad1ff', V = '#4ade80';
const boat = (x, y, c) => `<path d="M${x - 24} ${y}h48l-9 15h-30z" fill="${c}"/><path d="M${x} ${y - 4}v-42l24 36z" fill="#e8edf7"/><path d="M${x - 4} ${y - 4}v-32l-17 28z" fill="#a9b4c9"/>`;
const arc = 'M60 220C110 90 290 90 340 220';
layers('hero', ln([20, 236], [380, 236], '#2a3557', 6) + `<path d="${arc}" fill="none" stroke="#2a3557" stroke-width="5" stroke-dasharray="3 12" stroke-linecap="round"/>` +
  lay(0, boat(60, 214, Y) + tx(66, 268, 'age 14', Y, 19), 1) + lay(1, `<path d="${arc}" fill="none" stroke="${B}" stroke-width="6" stroke-dasharray="3 12" stroke-linecap="round"/>` + boat(200, 118, B), 2) +
  lay(2, tx(200, 190, '518 days', '#e8edf7', 28)) + lay(3, boat(340, 214, V) + tx(334, 268, 'age 16', V, 19)),
  [['Plecarea, august 2010', Y], ['Singură pe ocean', B], ['518 zile'], ['Sosirea', V]],
  [['The start', 'Laura pornește la 14 ani.'], ['Alone', 'Barca ei, Guppy, are 12 metri.'], ['The time', 'Drumul durează 518 zile.'], ['The finish', 'Ajunge la 16 ani: at the age of sixteen.']]);
mountCards($('#carti'), [
  ['to sail', 'a naviga cu pânze', '*a sailing boat*'], ['a trip', 'o excursie, o călătorie', 'Dus și întors.'], ['a journey', 'un drum, o călătorie', 'Drumul dintr-un loc în altul.'], ['alone', 'singur', 'Fără alții. *Lonely* = însingurat.'], ['around the world', 'în jurul lumii', 'Fără *of*.'],
  ['a decision', 'o hotărâre', '*make a decision*'], ['to be born', 'a se naște', '*I was born in 2013.*'], ['a tent', 'un cort', '*sleep in a tent*'], ['to get lost', 'a se rătăci', '*We got lost.*'], ['worried', 'îngrijorat', '*worried about you*'],
]);
mountEvidence($('#text'), $('#dovezi'), [
  ['Where was Laura born?', 1, 'În Noua Zeelandă, în timpul călătoriei părinților.'], ['What was her plan?', 3, 'Să navigheze singură în jurul lumii.'], ['Who tried to stop her?', 4, 'Un tribunal din Țările de Jos.'],
  ['How big was her boat?', 7, 'Doar 12 metri.'], ['How long did the trip take?', 8, '*518 days.*'],
]);
mountSort($('#sort'), {
  bins: [['t', 'True'], ['f', 'False'], ['d', "Doesn't say"]],
  items: [['Laura got a boat when she turned six.', 't', 'for her sixth birthday'], ['She was fourteen when she left.', 't', 'when she was fourteen'], ['The court said yes immediately.', 'f', 'La început a spus nu.'], ['Her father sailed with her in 2010.', 'f', 'Planul era să navigheze singură: *alone*.'], ['She was afraid of storms.', 'd', 'Textul nu spune de ce se temea.'], ['She took a cat with her.', 'd', 'Textul nu vorbește despre animale.']],
});
mountOrder($('#ordine'), [
  { ro: 'Voia să navigheze singură în jurul lumii.', w: ['She', 'wanted', 'to sail', 'around', 'the world', 'alone'], ok: ['she wanted to sail alone around the world'], x: ['of'], e: '*around the world*, fără *of*.' },
  { ro: 'Te-ai rătăcit vreodată?', w: ['Have', 'you', 'ever', 'got', 'lost'], x: ['did'], e: '*Have you ever* + participiu.' },
]);
mountWrite($('#scrieQ'), [
  ['Completează cu un cuvânt: *She was … in New Zealand.* („s-a născut”)', ['born', 'She was born in New Zealand'], '*be born* = a se naște.'],
  ['Completează cu un cuvânt: *He finished school at the … of eighteen.*', ['age', 'He finished school at the age of eighteen'], '„La vârsta de…”'],
]);
quest();
