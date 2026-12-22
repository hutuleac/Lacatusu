import { $, lesson, heroRows, mountCards, mountOrder, mountSort, mountWrite } from './kit.js';
const quest = lesson('making-music');
heroRows([
  ['the guitar', 'a guitarist', '#ffd23f', '-ist', 'guitarist', 'La fel: pianist, violinist, cellist.'], ['the violin', 'a violinist', '#5ad1ff', '-ist', 'violinist', 'She plays the violin.'],
  ['the drums', 'a drummer', '#ff6b5e', '-er, cu doi m', 'drummer', 'La fel: trumpeter, singer.'], ['play the piano', 'play football', '#4ade80', 'the la instrumente, nu la sport', 'the', 'play the piano, dar play football.'],
]);
mountCards($('#carti'), [
  ['the drums', 'tobele, bateria', '*play the drums*'], ['the violin', 'vioara', '/ˌvaɪəˈlɪn/'], ['the keyboard', 'claviatura, orga electronică', 'Și tastatura calculatorului.'], ['the flute', 'flautul', ''], ['the trumpet', 'trompeta', ''], ['the cello', 'violoncelul', '/ˈtʃeləʊ/'], ['the bass guitar', 'chitara bas', '/beɪs/, ca în *base*.'], ['the saxophone', 'saxofonul', 'Pe scurt: *the sax*.'],
]);
mountSort($('#sort'), {
  bins: [['ist', '-ist'], ['er', '-er']],
  items: [['guitar', 'ist', 'guitarist'], ['violin', 'ist', 'violinist'], ['piano', 'ist', 'pianist: cade o.'], ['cello', 'ist', 'cellist: cade o.'], ['drums', 'er', 'drummer: cu doi m.'], ['sing', 'er', 'singer'], ['trumpet', 'er', 'trumpeter'], ['compose', 'er', 'composer']],
});
mountCards($('#carti2'), [
  ['a band', 'o formație, o trupă', ''], ['a tune', 'o melodie', 'Doar sunetele, fără versuri.'], ['the chorus', 'refrenul', '/ˈkɔːrəs/'], ['to rehearse', 'a repeta (pentru concert)', 'Nu *repeat*!'], ['a rehearsal', 'o repetiție', ''], ['to record', 'a înregistra', 'Verbul: accent pe a doua silabă.'], ['an album', 'un album', '*release an album*'], ['live', 'pe viu', '/laɪv/: *a live concert*'], ['a gig', 'un concert mic', 'Cuvânt familiar.'],
], 9);
mountOrder($('#ordine'), [
  { ro: 'Sora mea cântă la vioară.', w: ['My sister', 'plays', 'the', 'violin'], x: ['at'], e: '*play the* + instrument.' },
  { ro: 'Formația repetă în fiecare vineri.', w: ['The band', 'rehearses', 'every', 'Friday'], ok: ['every Friday the band rehearses'], x: ['repeats'], e: '*rehearse* = a repeta pentru concert.' },
  { ro: 'Au înregistrat un album nou.', w: ["They've", 'recorded', 'a new', 'album'], x: ['rehearsed'], e: '*record* = a înregistra.' },
]);
mountWrite($('#scrieQ'), [
  ['Cine cântă la tobe? *a …*', ['drummer', 'a drummer'], 'Cu doi *m*.'], ['Completează cu un cuvânt: *Can you play … piano?*', ['the', 'Can you play the piano?'], 'Articolul de la instrumente.'],
  ['Scrie în engleză: „versurile”.', ['the lyrics', 'lyrics'], 'La plural.'],
]);
quest();
