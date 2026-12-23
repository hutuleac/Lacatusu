import { $, lesson, heroRows, mountLab, mountOrder, mountSort, mountWrite } from './kit.js';
import { de, elide, maj } from './gram.js';
const quest = lesson('exprimer-quantite');
heroRows([
  ['un kilo', 'de pommes', '#4ade80', 'La kilogram', 'Kilogram', 'un kilo + de'], ['une bouteille', "d'eau", '#5ad1ff', 'În sticlă', 'Sticlă', "de devine d' înaintea vocalei."], ['une tranche', 'de jambon', '#ff6b5e', 'În felii', 'Felie', 'une tranche + de'], ['un pot', 'de confiture', '#c084fc', 'În borcan', 'Borcan', 'un pot + de'],
]);
const C = [['un kilo', 'un kilogram'], ['cinq cents grammes', 'cinci sute de grame'], ['deux kilos', 'două kilograme'], ['un sac', 'o pungă']], A = [['pommes', 'de mere'], ['oranges', 'de portocale'], ['farine', 'de făină'], ['abricots', 'de caise'], ['riz', 'de orez']];
mountLab($('#lab'), [['Cantitatea', C.map(c => c[0])], ['Produsul', A.map(a => a[0])]], (i, j) => ({ t: `${maj(C[i][0])} ${de(A[j][0])}, s'il vous plaît.`, ro: `${maj(C[i][1])} ${A[j][1]}, vă rog.`, e: elide(A[j][0]) ? 'Începe cu vocală: *d\'*.' : 'Doar *de*, fără articol.' }));
mountSort($('#sort'), {
  bins: [['b', 'une bouteille'], ['t', 'une tranche'], ['p', 'un pot'], ['q', 'un paquet']],
  items: [["d'eau minérale", 'b', "une bouteille d'eau"], ["d'huile", 'b', "une bouteille d'huile"], ['de jambon', 't', 'une tranche de jambon'], ['de pain de mie', 't', 'o felie de pâine de toast'], ['de confiture', 'p', 'un pot de confiture'], ['de miel', 'p', 'un pot de miel'], ['de biscuits', 'q', 'un paquet de biscuits'], ['de pâtes', 'q', 'un paquet de pâtes']],
});
mountOrder($('#ordine'), [
  { ro: 'Cumpăr o duzină de ouă.', w: ["J'achète", 'une douzaine', "d'œufs"], x: ['des œufs'], e: '*de* + vocală = *d\'*' },
  { ro: 'Aș vrea trei felii de șuncă.', w: ['Je', 'voudrais', 'trois tranches', 'de jambon'], x: ['du jambon'], e: 'După cantitate, doar *de*.' },
]);
mountWrite($('#scrieQ'), [
  ['Completează: *une bouteille … lait*', ['de', 'une bouteille de lait'], 'Consoană: *de*.'],
  ['Completează: *un litre … huile*', ["d'", 'd', "un litre d'huile"], '*h* mut: *d\'*.'],
  ['Scrie în franceză: „un kilogram de zahăr”.', ['un kilo de sucre', '1 kilo de sucre', '1 kg de sucre', 'un kg de sucre', 'un kilogramme de sucre'], '*de*, nu *du*.'],
]);
quest();
