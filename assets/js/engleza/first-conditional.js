import { $, lesson, box, lay, layers, mountLab, mountOrder, mountSort, mountWrite, tx } from './kit.js';
const quest = lesson('first-conditional');
const Y = '#ffd23f', B = '#5ad1ff', V = '#4ade80';
layers('hero', lay(0, box(110, 120, 176, 'If it rains,', Y, 54, 22) + tx(110, 172, 'prezent', Y, 17)) + lay(1, `<path d="M202 120h34M226 108l14 12-14 12" fill="none" stroke="#e8edf7" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`) + lay(1, box(306, 120, 124, "we'll stay", B, 54, 20) + tx(306, 172, 'will + verb', B, 17)) + lay(2, box(200, 232, 330, "We'll stay if it rains.", V, 50, 22) + tx(200, 282, 'fără virgulă', V, 16)),
  [['Condiția: if + prezent', Y], ['Urmarea: will + verb', B], ['Întorci ordinea', V]], [['Condiția', 'După if nu pui will, deși e vorba de viitor.'], ['Urmarea', "Aici stă viitorul: we'll stay."], ['Invers', 'Când if ajunge la mijloc, virgula dispare.']]);
const L = [["you don't drink water", "you'll get a headache", 'nu bei apă', 'o să te doară capul'], ['she practises every day', "she'll get better", 'exersează în fiecare zi', 'ea o să devină mai bună'], ['it snows tonight', "we'll build a snowman", 'ninge la noapte', 'facem un om de zăpadă']];
mountLab($('#lab'), [['Situația', ['apă', 'exercițiu', 'zăpadă']], ['Ordinea', ['*If* la început', '*if* la mijloc']]], (i, o) => { const [c, r, cr, rr] = L[i]; return o ? { t: `${r[0].toUpperCase() + r.slice(1)} if ${c}.`, ro: `${rr[0].toUpperCase() + rr.slice(1)} dacă ${cr}.`, e: 'Fără virgulă când *if* e la mijloc.' } : { t: `If ${c}, ${r}.`, ro: `Dacă ${cr}, ${rr}.`, e: 'Virgulă după condiție.' }; });
mountSort($('#sort'), {
  bins: [['p', 'Prezent'], ['w', 'will + verb']],
  items: [['If you (eat) that, you\'ll feel sick.', 'p', 'eat: după if.'], ["If she (not / hurry), she'll be late.", 'p', "doesn't hurry: după if."], ["We'll miss the bus if we (not / run).", 'p', "don't run: după if."], ['If you ask nicely, he (help).', 'w', 'will help: urmarea.'], ['I (call) you if I need you.', 'w', 'will call: urmarea.'], ["If it's sunny, we (go) swimming.", 'w', 'will go: urmarea.'], ["You (not / sleep) well if you drink cola.", 'w', "won't sleep: urmarea."]],
});
mountOrder($('#ordine'), [
  { ro: 'Dacă mă ajuți, terminăm mai repede.', w: ['If', 'you', 'help', 'me', "we'll", 'finish', 'faster'], ok: ["we'll finish faster if you help me"], x: ["you'll"], e: 'După *if*: prezentul.' },
  { ro: 'O să fie supărată dacă nu vii.', w: ["She'll", 'be', 'upset', 'if', 'you', "don't", 'come'], ok: ["if you don't come she'll be upset"], x: ["won't"], e: 'După *if*: *don\'t come*.' },
  { ro: 'Ce faci dacă plouă?', w: ['What', 'will', 'you', 'do', 'if', 'it rains'], ok: ['if it rains what will you do'], x: ['it will rain'], e: 'Întrebarea stă în urmare: *will you do*.' },
]);
mountWrite($('#scrieQ'), [
  ['*If he … (not / sleep), he\'ll be tired.*', ["doesn't sleep", 'does not sleep', "If he doesn't sleep, he'll be tired"], 'Present simple, la *he*.'],
  ['*If you touch it, it … (break).*', ['will break', "'ll break", 'If you touch it, it will break', "If you touch it, it'll break"], 'Urmarea: *will*.'],
  ['Corectează: *If I will see him, I\'ll tell him.* Scrie propoziția corectă.', ["If I see him, I'll tell him.", 'If I see him, I will tell him.'], 'Un singur *will*.'],
]);
quest();
