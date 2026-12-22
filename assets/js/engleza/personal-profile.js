import { $, lesson, heroRows, mountDraft, mountSeq, mountSort } from './kit.js';
import { checkText } from './gram.js';
const quest = lesson('personal-profile');
heroRows([
  ["I'm Ilinca.", 'prezent', '#ffd23f', '1. Cine sunt', 'Cine sunt', 'Prenume, vârstă, cum ești.'], ['I love maps.', 'prezent', '#5ad1ff', '2. Ce îmi place', 'Ce îmi place', 'Una sau două pasiuni, cu un detaliu.'],
  ["I've travelled…", 'present perfect', '#4ade80', '3. Ce am trăit', 'Ce am trăit', "I've… și I've never…"], ["I'd like to…", 'would like', '#c084fc', '4. Ce visez', 'Ce visez', 'Un plan și o întrebare pentru cititor.'],
]);
mountSeq($('#ordine'), [["Hello! My name's Matei, and I'm twelve.", 'Întâi te prezinți.'], ["I'm really into drums and old films.", 'Apoi spui ce îți place.'], ["I've played in two school concerts.", 'Urmează ce ai trăit.'], ["But I've never played outdoors.", '*But… never*: ce n-ai făcut încă, după ce ai făcut.'], ["One day I'd like to play at a festival. And you?", 'La sfârșit, visul și întrebarea.']], '', 'Profilul e complet.');
mountSort($('#sort'), {
  bins: [['z', 'Present simple'], ['p', 'Present perfect'], ['s', 'Past simple']],
  items: [['unde locuiești', 'z', 'I live in Bacău.'], ['ce îți place', 'z', 'I like chess.'], ['de câte ori ai fost la munte, în total', 'p', "I've been there five times."], ['ce n-ai făcut niciodată', 'p', "I've never flown."], ['ce ai făcut vara trecută', 's', 'Last summer I learned to swim.'], ['când te-ai născut', 's', 'I was born in 2013.']],
});
mountDraft($('#draft'), $('#lista'), 'ia-engleza7-profil', t => checkText(t, [
  ['Cine ești: *I\'m…* sau *My name is…*', /\b(i['’]m|i am|my name)\b/i], ['Ce îți place: *I like, I love, I\'m into*', /\b(like|love|enjoy|into|favourite)\b/i], ['O experiență: *I\'ve* + participiu', /\b(i|we)(['’]ve| have) (?!never)\w+/i], ['Ceva ce n-ai făcut niciodată: *I\'ve never*', /\b(i['’]ve|i have) never \w+/i],
  ['Un moment din trecut: *last summer, in 2024, ago*…', /\b(last \w+|in (19|20)\d\d|ago|yesterday|when i was)\b/i], ['Un vis sau un plan: *I\'d like to, I want to*', /\b(i['’]d (like|love) to|i would (like|love) to|i want to|i hope to)\b/i], ['Niciun număr lung (telefon)', /^(?!.*\d[\d .-]{7,}\d)[\s\S]*\S/],
], 70, 120));
quest();
