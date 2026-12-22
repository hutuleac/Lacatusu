import { $, lesson, lay, layers, ln, mountCards, mountEvidence, mountOrder, mountSort, mountWrite, tx } from './kit.js';
const quest = lesson('journeys-to-school');
const Y = '#ffd23f', B = '#5ad1ff', V = '#4ade80';
layers('hero', lay(0, `<path d="M30 142l44-66 26 34 22-26 36 58z" fill="#46557f"/><path d="M74 76l-14 21h28z" fill="#fff"/><path d="M30 146q62-14 128 0v14H30z" fill="${B}"/>` + tx(94, 184, 'on ice', B, 19)) +
  lay(1, `<rect x="244" y="86" width="110" height="66" rx="12" fill="${Y}"/><circle cx="274" cy="119" r="19" fill="#0b1020"/>` + ln([306, 106], [340, 106], '#0b1020', 5) + ln([306, 122], [340, 122], '#0b1020', 5) + ln([334, 86], [354, 58], Y, 4) + tx(299, 184, 'by radio', Y, 19)) +
  lay(2, `<path d="M118 226h164l-20 30H138z" fill="${V}"/><rect x="150" y="200" width="100" height="26" fill="#e8edf7"/><path d="M142 200h116l-8-9h-100z" fill="#46557f"/><path d="M90 262q18-9 36 0t36 0 36 0 36 0 36 0 36 0" fill="none" stroke="${B}" stroke-width="4"/>` + tx(200, 288, 'by boat', V, 19)),
  [['Zanskar, India', B], ['Outback, Australia', Y], ['Bangladesh', V]], [['The frozen river', 'Iarna, zăpada închide drumurile, iar râul înghețat devine drum.'], ['The School of the Air', 'Din 1951, lecții prin radio. Azi, prin internet.'], ['The floating school', 'Barca îi ia pe elevi și devine sala de clasă.']]);
mountCards($('#carti'), [
  ['a valley', 'o vale', 'Între munți.'], ['frozen', 'înghețat', '*freeze, froze, frozen*'], ['a boarding school', 'un internat', 'Elevii și dorm acolo.'], ['the nearest', 'cel mai apropiat', '*near, nearer, the nearest*'], ['a flood', 'o inundație', '/flʌd/'],
  ['to pick up', 'a lua (pe cineva)', '*Mum picks me up at five.*'], ['an architect', 'un arhitect', '/ˈɑːkɪtekt/'], ['a solar panel', 'un panou solar', 'Dă curent de la soare.'], ['to get to', 'a ajunge la', '*get to school*'], ['a roof', 'un acoperiș', 'Plural: *roofs*.'],
]);
mountEvidence($('#text'), $('#dovezi'), [
  ['Why do people in Zanskar walk on the river?', 3, 'Zăpada închide drumurile.'], ['Why can\'t some Australian children go to school every day?', 5, 'Locuiesc la sute de kilometri de școală.'], ['When did the radio lessons begin?', 6, '*In 1951.*'],
  ['What do the Australian pupils use now?', 7, '*The internet.*'], ['What was Mohammed Rezwan\'s idea?', 9, 'Școala merge la copii.'], ['Where do the boats get electricity?', 10, 'De la panourile solare de pe acoperiș.'],
]);
mountSort($('#sort'), {
  bins: [['z', 'Zanskar'], ['a', 'Australia'], ['b', 'Bangladesh']],
  items: [['The trip takes days, and it is very cold.', 'z', 'Drumul pe râul înghețat.'], ['Parents walk with their children.', 'z', 'with their parents'], ['Pupils and teachers are hundreds of kilometres apart.', 'a', 'De aceea lecțiile veneau prin radio.'], ['The first lessons used radio.', 'a', 'Alice Springs, 1951.'], ['The classroom moves on water.', 'b', 'Barca e sala de clasă.'], ['The problem is too much water.', 'b', 'Inundațiile acoperă drumurile.']],
});
mountOrder($('#ordine'), [
  { ro: 'Cum ajungi la școală?', w: ['How', 'do', 'you', 'get', 'to school'], x: ['at school'], e: '*get to* + loc.' },
  { ro: 'Îmi ia douăzeci de minute.', w: ['It', 'takes', 'me', 'twenty minutes'], x: ['lasts'], e: '*It takes me* + timp.' },
  { ro: 'Drumul meu e mai scurt decât al tău.', w: ['My journey', 'is', 'shorter', 'than', 'yours'], x: ['more short'], e: '*short, shorter*.' },
]);
mountWrite($('#scrieQ'), [
  ['Completează cu un cuvânt: *How long does it … you to get to school?*', ['take', 'How long does it take you to get to school?'], '*It takes me ten minutes.*'],
  ['Participiul lui *freeze*: *a … river*', ['frozen', 'a frozen river'], 'Ca filmul Disney.'],
  ['Scrie în engleză: „o inundație”.', ['a flood', 'flood'], 'Cu *oo*, dar citit ca în *blood*.'],
]);
quest();
