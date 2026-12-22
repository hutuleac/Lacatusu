import { $, lesson, lay, layers, ln, mountLab, mountOrder, mountSort, mountWrite, tx } from './kit.js';
const quest = lesson('past-continuous');
const Y = '#ffd23f', B = '#5ad1ff', V = '#4ade80';
layers('hero', ln([30, 180], [370, 180], '#2a3557', 6) + [['4:00', 80], ['5:00', 200], ['6:00', 320]].map(([t, x]) => ln([x, 170], [x, 190], '#a9b4c9', 3) + tx(x, 214, t, '#a9b4c9', 16)).join('') +
  lay(0, `<circle cx="200" cy="180" r="11" fill="${Y}"/>` + tx(200, 246, 'five o’clock', Y, 17)) + lay(1, `<rect x="110" y="110" width="180" height="40" rx="12" fill="${B}"/>` + tx(200, 136, 'was reading', '#0b1020', 19)) +
  lay(2, `<path d="M108 130H60M292 130H340" stroke="${B}" stroke-width="5" stroke-dasharray="4 9" stroke-linecap="round"/>`) + lay(3, tx(200, 284, 'I was reading at five o’clock.', V, 19)),
  [['Un moment din trecut', Y], ['Acțiunea era în desfășurare', B], ['A început înainte, a ținut și după'], ['was + verb cu -ing', V]],
  [['Momentul', 'Alegi un moment: ieri, la ora cinci.'], ['Acțiunea', 'Atunci erai în mijlocul ei: was reading.'], ['Marginile', 'Nu spui când a început sau când s-a terminat.'], ['Propoziția', 'was / were + verb cu -ing.']]);
const S = [['I', 'eu', 0], ['Tom', 'Tom', 0], ['We', 'noi', 1], ['The girls', 'fetele', 1]], R = [['Mă uitam la un meci.', 'Tom se uita la un meci.', 'Ne uitam la un meci.', 'Fetele se uitau la un meci.'], ['Nu mă uitam la un meci.', 'Tom nu se uita la un meci.', 'Nu ne uitam la un meci.', 'Fetele nu se uitau la un meci.'], ['Mă uitam la un meci?', 'Se uita Tom la un meci?', 'Ne uitam la un meci?', 'Se uitau fetele la un meci?']];
mountLab($('#lab'), [['Cine', S.map(s => `*${s[0]}*`), 1], ['Forma', ['Afirmativ', 'Negativ', 'Întrebare']]], (s, f) => {
  const [n, , p] = S[s], b = p ? 'were' : 'was', low = n === 'We' ? 'we' : n === 'The girls' ? 'the girls' : n, r = 'watching a match';
  return { t: f === 2 ? `${b[0].toUpperCase() + b.slice(1)} ${low} ${r}?` : `${n} ${b}${f ? "n't" : ''} ${r}.`, ro: R[f][s], e: p ? '*we, you, they* și pluralul cer *were*.' : '*I, he, she, it* cer *was*.' };
});
mountSort($('#sort'), {
  bins: [['a', 'doar + ing'], ['e', 'cade e'], ['d', 'se dublează']],
  items: [['play', 'a', 'playing'], ['study', 'a', 'studying: y rămâne.'], ['read', 'a', 'reading: două vocale, nu dublezi.'], ['make', 'e', 'making'], ['ride', 'e', 'riding'], ['write', 'e', 'writing'], ['run', 'd', 'running'], ['swim', 'd', 'swimming'], ['sit', 'd', 'sitting']],
});
mountOrder($('#ordine'), [
  { ro: 'Ce făceai aseară la opt?', w: ['What', 'were', 'you', 'doing', 'at eight', 'last night'], x: ['did'], e: '*were* + *you* + verb cu -ing.' },
  { ro: 'Nu ploua ieri la prânz.', w: ['It', "wasn't", 'raining', 'at noon', 'yesterday'], ok: ["yesterday at noon it wasn't raining", "at noon yesterday it wasn't raining", "it wasn't raining yesterday at noon"], x: ["weren't"], e: '*It* cere *was*.' },
  { ro: 'Dormeau când am sosit?', w: ['Were', 'they', 'sleeping', 'when', 'I arrived'], ok: ['when I arrived were they sleeping'], x: ['was'], e: '*they* cere *were*.' },
]);
mountWrite($('#scrieQ'), [
  ['Scrie forma cu -ing a verbului *swim*.', ['swimming'], 'Se dublează ultima literă.'],
  ['Pune verbul *ride* la past continuous: *She … her bike at six o\'clock.*', ['was riding', 'She was riding her bike at six o\'clock'], '*She* cere *was*, iar *e* de la sfârșit cade.'],
  ['Pune verbul *play* la past continuous: *They … chess all afternoon.*', ['were playing', 'They were playing chess all afternoon'], '*They* cere *were*.'],
]);
quest();
