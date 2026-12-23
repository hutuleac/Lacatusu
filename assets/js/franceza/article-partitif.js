import { $, lesson, heroRows, mountLab, mountOrder, mountSort, mountWrite } from './kit.js';
import { de, elide, partitif } from './gram.js';
const quest = lesson('article-partitif');
heroRows([
  ['du', 'pain (m.)', '#5ad1ff', 'Masculin', 'du', 'du riz, du lait'], ['de la', 'confiture (f.)', '#ff6b5e', 'Feminin', 'de la', 'de la viande, de la soupe'], ["de l'", 'eau', '#ffd23f', 'Vocală sau h mut', "de l'", "de l'huile, de l'argent"], ['des', 'céréales (pl.)', '#4ade80', 'Plural', 'des', 'des pâtes, des épinards'],
]);
const A = [['pain', 'm'], ['lait', 'm'], ['confiture', 'f'], ['salade', 'f'], ['eau', 'f'], ['ail', 'm'], ['céréales', 'p'], ['œufs', 'p']];
mountLab($('#lab'), [['Alimentul', A.map(a => a[0])], ['Propoziția', ['afirmativ', 'negativ', 'cu beaucoup']]], (i, f) => { const [w, g] = A[i]; return f === 0 ? { t: `Je prends ${partitif(w, g)}.`, e: elide(w) && g !== 'p' ? 'Vocală: *de l\'*.' : { m: 'Masculin: *du*.', f: 'Feminin: *de la*.', p: 'Plural: *des*.' }[g] } : f === 1 ? { t: `Je ne prends pas ${de(w)}.`, x: `Je ne prends pas ${partitif(w, g)}.`, e: 'La negativ, toate devin *de* sau *d\'*.' } : { t: `Je prends beaucoup ${de(w)}.`, x: `Je prends beaucoup ${partitif(w, g)}.`, e: 'După o cantitate, tot *de* sau *d\'*.' }; });
mountSort($('#sort'), {
  bins: [['m', 'du'], ['f', 'de la'], ['v', "de l'"], ['p', 'des']],
  items: [['sucre', 'm', 'le sucre → du sucre'], ['poisson', 'm', 'le poisson → du poisson'], ['viande', 'f', 'la viande → de la viande'], ['soupe', 'f', 'la soupe → de la soupe'], ['eau', 'v', "l'eau → de l'eau"], ['huile', 'v', "l'huile → de l'huile"], ['pâtes', 'p', 'les pâtes → des pâtes'], ['épinards', 'p', 'les épinards → des épinards']],
});
mountOrder($('#ordine'), [
  { ro: 'Beau apă și mănânc orez.', w: ['Je bois', "de l'eau", 'et', 'je mange', 'du riz'], ok: ["je mange du riz et je bois de l'eau"], x: ['de la'], e: '*de l\'eau, du riz*' },
  { ro: 'Nu avem zahăr.', w: ['Nous', "n'avons", 'pas', 'de sucre'], x: ['du sucre'], e: 'Negație: *de*.' },
  { ro: 'Îmi place peștele.', w: ["J'aime", 'le poisson'], x: ['du poisson'], e: '*aimer* + *le*.' },
]);
mountWrite($('#scrieQ'), [
  ['*Tu veux … confiture ?*', ['de la', 'Tu veux de la confiture'], 'Feminin.'],
  ['*Il boit … lait.*', ['du', 'Il boit du lait'], 'Masculin.'],
  ['*Elle ne mange pas … viande.*', ['de', 'Elle ne mange pas de viande'], 'Negație.'],
  ['*Je mets … huile dans la salade.*', ["de l'", 'de l', "Je mets de l'huile dans la salade"], '*h* mut.'],
]);
quest();
