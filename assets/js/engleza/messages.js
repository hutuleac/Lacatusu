import { $, lesson, layers, lay, box, tx, mountEvidence, mountSort, mountSeq } from './kit.js';
const quest = lesson('messages');
const C = ['#4ade80', '#ffd23f', '#ff6b5e', '#c084fc', '#5ad1ff'];
const rd = (i, t, cine) => lay(i, box(112, 74 + i * 50, 180, t, C[i], 38, 17) + tx(304, 80 + i * 50, cine, '#e8edf7', 16));

layers('hero', rd(0, 'text message', 'o persoană') + rd(1, 'note', 'cineva din casă') + rd(2, 'notice', 'oricine trece') + rd(3, 'online post', 'mulți deodată') + rd(4, 'email', 'are subiect'),
  [['Mesaj pe telefon', C[0]], ['Bilet pe hârtie', C[1]], ['Anunț pe perete', C[2]], ['Postare', C[3]], ['Email', C[4]]],
  [['text message', 'Scurt, de la o persoană la alta, pe telefon.'], ['note', 'Un bilet lăsat pe masă sau pe frigider, pentru cineva anume.'], ['notice', 'Afișat într-un loc public. Spune ce, când și cu cine vorbești.'], ['online post', 'Pe o rețea socială. Îl văd mai mulți deodată.'], ['email', 'Are From, To și Subject, salut și încheiere.']]);

mountEvidence($('#text'), $('#dovezi'), [
  ['What does Zoe ask Max to do in her email?', 2, '*Come to an extra practice*: să vină la o repetiție în plus.'],
  ['When does the band usually practise?', 5, '*Every Friday at four.*'],
  ['What must Max bring to the Music room?', 8, '*Drumsticks* = bețe de tobă.'],
  ['When will Max be home?', 10, '*Back at six*: la șase.'],
  ['Where did Max see the notice?', 12, '*Near the library*: lângă bibliotecă.'],
  ['How does Max feel after his first practice?', 15, 'Îl dor brațele, dar s-a distrat de minune.'],
]);
mountSort($('#sort'), {
  bins: [['t', 'text message'], ['n', 'note'], ['a', 'notice'], ['e', 'email']],
  items: [['Running late, see you at 5!', 't', 'Foarte scurt, scris pe telefon.'], ['r u home?', 't', 'Prescurtări ca r u (are you) apar în mesajele pe telefon.'], ['Dad, your dinner is in the fridge. Love, Ana', 'n', 'Un bilet lăsat acasă.'], ['Mum, I took the umbrella by the door. Tom', 'n', 'Un bilet pentru mama.'], ['LOST CAT. Please call 555 0143.', 'a', 'Pentru oricine trece.'], ['No running in the corridor.', 'a', 'O regulă afișată pe perete.'], ['Subject: Our trip to Sibiu', 'e', 'Doar emailul are subiect.'], ['To: zoe@school.example', 'e', 'O adresă de email.']],
});
mountSeq($('#ordine'), [
  ['The school band needs a drummer!', 'Începutul e mesajul care nu răspunde la nimic: anunțul.'], ['I saw your notice near the library. Are you still looking for a drummer?', 'Caută mesajul care pomenește anunțul: *your notice*.'], ['Yes, we are! Come to the Music room this Friday.', 'Caută răspunsul la întrebare: *Yes, we are!*'],
  ['First practice with the band today!', 'Vine prima repetiție: *First practice*.'], ['Everyone loved your drumming on Friday. Can you come to an extra practice?', 'Zoe vorbește despre vinerea care a trecut.'], ["Mum, I've gone to the extra band practice.", 'Rămâne repetiția în plus: *extra practice*.'],
], '', 'Povestea e completă.');
quest();
