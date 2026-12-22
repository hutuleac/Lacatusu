import { $, lesson, lay, layers, mountCards, mountOrder, mountSort, mountWrite, tx } from './kit.js';
const quest = lesson('transport');
const Y = '#ffd23f', B = '#5ad1ff', V = '#4ade80';
layers('hero', lay(0, `<rect x="40" y="80" width="190" height="80" rx="14" fill="${Y}"/>` + [56, 98, 140].map(x => `<rect x="${x}" y="94" width="34" height="28" rx="5" fill="#0b1020"/>`).join('') + `<rect x="186" y="94" width="30" height="66" rx="4" fill="#0b1020"/><circle cx="80" cy="162" r="14" fill="#a9b4c9"/><circle cx="162" cy="162" r="14" fill="#a9b4c9"/>`) + lay(1, tx(308, 112, 'get on', Y, 24) + tx(308, 148, 'get off', Y, 24)) +
  lay(2, `<path d="M50 248v-22q0-10 12-12l22-4 20-26h62l22 28 22 5q8 2 8 11v20z" fill="${B}"/><path d="M96 208l14-17h22v17zM140 208v-17h22l13 17z" fill="#0b1020"/><circle cx="88" cy="250" r="14" fill="#a9b4c9"/><circle cx="180" cy="250" r="14" fill="#a9b4c9"/>`) + lay(3, tx(308, 218, 'get in', B, 24) + tx(308, 254, 'get out of', B, 24)),
  [['Un autobuz: poți merge în picioare', Y], ['get on, get off', Y], ['O mașină: te așezi direct', B], ['get in, get out of', B]],
  [['a bus', 'La fel: a train, a plane, a ship.'], ['on / off', 'Get on the bus here. Get off at the park.'], ['a car', 'La fel: a taxi.'], ['in / out of', 'Get in the car! We got out of the taxi.']]);
mountCards($('#carti'), [
  ['a platform', 'un peron', '*Platform 3*'], ['a return ticket', 'un bilet dus-întors', '*a single* = doar dus'], ['to catch', 'a prinde (un autobuz)', '*catch, caught, caught*'], ['to miss', 'a pierde (un autobuz)', 'Nu *lose*!'], ['a delay', 'o întârziere', '*a ten-minute delay*'],
  ['the underground', 'metroul', 'La Londra și *the Tube*.'], ['a ferry', 'un feribot', 'Trece mașini peste apă.'], ['a passenger', 'un pasager', '/ˈpæsɪndʒə/'], ['a traffic jam', 'un ambuteiaj', '*jam* înseamnă și gem.'], ['a helmet', 'o cască', 'Pe bicicletă.'],
]);
mountSort($('#sort'), {
  bins: [['o', 'get on / off'], ['i', 'get in / out of']],
  items: [['a bus', 'o', 'get on a bus'], ['a train', 'o', 'get on a train'], ['a plane', 'o', 'get on a plane'], ['a bike', 'o', 'get on a bike: stai pe ea.'], ['a car', 'i', 'get in a car'], ['a taxi', 'i', 'get in a taxi']],
});
mountSort($('#sort2'), {
  bins: [['b', 'by'], ['o', 'on'], ['i', 'in']],
  items: [['… train', 'b', 'by train: fără articol.'], ['… plane', 'b', 'by plane'], ['… boat', 'b', 'by boat'], ['… foot', 'o', 'on foot'], ['… the bus', 'o', 'on the bus: cu articol.'], ['… my dad\'s car', 'i', "in my dad's car"], ['… a taxi', 'i', 'in a taxi']],
});
mountOrder($('#ordine'), [
  { ro: 'Merg la școală pe jos.', w: ['I', 'go', 'to school', 'on', 'foot'], x: ['by'], e: '*on foot*.' },
  { ro: 'Grăbește-te sau pierdem trenul!', w: ['Hurry up', 'or', "we'll", 'miss', 'the train'], x: ['lose'], e: '*miss the train*.' },
  { ro: 'A coborât din autobuz.', w: ['She', 'got', 'off', 'the bus'], x: ['out of'], e: '*get off a bus*.' },
]);
mountWrite($('#scrieQ'), [
  ['Completează cu un cuvânt: *We went to Vienna … plane.*', ['by', 'We went to Vienna by plane'], 'Vehicul fără articol.'],
  ['Completează cu un cuvânt: *Get … the car, please. We\'re late!*', ['in', 'into', 'Get in the car, please'], 'Te așezi direct.'],
  ['Pune verbul *catch* la past simple: *I … the last bus.*', ['caught', 'I caught the last bus'], 'Verb neregulat, cu *gh*.'],
]);
quest();
