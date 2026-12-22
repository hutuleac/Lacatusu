import { $, lesson, lay, layers, ln, mountCards, mountEvidence, mountOrder, mountSort, mountWrite, tx } from './kit.js';
const quest = lesson('hot-topic');
const D = [['homes', 61, '#ff6b5e'], ['restaurants', 26, '#ffd23f'], ['shops', 13, '#5ad1ff']];
layers('hero', ln([40, 236], [360, 236], '#2a3557', 6) + D.map(([t, v, c], i) => lay(i, `<rect x="${62 + i * 104}" y="${234 - v * 2.4}" width="68" height="${v * 2.4}" rx="6" fill="${c}"/>` + tx(96 + i * 104, 224 - v * 2.4, v + '%', c, 21) + tx(96 + i * 104, 262, t, '#e8edf7', 16))).join(''),
  D.map(([t, v, c]) => [{ homes: 'Casele oamenilor', restaurants: 'Restaurante și cantine', shops: 'Magazine' }[t] + ': ' + v + '%', c]), [['Homes', 'Peste jumătate din mâncarea aruncată vine din case.'], ['Restaurants', 'Cam un sfert vine din restaurante și cantine.'], ['Shops', 'Cea mai mică parte din cele trei.']]);
mountCards($('#carti'), [
  ['to throw away', 'a arunca (la gunoi)', '*throw, threw, thrown*'], ['to waste', 'a risipi', '*waste food, waste time*'], ['rubbish', 'gunoi', 'În SUA: *trash, garbage*.'], ['to weigh', 'a cântări', '/weɪ/: *gh* nu se aude.'], ['a tonne', 'o tonă', '1000 kg'],
  ['a portion', 'o porție', ''], ['to share', 'a împărți', ''], ['a change', 'o schimbare', '*make a change*'], ['the planet', 'planeta', ''], ['per cent', 'la sută', '*61 per cent*'],
]);
mountEvidence($('#text'), $('#dovezi'), [
  ['Where does most of the wasted food come from?', 1, 'Din casele noastre: 61%.'], ['How long did the first test take?', 3, '*For one week*: o săptămână.'], ['What did pupils leave on their plates?', 4, 'Mai ales pâine și salată.'],
  ['What can you do if you\'re still hungry?', 6, 'Poți cere în plus: *you can ask for more*.'], ['Did the changes work?', 8, 'Da: de la 84 de kilograme la 39.'],
]);
mountSort($('#sort'), {
  bins: [['f', 'Fapt'], ['p', 'Părere']],
  items: [['The team weighed 84 kilos of food.', 'f', 'S-a cântărit.'], ['61% of this waste comes from homes.', 'f', 'O cifră din studii.'], ['The new portions are smaller.', 'f', 'Se poate măsura.'], ['School salad is horrible.', 'p', 'horrible: gustul cuiva.'], ['Everybody should have a share table.', 'p', 'should: ce crede cineva.'], ['I think the club is brilliant.', 'p', 'I think = părere.']],
});
mountOrder($('#ordine'), [
  { ro: 'Nu arunca pâinea!', w: ["Don't", 'throw', 'the bread', 'away'], ok: ["don't throw away the bread"], x: ['off'], e: '*throw away* = a arunca la gunoi.' },
  { ro: 'Risipim multă mâncare.', w: ['We', 'waste', 'a lot of', 'food'], x: ['foods'], e: '*food* e nenumărabil aici.' },
]);
mountWrite($('#scrieQ'), [['Pune verbul *throw* la past simple: *She … the box away.*', ['threw', 'She threw the box away'], '*throw, …, thrown*'], ['84 de kilograme au devenit 39. Cu câte kilograme mai puțin? Scrie numărul în cifre.', ['45', 'forty-five'], '84 − 39.']]);
quest();
