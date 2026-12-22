import { $, lesson, heroRows, mountCards, mountDialog, mountOrder, mountSort, mountWrite } from './kit.js';
const quest = lesson('checking-information');
heroRows([
  ['fifteen', 'fifty', '#ffd23f', '15 sau 50?', '15 / 50', 'fifTEEN, cu accent la sfârșit; FIFty, cu accent la început.'], ['Tuesday', 'Thursday', '#5ad1ff', 'marți sau joi?', 'marți / joi', '/ˈtjuːzdeɪ/ și /ˈθɜːzdeɪ/'], ['So that\'s 15,', "isn't it?", '#4ade80', 'Repeți și întrebi', 'Repeți', 'Un question tag e perfect aici.'],
]);
mountCards($('#carti'), [
  ['Can I just check?', 'Pot să verific puțin?', ''], ['Did you say … or …?', 'Ați spus … sau …?', '*did* + *say*'], ["So that's …, isn't it?", 'Deci e …, nu?', ''], ['Let me repeat that.', 'Stați să repet.', ''], ["I'm afraid that's wrong.", 'Mă tem că e greșit.', 'Corectezi politicos.'], ['Exactly!', 'Exact!', ''], ['Could you spell that?', 'Puteți spune pe litere?', ''],
], 7);
mountSort($('#sort'), {
  bins: [['t', 'teen'], ['y', 'ty']],
  items: [['13', 't', 'thirteen'], ['30', 'y', 'thirty'], ['14', 't', 'fourteen: cu u.'], ['40', 'y', 'forty: fără u!'], ['18', 't', 'eighteen: un singur t.'], ['80', 'y', 'eighty'], ['16', 't', 'sixteen'], ['60', 'y', 'sixty']],
});
mountDialog($('#chat'), [
  { who: 'Museum', says: 'Good morning, City Museum. How can I help?', opts: [["Good morning. Can I just check our visit, please? It's for class 7B.", true, 'Spui de ce suni.'], ['What is my visit?', false, 'Omul nu știe cine ești.'], ['I want check.', false, 'Corect: *I\'d like to check…*']] },
  { who: 'Museum', says: 'Of course. You\'re coming on Thursday, with thirty pupils.', opts: [['Sorry, did you say thirteen or thirty?', true, 'Două numere care se confundă.'], ['Sorry, did you said thirty?', false, 'După *did*: *say*.'], ['Yes, yes, OK.', false, 'Mai bine verifici.']] },
  { who: 'Museum', says: 'Thirty. Three oh.', opts: [["I'm afraid that's wrong. There are only thirteen of us.", true, 'Corectezi politicos.'], ["You're stupid.", false, 'Nepoliticos: oricine poate greși.'], ["That's right, thirteen.", false, 'Ea a spus treizeci!']] },
  { who: 'Museum', says: "Oh, I'm sorry! Thirteen. And you're arriving at half past nine.", opts: [["So that's Thursday at 9.30, thirteen pupils. Is that right?", true, 'Repeți tot, ca la final să fie clar.'], ["So that's Tuesday at 9.30, isn't it?", false, '*Thursday* = joi, nu marți.'], ["So it's ten to nine, isn't it?", false, '*half past nine* = 9:30.']] },
  { who: 'Museum', says: 'Exactly! See you on Thursday.' },
]);
mountOrder($('#ordine'), [
  { ro: 'Ați spus marți sau joi?', w: ['Did', 'you', 'say', 'Tuesday', 'or', 'Thursday'], ok: ['did you say Thursday or Tuesday'], x: ['said'], e: 'După *did*: *say*.' },
  { ro: 'Deci e la șase, nu-i așa?', w: ['So', "it's", 'at six', "isn't", 'it'], x: ["doesn't"], e: '*is* → *isn\'t*.' },
]);
mountWrite($('#scrieQ'), [['Scrie în litere: 40.', ['forty'], 'Fără *u*!'], ['Scrie în litere: 15.', ['fifteen'], 'Nu *fiveteen*.'], ['Completează cu un cuvânt: *Can I just … the time, please?* („să verific”)', ['check', 'Can I just check the time, please?'], 'Ca *a cheque*, dar scris altfel.']]);
quest();
