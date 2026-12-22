import { $, lesson, box, lay, layers, mountCards, mountEvidence, mountOrder, mountSort, mountWrite, tx } from './kit.js';
const quest = lesson('before-its-too-late');
const Y = '#ffd23f', B = '#5ad1ff', V = '#4ade80';
layers('hero', [['European bison', '1927', 'last wild one dies', Y], ['California condor', '1987', '27 left in the world', B], ['Arabian oryx', '1972', 'gone from the wild', V]].map(([a, y, t, c], i) => lay(i, box(106, 92 + i * 70, 180, a, c, 42, 18) + tx(292, 88 + i * 70, y, c, 24) + tx(292, 110 + i * 70, t, '#e8edf7', 14))).join('') + lay(3, tx(200, 284, 'Today they live free again.', '#e8edf7', 19)),
  [['Zimbrul', Y], ['Condorul californian', B], ['Oryxul arab', V], ['Azi trăiesc din nou liberi']], [['The bison', 'Ultimul zimbru sălbatic a fost ucis în 1927.'], ['The condor', 'În 1987 mai erau 27, toți prinși și ocrotiți.'], ['The oryx', 'A dispărut din libertate în 1972.'], ['Today', 'Înmulțiți cu grijă, au fost eliberați din nou.']]);
mountCards($('#carti'), [
  ['endangered', 'în pericol de dispariție', '*danger* = pericol'], ['extinct', 'dispărut (ca specie)', 'Ca dinozaurii.'], ['in the wild', 'în sălbăticie', ''], ['a bison', 'un zimbru, un bizon', 'Plural: *bison*.'], ['a hunter', 'un vânător', 'Verbul: *to hunt*.'],
  ['a desert', 'un deșert', 'Nu *dessert*, desertul dulce!'], ['to breed', 'a crește, a înmulți animale', '*breed, bred, bred*'], ['heavy', 'greu', '*heavy, heavier, the heaviest*'], ['huge', 'uriaș', '/hjuːdʒ/'], ['nearly', 'aproape', 'Sinonim: *almost*.'],
]);
mountEvidence($('#text'), $('#dovezi'), [
  ['What does "endangered" mean?', 0, 'În pericol să dispară.'], ['Who killed the last wild European bison?', 4, 'Vânătorii, în 1927.'], ['Can you find free bison in Romania?', 5, 'Da: *including Romania*.'],
  ['What did scientists do with the last condors?', 7, 'I-au prins pe toți, ca să-i ocrotească.'], ['What colour is the Arabian oryx?', 9, 'Albă: *a white antelope*.'], ['Where did the oryx return?', 10, 'În Oman.'],
]);
mountSort($('#sort'), {
  bins: [['b', 'European bison'], ['c', 'California condor'], ['o', 'Arabian oryx']],
  items: [['It is very heavy.', 'b', 'Cel mai greu animal sălbatic de uscat din Europa.'], ['Some of them live in Romania.', 'b', 'În Carpați.'], ['It can fly.', 'c', 'E o pasăre uriașă.'], ['Only 27 were left in 1987.', 'c', '27 în toată lumea.'], ['It lives in the desert.', 'o', 'O antilopă de deșert.'], ['It returned to Oman.', 'o', 'După zece ani.']],
});
mountOrder($('#ordine'), [
  { ro: 'Animalul ăsta aproape a dispărut.', w: ['This animal', 'nearly', 'disappeared'], x: ['near'], e: '*nearly* = aproape; *near* = lângă.' },
  { ro: 'S-ar putea să dispară dacă nu-l ajutăm.', w: ['It', 'might', 'disappear', 'unless', 'we', 'help', 'it'], ok: ['unless we help it it might disappear'], x: ["don't"], e: '*unless* are negația în el.' },
]);
mountWrite($('#scrieQ'), [['Completează cu un cuvânt: *Dinosaurs are ….*', ['extinct', 'Dinosaurs are extinct'], 'Nu mai există.'], ['Superlativul lui *heavy*: *the … animal*', ['heaviest', 'the heaviest', 'the heaviest animal'], '*y* devine *i*.'], ['Scrie în engleză: „un deșert”.', ['a desert', 'desert'], 'Cu un singur *s*.']]);
quest();
