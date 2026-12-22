import { $, lesson, box, lay, layers, ln, mountCards, mountEvidence, mountSeq, mountSort, mountWrite, tx } from './kit.js';
const quest = lesson('inventions-culture');
const C = ['#ffd23f', '#4ade80', '#ff6b5e', '#5ad1ff'];
layers('hero', ln([200, 66], [200, 282], '#2a3557', 5) + [['1827', 'a fountain pen'], ['1941', 'Velcro'], ['1945', 'a microwave'], ['1974', 'sticky notes']].map(([a, t], i) => lay(i, `<circle cx="200" cy="${86 + i * 58}" r="9" fill="${C[i]}"/>` + (i % 2 ? box(290, 86 + i * 58, 150, t, C[i], 40, 17) + tx(140, 93 + i * 58, a, C[i], 20) : box(110, 86 + i * 58, 150, t, C[i], 40, 17) + tx(258, 93 + i * 58, a, C[i], 20)))).join(''),
  [['Stiloul', C[0]], ['Banda cu scai', C[1]], ['Cuptorul cu microunde', C[2]], ['Biletele adezive', C[3]]],
  [['1827', 'Petrache Poenaru, student la Paris, primește brevetul pentru stiloul lui.'], ['1941', 'Un inginer elvețian se uită la scaieții din blana câinelui.'], ['1945', 'Percy Spencer cere un brevet pentru gătitul cu microunde.'], ['1974', 'Un lipici prea slab ajunge semn de carte.']]);
mountCards($('#carti'), [
  ['a fountain pen', 'un stilou', '*fountain* = fântână'], ['ink', 'cerneală', 'Nenumărabil: *some ink*.'], ['fur', 'blană (de animal)', '/fɜː/'], ['a hook', 'un cârlig', 'Și *Captain Hook* are unul.'], ['to melt', 'a se topi', '*Ice melts.*'], ['a pocket', 'un buzunar', '*in his pocket*'],
  ['glue', 'lipici', '/ɡluː/'], ['weak', 'slab, fără putere', 'Opusul: *strong*.'], ['a bookmark', 'un semn de carte', 'Și un site salvat se numește așa.'], ['sticky', 'lipicios', '*sticky notes*'],
]);
mountEvidence($('#text'), $('#dovezi'), [
  ['What was special about Poenaru\'s pen?', 1, 'Avea cerneala în el: *carried its own ink*.'], ['Where were the burs?', 4, 'În blana câinelui.'], ['What melted in Percy Spencer\'s pocket?', 7, '*A chocolate bar*: o ciocolată.'],
  ['Why was the first glue a failure?', 9, 'Omul voia un lipici tare, dar i-a ieșit unul slab.'], ['What did the colleague need?', 10, '*A bookmark* care să nu cadă.'],
]);
mountSort($('#sort'), {
  bins: [['1', 'Paragraful 1'], ['2', 'Paragraful 2'], ['3', 'Paragraful 3'], ['4', 'Paragraful 4']],
  items: [['A student with too many notes', '1', 'Poenaru lua multe notițe.'], ['A walk with a dog', '2', 'Plimbarea din Alpi.'], ['A sweet surprise', '3', 'Ciocolata topită.'], ['A useful mistake', '4', 'Lipiciul slab a devenit util.']],
});
mountSeq($('#ordine'), ['A student in Paris gets a patent for a pen.', 'A dog comes home with burs in its fur.', 'Percy Spencer asks for a patent for a microwave oven.', 'A scientist makes a very weak glue.', 'A colleague uses the weak glue on a bookmark.'], 'Caută anii în text: 1827, 1941, 1945, 1968, 1974.', 'Toate invențiile sunt în ordine.');
mountWrite($('#scrieQ'), [
  ['Scrie opusul lui *strong*.', ['weak'], 'Așa era lipiciul.'], ['Pune verbul *melt* la past simple: *The ice cream … in the sun.*', ['melted', 'The ice cream melted in the sun'], 'Verb regulat: -ed.'],
  ['Completează cu *in* sau *on*: *He got the patent … 25 May 1827.*', ['on', 'He got the patent on 25 May 1827'], 'E o zi anume, nu doar un an.'],
]);
quest();
