import { $, lesson, box, lay, layers, mountCards, mountEvidence, mountSeq, mountSort, mountWrite, tx } from './kit.js';
const quest = lesson('olympic-games');
const C = ['#ffd23f', '#5ad1ff', '#4ade80', '#c084fc', '#ff6b5e'];
layers('hero', [['776 BC', 'Olympia'], ['1896', 'Athens'], ['1960', 'Paralympics, Rome'], ['1976', 'a perfect ten'], ['2006', 'Montreal pays']].map(([a, t], i) => lay(i, tx(78, 80 + i * 50, a, C[i], 20) + box(252, 74 + i * 50, 220, t, C[i], 38, 17))).join(''),
  [['Primele Jocuri cunoscute', C[0]], ['Jocurile moderne', C[1]], ['Primele Jocuri Paralimpice', C[2]], ['Nadia Comăneci', C[3]], ['Stadionul, plătit abia acum', C[4]]],
  [['776 BC', 'Olympia, în Grecia. BC = înainte de Hristos.'], ['1896', 'Atena: vreo 240 de sportivi, toți bărbați.'], ['1960', 'La Roma vin cam 400 de sportivi cu dizabilități.'], ['1976', 'La Montreal, Nadia ia primul 10 din gimnastica olimpică.'], ['2006', 'Montreal termină de plătit stadionul, după 30 de ani.']]);
mountCards($('#carti'), [
  ['an athlete', 'un sportiv', 'Mai larg decât „atlet”.'], ['to take part in', 'a participa la', '*take part in the Games*'], ['to take place', 'a avea loc', '*The Games take place every four years.*'], ['allowed', 'permis', '*You aren\'t allowed to…*'], ['a disability', 'o dizabilitate', '*athletes with disabilities*'],
  ['a stadium', 'un stadion', 'Plural: *stadiums*.'], ['to cost', 'a costa', '*cost, cost, cost*'], ['worth it', 'care merită', '*Is it worth it?*'], ['a gold medal', 'o medalie de aur', '*gold, silver, bronze*'], ['modern', 'modern', '/ˈmɒdən/'],
]);
mountEvidence($('#text'), $('#dovezi'), [
  ['Where did the ancient Games take place?', 0, '*In Olympia, in Greece.*'], ['Why were there no women in 1896?', 2, '*Women weren\'t allowed to take part*: nu aveau voie.'], ['What happened in Rome in 1960?', 4, 'Primele Jocuri Paralimpice.'],
  ['How old was Nadia in 1976?', 5, '*Fourteen*: 14 ani.'], ['What is a problem after the Games?', 7, 'Unele orașe nu pot folosi stadioanele mari.'], ['How long did Montreal pay for its stadium?', 8, 'Treizeci de ani: 1976–2006.'],
]);
mountSort($('#sort'), {
  bins: [['b', 'Fapt bun'], ['r', 'Fapt mai puțin bun'], ['p', 'Părere']],
  items: [['The first Paralympic Games were in 1960.', 'b', 'Se poate verifica și e un pas înainte.'], ['Nadia got a perfect ten in 1976.', 'b', 'Se poate verifica.'], ["Women couldn't take part in 1896.", 'r', 'Se poate verifica și e nedrept.'], ['Montreal paid for its stadium for thirty years.', 'r', 'Se poate verifica: 1976–2006.'], ["I think the Games aren't worth the money.", 'p', 'I think = părere.'], ['The Olympics are the best event in the world.', 'p', 'the best: părerea cuiva.']],
});
mountSeq($('#ordine'), ['The ancient Games take place in Olympia.', 'The modern Games start in Athens.', 'Rome welcomes the first Paralympic Games.', 'Nadia Comăneci gets a perfect ten.', 'Montreal finishes paying for its stadium.'], 'Caută anii în text: 776 BC, 1896, 1960, 1976, 2006.', 'Istoria olimpică e în ordine.');
mountWrite($('#scrieQ'), [
  ['Completează cu un cuvânt: *More than 200 countries take … in the Olympics.* (participă)', ['part', 'More than 200 countries take part in the Olympics'], '*take part in* = a participa.'],
  ['Completează cu un cuvânt: *The Games take … every four years.* (au loc)', ['place', 'The Games take place every four years'], '*take place* = a avea loc.'],
  ['Scrie prescurtarea care înseamnă „înainte de Hristos”.', ['BC', 'BCE'], 'Două litere, după an.'],
]);
quest();
