import { $, lesson, box, gone, lay, layers, mountLab, mountOrder, mountSort, mountWrite } from './kit.js';
import { conj, elide, present } from './gram.js';
const quest = lesson('pronom-cod');
layers('hero', lay(0, box(90, 90, 100, 'Je vois', '#5ad1ff', 50, 19) + gone(1, box(250, 90, 130, 'Paul', '#ffd23f', 50, 21))) + lay(1, box(250, 90, 130, 'le', '#ffd23f', 50, 21)) + lay(2, box(80, 210, 70, 'Je', '#5ad1ff', 54, 22) + box(180, 210, 80, 'le', '#ffd23f', 54, 22) + box(300, 210, 110, 'vois.', '#5ad1ff', 54, 22)),
  [['Îl văd pe Paul', '#5ad1ff'], ['Paul → le', '#ffd23f'], ['Pronumele trece în față', '#4ade80']], [['Paul', 'Je vois Paul.'], ['le', 'Masculin singular: le.'], ['Je le vois.', 'Înaintea verbului.']]);
const V = [['voir', 'văd'], ['chercher', 'caut'], ['admirer', 'admir']], O = [['le chat', 'le', 'îl'], ['Nina', 'la', 'o'], ['les voisins', 'les', 'îi'], ['les photos', 'les', 'le']];
mountLab($('#lab'), [['Verbul', V.map(v => v[0])], ['Pe cine sau ce', O.map(o => o[0])], ['Forma', ['afirmativ', 'negativ']]], (i, j, f) => { const v = present(V[i][0], 0), p = O[j][1], q = p !== 'les' && elide(v) ? `l'${v}` : `${p} ${v}`; return { t: `${conj(V[i][0], 0)[0].toUpperCase()}${conj(V[i][0], 0).slice(1)} ${O[j][0]}. → Je ${f ? 'ne ' : ''}${q}${f ? ' pas' : ''}.`, e: q[1] === "'" ? 'Verbul începe cu vocală: *l\'*.' : f ? '*ne* + pronume + verb + *pas*' : 'Pronumele stă înaintea verbului.' }; });
mountSort($('#sort'), {
  bins: [['m', 'le'], ['f', 'la'], ['v', "l'"], ['p', 'les']],
  items: [['Je mange le gâteau. → Je … mange.', 'm', 'le gâteau → Je le mange.'], ['Je vois Paul. → Je … vois.', 'm', 'Paul → Je le vois.'], ['Je mets la table. → Je … mets.', 'f', 'la table → Je la mets.'], ['Je cherche ma sœur. → Je … cherche.', 'f', 'ma sœur → Je la cherche.'], ["J'invite Léa. → Je … invite.", 'v', "Vocală: Je l'invite."], ["J'écoute le prof. → Je … écoute.", 'v', "Vocală: Je l'écoute."], ["J'ouvre les cadeaux. → Je … ouvre.", 'p', 'Plural: Je les ouvre.'], ["J'adore les crêpes. → Je … adore.", 'p', 'Plural: Je les adore.']],
});
mountOrder($('#ordine'), [
  { ro: 'Le cumpăr (pe ele).', w: ['Je', 'les', 'achète'], x: ['elles'], e: 'Pronumele înaintea verbului.' },
  { ro: 'Nu o văd.', w: ['Je', 'ne', 'la', 'vois', 'pas'], x: ['elle'], e: '*ne la … pas*' },
  { ro: 'Vreau să te invit.', w: ['Je', 'veux', "t'inviter"], x: ['te'], e: 'Pronumele stă lângă infinitiv.' },
]);
mountWrite($('#scrieQ'), [
  ['Înlocuiește: *Je cherche mes clés. → Je … cherche.*', ['les', 'Je les cherche'], 'Plural.'],
  ['Înlocuiește: *Tu regardes la télé ? → Tu … regardes ?*', ['la', 'Tu la regardes'], 'Feminin.'],
  ['Răspunde negativ: *Tu vois Marc ? — Non, je ….*', ['ne le vois pas', 'Non, je ne le vois pas', 'je ne le vois pas'], '*ne le vois pas*'],
]);
quest();
