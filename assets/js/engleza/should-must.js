import { $, lesson, heroRows, mountLab, mountSort, mountWrite } from './kit.js';
const quest = lesson('should-must');
heroRows([
  ['should', 'sfat', '#4ade80', 'E o idee bună', 'should', 'You should wear a helmet. Poți să nu asculți, dar ar fi bine.'],
  ['must', 'regulă', '#ffd23f', 'E obligatoriu', 'must', 'You must stop at a red light. Nu ai de ales.'],
  ["mustn't", 'interzis', '#ff6b5e', 'E interzis', "mustn't", "You mustn't eat in the lab. N-ai voie."],
  ["don't have to", 'nu e nevoie', '#5ad1ff', 'Cum vrei tu', "don't have to", "You don't have to pay. Poți, dar nu e nevoie."],
]);
const C = [
  ['la bazin', ['You should bring some water.', 'Ar fi bine să aduci apă.'], ['You must have a shower first.', 'Trebuie să faci duș înainte.'], ["You mustn't run near the pool.", 'E interzis să alergi lângă bazin.'], ["You don't have to swim fast.", 'Nu e nevoie să înoți repede.']],
  ['la bibliotecă', ['You should read this book.', 'Ar trebui să citești cartea asta.'], ['You must bring the books back.', 'Trebuie să aduci cărțile înapoi.'], ["You mustn't write in the books.", 'E interzis să scrii în cărți.'], ["You don't have to pay.", 'Nu e nevoie să plătești.']],
  ['pe bicicletă', ['You should check your tyres.', 'Ar fi bine să-ți verifici cauciucurile.'], ['You must stop at a red light.', 'Trebuie să oprești la roșu.'], ["You mustn't use your phone.", 'E interzis să folosești telefonul.'], ["You don't have to go fast.", 'Nu e nevoie să mergi repede.']],
];
mountLab($('#lab'), [['Unde', C.map(c => c[0][0].toUpperCase() + c[0].slice(1))], ['Mesajul', ['Sfat', 'Regulă', 'Interzis', 'Nu e nevoie'], 1]], (c, m) => ({ t: C[c][m + 1][0], ro: C[c][m + 1][1], e: ['*should*: o idee bună, nu o obligație.', '*must*: regula nu se discută.', '*mustn\'t*: e interzis.', '*don\'t have to*: faci cum vrei.'][m] }));
mountSort($('#sort'), {
  bins: [['s', 'Sfat'], ['r', 'Regulă'], ['i', 'Interzis'], ['n', 'Nu e nevoie']],
  items: [['You look tired. You should go to bed.', 's', 'should = o idee bună.'], ["You shouldn't eat so many sweets.", 's', "shouldn't = nu e o idee bună."], ['All visitors must sign here.', 'r', 'must = obligatoriu.'], ['You must be quiet in the exam room.', 'r', 'must = obligatoriu.'], ["You mustn't touch the paintings.", 'i', "mustn't = interzis."], ["You mustn't open this door.", 'i', "mustn't = interzis."], ["You don't have to finish it today.", 'n', "don't have to = nu e nevoie."], ["We don't have to wear a uniform.", 'n', "don't have to = nu e nevoie."]],
});
mountWrite($('#scrieQ'), [
  ['Completează cu *mustn\'t* sau *don\'t have to*: *It\'s a secret. You … tell anyone!*', ["mustn't", 'must not', "You mustn't tell anyone"], 'E interzis să spui.'],
  ['Completează cu *mustn\'t* sau *don\'t have to*: *I\'ve made sandwiches, so you … cook.*', ["don't have to", "you don't have to cook"], 'Mâncarea e gata: nu e nevoie.'],
  ['Dă un sfat cu *should* și *drink*: *You … more water.*', ['should drink', 'You should drink more water'], '*should* + verbul simplu.'],
  ['Corectează: *You must to stop here.* Scrie propoziția corectă.', ['You must stop here.'], 'După *must* nu pui *to*.'],
]);
quest();
