import { $, lesson, heroRows, mountOrder, mountSort, mountWrite } from './kit.js';
const quest = lesson('news-from-the-future', 10, ['world-today', 'future-forms', 'question-tags', 'so-neither', 'future-time', 'arranging-a-party', 'checking-information', 'life-in-the-future', 'invitation']);
heroRows([
  ["I'm meeting Dan", 'plan fixat', '#4ade80', 'present continuous', 'Fixat', 'E în agendă.'], ["I'll help!", 'pe loc', '#5ad1ff', 'will', 'Pe loc', 'Hotărâre de acum.'], ["It's late,", "isn't it?", '#ffd23f', 'semnul se schimbă', 'Tag', 'plus cu minus, minus cu plus'], ['I love it.', 'So do I.', '#c084fc', 'copiezi auxiliarul', 'So do I', 'Negativ: Neither do I.'],
]);
mountSort($('#sort'), {
  bins: [['c', 'Corect'], ['g', 'Greșit']],
  items: [["You're coming, aren't you?", 'c', "are → aren't"], ["I can't sing. – Neither can I.", 'c', "can't → Neither can"], ["We're having a party tonight.", 'c', 'have a party, plan fixat'], ['See you in two days!', 'c', 'in + durata'], ["She likes it, isn't it?", 'g', "Corect: She likes it, doesn't she?"], ["I'm hungry. – So do I.", 'g', 'Corect: So am I.'], ['People will can fly.', 'g', 'Corect: People will be able to fly.'], ['three millions people', 'g', 'Corect: three million people']],
});
mountWrite($('#scrieQ'), [
  ['Scrie întrebarea de confirmare: *He works here, …?*', ["doesn't he", "He works here, doesn't he?"], '*works* → *does*.'],
  ['Ești de acord: *I haven\'t finished. – Neither …*', ['have I', 'Neither have I'], '*haven\'t* → *have*.'],
  ['Completează cu un cuvânt: *Please answer … Friday.* („cel târziu vineri”)', ['by', 'Please answer by Friday'], 'Un termen.'],
]);
mountOrder($('#ordine'), [
  { ro: 'Mâine mă duc la dentist. (am programare)', w: ["I'm", 'seeing', 'the dentist', 'tomorrow'], ok: ["tomorrow I'm seeing the dentist"], x: ['see'], e: 'Plan fixat: *present continuous*.' },
  { ro: 'Ai spus treisprezece sau treizeci?', w: ['Did', 'you', 'say', 'thirteen', 'or', 'thirty'], x: ['said'], e: 'După *did*: *say*.' },
  { ro: 'Nu-i departe, nu-i așa?', w: ['It', "isn't", 'far', 'is', 'it'], x: ["doesn't"], e: 'Negativ → afirmativ.' },
]);
quest();
