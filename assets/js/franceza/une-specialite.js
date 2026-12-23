import { $, lesson, heroRows, mountDraft, mountSeq, mountSort } from './kit.js';
import { checkText } from './gram.js';
const quest = lesson('une-specialite');
heroRows([
  ["C'est…", 'un gâteau', '#ffd23f', '1. Ce e', 'Ce e', "C'est un gâteau traditionnel."], ['Il vient de…', 'Roumanie', '#5ad1ff', '2. De unde', 'De unde', "D'où ça vient ?"], ['On le fait avec…', 'des noix', '#4ade80', '3. Ingrediente', 'Ingrediente', 'Cu articol partitiv.'], ['On le mange…', 'à Noël', '#c084fc', '4. Când', 'Când', 'à Noël, à Pâques, en été'],
]);
mountSort($('#sort'), {
  bins: [['o', "l'origine"], ['i', 'les ingrédients'], ['q', 'quand ?'], ['p', 'mon avis']],
  items: [['Ce plat vient de Moldavie.', 'o', 'De unde vine.'], ["C'est une spécialité de Bretagne.", 'o', 'O regiune.'], ['On le prépare avec du chou et du riz.', 'i', 'Varză și orez.'], ['Il y a aussi de la crème.', 'i', 'Smântână.'], ['On le mange à Pâques.', 'q', 'De Paște.'], ['On le sert le dimanche.', 'q', 'Duminica.'], ["C'est délicieux !", 'p', 'O părere.'], ["Je l'adore parce qu'il est doux.", 'p', 'O părere cu motiv.']],
});
mountSeq($('#ordine'), [['Bonjour ! Je vous présente la crêpe bretonne.', 'Salut și subiect.'], ['Elle vient de Bretagne, une région de l\'ouest.', 'De unde vine.'], ['On la fait avec de la farine, des œufs et du lait.', 'Ingredientele.'], ['Ensuite, on ajoute du sucre ou de la confiture.', '*Ensuite*: ce urmează.'], ['On la mange surtout le 2 février, à la Chandeleur.', 'Când se mănâncă.'], ["Moi, je l'aime avec du citron. Bon appétit !", 'Părerea și încheierea.']], '', 'Prezentarea curge firesc.');
mountDraft($('#draft'), $('#lista'), 'ia-franceza7-specialite', t => checkText(t, [
  ['Ce prezinți: *je vous présente* sau *c\'est*', /(présente|c['’]est)/i], ['De unde vine: *de Roumanie, vient de…*', /(vient d|roumanie|spécialité d|région|moldavie|transylvanie)/i], ['Ingrediente cu articol: *du, de la, des*', /(?<!\p{L})avec (du|de la|de l['’]|des)(?!\p{L})/iu],
  ['Când se mănâncă: *à Noël, à Pâques, en…*', /(noël|pâques|(?<!\p{L})(en|au) (été|hiver|automne|printemps)|dimanche|fête)/iu], ['Părerea ta: *j\'aime, j\'adore, délicieux*', /(aime|adore|délicieu|préfère)/i], ['Un motiv: *parce que*', /parce qu(e|['’])/i],
], 50, 100));
quest();
