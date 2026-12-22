import { $, lesson, layers, lay, box, tx, mountSort, mountDialog, mountWrite } from './kit.js';
const quest = lesson('asking-permission');
const Y = '#ffd23f', B = '#5ad1ff', V = '#4ade80';
const st = (i, t, who, c) => box(100 + i * 100, 214 - i * 58, 96, t, c, 40, 18) + tx(100 + i * 100, 254 - i * 58, who, '#a9b4c9', 14);

layers('hero',
  lay(0, st(0, 'Can I…?', 'un prieten', V)) + lay(1, st(1, 'Could I…?', 'un vecin', B)) + lay(2, st(2, 'May I…?', 'un profesor', Y)) + lay(3, tx(200, 288, '+ verb, fără „to”', '#e8edf7', 18)),
  [['Prietenos', V], ['Mai politicos', B], ['Formal', Y], ['Can I use…? Could I use…?']],
  [['Can I', 'Cu prietenii și familia: Can I use your pen?'], ['Could I', 'Cu cineva pe care îl cunoști mai puțin: Could I ask you something?'], ['May I', 'Cel mai formal: May I leave early today?'], ['Verbul', 'După toate trei vine verbul simplu: use, ask, leave. Fără to.']]);

mountSort($('#sort'), {
  bins: [['a', 'Cere voie'], ['d', 'Dă voie'], ['r', 'Refuză']],
  items: [['Could I borrow your ruler?', 'a', '„Aș putea împrumuta rigla ta?”'], ['Will you let me try?', 'a', '„Mă lași să încerc?”'], ['May I sit here?', 'a', '„Pot să stau aici?”, formal.'], ['Go ahead.', 'd', '„Dă-i drumul.”'], ['Sure, no problem.', 'd', '„Sigur, nicio problemă.”'], ['Yes, but be careful.', 'd', 'E „da”, cu o condiție.'],
    ["I'm afraid not.", 'r', '„Din păcate, nu.”'], ["Sorry, I'm using it.", 'r', 'Refuz politicos, cu motiv.'], ["No, you can't.", 'r', 'Refuz direct, mai aspru.']],
});
mountDialog($('#chat'), [
  { who: 'Maria', says: 'Hi! You look worried. What’s up?', opts: [['Could I ask you something?', true, 'Întâi întrebi dacă o poți întreba. E politicos.'], ['Give me your tablet.', false, 'E un ordin. Începe cu o întrebare.'], ['Yes, I could.', false, 'Maria a întrebat ce se întâmplă, nu dacă poți ceva.']] },
  { who: 'Maria', says: 'Sure, go ahead.', opts: [['Can I borrow your tablet for my project?', true, '*borrow* = iei cu împrumut.'], ['Can I lend your tablet for my project?', false, '*lend* înseamnă „dai cu împrumut”. Tu vrei să iei.'], ['Can I to use your tablet?', false, 'După *can* nu pui *to*.']] },
  { who: 'Maria', says: 'Sorry, I need it today. I have homework.', opts: [['OK, no problem. Can I have it tomorrow?', true, 'Accepți refuzul și propui altceva.'], ['Why not? Give it to me!', false, 'Maria ți-a spus deja motivul, iar tonul e de ordin.'], ['Go ahead.', false, '*Go ahead* dă voie cuiva. Aici ea a refuzat.']] },
  { who: 'Maria', says: 'Tomorrow is fine, but I want it back on Friday.', opts: [['Of course. Thank you very much!', true, 'Accepți condiția și mulțumești.'], ['Of course not. Thanks!', false, '*Of course not* înseamnă „sigur că nu”.'], ["I'm afraid not.", false, 'Asta refuză condiția ei, deci pierzi tableta.']] },
  { who: 'Maria', says: 'You’re welcome!' },
]);
mountWrite($('#scrieQ'), [
  ['Cere-i voie unui prieten să-i folosești telefonul (*phone*). Începe cu *Can I*.', ['Can I use your phone?', 'Can I use your phone, please?', 'Can I please use your phone?', 'Can I borrow your phone?', 'Can I borrow your phone, please?', 'Can I please borrow your phone?'], '*Can I* + verb, fără *to*.'],
  ['Completează cu *borrow* sau *lend*: *Can you … me ten lei?*', ['lend', 'Can you lend me ten lei?'], 'Celălalt dă cu împrumut.'],
  ['Refuză politicos, în trei cuvinte: *I\'m …*', ["I'm afraid not", 'afraid not'], '*I\'m* + „mă tem” + *not*.'],
]);
quest();
