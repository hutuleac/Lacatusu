import { $, lesson, lay, layers, ln, mountCards, mountEvidence, mountOrder, mountSort, mountWrite, tx } from './kit.js';
import { om } from '../biologie/om.js';
const quest = lesson('changing-bodies');
const Y = '#ffd23f', B = '#5ad1ff', V = '#4ade80', P = '#c084fc';
layers('hero', ln([20, 283], [380, 283], '#2a3557', 6) + lay(0, om(70, 1.5, Y) + tx(70, 116, 'now', Y, 18)) + lay(1, om(190, 1.65, B) + tx(190, 102, 'in 3 years', B, 18)) + lay(2, tx(200, 68, 'deeper voice, more sleep', P, 18)) + lay(3, om(320, 1.72, V) + tx(320, 96, 'at 20', V, 18)),
  [['Acum', Y], ['Peste trei ani', B], ['Vocea și somnul', P], ['La 20 de ani', V]], [['Now', 'Corpul tău a început deja să se schimbe.'], ['Growing', "You'll grow fast: vei crește repede, dar în ritmul tău."], ['Voice and sleep', 'Vocea se îngroașă, iar somnul contează mult.'], ['Later', 'Spre 20 de ani, creșterea se oprește, iar măselele de minte pot apărea.']]);
mountCards($('#carti'), [
  ['to grow', 'a crește', '*grow, grew, grown*'], ['a teenager', 'un adolescent', '13–19 ani: *thirteen … nineteen*.'], ['a voice', 'o voce', '/vɔɪs/'], ['deep', 'adânc, gros (despre voce)', '*a deep voice*'], ['the brain', 'creierul', ''],
  ['wisdom teeth', 'măselele de minte', '*wisdom* = înțelepciune'], ['busy', 'ocupat', '/ˈbɪzi/'], ['to worry', 'a se îngrijora', "*Don't worry!*"], ['during', 'în timpul', '*during your teens*'], ['thick', 'gros', 'Opusul: *thin*.'],
]);
mountEvidence($('#text'), $('#dovezi'), [
  ['Will you grow at the same time as your friends?', 1, 'Nu: *not at the same time*.'], ['Who usually grows for longer?', 2, 'Băieții: *for longer*.'], ["Why do boys' voices get deeper?", 4, 'Laringele crește, iar corzile vocale se lungesc și se îngroașă.'],
  ['How much sleep do teenagers need?', 7, '*Eight to ten hours.*'], ['When do wisdom teeth usually arrive?', 9, 'Între 17 și 25 de ani.'],
]);
mountSort($('#sort'), {
  bins: [['t', 'True'], ['f', 'False'], ['d', "Doesn't say"]],
  items: [['Some people never get wisdom teeth.', 't', 'Some people never get them'], ['A voice that jumps is normal.', 't', "that's normal"], ['Boys usually start growing before girls.', 'f', 'Fetele încep adesea mai devreme.'], ['Teenagers need six hours of sleep.', 'f', 'Opt până la zece.'], ['Milk makes you taller.', 'd', 'Textul nu vorbește despre lapte.'], ['Tall people sleep more.', 'd', 'Textul nu spune asta.']],
});
mountOrder($('#ordine'), [
  { ro: 'Vei crește repede.', w: ['You', 'will', 'grow', 'fast'], x: ['grows'], e: '*will* + verb simplu.' },
  { ro: 'Nu-ți face griji dacă vocea ta sună ciudat.', w: ["Don't", 'worry', 'if', 'your voice', 'sounds', 'strange'], ok: ["if your voice sounds strange don't worry"], x: ['sound'], e: '*your voice* = *it*, deci *sounds*.' },
]);
mountWrite($('#scrieQ'), [['Scrie pluralul lui *tooth*.', ['teeth'], 'Ca *foot, feet*.'], ['Forma scurtă a lui *will not*.', ["won't"], 'Se scrie cu *o*.'], ['Completează cu un cuvânt: *You\'ll grow fast … your teens.* („în timpul”)', ['during', 'in', "You'll grow fast during your teens"], '*during* + substantiv.']]);
quest();
