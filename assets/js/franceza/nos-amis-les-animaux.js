import { $, lesson, heroRows, mountOrder, mountSort, mountWrite } from './kit.js';
const quest = lesson('nos-amis-les-animaux', 10, ['sortie-au-zoo', 'parler-experiences', 'animaux-sauvages', 'milieux-naturels', 'pronoms-indefinis', 'pronom-quoi', 'verbe-savoir', 'lire-les-animaux', 'zoo-de-beauval', 'depliant-zoo']);
heroRows([
  ["quelqu'un", 'ne … personne', '#5ad1ff', 'Cineva, nimeni', 'Nehotărâte', 'Fără pas.'], ['penser à', 'À quoi ?', '#ffd23f', 'Quoi', 'Quoi', 'Prepoziție + quoi.'], ['je sais', 'nous savons', '#ff6b5e', 'Savoir', 'Savoir', 'A ști să.'], ['en train de', 'chiar acum', '#4ade80', 'En train de', 'Acum', 'être en train de + infinitiv'],
]);
mountSort($('#sort'), {
  bins: [['c', 'Corect'], ['g', 'Greșit']],
  items: [['Je ne vois rien.', 'c', 'ne … rien'], ['De quoi as-tu peur ?', 'c', 'avoir peur de'], ['Il sait lire.', 'c', 'savoir + infinitiv'], ['le hibou', 'c', 'h aspirat'], ['Je ne vois pas personne.', 'g', 'Corect: Je ne vois personne.'], ['À que penses-tu ?', 'g', 'Corect: À quoi penses-tu ?'], ['Quel une girafe !', 'g', 'Corect: Quelle girafe !'], ['Je suis en train manger.', 'g', 'Corect: Je suis en train de manger.']],
});
mountWrite($('#scrieQ'), [
  ['Corectează: *Personne répond.*', ['Personne ne répond'], 'Lipsește *ne*.'],
  ['Corectează: *Avec que écris-tu ?*', ['Avec quoi écris-tu', 'Avec quoi écris tu'], 'Prepoziție + *quoi*.'],
  ['Corectează: *Nous sachons nager.*', ['Nous savons nager'], '*nous savons*'],
]);
mountOrder($('#ordine'), [
  { ro: 'Nimeni nu știe unde e pisica.', w: ['Personne', 'ne sait', 'où', 'est', 'le chat'], x: ['pas'], e: '*Personne ne…*' },
  { ro: 'Tocmai observăm bufnițele.', w: ['Nous', 'sommes', 'en train', "d'observer", 'les hiboux'], x: ['hibous'], e: '*un hibou, des hiboux*' },
]);
quest();
