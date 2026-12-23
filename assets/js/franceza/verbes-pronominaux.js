import { $, lesson, heroRows, mountLab, mountOrder, mountSort, mountWrite } from './kit.js';
import { elide, maj, pronominal } from './gram.js';
const quest = lesson('verbes-pronominaux');
heroRows([
  ['je me lave', 'nous nous lavons', '#5ad1ff', 'me / nous', 'je / nous', 'nous apare de două ori.'], ['tu te laves', 'vous vous lavez', '#ffd23f', 'te / vous', 'tu / vous', 'vous apare de două ori.'], ['il se lave', 'ils se lavent', '#ff6b5e', 'se / se', 'il / ils', 'Doar aici e se.'],
]);
const V = [['laver', 'Regulat.'], ['lever', '*è* înaintea unui *e* mut: *lève*.'], ['habiller', '*h* mut: *m\', t\', s\'*.'], ['amuser', 'Vocală: *m\', t\', s\'*.'], ['appeler', 'Dublu *l* înaintea unui *e* mut: *appelle*.']];
mountLab($('#lab'), [['Persoana', ['je', 'tu', 'il / elle', 'nous', 'vous', 'ils / elles']], ['Verbul', V.map(v => (elide(v[0]) ? "s'" : 'se ') + v[0])], ['Forma', ['afirmativ', 'negativ']]], (i, j, f) => ({ t: `${maj(pronominal(V[j][0], i, !!f))}.`, e: f ? '*ne* + pronume + verb + *pas*' : V[j][1] }));
mountSort($('#sort'), {
  bins: [['s', 'asupra mea: me'], ['a', 'asupra altuia']],
  items: [['Je … lave avant le dîner.', 's', 'Je me lave = mă spăl.'], ['Je … habille vite, il fait froid.', 's', "Je m'habille = mă îmbrac."], ['Je … promène au parc.', 's', 'Je me promène = mă plimb.'], ['Je … couche tôt.', 's', 'Je me couche = mă culc.'], ['Je … lave la voiture.', 'a', 'Mașina o spăl: fără me.'], ['Je … promène mon chien.', 'a', 'Câinele îl plimb: fără me.'], ['Je … réveille mon frère.', 'a', 'Pe el îl trezesc: fără me.'], ['Je … habille ma poupée.', 'a', "Păpușa: j'habille."]],
});
mountOrder($('#ordine'), [
  { ro: 'Ne distrăm la petrecere.', w: ['Nous', 'nous', 'amusons', 'à la fête'], ok: ['à la fête nous nous amusons'], x: ['se'], e: '*nous nous*' },
  { ro: 'Nu mă culc devreme.', w: ['Je', 'ne', 'me', 'couche', 'pas', 'tôt'], x: ['se'], e: '*ne me … pas*' },
  { ro: 'Ei se numesc Paul și Zoé.', w: ['Ils', "s'appellent", 'Paul et Zoé'], x: ["s'appelent"], e: 'Dublu *l*.' },
]);
mountWrite($('#scrieQ'), [
  ['*Tu … (se laver).*', ['te laves', 'Tu te laves'], '*te* + *-es*'],
  ['*Vous … (se préparer).*', ['vous préparez', 'Vous vous préparez'], '*vous vous*'],
  ['*Elle … (s\'habiller).*', ["s'habille", "Elle s'habille"], '*h* mut.'],
  ['Pune la negativ: *Je me lève.*', ['Je ne me lève pas'], '*ne* stă înaintea lui *me*.'],
]);
quest();
