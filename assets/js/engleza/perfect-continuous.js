import { $, lesson, lay, layers, ln, mountLab, mountOrder, mountSort, mountWrite, tx } from './kit.js';
const quest = lesson('perfect-continuous');
const Y = '#ffd23f', B = '#5ad1ff', V = '#4ade80';
layers('hero', ln([30, 180], [370, 180], '#2a3557', 6) + lay(0, `<circle cx="80" cy="180" r="10" fill="${Y}"/>` + tx(80, 214, '2021', Y, 19)) + lay(1, `<path d="M80 154C140 100 260 100 316 150" fill="none" stroke="${B}" stroke-width="8" stroke-linecap="round"/><path d="M304 136l18 20-26 2z" fill="${B}"/>` + tx(200, 98, 'have been learning', B, 21)) +
  lay(2, `<circle cx="326" cy="180" r="10" fill="${V}"/>` + tx(326, 214, 'now', V, 19)) + lay(3, tx(200, 252, 'since 2021', Y, 20) + tx(200, 282, 'for five years', V, 20)),
  [['A început în 2021', Y], ['A ținut tot timpul', B], ['Și încă ține', V], ['since + începutul, for + durata']],
  [['The start', 'Ai început engleza în 2021.'], ['The activity', 'have been + verb cu -ing.'], ['Now', 'Încă înveți: de aceea nu e past simple.'], ['for / since', 'since 2021 sau for five years.']]);
const S = [['I', 'Aștept', 0], ['Eva', 'Eva așteaptă', 1], ['We', 'Așteptăm', 0]], T = [['for ten minutes', 'de zece minute', 'zece minute = durată, deci *for*.'], ['for hours', 'de ore întregi', '*hours* = durată, deci *for*.'], ["since three o'clock", 'de la ora trei', 'Ora trei = începutul, deci *since*.'], ['since lunch', 'de la prânz', 'Prânzul = începutul, deci *since*.']];
mountLab($('#lab'), [['Cine', S.map(s => `*${s[0]}*`)], ['De când', T.map(t => t[1])]], (s, t) => ({ t: `${S[s][0]} ${S[s][2] ? 'has' : 'have'} been waiting ${T[t][0]}.`, x: s === 1 ? `Eva is waiting ${T[t][0]}.` : '', ro: `${S[s][1]} ${T[t][1]}.`, e: T[t][2] }));
mountSort($('#sort'), {
  bins: [['f', 'for'], ['s', 'since']],
  items: [['… two weeks', 'f', 'Durată.'], ['… a long time', 'f', 'Durată.'], ['… ages', 'f', 'Durată: „de o veșnicie”.'], ['… 2020', 's', 'Începutul.'], ['… last summer', 's', 'Începutul.'], ['… I was six', 's', 'Începutul: de când aveam șase ani.'], ['… Monday', 's', 'Începutul.'], ['… half an hour', 'f', 'Durată.']],
});
mountOrder($('#ordine'), [
  { ro: 'De cât timp plouă?', w: ['How long', 'has', 'it', 'been', 'raining'], x: ['is'], e: '*How long has it been* + -ing.' },
  { ro: 'Locuim aici din 2019.', w: ['We', 'have been', 'living', 'here', 'since', '2019'], x: ['for'], e: '2019 e începutul: *since*.' },
  { ro: 'O cunosc de ani de zile.', w: ["I've", 'known', 'her', 'for', 'years'], x: ['been knowing'], e: '*know* e verb de stare: fără -ing.' },
]);
mountWrite($('#scrieQ'), [
  ['*for* sau *since*? *He\'s been sleeping … nine o\'clock.*', ['since', "He's been sleeping since nine o'clock"], 'Ora nouă e începutul.'],
  ['*She … (practise) for two hours.* Pune verbul la present perfect continuous.', ['has been practising', "'s been practising", 'She has been practising for two hours', "She's been practising for two hours"], '*has been* + -ing.'],
  ['Completează cu două cuvinte: *… … have you been learning English?*', ['How long', 'How long have you been learning English?'], '„De cât timp?”'],
]);
quest();
