import { $, lesson, lay, layers, mountDraft, mountSeq, mountSort, tx } from './kit.js';
import { checkText } from './gram.js';
const quest = lesson('silver-lining');
const S = '#dfe6f2', Y = '#ffd23f', V = '#4ade80';
layers('hero', `<path d="M118 178a34 34 0 0 1 6-67 50 50 0 0 1 92-20 42 42 0 0 1 66 30 30 30 0 0 1 0 57z" fill="#5b6782"/>` + lay(0, tx(200, 150, 'a problem', '#ffffff', 22)) + lay(1, `<path d="M118 178a34 34 0 0 1 6-67 50 50 0 0 1 92-20 42 42 0 0 1 66 30 30 30 0 0 1 0 57z" fill="none" stroke="${S}" stroke-width="7"/>` + tx(200, 222, 'something changes', S, 21)) + lay(2, tx(200, 264, "Next year we'll…", V, 24)),
  [['Norul: problema'], ['Marginea argintie: schimbarea', S], ['Speranța: ce urmează', V]], [['Problema', 'Nu o ștergi: rămâne în poveste.'], ['Schimbarea', 'Cineva ajută sau personajul încearcă altfel.'], ['Speranța', 'O propoziție care privește înainte.']]);
mountSeq($('#ordine'), [['Ema looked at the broken kite and wanted to cry.', 'Problema: zmeul stricat.'], ['Then her little brother picked up the pieces.', '*Then*: se schimbă ceva; *the pieces* = bucățile zmeului.'], ['"We can use my old T-shirt," he said.', '*he* = fratele, abia apărut.'], ['An hour later, a strange blue kite climbed into the sky.', '*An hour later*: după ce l-au reparat.'], ['Tomorrow they\'d make one for all their friends.', 'La sfârșit, privirea înainte.']], '', 'Finalul e complet.');
mountSort($('#sort'), {
  bins: [['b', 'Cu speranță'], ['l', 'Leneș']],
  items: [['He didn\'t win, but he had a new friend and a new plan.', 'b', 'Problema rămâne, dar s-a schimbat ceva.'], ['She closed the old door and smiled at the new one.', 'b', 'O imagine care privește înainte.'], ['"Same time next week?" asked the old man. Tom nodded.', 'b', 'Povestea merge mai departe.'], ['And then he woke up.', 'l', 'Cititorul se simte păcălit.'], ['Suddenly everything was fine. The end.', 'l', 'De ce? Nimeni nu știe.'], ['They all became rich and famous.', 'l', 'Nu are legătură cu problema.']],
});
mountDraft($('#draft'), $('#lista'), 'ia-engleza7-final', t => checkText(t, [
  ['Personajele: *Matei* și *Pixel*', /\bmatei\b[\s\S]*\bpixel\b|\bpixel\b[\s\S]*\bmatei\b/i], ['Cel puțin trei verbe la trecut', /(\b(was|were|had|went|saw|ran|found|heard|said|took|came|sat|felt|thought|told|got|knew|\w{2,}ed)\b[\s\S]*){3}/i], ['Un cuvânt de legătură: *then, suddenly, when, at last*…', /\b(then|suddenly|when|while|after|later|at last|finally|at first)\b/i],
  ['Cineva vorbește: ghilimele', /["“”„][^"“”„]+["“”„]/], ['O emoție: *sad, happy, worried, smiled*…', /\b(sad|happy|happily|worried|afraid|nervous|excited|hopeful|calm|smil\w+|cr(y|ied|ying)|laugh\w*|hugg?\w*)\b/i], ['O privire înainte: *will, tomorrow, next, new*…', /\b(will|'ll|would|'d|tomorrow|next|new|going to)\b/i],
], 80, 150));
quest();
