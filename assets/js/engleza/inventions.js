import { $, lesson, lay, layers, ln, mountCards, mountEvidence, mountOrder, mountSort, tx } from './kit.js';
const quest = lesson('inventions');
const Y = '#ffd23f', B = '#5ad1ff', V = '#4ade80', R = '#ff6b5e';
const far = (x, y, c, spart) => `<circle cx="${x}" cy="${y}" r="38" fill="${c}"/><circle cx="${x}" cy="${y}" r="24" fill="none" stroke="#0b1020" stroke-width="2" opacity=".5"/>` + (spart ? `<path d="M${x + 8} ${y - 40}l-8 26 14 10-10 18 40-4 6-60z" fill="#111a2e"/>` : '');
layers('hero',
  lay(0, far(200, 160, R, true) + tx(200, 240, 'My plates!', R, 20), 1) +
  lay(1, `<circle cx="200" cy="140" r="46" fill="${Y}"/><rect x="182" y="184" width="36" height="22" rx="6" fill="#a9b4c9"/>` + tx(200, 240, 'There must be a better way.', Y, 19), 2) +
  lay(2, `<rect x="90" y="70" width="220" height="180" rx="16" fill="#0e1530" stroke="#a9b4c9" stroke-width="5"/>` + [140, 200, 260].map(x => far(x, 150, '#e8edf7').replaceAll('38', '26').replaceAll('24', '16')).join('')) +
  lay(3, [120, 160, 200, 240, 280].map(x => ln([x, 236], [x, 190], B, 5, 'stroke-dasharray="8 8"')).join('') + tx(200, 278, 'a dishwasher', V, 20)),
  [['Problema', R], ['Ideea', Y], ['Un suport pentru farfurii'], ['Jeturi de apă fierbinte', B]],
  [['Problema', 'Farfuriile vechi se stricau la spălat.'], ['Ideea', 'There must be a better way: trebuie să existe o cale mai bună.'], ['Suportul', 'Fiecare farfurie stă la locul ei și nu se lovește.'], ['Apa', 'Apa fierbinte spală, nu mâinile. Așa merge și azi a dishwasher.']]);
mountCards($('#carti'), [
  ['a plate', 'o farfurie', '/pleɪt/'], ['a servant', 'un servitor', 'Lucra în casa altcuiva.'], ['to damage', 'a strica, a deteriora', '*The plates were damaged.*'], ['to measure', 'a măsura', '/ˈmeʒə/'], ['a fair', 'un târg', '*fair* ca adjectiv înseamnă „corect”.'],
  ['a dishwasher', 'o mașină de spălat vase', '*dishes* = vase'], ['an invention', 'o invenție', 'Verbul: *to invent*.'], ['boring', 'plictisitor', '*a boring job*'], ['to build', 'a construi', '*build, built, built*'], ['a scientist', 'un om de știință', '/ˈsaɪəntɪst/'],
]);
mountEvidence($('#text'), $('#dovezi'), [
  ['What was the problem with the plates?', 1, 'Se deteriorau la spălat: *damaged*.'], ['Why did she build the machine herself?', 2, 'N-a găsit una bună.'], ['When did she get the patent?', 5, '*On 28 December 1886.*'],
  ['Why did hotels buy it before families did?', 7, 'Cele mai multe case nu aveau destulă apă caldă.'], ['Do you have to be a scientist to invent something?', 9, '*You don\'t have to*: nu e nevoie.'],
]);
mountSort($('#sort'), {
  bins: [['t', 'True'], ['f', 'False'], ['d', "Doesn't say"]],
  items: [['Josephine liked inviting people to dinner.', 't', 'loved giving dinner parties'], ['She showed her machine in Chicago.', 't', 'at a big fair in Chicago'], ['She bought a good machine in a shop.', 'f', "she couldn't find a good one"], ['Families were the first to buy it.', 'f', 'Hotelurile și restaurantele au fost primele.'], ['She had three children.', 'd', 'Textul nu vorbește despre copii.'], ['Her machine was blue.', 'd', 'Textul nu spune ce culoare avea.']],
});
mountOrder($('#ordine'), [
  { ro: 'Căuta o mașină care să spele farfurii.', w: ['She', 'looked for', 'a machine', 'that', 'could wash', 'plates'], x: ['looked at'], e: '*look for* = a căuta.' },
  { ro: 'Așa că a hotărât să construiască una.', w: ['So', 'she', 'decided', 'to build', 'one'], x: ['build'], e: 'După *decide* vine *to* + verb.' },
  { ro: 'Nu trebuie să fii om de știință.', w: ['You', "don't have to", 'be', 'a scientist'], x: ["mustn't"], e: '„Nu e nevoie” = *don\'t have to*.' },
]);
quest();
