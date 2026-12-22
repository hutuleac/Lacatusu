import { $, lesson, heroRows, mountLab, mountOrder, mountSort, mountWrite } from './kit.js';
const quest = lesson('unless');
heroRows([
  ["If you don't run,", "you'll be late.", '#5ad1ff', 'if … not', 'if … not', 'Condiție negativă, cu două cuvinte.'], ['Unless you run,', "you'll be late.", '#ffd23f', 'unless = if … not', 'unless', "Don't dispare: negația s-a mutat în unless."],
  ["You'll be late", 'unless you run.', '#4ade80', 'Întors, fără virgulă', 'Invers', 'La fel ca la if.'],
]);
const L = [["you don't water it", 'you water it', 'the plant will die', 'dacă nu o uzi', 'planta moare'], ["she doesn't say sorry", 'she says sorry', "I won't speak to her", 'dacă nu își cere scuze', 'nu vorbesc cu ea'], ["they don't stop", 'they stop', "I'll tell the teacher", 'dacă nu se opresc', 'îi spun profesorului']];
mountLab($('#lab'), [['Situația', ['planta', 'scuzele', 'gălăgia']], ['Forma', ['*if … not*', '*unless*']]], (i, u) => { const [n, p, r, cr, rr] = L[i]; return { t: `${u ? 'Unless' : 'If'} ${u ? p : n}, ${r}.`, x: u ? `Unless ${n}, ${r}.` : '', ro: `${cr[0].toUpperCase() + cr.slice(1)}, ${rr}.`, e: u ? 'Verb afirmativ: negația e în *unless*.' : 'Negația stă la verb.' }; });
mountSort($('#sort'), {
  bins: [['i', 'if'], ['u', 'unless']],
  items: [["We'll go to the park … it's sunny.", 'i', 'Dacă e soare, mergem.'], ["We'll go to the park … it rains.", 'u', 'Mergem, decât dacă plouă.'], ["You can't come in … you have a ticket.", 'u', 'Fără bilet nu intri.'], ['You can come in … you have a ticket.', 'i', 'Cu bilet intri.'], ["She'll be angry … you forget her birthday.", 'i', 'Dacă uiți, se supără.'], ["You won't pass … you study.", 'u', 'Fără să înveți, nu treci.'], ["I'll call you … I need help.", 'i', 'Dacă am nevoie de ajutor.']],
});
mountOrder($('#ordine'), [
  { ro: 'Pierdem trenul dacă nu ne grăbim.', w: ["We'll", 'miss', 'the train', 'unless', 'we', 'hurry'], ok: ["unless we hurry we'll miss the train"], x: ["don't"], e: 'Negația e deja în *unless*.' },
  { ro: 'Nu merg decât dacă vii și tu.', w: ['I', "won't", 'go', 'unless', 'you', 'come', 'too'], ok: ["unless you come too I won't go"], x: ["you'll"], e: 'După *unless*: prezentul.' },
]);
mountWrite($('#scrieQ'), [
  ['Rescrie cu *unless*: *If it doesn\'t stop raining, we\'ll stay in.*', ["Unless it stops raining, we'll stay in.", 'Unless it stops raining, we will stay in.', "We'll stay in unless it stops raining."], '*doesn\'t stop* devine *stops*.'],
  ['*if* sau *unless*? *You\'ll get cold … you wear a coat.*', ['unless', "You'll get cold unless you wear a coat"], 'Haina te apără de frig.'],
  ['*She won\'t help you unless you … (ask).*', ['ask', "She won't help you unless you ask"], 'Prezent, afirmativ.'],
]);
quest();
