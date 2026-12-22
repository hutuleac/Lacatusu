import { $, lesson, heroRows, mountCards, mountLab, mountOrder, mountWrite } from './kit.js';
const quest = lesson('present-perfect');
heroRows([
  ['see', 'have seen', '#ffd23f', 'saw e past simple', 'see', 'see, saw, seen: la present perfect folosești a treia formă.'], ['eat', 'have eaten', '#5ad1ff', 'ate e past simple', 'eat', 'eat, ate, eaten.'],
  ['visit', 'have visited', '#4ade80', 'Verb regulat: tot -ed', 'visit', 'La verbele regulate, participiul e la fel ca past simple.'], ['she', 'has seen', '#c084fc', 'he, she, it cer has', 'has', 'She has seen it. Pe scurt: she\'s seen it.'],
]);
const S = [['I', 0], ['Vlad', 1], ['We', 0], ['Vlad and Ana', 0]], V = [['ridden a camel', 'mers pe cămilă'], ['broken a window', 'spart un geam'], ['written a song', 'scris un cântec']];
const R = [['Am', 'Vlad a', 'Am', 'Vlad și Ana au'], ['N-am', 'Vlad n-a', 'N-am', 'Vlad și Ana n-au'], ['Am', 'A', 'Am', 'Au']];
mountLab($('#lab'), [['Cine', S.map(s => `*${s[0]}*`), 1], ['Ce', V.map(v => `*${v[0]}*`)], ['Forma', ['Afirmativ', 'Negativ', 'Întrebare']]], (s, v, f) => {
  const [n, h] = S[s], a = h ? 'has' : 'have', low = n === 'We' ? 'we' : n, q = ['', 'Vlad ', '', 'Vlad și Ana '][s];
  return { t: f === 2 ? `${a[0].toUpperCase() + a.slice(1)} ${low} ${V[v][0]}?` : `${n} ${a}${f ? "n't" : ''} ${V[v][0]}.`, ro: f === 2 ? `${R[2][s]} ${q}${V[v][1]}?` : `${R[f][s]} ${V[v][1]}.${s === 2 ? ' (noi)' : ''}`, e: h ? '*Vlad* = *he*, deci *has*.' : 'Aici se folosește *have*.' };
});
mountCards($('#carti'), [
  ['go, went, gone', 'a merge', 'Și *been*, dacă s-a întors.'], ['see, saw, seen', 'a vedea', ''], ['eat, ate, eaten', 'a mânca', ''], ['write, wrote, written', 'a scrie', 'Cu doi *t*.'], ['fly, flew, flown', 'a zbura', ''],
  ['ride, rode, ridden', 'a călări, a merge pe', 'Cu doi *d*.'], ['meet, met, met', 'a întâlni', ''], ['win, won, won', 'a câștiga', ''], ['drink, drank, drunk', 'a bea', '*i, a, u*'], ['break, broke, broken', 'a sparge', ''],
]);
mountOrder($('#ordine'), [
  { ro: 'Sora mea a scris o carte.', w: ['My sister', 'has', 'written', 'a book'], x: ['wrote'], e: '*has* + participiul: *written*.' },
  { ro: 'N-am văzut filmul ăsta.', w: ['I', "haven't", 'seen', 'this film'], x: ['saw'], e: '*see, saw, seen*' },
  { ro: 'Au ajuns?', w: ['Have', 'they', 'arrived'], x: ['did'], e: 'Întrebarea începe cu *Have*.' },
]);
mountWrite($('#scrieQ'), [
  ['Scrie participiul verbului *eat*.', ['eaten'], '*eat, ate, …*'],
  ['*have* sau *has*? *My parents … bought a new car.*', ['have', 'My parents have bought a new car'], '*My parents* = *they*.'],
  ['*been* sau *gone*? *Dad isn\'t here. He has … to work.*', ['gone', 'He has gone to work'], 'E plecat acum.'],
]);
quest();
