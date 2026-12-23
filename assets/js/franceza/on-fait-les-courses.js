import { $, lesson, heroRows, mountOrder, mountSort, mountWrite } from './kit.js';
const quest = lesson('on-fait-les-courses', 10, ['au-marche', 'exprimer-quantite', 'les-commerces', 'les-aliments', 'article-partitif', 'adverbes-quantite', 'verbe-devoir', 'lire-les-courses', 'gouts-de-france', 'une-specialite']);
heroRows([
  ['le pain', 'du pain', '#5ad1ff', 'O parte: partitiv', 'Partitiv', "du, de la, de l', des"], ['pas de pain', "pas d'eau", '#ff6b5e', 'Negativ: de', 'Negativ', 'ne … pas de'], ['un kilo de', 'beaucoup de', '#ffd23f', 'Cantitate: de', 'Cantitate', 'Fără articol după de.'], ['je dois', 'nous devons', '#4ade80', 'Devoir', 'Devoir', '+ infinitiv'],
]);
mountSort($('#sort'), {
  bins: [['c', 'Corect'], ['g', 'Greșit']],
  items: [["Je bois de l'eau.", 'c', "eau: de l'"], ["Je n'ai pas de sel.", 'c', 'Negație: de'], ['Je vais chez le boucher.', 'c', 'Persoană: chez'], ['Vous devez attendre.', 'c', 'vous devez'], ['Je mange pain.', 'g', 'Corect: Je mange du pain.'], ['un kilo des tomates', 'g', 'Corect: un kilo de tomates'], ["J'aime du fromage.", 'g', "Corect: J'aime le fromage."], ['Je dois de partir.', 'g', 'Corect: Je dois partir.']],
});
mountWrite($('#scrieQ'), [
  ['Corectează: *Il ne boit pas du lait.*', ['Il ne boit pas de lait'], 'Negație: *de*.'],
  ['Corectează: *beaucoup des pommes*', ['beaucoup de pommes'], '*beaucoup de*'],
  ['Corectează: *Ils devent payer.*', ['Ils doivent payer'], '*ils doivent*'],
]);
mountOrder($('#ordine'), [
  { ro: 'Trebuie să cumpăr o sticlă de apă.', w: ['Je', 'dois', 'acheter', 'une bouteille', "d'eau"], x: ["de l'eau"], e: 'Cantitate + *d\'*.' },
  { ro: 'Nu pun zahăr în ceai.', w: ['Je', 'ne mets', 'pas', 'de sucre', 'dans', 'le thé'], x: ['du sucre'], e: 'Negație: *de*.' },
]);
quest();
