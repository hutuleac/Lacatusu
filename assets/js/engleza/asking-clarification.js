import { $, lesson, heroRows, mountCards, mountDialog, mountOrder, mountSort, mountWrite } from './kit.js';
const quest = lesson('asking-clarification');
heroRows([
  ['Could you repeat that?', '', '#ffd23f', 'Să repete', 'Repetă', 'N-ai auzit bine. Se mai spune: Can you say that again?'],
  ['Could you speak more slowly?', '', '#5ad1ff', 'Să vorbească mai rar', 'Mai rar', 'Auzi, dar e prea repede.'],
  ['What do you mean?', '', '#4ade80', 'Să explice', 'Explică', 'Ai auzit cuvintele, dar nu înțelegi ideea.'],
]);
mountCards($('#carti'), [
  ['Could you repeat that?', 'Ați putea repeta?', 'Fără *again*.'], ["I didn't catch that.", 'N-am prins ce ați spus.', '*catch* = a prinde'], ['Could you speak up?', 'Ați putea vorbi mai tare?', 'Când nu se aude bine.'], ['What do you mean?', 'Ce vrei să spui?', 'Ceri o explicație.'], ['How do you spell that?', 'Cum se scrie?', '*spell* = a spune literă cu literă'], ['Is that right?', 'Este corect așa?', 'Verifici ce ai înțeles.'], ['Hold on a second.', 'Așteaptă o clipă.', 'La telefon, foarte des.'],
], 7);
mountSort($('#sort'), {
  bins: [['r', 'Să repete'], ['e', 'Să explice'], ['v', 'Verifici']],
  items: [['Can you say that again, please?', 'r', 'say again = a repeta'], ["Sorry, I didn't catch that.", 'r', 'N-ai prins ce a spus.'], ['Pardon?', 'r', 'Un singur cuvânt: „Poftim?”'], ['What does "rack" mean?', 'e', 'Întrebi sensul unui cuvânt.'], ['What do you mean by "soon"?', 'e', 'Ceri să fie mai clar.'], ['So, the club starts at five. Is that right?', 'v', 'Repeți tu informația.'], ['You said room 12, didn\'t you?', 'v', 'Verifici numărul sălii.']],
});
mountDialog($('#chat'), [
  { who: 'Mrs Hill', says: 'Robot-club-good-afternoon-how-can-I-help?', opts: [['Sorry, could you speak more slowly, please?', true, '*Sorry* + *could you* + *please*.'], ['What? Slowly!', false, 'Sună a ordin.'], ['I am slowly.', false, 'Asta spune ceva despre tine, nu cere nimic.']] },
  { who: 'Mrs Hill', says: 'Of course! This is the Robot Club. How can I help you?', opts: [["I'd like to join the club. When does it start?", true, 'Clar și politicos.'], ['I like join the club.', false, 'Când vrei ceva: *I\'d like to join*.'], ['What is the club look like?', false, 'Amestecă două întrebări diferite.']] },
  { who: 'Mrs Hill', says: 'On Thursday at a quarter to six. You have to bring your own goggles.', opts: [["Sorry, what does \"goggles\" mean?", true, '*What does … mean?*'], ['What means goggles?', false, 'Lipsește *does*: *What does … mean?*'], ['I mustn\'t have goggles.', false, '*mustn\'t* = e interzis. Tu doar nu știi cuvântul.']] },
  { who: 'Mrs Hill', says: 'They are special glasses. They protect your eyes.', opts: [['Oh, I see. So, Thursday at 5:45, with goggles. Is that right?', true, 'Repeți informația, ca să verifici.'], ['Oh, I see. Thursday at 6:15?', false, '*a quarter to six* e 5:45.'], ['I see my eyes.', false, '*I see* înseamnă aici „am înțeles”.']] },
  { who: 'Mrs Hill', says: 'That’s right. See you on Thursday!' },
]);
mountOrder($('#ordine'), [
  { ro: 'Ce înseamnă cuvântul ăsta?', w: ['What', 'does', 'this word', 'mean'], x: ['means'], e: 'După *does*, verbul rămâne simplu.' },
  { ro: 'Îmi pare rău, puteți repeta?', w: ['Sorry', 'could', 'you', 'repeat', 'that'], ok: ['could you repeat that sorry'], x: ['again'], e: '*repeat* nu are nevoie de *again*.' },
  { ro: 'Cum se scrie numele tău?', w: ['How', 'do', 'you', 'spell', 'your name'], x: ['write you'], e: '*spell* = a spune literă cu literă.' },
]);
mountWrite($('#scrieQ'), [
  ['Completează cu un cuvânt: *I can\'t hear you. Could you speak …, please?*', ['up', 'louder', 'Could you speak up, please?'], 'Mai tare: două litere sau *louder*.'],
  ['Completează cu un cuvânt: *What do you …? I don\'t understand.*', ['mean', "What do you mean?"], '„Ce vrei să spui?”'],
  ['Completează cu un cuvânt: *Can you say that …, please?*', ['again', 'Can you say that again, please?'], '„Încă o dată”.'],
]);
quest();
