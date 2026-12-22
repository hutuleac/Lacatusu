import { $, lesson, box, lay, layers, mountCards, mountOrder, mountSort, mountWrite, tx } from './kit.js';
const quest = lesson('look-phrasal');
const C = ['#ffd23f', '#4ade80', '#c084fc', '#ff6b5e'];
layers('hero', `<path d="M130 166q70-62 140 0q-70 62-140 0z" fill="#e8edf7"/><circle cx="200" cy="166" r="26" fill="#5ad1ff"/><circle cx="200" cy="166" r="11" fill="#0b1020"/>` + [['for', 'a căuta', 90, 86], ['after', 'a avea grijă', 310, 86], ['up', 'a căuta în dicționar', 90, 240], ['forward to', 'a aștepta cu drag', 310, 240]].map(([p, r, x, y], i) => lay(i, box(x, y, 150, p, C[i], 40, 20) + tx(x, y + 42, r, C[i], 15))).join(''),
  [['look for', C[0]], ['look after', C[1]], ['look up', C[2]], ['look forward to', C[3]]],
  [['look for', "I'm looking for my keys: caut cheile."], ['look after', 'She looks after her brother: are grijă de el.'], ['look up', 'Look up the word: caută cuvântul în dicționar.'], ['look forward to', "I'm looking forward to the trip: abia aștept excursia."]]);
mountCards($('#carti'), [
  ['look at', 'a se uita la', '*Look at the board!*'], ['look for', 'a căuta', '*I\'m looking for my pen.*'], ['look after', 'a avea grijă de', '*look after a baby*'], ['look up', 'a căuta (un cuvânt, o informație)', '*Look it up!*'], ['look out', 'a fi atent', '*Look out! A car!*'], ['look forward to', 'a aștepta cu nerăbdare', '+ -ing'], ['look like', 'a semăna cu', '*You look like your dad.*'],
], 7);
mountSort($('#sort'), {
  bins: [['for', 'for'], ['after', 'after'], ['up', 'up'], ['at', 'at']],
  items: [["Where's my ticket? I've looked … it everywhere!", 'for', 'look for = a căuta'], ['The police are looking … the thief.', 'for', 'look for = a căuta'], ['Can you look … my cat this weekend?', 'after', 'look after = a avea grijă'], ['A nurse looks … sick people.', 'after', 'look after = a avea grijă'], ['If you don\'t know a word, look it ….', 'up', 'look up = a căuta în dicționar'], ['Look … these photos! Aren\'t they funny?', 'at', 'look at = a se uita la'], ['Don\'t look … me like that!', 'at', 'look at = a se uita la']],
});
mountOrder($('#ordine'), [
  { ro: 'Abia aștept să te văd.', w: ["I'm", 'looking', 'forward', 'to', 'seeing', 'you'], x: ['see'], e: 'După *look forward to*: -ing.' },
  { ro: 'Cine are grijă de câinele tău?', w: ['Who', 'looks', 'after', 'your dog'], x: ['for'], e: '*look after* = a avea grijă de.' },
  { ro: 'Caut un hotel ieftin.', w: ["I'm", 'looking', 'for', 'a cheap hotel'], x: ['after'], e: '*look for* = a căuta.' },
]);
mountWrite($('#scrieQ'), [
  ['Completează cu un cuvânt: *Look …! There\'s a bike coming!*', ['out', 'Look out!'], 'Un avertisment: „Atenție!”'],
  ['*I\'m looking forward to … (go) on holiday.*', ['going', "I'm looking forward to going on holiday"], 'Aici *to* e prepoziție.'],
  ['Completează cu un cuvânt: *My aunt is looking … my little sister today.* („are grijă de”)', ['after', 'My aunt is looking after my little sister today'], 'Nu „caută”, ci „are grijă”.'],
]);
quest();
