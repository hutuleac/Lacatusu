import { $, lesson, lay, layers, ln, mountCards, mountEvidence, mountOrder, mountSort, mountWrite, tx } from './kit.js';
const quest = lesson('singer-songwriter');
const Y = '#ffd23f', B = '#5ad1ff', V = '#4ade80', R = '#ff6b5e';
layers('hero', lay(0, `<rect x="40" y="72" width="80" height="100" rx="8" fill="#e8edf7"/>` + [96, 114, 132, 150].map((y, i) => ln([54, y], [i % 2 ? 92 : 106, y], '#46557f', 4)).join('') + tx(80, 196, 'one line', Y, 16)) +
  lay(1, `<g transform="rotate(35 200 130)"><rect x="194" y="58" width="12" height="70" fill="#a9b4c9"/><circle cx="200" cy="134" r="20" fill="${B}"/><circle cx="200" cy="164" r="27" fill="${B}"/><circle cx="200" cy="150" r="9" fill="#0b1020"/></g>` + tx(200, 216, 'the chords', B, 16)) +
  lay(2, `<circle cx="318" cy="96" r="22" fill="#a9b4c9"/><path d="M308 114l20 0 -5 62h-10z" fill="#e8edf7"/>` + tx(318, 196, 'practise', V, 16)) + lay(3, `<path d="M60 262h280l24 24H36z" fill="${R}"/>` + tx(200, 252, 'on stage', R, 22)),
  [['Un vers într-un caiet', Y], ['Acordurile', B], ['Repetiția', V], ['Pe scenă', R]], [['One line', 'Mara pornește de la un singur vers.'], ['The chords', 'Apoi caută acordurile la chitară.'], ['Practice', 'O oră sau o lună, depinde de piesă.'], ['The stage', 'Din vreo 30 de piese, a cântat în public șase.']]);
mountCards($('#carti'), [
  ['a singer-songwriter', 'un cantautor', 'Cântă ce scrie singur.'], ['the lyrics', 'versurile', 'La plural.'], ['a chord', 'un acord', '/kɔːd/: *h* nu se aude.'], ['a line', 'un vers, un rând', ''], ['a notebook', 'un caiet', 'Nu „notebook” ca laptop.'],
  ['the audience', 'publicul', '/ˈɔːdiəns/'], ['on stage', 'pe scenă', 'Fără *the*.'], ['in public', 'în public', ''], ['embarrassed', 'rușinat, stânjenit', 'Cu doi *r* și doi *s*.'], ['to give back', 'a înapoia', '*Give it back!*'],
]);
mountEvidence($('#text'), $('#dovezi'), [
  ['When did Mara start playing the guitar?', 1, '*Since I was eight*: de la opt ani.'], ['What does she write first?', 4, 'Un vers care îi place.'], ['How many songs has she written?', 7, 'Vreo treizeci: *about thirty*.'],
  ['What went wrong last spring?', 10, 'A uitat versurile.'], ['Who helped her on stage?', 11, 'Publicul a început să cânte.'], ['What is the new song about?', 14, 'Despre radioul bunicii.'],
]);
mountSort($('#sort'), {
  bins: [['t', 'True'], ['f', 'False'], ['d', "Doesn't say"]],
  items: [["Mara's first guitar belonged to her uncle.", 't', 'My uncle left his old guitar'], ['She has played six songs in public.', 't', "I've only played six of them in public"], ['She has already finished the new song.', 'f', "I haven't found the last line yet"], ['Every song takes her an hour.', 'f', 'Uneori durează o lună.'], ['She also plays the piano.', 'd', 'Textul vorbește doar despre chitară.'], ['Her uncle is a famous musician.', 'd', 'Textul nu spune ce meserie are.']],
});
mountOrder($('#ordine'), [
  { ro: 'De cât timp cânți la chitară?', w: ['How long', 'have', 'you', 'been playing', 'the guitar'], x: ['How many'], e: '*How long* + *have you been* + -ing.' },
  { ro: 'Câte cântece ai scris?', w: ['How many', 'songs', 'have', 'you', 'written'], x: ['How long'], e: '*How many* + plural.' },
]);
mountWrite($('#scrieQ'), [
  ['Completează cu un cuvânt: *She sings very …* („bine”)', ['well', 'She sings very well'], 'Nu *good*: descrie verbul.'],
  ['Pune verbul *forget* la past simple: *I … the lyrics last night.*', ['forgot', 'I forgot the lyrics last night'], 'Verb neregulat.'],
]);
quest();
