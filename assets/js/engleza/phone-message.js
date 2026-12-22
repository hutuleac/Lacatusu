import { $, lesson, heroRows, mountDialog, mountDraft, mountSeq } from './kit.js';
import { checkText } from './gram.js';
const quest = lesson('phone-message');
heroRows([
  ['Hi Mum,', 'pentru cine', '#ffd23f', '1. Pentru cine', 'Pentru cine', 'Primul rând.'], ['Dr Hill called.', 'cine a sunat', '#5ad1ff', '2. Cine și când', 'Cine a sunat', 'Numele și ora.'],
  ["It's on Thursday.", 'ce a spus', '#4ade80', '3. Mesajul', 'Ce a spus', 'Doar informația importantă.'], ['Call her back.', 'ce faci', '#ff6b5e', '4. Ce ai de făcut', 'Ce faci', 'Un verb la imperativ: Call, Bring, Wait.'],
]);
mountDialog($('#chat'), [
  { who: 'Caller', says: 'Hello. Can I speak to Mr Rusu, please?', opts: [["I'm sorry, he isn't here at the moment. Can I take a message?", true, 'Politicos și util.'], ['He is not.', false, 'Prea scurt: persoana nu știe ce să facă.'], ["You can't speak.", false, 'Sună ca o interdicție.']] },
  { who: 'Caller', says: 'Yes, please. This is Sam from the bike shop.', opts: [['Sorry, could you repeat your name, please?', true, 'Mai bine întrebi decât să notezi greșit.'], ['Who are you?', false, 'La telefon sună nepoliticos: *Who\'s calling, please?*'], ['I am message.', false, 'Corect: *I\'ll take a message.*']] },
  { who: 'Caller', says: "It's Sam: S-A-M. The bike is ready. He can collect it before six.", opts: [["So, the bike's ready, and he can collect it before six. Is that right?", true, 'Repeți, ca să verifici.'], ['The bike is red. OK, bye!', false, '*ready* = gata, nu *red* = roșie.'], ['He will collect it at sixteen.', false, '*before six* = înainte de șase.']] },
  { who: 'Caller', says: "That's right. We're closed tomorrow.", opts: [["OK. I'll tell him as soon as he gets home.", true, 'După *as soon as*: prezentul.'], ["I'll tell him as soon as he will get home.", false, 'Fără *will* după *as soon as*.'], ['I told him tomorrow.', false, 'Trecut și viitor, amestecate.']] },
  { who: 'Caller', says: 'Thank you very much. Goodbye!' },
]);
mountSeq($('#ordine'), [['Hi Dad,', 'Întâi, pentru cine e.'], ['Sam from the bike shop called at five.', 'Cine a sunat și când.'], ['Your bike is ready, but the shop is closed tomorrow.', 'Ce a spus.'], ["If you can't go there before six today, call him.", 'Ce are tata de făcut.'], ["I'm at the library. Eva", 'La sfârșit: unde ești și cine a scris.']], '', 'Mesajul e complet.');
mountDraft($('#draft'), $('#lista'), 'ia-engleza7-telefon', t => checkText(t, [
  ['Pentru cine e: *Hi Mum, Dear Grandpa*…', /^\s*(hi|hello|dear|hey)\s+\w+/i], ['Cine a sunat: *… called* sau *phoned*', /\b(called|phoned|rang)\b/i], ['O oră sau o zi', /\b(at \w+|\d{1,2}[.:]\d\d|(mon|tues|wednes|thurs|fri|satur|sun)day|today|tomorrow|tonight)\b/i],
  ['Ce are de făcut: *please, call back, If you…*', /\b(please|call \w+ back|call back|don['’]t forget|if you)\b/i], ['Semnătura: un nume pe ultimul rând', /\n\s*(love,?\s*)?[\p{Lu}][\p{L}-]+\s*$/u],
], 25, 60));
quest();
