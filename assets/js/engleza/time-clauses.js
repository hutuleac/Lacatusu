import { $, lesson, lay, layers, ln, mountCards, mountLab, mountOrder, mountSort, mountWrite, tx } from './kit.js';
const quest = lesson('time-clauses');
const Y = '#ffd23f', B = '#5ad1ff', V = '#4ade80', P = '#c084fc';
layers('hero', ln([30, 176], [370, 176], '#2a3557', 6) + lay(0, `<circle cx="200" cy="176" r="13" fill="${Y}"/>` + tx(200, 146, 'I get home', Y, 21)) + lay(1, `<rect x="44" y="196" width="140" height="24" rx="8" fill="${B}"/>` + tx(110, 246, 'before / until', B, 18)) +
  lay(2, `<circle cx="222" cy="208" r="12" fill="${V}"/>` + tx(222, 284, 'as soon as', V, 18) + ln([222, 224], [222, 262], V, 3)) + lay(3, `<rect x="244" y="196" width="112" height="24" rx="8" fill="${P}"/>` + tx(306, 246, 'after', P, 18)),
  [['Momentul: ajung acasă', Y], ['Înainte: before, until', B], ['Imediat: as soon as', V], ['După: after', P]], [['The moment', 'I get home: prezent, chiar dacă e în viitor.'], ['before / until', 'before = înainte să; until = tot timpul, până când.'], ['as soon as', 'Chiar în clipa aceea: imediat ce.'], ['after', 'Mai târziu, după ce ajung.']]);
const T = [['when', 'când', 'Momentul, fără grabă.'], ['as soon as', 'imediat ce', 'Fără nicio pauză.'], ['after', 'după ce', 'Mai târziu decât momentul.'], ['before', 'înainte să', 'Mai devreme decât momentul.']], A = [["I'll have a shower", 'O să fac un duș', ['the match finishes', 'se termină meciul', 'se termine meciul']], ["We'll call you", 'O să te sunăm', ['the train leaves', 'pleacă trenul', 'plece trenul']]];
mountLab($('#lab'), [['Planul', ['dușul', 'telefonul']], ['Legătura', T.map(t => `*${t[0]}*`)]], (a, t) => ({ t: `${A[a][0]} ${T[t][0]} ${A[a][2][0]}.`, ro: `${A[a][1]} ${T[t][1]} ${A[a][2][t === 3 ? 2 : 1]}.`, e: T[t][2] + ' Verbul rămâne la prezent.' }));
mountCards($('#carti'), [['when', 'când', '*when I grow up*'], ['as soon as', 'imediat ce', ''], ['until', 'până când', 'Pe scurt: *till*.'], ['before', 'înainte să', ''], ['after', 'după ce', ''], ['while', 'în timp ce', '']], 6);
mountSort($('#sort'), {
  bins: [['u', 'until'], ['b', 'before'], ['a', 'as soon as']],
  items: [["Don't open your eyes … I say 'now'!", 'u', 'Tot timpul, până spun.'], ["We'll wait here … the rain stops.", 'u', 'Tot timpul, până se oprește.'], ['Brush your teeth … you go to bed.', 'b', 'Întâi dinții, apoi patul.'], ["I'll check the map … we leave.", 'b', 'Întâi harta, apoi plecarea.'], ["I can't wait! I'll open it … it arrives!", 'a', 'În aceeași clipă.'], ["Phone me … you know. It's urgent!", 'a', 'Imediat: e urgent.']],
});
mountOrder($('#ordine'), [
  { ro: 'Când o să fiu mare, o să fiu pilot.', w: ['When', 'I', 'grow up', "I'll", 'be', 'a pilot'], ok: ["I'll be a pilot when I grow up"], x: ['will grow up'], e: 'După *when*: prezentul.' },
  { ro: 'O să te sun imediat ce ajung.', w: ["I'll", 'call', 'you', 'as soon as', 'I', 'arrive'], ok: ["as soon as I arrive I'll call you"], x: ["I'll arrive"], e: 'După *as soon as*: prezentul.' },
  { ro: 'Stai aici până se întoarce mama.', w: ['Stay', 'here', 'until', 'Mum', 'comes back'], x: ['will come back'], e: 'După *until*: prezentul.' },
]);
mountWrite($('#scrieQ'), [
  ['*I\'ll tell her when she … (come) home.*', ['comes', "I'll tell her when she comes home"], 'Prezent, la *she*.'],
  ['Completează cu un cuvânt: *Wait … I\'m ready.* („până când”)', ['until', 'till', "Wait until I'm ready"], 'Cinci litere sau forma scurtă, de patru.'],
  ['Corectează: *After we will eat, we\'ll play.* Scrie propoziția corectă.', ["After we eat, we'll play.", 'After we eat, we will play.', "After we've eaten, we'll play."], 'Un singur *will*.'],
]);
quest();
