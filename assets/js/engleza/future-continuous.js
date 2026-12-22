import { $, lesson, box, lay, layers, ln, mountLab, mountOrder, mountSort, mountWrite, tx } from './kit.js';
const quest = lesson('future-continuous');
const Y = '#ffd23f', B = '#5ad1ff', V = '#4ade80';
layers('hero', ln([30, 176], [370, 176], '#2a3557', 6) + [['9:00', 80], ['10:00', 200], ['11:00', 320]].map(([t, x]) => `<circle cx="${x}" cy="176" r="6" fill="#a9b4c9"/>` + tx(x, 210, t, '#e8edf7', 18)).join('') + lay(0, `<rect x="80" y="164" width="240" height="24" rx="12" fill="${B}"/>` + tx(200, 146, 'flying to Rome', B, 20)) + lay(1, `<circle cx="200" cy="176" r="12" fill="${Y}" stroke="#111a2e" stroke-width="4"/>` + tx(200, 100, 'this time tomorrow', Y, 21)) + lay(2, box(200, 256, 330, "I'll be flying to Rome.", V, 46, 22)),
  [['O acțiune care durează', B], ['Un moment din mijloc', Y], ['will + be + flying', V]], [['Zborul', 'Începe la 9 și se termină la 11.'], ['Ora 10', 'E la mijloc: acțiunea e în desfășurare.'], ['Propoziția', 'will + be + verb-ing']]);
const C = [['I', 'Eu', ['dorm', 'scriu un test', 'mănânc de prânz', 'mă uit la un film']], ['Ana', 'Ana', ['doarme', 'scrie un test', 'mănâncă de prânz', 'se uită la un film']], ['we', 'Noi', ['dormim', 'scriem un test', 'mâncăm de prânz', 'ne uităm la un film']]], H = [['At six in the morning', 'sleeping', 'La șase dimineața', 'sleep'], ['At ten', 'writing a test', 'La zece', 'write a test'], ['At one', 'having lunch', 'La unu', 'have lunch'], ['At eight in the evening', 'watching a film', 'La opt seara', 'watch a film']];
mountLab($('#lab'), [['Ora de mâine', ['6:00', '10:00', '13:00', '20:00']], ['Cine', ['*I*', '*Ana*', '*we*']]], (h, c) => ({ t: `${H[h][0]}, ${C[c][0]} will be ${H[h][1]}.`, x: `${C[c][0][0].toUpperCase() + C[c][0].slice(1)} will be ${H[h][3]}.`, ro: `${H[h][2]}, mâine: ${C[c][1].toLowerCase() === 'ana' ? 'Ana' : C[c][1].toLowerCase()} ${C[c][2][h]}.`, e: '*will be* e la fel la toate persoanele.' }));
mountSort($('#sort'), {
  bins: [['c', "I'll be …ing"], ['w', "I'll …"]],
  items: [["Don't call at eight: … (have) dinner.", 'c', "I'll be having: în desfășurare la opt."], ['This time next week … (lie) on the beach.', 'c', "I'll be lying: în mijlocul vacanței."], ['At midnight … (sleep).', 'c', "I'll be sleeping."], ["You dropped your keys. … (get) them!", 'w', "I'll get: hotărâre pe loc."], ['I promise … (tell) you the truth.', 'w', "I'll tell: promisiune."], ["It's cold in here. … (close) the window.", 'w', "I'll close: pe loc."]],
});
mountOrder($('#ordine'), [
  { ro: 'Mâine la ora asta voi înota în mare.', w: ['This time', 'tomorrow', "I'll", 'be', 'swimming', 'in the sea'], ok: ["I'll be swimming in the sea this time tomorrow"], x: ['swim'], e: '*will be* + -ing.' },
  { ro: 'Ce vei face la șase?', w: ['What', 'will', 'you', 'be', 'doing', 'at six'], ok: ['what will you be doing at six'], x: ['do'], e: '*Will* trece înaintea lui *you*.' },
  { ro: 'Duminică nu voi munci.', w: ['I', "won't", 'be', 'working', 'on Sunday'], ok: ["on Sunday I won't be working"], x: ["don't"], e: '*won\'t be* + -ing.' },
]);
mountWrite($('#scrieQ'), [
  ['*At nine tomorrow, she … (travel) to Cluj.*', ['will be travelling', "'ll be travelling", 'will be traveling', "she'll be travelling", 'she will be travelling'], '*will be* + -ing; în engleza britanică, cu doi *l*.'],
  ['Completează cu un cuvânt: *They\'ll … playing football at five.*', ['be', "They'll be playing football at five"], 'Lipsește o piesă din rețetă.'],
  ['Corectează: *I\'ll be sit in the front row.* Scrie propoziția corectă.', ["I'll be sitting in the front row.", 'I will be sitting in the front row.'], 'Doi *t*.'],
]);
quest();
