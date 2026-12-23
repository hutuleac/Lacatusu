import { $, lesson, heroRows, mountCards, mountOrder, mountSort, mountWrite } from './kit.js';
const quest = lesson('plats-traditionnels');
heroRows([
  ['le 6 janvier', 'la galette des rois', '#ffd23f', 'Boboteaza', '6 ianuarie', 'Cu o figurină ascunsă: la fève.'], ['le 2 février', 'les crêpes', '#5ad1ff', 'Chandeleur', '2 februarie', 'Clătite, la fel de rotunde ca soarele.'], ['à Pâques', 'les œufs en chocolat', '#4ade80', 'Paștele', 'Paște', 'Copiii le caută prin grădină.'], ['le 25 décembre', 'la bûche', '#ff6b5e', 'Crăciunul', 'Crăciun', 'Un tort în formă de buturugă.'],
]);
mountCards($('#carti'), [
  ['la dinde', 'curca', ''], ['les marrons', 'castanele', ''], ['la bûche', 'buturuga; ruladă de Crăciun', ''], ['la galette des rois', 'plăcinta regilor', ''], ['une crêpe', 'o clătită', ''], ["l'agneau", 'mielul', ''], ['le saumon fumé', 'somonul afumat', ''], ['les huîtres', 'stridiile', ''], ['farci', 'umplut', ''], ['un plat', 'un fel de mâncare', ''],
]);
mountSort($('#sort'), {
  bins: [['f', 'en France'], ['r', 'en Roumanie'], ['d', 'dans les deux pays']],
  items: [['la galette des rois', 'f', 'Pe 6 ianuarie.'], ['la bûche de Noël', 'f', 'Desertul de Crăciun.'], ['les sarmale', 'r', 'des feuilles de chou farcies'], ['le cozonac', 'r', 'une brioche aux noix'], ['la pasca', 'r', 'un gâteau de Pâques au fromage'], ["l'agneau à Pâques", 'd', 'Miel, la ambele.'], ['des crêpes', 'd', 'Clătite se fac și aici, și acolo.']],
});
mountOrder($('#ordine'), [
  { ro: 'De Crăciun mâncăm curcan cu castane.', w: ['À Noël,', 'nous mangeons', 'une dinde', 'aux marrons'], ok: ['nous mangeons une dinde aux marrons à Noël,'], x: ['au Noël'], e: '*à Noël*, *aux marrons*' },
  { ro: 'Copiii caută ouăle în grădină.', w: ['Les enfants', 'cherchent', 'les œufs', 'dans le jardin'], x: ['cherche'], e: '*ils cherchent*' },
]);
mountWrite($('#scrieQ'), [
  ['Completează: *une dinde … marrons*', ['aux', 'une dinde aux marrons'], '*à + les*'],
  ['Scrie în franceză, cu articol: „o clătită”.', ['une crêpe'], 'Cu accent circumflex.'],
  ['Completează cu un cuvânt: *Les enfants cherchent des œufs … chocolat.*', ['en', 'Les enfants cherchent des œufs en chocolat'], 'Materialul: *en*.'],
]);
quest();
