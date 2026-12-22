import { $, lesson, heroRows, mountCards, mountEvidence, mountOrder, mountSort, mountWrite } from './kit.js';
const quest = lesson('life-in-the-future');
heroRows([
  ['wireless phones', 'da', '#4ade80', 'S-a adeverit', 'Telefoane', 'Wireless telephones will connect the whole world.'], ['colour photos', 'da', '#4ade80', 'S-a adeverit', 'Poze', 'Trimise de la orice distanță.'], ['no C, X or Q', 'nu', '#ff6b5e', 'Nu s-a adeverit', 'Alfabet', 'Literele sunt tot aici: car, box, queen.'],
]);
mountCards($('#carti'), [
  ['a prediction', 'o predicție', 'Verbul: *to predict*.'], ['wireless', 'fără fir', '*-less* = fără'], ['an expert', 'un expert', ''], ['to publish', 'a publica', ''], ['a distance', 'o distanță', ''], ['to connect', 'a lega, a conecta', ''], ['to disappear', 'a dispărea', 'Un *s*, doi *p*.'], ['the alphabet', 'alfabetul', '*ph* = /f/'], ['to imagine', 'a-și imagina', ''], ['completely', 'complet', ''],
]);
mountEvidence($('#text'), $('#dovezi'), [
  ['What did Watkins ask the experts?', 1, 'Cum va fi viața peste o sută de ani.'], ['Which prediction is about photographs?', 3, 'Poze color trimise de la orice distanță.'], ['What did he say about telephones?', 4, 'Fără fir, în toată lumea.'],
  ['Which letters did he want to lose?', 6, 'C, X și Q.'], ['Why do we often guess wrong?', 9, 'Ne imaginăm doar ce cunoaștem deja, mai mare sau mai repede.'],
]);
mountSort($('#sort'), {
  bins: [['d', 'S-a adeverit'], ['n', 'Nu s-a adeverit']],
  items: [['People will send colour photos from any distance.', 'd', 'Le trimiți zilnic.'], ['You will phone China without a wire.', 'd', 'Telefoanele mobile.'], ['Someone on a ship will talk to someone at home.', 'd', 'Prin satelit.'], ['There will be no C, X or Q in the alphabet.', 'n', 'Sunt tot acolo.'], ['English words will lose the letter Q.', 'n', 'queen, quick, question…']],
});
mountOrder($('#ordine'), [
  { ro: 'Oamenii vor putea trăi pe Marte.', w: ['People', 'will', 'be able', 'to live', 'on Mars'], x: ['can'], e: 'După *will*: *be able to*.' },
  { ro: 'Cum va fi viața peste o sută de ani?', w: ['What', 'will', 'life', 'be like', 'in a hundred years'], x: ['how'], e: '*What … like?* și *in* + durata.' },
]);
mountWrite($('#scrieQ'), [
  ['Completează cu trei cuvinte: *In 2100, robots will … … … cook.* („vor putea să”)', ['be able to', 'In 2100, robots will be able to cook'], 'Nu *will can*.'],
  ['Completează cu un cuvânt: *He wrote it more than a hundred years ….*', ['ago', 'He wrote it more than a hundred years ago'], '„Acum…”'],
  ['Substantivul de la *predict*.', ['prediction', 'a prediction'], 'Se termină în *-ion*.'],
]);
quest();
