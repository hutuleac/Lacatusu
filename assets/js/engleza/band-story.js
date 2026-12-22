import { $, lesson, heroRows, mountDraft, mountSeq, mountSort } from './kit.js';
import { checkText } from './gram.js';
const quest = lesson('band-story');
heroRows([
  ['Three friends met.', 'past simple', '#5ad1ff', '1. Începutul', 'Începutul', 'Cine, unde, când.'], ['They had no drums.', 'past simple', '#ff6b5e', '2. Problema', 'Problema', 'Ce n-a mers. Aici cititorul ține cu ei.'],
  ['They won!', 'past simple', '#ffd23f', '3. Momentul', 'Momentul', 'Clipa în care s-a schimbat ceva.'], ["They've written…", 'present perfect', '#4ade80', '4. Acum', 'Acum', 'Ce au făcut până azi și ce fac acum.'],
]);
mountSeq($('#ordine'), [['Paper Moon began in a school garage in 2021.', 'Întâi: cum au început.'], ['But the garage was so cold that their fingers hurt.', '*But*: prima problemă, legată de garaj.'], ['One night, a teacher heard them and offered them a warm classroom.', 'Cineva rezolvă problema frigului.'], ['Six months later, they played there for the whole school.', '*there* = în sala oferită.'], ["Since then, they've given more than twenty concerts.", '*Since then*: de atunci până azi.']], '', 'Povestea e completă.');
mountSort($('#sort'), {
  bins: [['p', 'Past simple'], ['c', 'Perfect continuous'], ['s', 'Perfect simple']],
  items: [['The band (form) in 2020.', 'p', 'formed: ai spus când.'], ['They (win) a prize last year.', 'p', 'won: last year.'], ['They (play) together since 2020.', 'c', 'have been playing: încă ține.'], ['Ana (sing) with them for a year.', 'c', 'has been singing: încă ține.'], ['They (record) two albums so far.', 's', 'have recorded: un număr, până acum.'], ['They (write) 15 songs so far.', 's', 'have written: un număr.']],
});
mountDraft($('#draft'), $('#lista'), 'ia-engleza7-formatie', t => checkText(t, [
  ['Titlul (numele formației) pe primul rând', /^\s*\S[^\n]{1,40}\n+\s*\S/], ['Când au început: *in 2022, since…*', /\b(in|since) (19|20)\d\d\b/i], ['Ce ține până azi: *have been …-ing*', /\b(have|has|['’]ve|['’]s) been \w+ing\b/i],
  ['O problemă: *but, at first, had to, problem*…', /\b(but|at first|had to|problem|unfortunately|however)\b/i], ['Cât au făcut până acum: *so far* sau *since then*', /\b(so far|since then)\b/i], ['Instrumente sau muzică: *guitar, drums, song*…', /\b(guitars?|drums?|piano|violin|keyboards?|songs?|album|sing\w*|sang|concerts?)\b/i],
], 80, 140));
quest();
