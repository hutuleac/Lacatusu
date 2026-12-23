import { $, lesson, heroRows, mountCards, mountOrder, mountSort, mountWrite } from './kit.js';
const quest = lesson('les-commerces');
heroRows([
  ['la boulangerie', 'du pain', '#ffd23f', 'Brutăria', 'Brutăria', 'le boulanger, la boulangère'], ['la boucherie', 'de la viande', '#ff6b5e', 'Măcelăria', 'Măcelăria', 'le boucher, la bouchère'], ['la poissonnerie', 'du poisson', '#5ad1ff', 'Pescăria', 'Pescăria', 'le poissonnier, la poissonnière'], ["l'épicerie", 'un peu de tout', '#4ade80', 'Băcănia', 'Băcănia', "l'épicier, l'épicière"],
]);
mountCards($('#carti'), [
  ['la boulangerie', 'brutăria', ''], ['la pâtisserie', 'cofetăria', 'Și prăjitura: *une pâtisserie*.'], ['la boucherie', 'măcelăria', ''], ['la charcuterie', 'mezelăria', 'Și mezelurile: *de la charcuterie*.'], ['la poissonnerie', 'pescăria', ''], ["l'épicerie", 'băcănia', ''], ['la crémerie', 'magazinul de lactate', ''], ['le supermarché', 'supermarketul', ''], ['la pharmacie', 'farmacia', ''], ['la librairie', 'librăria', 'Biblioteca: *la bibliothèque*.'],
]);
mountSort($('#sort'), {
  bins: [['b', 'la boulangerie'], ['v', 'la boucherie'], ['p', 'la poissonnerie'], ['c', 'la crémerie']],
  items: [['une baguette', 'b', 'O baghetă.'], ['des croissants', 'b', 'Croissante.'], ['du bœuf', 'v', 'Carne de vită.'], ["de l'agneau", 'v', 'Carne de miel.'], ['du saumon', 'p', 'Somon.'], ['des moules', 'p', 'Midii.'], ['du fromage', 'c', 'Brânză.'], ['du beurre', 'c', 'Unt.']],
});
mountOrder($('#ordine'), [
  { ro: 'Mama merge la măcelar.', w: ['Maman', 'va', 'chez', 'le boucher'], x: ['au'], e: 'Persoană: *chez*.' },
  { ro: 'Cumpăr pâine de la brutărie.', w: ["J'achète", 'du pain', 'à la', 'boulangerie'], ok: ["à la boulangerie j'achète du pain"], x: ['chez'], e: 'Magazin: *à la*.' },
]);
mountWrite($('#scrieQ'), [
  ['Completează cu un cuvânt: *Je vais … le boulanger.*', ['chez', 'Je vais chez le boulanger'], 'Persoană.'],
  ['Completează cu un cuvânt: *Je vais … supermarché.*', ['au', 'Je vais au supermarché'], '*à + le = au*'],
  ['Scrie magazinul, cu articol: aici cumperi pește.', ['la poissonnerie', 'une poissonnerie', 'à la poissonnerie'], 'Doi *s*, doi *n*.'],
]);
quest();
