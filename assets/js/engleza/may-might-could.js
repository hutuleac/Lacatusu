import { $, lesson, box, lay, layers, mountLab, mountOrder, mountSort, mountWrite } from './kit.js';
const quest = lesson('may-might-could');
const Y = '#ffd23f', B = '#5ad1ff', V = '#4ade80', R = '#ff6b5e';
layers('hero', `<rect x="52" y="64" width="16" height="216" rx="8" fill="#2a3557"/>` + lay(0, `<circle cx="60" cy="82" r="13" fill="${V}"/>` + box(220, 82, 250, 'It will rain.', V, 42, 19)) + lay(1, `<circle cx="60" cy="146" r="13" fill="${Y}"/>` + box(220, 146, 250, 'It may / might rain.', Y, 42, 19)) + lay(2, `<circle cx="60" cy="204" r="13" fill="${B}"/>` + box(220, 204, 250, 'It might not rain.', B, 42, 19)) + lay(3, `<circle cx="60" cy="262" r="13" fill="${R}"/>` + box(220, 262, 250, "It won't rain.", R, 42, 19)),
  [['Sigur da', V], ['S-ar putea să da', Y], ['S-ar putea să nu', B], ['Sigur nu', R]], [['will', 'Ești sigur.'], ['may / might / could', 'E posibil, dar nu promiți.'], ['may not / might not', 'E posibil să nu.'], ["won't", 'Ești sigur că nu.']]);
const S = [['rain', 'It', 'ploua', 'plouă'], ['be late', 'Vera', 'întârzia', 'întârzie'], ['win', 'They', 'câștiga', 'câștige']];
const RO = [['O să plouă.', 'S-ar putea să plouă.', 'S-ar putea să nu plouă.', 'N-o să plouă.'], ['Vera o să întârzie.', 'Vera s-ar putea să întârzie.', 'Vera s-ar putea să nu întârzie.', 'Vera n-o să întârzie.'], ['O să câștige.', 'S-ar putea să câștige.', 'S-ar putea să nu câștige.', 'N-o să câștige.']];
mountLab($('#lab'), [['Situația', ['ploaia', 'Vera', 'echipa']], ['Cât de sigur', ['Sigur da', 'Poate da', 'Poate nu', 'Sigur nu'], 1]], (s, c) => ({ t: `${S[s][1]} ${['will', 'might', 'might not', "won't"][c]} ${S[s][0]}.`, ro: RO[s][c], e: ['Promiți: *will*.', 'La fel de bine: *may* sau *could*.', 'La fel de bine: *may not*. Nu *could not*.', '*won\'t* = sigur nu.'][c] }));
mountSort($('#sort'), {
  bins: [['d', 'Sigur'], ['p', 'Posibil']],
  items: [["She'll be here at five. She promised.", 'd', "will: e sigur."], ["He's at school. I saw him.", 'd', "L-a văzut: e sigur."], ["They won't come. They're in Spain.", 'd', "won't: e sigur că nu."], ['It might snow tonight.', 'p', 'might: posibil.'], ['That could be my bag.', 'p', 'could: posibil.'], ['Tom may not like it.', 'p', 'may not: posibil să nu.'], ['Maybe the shop is closed.', 'p', 'Maybe: poate.']],
});
mountOrder($('#ordine'), [
  { ro: 'S-ar putea să fie acasă.', w: ['She', 'might', 'be', 'at home'], x: ['is'], e: '*might* + *be*, nu *is*.' },
  { ro: 'S-ar putea să nu ajungem la timp.', w: ['We', 'might', 'not', 'arrive', 'on time'], ok: ['we might not arrive on time'], x: ['to'], e: '*might not* + verb simplu.' },
  { ro: 'Poate că e bolnav.', w: ['Maybe', "he's", 'ill'], x: ['may be'], e: '*Maybe*, un cuvânt, la început.' },
]);
mountWrite($('#scrieQ'), [
  ['Spune cu *might*: *Maybe it will rain.*', ['It might rain.'], '*might* + verb simplu.'],
  ['*maybe* sau *may be*? *Take a jacket. It … cold later.*', ['may be', 'It may be cold later'], 'Lipsește verbul propoziției.'],
  ['Corectează: *He could to be right.* Scrie propoziția corectă.', ['He could be right.'], 'Fără *to*.'],
]);
quest();
