import { $, lesson, lay, layers, ln, mountCards, mountEvidence, mountOrder, mountSort, mountWrite, tx } from './kit.js';
const quest = lesson('world-today');
const D = [['1950', 2.6, '#5ad1ff'], ['2022', 8, '#ffd23f'], ['2080s', 10.3, '#c084fc']];
layers('hero', ln([40, 246], [360, 246], '#2a3557', 6) + D.map(([t, v, c], i) => lay(i, `<rect x="${62 + i * 104}" y="${244 - v * 14}" width="68" height="${(v * 14).toFixed(1)}" rx="6" fill="${c}"/>` + tx(96 + i * 104, 236 - v * 14, v, c, 22) + tx(96 + i * 104, 272, t, '#e8edf7', 18))).join('') + tx(92, 84, 'billion people', '#a9b4c9', 16),
  [['1950: 2,6 miliarde', D[0][2]], ['2022: 8 miliarde', D[1][2]], ['Prognoza ONU: 10,3 miliarde', D[2][2]]], [['1950', 'two point six billion'], ['2022', 'eight billion: în noiembrie 2022.'], ['The 2080s', 'ten point three billion: o prognoză, nu o promisiune.']]);
mountCards($('#carti'), [
  ['a billion', 'un miliard', 'Nu „bilion”!'], ['to reach', 'a ajunge la', '*reach 10 billion*'], ['to fall', 'a scădea, a cădea', 'Opusul: *rise*.'], ['more than half', 'mai mult de jumătate', '*half*: *l* nu se aude.'], ['traffic', 'trafic', 'Nenumărabil.'],
  ['a pavement', 'un trotuar', 'În SUA: *sidewalk*.'], ['a bench', 'o bancă (în parc)', 'Banca de bani: *a bank*.'], ['a forecast', 'o prognoză', '*the weather forecast*'], ['a guess', 'o presupunere', '*Guess what!*'], ['a mayor', 'un primar', '/meə/'],
]);
mountEvidence($('#text'), $('#dovezi'), [
  ['How many people were there in 1950?', 0, 'Vreo 2,6 miliarde.'], ['When will the population start to fall?', 2, 'După ce ajunge la 10,3 miliarde, în anii 2080.'], ['Where do most people live?', 4, 'Mai mult de jumătate, în orașe.'],
  ['What are some towns changing for older people?', 8, 'Trotuare mai late, mai multe bănci, semafoare mai lente.'], ['Can we be sure about a forecast?', 10, 'Nu: e o presupunere atentă.'],
]);
mountSort($('#sort'), {
  bins: [['t', 'thousand'], ['m', 'million'], ['b', 'billion']],
  items: [['5 000', 't', 'five thousand'], ['19 000', 't', 'nineteen thousand'], ['300 000', 't', 'three hundred thousand'], ['2 000 000', 'm', 'two million'], ['19 000 000', 'm', 'nineteen million'], ['1 000 000 000', 'b', 'one billion'], ['8 000 000 000', 'b', 'eight billion']],
});
mountOrder($('#ordine'), [
  { ro: 'Mai mult de jumătate dintre noi trăim la oraș.', w: ['More than', 'half', 'of us', 'live', 'in cities'], x: ['lives'], e: '*half of us*: plural, deci *live*.' },
  { ro: 'Nimeni nu știe exact.', w: ['Nobody', 'knows', 'exactly'], x: ["doesn't"], e: '*Nobody* e deja negativ.' },
]);
mountWrite($('#scrieQ'), [['Scrie în cuvinte: 3 000 000 = *three …*', ['million', 'three million'], 'Fără -s după număr.'], ['Scrie în cuvinte numărul *2.6*.', ['two point six'], 'Punctul se citește *point*.'], ['Opusul lui *rise*, pentru numere: *The number will rise, then …*', ['fall', 'go down', 'drop', 'decrease', 'it will fall'], '„A scădea”.']]);
quest();
