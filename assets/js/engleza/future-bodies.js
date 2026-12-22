import { $, lesson, heroRows, mountOrder, mountSort, mountWrite } from './kit.js';
const quest = lesson('future-bodies', 10, ['changing-bodies', 'will-predictions', 'first-conditional', 'time-clauses', 'parts-of-the-body', 'do-expressions', 'health-problem', 'keeping-healthy', 'phone-message']);
heroRows([
  ['I think', "it'll be fun.", '#5ad1ff', 'părere: will', 'will', 'will + verb simplu'], ['Look!', "He's going to fall!", '#ffd23f', 'semne: going to', 'going to', 'Semnele se văd acum.'],
  ['If it rains,', "we'll stay.", '#4ade80', 'if + prezent', 'if', 'Un singur will, în urmare.'], ['When I get home,', "I'll call you.", '#c084fc', 'when + prezent', 'when', 'La fel: until, as soon as, before, after.'],
]);
mountSort($('#sort'), {
  bins: [['c', 'Corect'], ['g', 'Greșit']],
  items: [["If you're late, we'll wait.", 'c', 'if + prezent'], ["I'll do my best.", 'c', 'do your best'], ["I'll wait until you finish.", 'c', 'until + prezent'], ['My feet hurt.', 'c', 'feet: plural, fără -s'], ['When she will arrive, we eat.', 'g', "Corect: When she arrives, we'll eat."], ['He did a mistake.', 'g', 'Corect: He made a mistake.'], ['She will comes tomorrow.', 'g', 'Corect: She will come tomorrow.'], ['Me hurts the head.', 'g', 'Corect: My head hurts.']],
});
mountWrite($('#scrieQ'), [
  ['*If you … (press) this button, it\'ll stop.*', ['press', "If you press this button, it'll stop"], 'După *if*: prezentul.'],
  ['Scrie forma scurtă a lui *will not*.', ["won't"], 'Cu *o*.'],
  ['*do* sau *make*? *I have to … a decision today.*', ['make', 'I have to make a decision today'], 'Apare ceva nou.'],
]);
mountOrder($('#ordine'), [
  { ro: 'Îți scriu imediat ce știu ceva.', w: ["I'll", 'write', 'to you', 'as soon as', 'I', 'know', 'something'], ok: ["as soon as I know something I'll write to you"], x: ["I'll know"], e: 'După *as soon as*: prezentul.' },
  { ro: 'Mă doare glezna.', w: ['My', 'ankle', 'hurts'], x: ['me'], e: 'Partea corpului + *hurts*.' },
  { ro: 'Probabil n-o să doară.', w: ['It', 'probably', "won't", 'hurt'], x: ['hurts'], e: '*probably* înainte de *won\'t*.' },
]);
quest();
