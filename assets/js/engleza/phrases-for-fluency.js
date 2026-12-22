import { $, lesson, layers, lay, box, tx, mountCards, mountDialog, mountSort, mountOrder, mountWrite } from './kit.js';
const quest = lesson('phrases-for-fluency');
const Y = '#ffd23f', B = '#5ad1ff', V = '#4ade80';
const rd = (i, t, ro, c) => lay(i, box(200, 82 + i * 74, 300, t, c, 42, 19) + tx(200, 122 + i * 74, ro, '#a9b4c9', 16));

layers('hero', rd(0, 'It’s just a game.', 'E doar un joc.', Y) + rd(1, 'I’ve just seen him.', 'Tocmai l-am văzut.', B) + rd(2, 'It’s just amazing!', 'E pur și simplu uimitor!', V),
  [['just = doar', Y], ['just = tocmai', B], ['just = pur și simplu', V]],
  [['doar', 'Lângă ceva mic sau puțin important: just a game.'], ['tocmai', 'Cu present perfect: have / has + just + participiu.'], ['pur și simplu', 'Lângă un adjectiv puternic, ca să-l întărească: just amazing.']]);

mountCards($('#carti'), [
  ['Know what?', 'Știi ceva?', 'Atragi atenția înainte de o idee.'], ["Let's face it, …", 'Hai să fim serioși, …', 'Urmează un adevăr pe care îl știe toată lumea.'], ["I don't think so.", 'Nu cred.', 'Nu ești de acord, dar politicos.'], ['Are you sure?', 'Ești sigur?', 'Ceri o confirmare.'], ['… that sort of thing.', '… și altele de felul ăsta.', 'La sfârșitul unei enumerări.'], ["… and that's that.", '… și gata, cu asta basta.', 'Nu mai e nimic de discutat.'],
], 6);
mountDialog($('#chat'), [
  { who: 'Leo', says: 'We need someone to open the school festival. The head teacher again?', opts: [["Let's face it, he does it every year. It's a bit boring.", true, '*Let\'s face it* anunță un adevăr incomod.'], ["And that's that, he does it every year.", false, '*and that\'s that* încheie o discuție, nu o începe.'], ['Are you sure he is a teacher?', false, 'Asta știe toată lumea. Nu ajută.']] },
  { who: 'Leo', says: 'True. Shall we ask a famous singer?', opts: [["I don't think so. Famous singers cost a lot of money.", true, 'Nu ești de acord și spui de ce.'], ["I don't think. Famous singers cost a lot of money.", false, 'Lipsește *so*. Așa înseamnă „nu gândesc”.'], ['That sort of thing costs money, and singer.', false, '*that sort of thing* vine după o enumerare.']] },
  { who: 'Leo', says: 'So who can do it? We need music, a short speech…', opts: [['… some jokes, that sort of thing. Know what? My gran can do it!', true, 'Închei enumerarea, apoi atragi atenția cu *Know what?*'], ["… some jokes, I don't think so.", false, '*I don\'t think so* răspunde la o întrebare. Aici continui o listă.'], ["… some jokes, are you sure?", false, 'Leo n-a afirmat nimic de care să te îndoiești.']] },
  { who: 'Leo', says: 'Your gran? Are you sure?', opts: [["Yes! She was a radio presenter. She's just amazing!", true, '*just* + adjectiv puternic = pur și simplu.'], ["Yes! She's amazing just!", false, '*just* stă înaintea adjectivului.'], ['Yes, she just.', false, 'Propoziția nu e completă.']] },
  { who: 'Leo', says: 'Great! We’ll ask your gran, and that’s that.' },
]);
mountSort($('#sort'), {
  bins: [['d', 'doar'], ['t', 'tocmai'], ['p', 'pur și simplu']],
  items: [["Don't be angry, it was just a joke.", 'd', 'E doar o glumă.'], ['No cake for me, just a glass of water.', 'd', 'Doar un pahar cu apă.'], ['She could read when she was just four.', 'd', 'Avea doar patru ani.'], ["They've just left.", 't', "have + just + participiu: tocmai au plecat."], ["I've just finished my homework.", 't', 'Tocmai am terminat.'], ['The bus has just arrived.', 't', 'Tocmai a sosit.'], ['The view is just fantastic!', 'p', 'Întărește adjectivul fantastic.'], ['The weather was just awful!', 'p', 'Întărește adjectivul awful.']],
});
mountOrder($('#ordine'), [
  { ro: 'Tocmai am descărcat jocul.', w: ['I', 'have', 'just', 'downloaded', 'the game'], x: ['since'], e: '*have* + *just* + participiu.' },
  { ro: 'Tocmai a plecat? Ești sigur?', w: ['Has', 'she', 'just', 'left'], x: ['have'], e: 'În întrebare, *has* trece înaintea lui *she*.' },
  { ro: 'E doar un vis.', w: ['It', 'is', 'just', 'a', 'dream'], x: ['an'], e: '*just* stă înaintea lui *a dream*.' },
]);
mountWrite($('#scrieQ'), [
  ['Răspunde „Nu cred”, în patru cuvinte: *Is he coming tonight?* – *I …*', ["I don't think so", "don't think so"], 'Nu uita ultimul cuvânt, de două litere.'],
  ['„Tocmai”: *We have … arrived.*', ['just', 'We have just arrived'], 'Cuvântul din titlul lecției.'],
  ['„Ești sigur?”: *Are you …?*', ['sure', 'Are you sure?'], 'Se citește /ʃʊə/ sau /ʃɔː/.'],
]);
quest();
