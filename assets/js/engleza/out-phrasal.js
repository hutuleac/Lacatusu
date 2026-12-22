import { $, lesson, heroRows, mountCards, mountOrder, mountSort, mountWrite } from './kit.js';
const quest = lesson('out-phrasal');
heroRows([
  ['find out', 'a afla', '#ffd23f', 'O informație iese la iveală', 'find out', 'I found out the truth: am aflat adevărul.'], ['run out of', 'a rămâne fără', '#ff6b5e', 'S-a terminat', 'run out of', "We've run out of milk: nu mai avem lapte."],
  ['work out', 'a rezolva', '#5ad1ff', 'Ajungi la răspuns', 'work out', "I can't work it out: nu reușesc să-mi dau seama."], ['come out', 'a apărea', '#4ade80', 'O carte, un album', 'come out', 'Her album came out in May: albumul a apărut în mai.'],
]);
mountCards($('#carti'), [
  ['find out', 'a afla', '*find, found, found*'], ['run out of', 'a rămâne fără', '*run, ran, run*'], ['work out', 'a rezolva, a-și da seama', 'Și „a face exerciții la sală”.'], ['come out', 'a apărea (film, carte)', '*When does it come out?*'], ['hand out', 'a împărți (foi)', '*Hand out the books, please.*'], ['eat out', 'a mânca în oraș', '*We eat out on Sundays.*'], ['sell out', 'a se vinde complet', '*The tickets sold out.*'],
], 7);
mountSort($('#sort'), {
  bins: [['f', 'find out'], ['r', 'run out of'], ['w', 'work out'], ['c', 'come out']],
  items: [['How did you … about the party?', 'f', 'find out = a afla'], ["Let's … where he lives.", 'f', 'find out = a afla'], ["I'm sorry, we've … bread.", 'r', 'run out of = a rămâne fără'], ["Hurry! We're going to … time.", 'r', 'run out of time = a nu mai avea timp'], ["I can't … the answer to number 5.", 'w', 'work out = a rezolva'], ['The new film will … in June.', 'c', 'come out = a apărea']],
});
mountOrder($('#ordine'), [
  { ro: 'Am rămas fără hârtie.', w: ["We've", 'run', 'out', 'of', 'paper'], x: ['ran'], e: '*run out of*, la present perfect.' },
  { ro: 'Vreau să aflu adevărul.', w: ['I', 'want', 'to', 'find', 'out', 'the truth'], x: ['look'], e: '*find out* = a afla.' },
  { ro: 'E greu, dar o să-i dăm de capăt. (o rezolvăm)', w: ["It's difficult", 'but', "we'll", 'work', 'it', 'out'], x: ['them'], e: 'Pronumele stă la mijloc: *work it out*.' },
]);
mountWrite($('#scrieQ'), [
  ['Completează cu un cuvânt: *We\'ve run out … eggs.*', ['of', "We've run out of eggs"], 'După *run out* mai e nevoie de un cuvânt mic.'],
  ['Pune verbul *come* la past simple: *Their first album … out in 2023.*', ['came', 'Their first album came out in 2023'], 'Verb neregulat.'],
  ['Completează cu un cuvânt: *I … out her birthday is in June.* („am aflat”)', ['found', 'I found out her birthday is in June'], 'Past simple al lui *find*.'],
]);
quest();
