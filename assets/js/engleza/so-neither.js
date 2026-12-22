import { $, lesson, heroRows, mountLab, mountOrder, mountSort, mountWrite } from './kit.js';
const quest = lesson('so-neither');
heroRows([
  ['I like tea.', 'So do I.', '#4ade80', 'Afirmativ: So', 'So', 'like → do'], ["I don't like tea.", 'Neither do I.', '#ff6b5e', 'Negativ: Neither', 'Neither', "don't → do, iar negația e în Neither"],
  ["I'm tired.", 'So am I.', '#5ad1ff', 'Copiezi verbul', 'am', 'am → am'], ["I can't ski.", 'Neither can I.', '#ffd23f', 'Copiezi verbul', 'can', "can't → can"],
]);
const S = [['I love snow.', 'So do I.', "I don't.", 'Și eu.', 'Eu nu.', 'love → *do*'], ["I'm not hungry.", 'Neither am I.', 'I am.', 'Nici eu.', 'Eu da.', "'m not → *am*"], ["I've seen it.", 'So have I.', "I haven't.", 'Și eu.', 'Eu nu.', "'ve → *have*"], ["I didn't sleep well.", 'Neither did I.', 'I did.', 'Nici eu.', 'Eu da.', "didn't → *did*"]];
mountLab($('#lab'), [['Prietenul spune', S.map(s => `*${s[0]}*`)], ['Tu', ['La fel', 'Altfel']]], (i, d) => ({ t: [S[i][0], S[i][1 + d]], ro: S[i][3 + d], e: 'Verbul: ' + S[i][5] + '.' }));
mountSort($('#sort'), {
  bins: [['s', 'So…'], ['n', 'Neither…']],
  items: [["I'm thirsty.", 's', 'So am I.'], ['I want to go home.', 's', 'So do I.'], ["I've got a cat.", 's', 'So have I.'], ["I don't eat meat.", 'n', 'Neither do I.'], ["I can't hear anything.", 'n', 'Neither can I.'], ["I've never been abroad.", 'n', 'Neither have I: never e negativ.'], ["I won't be late.", 'n', 'Neither will I.']],
});
mountOrder($('#ordine'), [
  { ro: '(Îmi plac câinii.) Și mie.', w: ['So', 'do', 'I'], x: ['am'], e: '*like* → *do*, iar *I* stă la sfârșit.' },
  { ro: '(Nu știu să gătesc: I can\'t cook.) Nici fratele meu.', w: ['Neither', 'can', 'my brother'], x: ["can't"], e: 'Negația e deja în *Neither*.' },
]);
mountWrite($('#scrieQ'), [
  ['Ești de acord: *I\'m cold. – So …*', ['am I', 'So am I'], 'Copiezi *am*.'],
  ['Ești de acord: *I don\'t understand. – Neither …*', ['do I', 'Neither do I'], '*don\'t* → *do*.'],
  ['Ești de acord: *I went to the party. – So …*', ['did I', 'So did I'], '*went* e past simple.'],
]);
quest();
