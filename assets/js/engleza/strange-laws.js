import { $, lesson, heroRows, mountCards, mountEvidence, mountOrder, mountSort, mountWrite } from './kit.js';
const quest = lesson('strange-laws');
heroRows([
  ['Singapore', 'no chewing gum', '#ffd23f', 'Adevărat, din 1992', 'Singapore', 'Magazinele nu pot vinde gumă obișnuită.'], ['Switzerland', 'two guinea pigs', '#4ade80', 'Adevărat', 'Elveția', 'Un cobai singur suferă.'], ['Denmark', 'a list of names', '#5ad1ff', 'Adevărat', 'Danemarca', 'Vreo 33 000 de nume aprobate în 2016.'], ['UK Parliament', 'no dying?', '#ff6b5e', 'Mit!', 'Mit', 'Nu există o astfel de lege.'],
]);
mountCards($('#carti'), [
  ['a law', 'o lege', '/lɔː/'], ['against the law', 'ilegal', 'Mereu cu *the*.'], ['chewing gum', 'gumă de mestecat', 'Nenumărabil.'], ['a guinea pig', 'un cobai', '/ˈɡɪni/'], ['lonely', 'singur și trist', 'Doar *singur*: *alone*.'], ['official', 'oficial', 'Doi *f*.'], ['salmon', 'somon', '*l* nu se aude!'], ['suspicious', 'suspect', ''], ['stolen', 'furat', '*steal, stole, stolen*'], ['a myth', 'un mit', ''],
]);
mountEvidence($('#text'), $('#dovezi'), [
  ['When did the gum rule start?', 1, 'În 1992.'], ['Where can you buy special gum in Singapore?', 2, 'De la medic sau de la farmacist.'], ['Why do the Swiss protect guinea pigs like this?', 4, 'Au nevoie de prieteni.'],
  ['How long was the Danish list in 2016?', 6, 'Vreo 33 000 de nume.'], ['What does the salmon law want to stop?', 8, 'Vânzarea de pește furat.'], ['Is the Parliament law real?', 10, 'Nu, e un mit.'],
]);
mountSort($('#sort'), {
  bins: [['a', 'Adevărat'], ['m', 'Mit sau inventat']],
  items: [["Shops in Singapore can't sell normal chewing gum.", 'a', 'Din 1992.'], ["You can't keep one lonely guinea pig in Switzerland.", 'a', 'Pentru binele animalului.'], ['Denmark has an official list of first names.', 'a', 'Se poate cere și un nume nou.'], ['There is a UK law about suspicious salmon.', 'a', 'Salmon Act, din 1986.'], ["You mustn't die in the British Parliament.", 'm', 'Un mit cunoscut.'], ['In Romania, cats must have a phone number.', 'm', 'Inventată de noi.'], ['In Italy, you must sing before you eat pasta.', 'm', 'Inventată de noi.']],
});
mountOrder($('#ordine'), [
  { ro: 'E împotriva legii.', w: ["It's", 'against', 'the', 'law'], x: ['a'], e: '*against the law*' },
  { ro: 'Nu ai voie să parchezi aici.', w: ['You', "mustn't", 'park', 'here'], x: ['to'], e: '*mustn\'t* + verb simplu.' },
]);
mountWrite($('#scrieQ'), [['*mustn\'t* sau *don\'t have to*? *It\'s against the law: you … do it.*', ["mustn't", 'must not', "you mustn't do it"], 'E interzis.'], ['*alone* sau *lonely*? *I live … but I\'m happy: I\'ve got lots of friends.*', ['alone', 'I live alone'], 'Singur, dar nu trist.'], ['Completează cu un cuvânt: *It isn\'t true. It\'s a ….* („mit”)', ['myth', "It's a myth"], 'Cu *y* și *th*.']]);
quest();
