import { $, lesson, heroRows, mountLab, mountOrder, mountSort, mountWrite } from './kit.js';
const quest = lesson('pronoms-indefinis');
heroRows([
  ["quelqu'un", 'personne', '#5ad1ff', 'Cineva / nimeni', 'Persoane', 'Je ne vois personne.'], ['quelque chose', 'rien', '#ffd23f', 'Ceva / nimic', 'Lucruri', 'Je ne vois rien.'], ['Personne ne…', 'Rien ne…', '#ff6b5e', 'La început', 'Subiect', 'Personne ne parle.'],
]);
const Q = [['Tu vois quelqu\'un ?', 'Je vois quelqu\'un.', 'Je ne vois personne.', 'Vezi pe cineva?'], ['Tu entends quelque chose ?', "J'entends quelque chose.", "Je n'entends rien.", 'Auzi ceva?'], ['Quelqu\'un parle ?', 'Oui, quelqu\'un parle.', 'Personne ne parle.', 'Vorbește cineva?'], ['Quelque chose bouge ?', 'Oui, quelque chose bouge.', 'Rien ne bouge.', 'Se mișcă ceva?']];
mountLab($('#lab'), [['Întrebarea', Q.map(q => q[0])], ['Răspunsul', ['da', 'nu']]], (i, n) => ({ t: `${Q[i][0]} ${n ? 'Non. ' + Q[i][2] : (i < 2 ? 'Oui. ' : '') + Q[i][1]}`, ro: Q[i][3], x: n ? (i < 2 ? Q[i][2].replace('.', ' pas.') : Q[i][2].replace('ne ', '')) : '', e: n ? (i < 2 ? 'Cu *ne*, dar fără *pas*.' : 'Subiect: urmează *ne*.') : 'Afirmativ: fără *ne*.' }));
mountSort($('#sort'), {
  bins: [['q', "quelqu'un"], ['c', 'quelque chose'], ['p', 'personne'], ['r', 'rien']],
  items: [['Il y a … à la porte : je vois son chapeau.', 'q', 'O persoană, afirmativ.'], ['… chante dans la salle de bains !', 'q', 'O persoană, afirmativ.'], ['Tu veux boire … ? Un jus ?', 'c', 'Un lucru.'], ["J'ai … dans la poche : une clé.", 'c', 'Un lucru.'], ['Je ne connais … dans cette ville.', 'p', 'Nimeni.'], ['… ne répond au téléphone.', 'p', 'Nimeni nu răspunde.'], ['La boîte est vide : il n\'y a … dedans.', 'r', 'Nimic.'], ['Il fait noir, je ne vois ….', 'r', 'Nimic.']],
});
mountOrder($('#ordine'), [
  { ro: 'Nu cunosc pe nimeni.', w: ['Je', 'ne', 'connais', 'personne'], x: ['pas'], e: 'Fără *pas*.' },
  { ro: 'Nimeni nu știe.', w: ['Personne', 'ne', 'sait'], x: ['pas'], e: 'Subiect + *ne*.' },
  { ro: 'Vrei să mănânci ceva?', w: ['Tu', 'veux', 'manger', 'quelque chose'], ok: ['veux tu manger quelque chose'], x: ['rien'], e: '*quelque chose*' },
]);
mountWrite($('#scrieQ'), [
  ['Răspunde negativ: *Tu veux quelque chose ? — Non, je ne veux ….*', ['rien', 'Non, je ne veux rien', 'Je ne veux rien'], 'Lucru.'],
  ['Răspunde negativ: *Il y a quelqu\'un ? — Non, il n\'y a ….*', ['personne', "Non, il n'y a personne", "Il n'y a personne"], 'Persoană.'],
  ['Completează cu un cuvânt: *Personne … parle.*', ['ne', 'Personne ne parle'], 'Nu uita de *ne*.'],
]);
quest();
