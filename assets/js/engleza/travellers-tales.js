import { $, lesson, heroRows, mountOrder, mountSort, mountWrite } from './kit.js';
const quest = lesson('travellers-tales', 10, ['non-stop-traveller', 'present-perfect', 'ever-never', 'perfect-or-past', 'transport', 'look-phrasal', 'suggestions', 'journeys-to-school', 'personal-profile']);
heroRows([
  ["I've been there.", 'nu spun când', '#5ad1ff', 'present perfect', 'Perfect', 'have / has + participiul.'], ['I went in May.', 'spun când', '#ffd23f', 'past simple', 'Past', 'yesterday, last week, in 2024.'],
  ['by bus', 'on foot', '#4ade80', 'by + vehicul', 'Transport', 'get on a bus, get in a car.'], ["Let's go!", 'How about going?', '#c084fc', 'verb simplu sau -ing', 'Propuneri', 'Doar How about și What about cer -ing.'],
]);
mountSort($('#sort'), {
  bins: [['c', 'Corect'], ['g', 'Greșit']],
  items: [["She's never seen a whale.", 'c', 'has never + participiu'], ['I met him last year.', 'c', 'last year: past simple'], ['How about taking a taxi?', 'c', 'How about + -ing'], ["I'm looking for my bag.", 'c', 'look for = a căuta'], ['Have you ever saw a bear?', 'g', 'Corect: Have you ever seen a bear?'], ['I have been there yesterday.', 'g', 'Corect: I was there yesterday.'], ['We lost the bus.', 'g', 'Corect: We missed the bus.'], ["Let's to go home.", 'g', "Corect: Let's go home."]],
});
mountWrite($('#scrieQ'), [
  ['Corectează cuvântul greșit: *He have never flown.* Scrie doar cuvântul corect.', ['has', 'He has never flown'], '*He* cere cealaltă formă.'],
  ['Corectează cuvântul greșit: *I go to school with bus.* Scrie doar cuvântul corect.', ['by', 'I go to school by bus'], 'Vehicul fără articol.'],
  ['*I\'m looking forward to … (meet) you.*', ['meeting', "I'm looking forward to meeting you"], 'După *look forward to*: -ing.'],
]);
mountOrder($('#ordine'), [
  { ro: 'Ai mâncat vreodată pește crud?', w: ['Have', 'you', 'ever', 'eaten', 'raw fish'], x: ['ate'], e: '*ever* + participiul *eaten*.' },
  { ro: 'Am vizitat Londra acum doi ani.', w: ['I', 'visited', 'London', 'two years ago'], ok: ['two years ago I visited London'], x: ["I've"], e: '*ago* cere *past simple*.' },
  { ro: 'Cine are grijă de pisică?', w: ['Who', 'is looking', 'after', 'the cat'], x: ['for'], e: '*look after* = a avea grijă de.' },
]);
quest();
