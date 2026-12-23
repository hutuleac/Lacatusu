import { $, lesson, heroRows, mountCards, mountOrder, mountSort, mountWrite } from './kit.js';
const quest = lesson('les-repas');
heroRows([
  ['le petit déjeuner', 'le matin', '#ffd23f', 'Dimineața', 'Dimineața', 'Micul dejun.'], ['le déjeuner', 'à midi', '#4ade80', 'La prânz', 'Prânz', 'déjeuner = și verb'], ['le goûter', 'vers 16 h 30', '#5ad1ff', 'După școală', 'Gustare', 'O gustare dulce.'], ['le dîner', 'le soir', '#c084fc', 'Seara', 'Seara', 'dîner = și verb'],
]);
mountCards($('#carti'), [
  ["l'entrée", 'primul fel; intrarea', 'Feminin.'], ['le plat', 'felul principal', ''], ['le dessert', 'desertul', ''], ['une assiette', 'o farfurie', ''], ['un verre', 'un pahar', ''], ['une fourchette', 'o furculiță', ''], ['un couteau', 'un cuțit', '*des couteaux*'], ['une cuillère', 'o lingură', 'Se scrie și *cuiller*.'], ['une serviette', 'un șervețel; un prosop', ''], ['mettre la table', 'a pune masa', ''],
]);
mountSort($('#sort'), {
  bins: [['e', "l'entrée"], ['p', 'le plat'], ['d', 'le dessert']],
  items: [['une salade verte', 'e', 'O salată la început.'], ["une soupe à l'oignon", 'e', 'Supa vine prima.'], ['des crudités', 'e', 'Legume crude.'], ['un poulet rôti avec des frites', 'p', 'Fel consistent.'], ['un saumon grillé avec du riz', 'p', 'Fel consistent.'], ['un bœuf aux carottes', 'p', 'Fel consistent.'], ['une tarte au citron', 'd', 'Ceva dulce.'], ['une crème brûlée', 'd', 'Ceva dulce.']],
});
mountOrder($('#ordine'), [
  { ro: 'La prânz mănânc la cantină.', w: ['À midi,', 'je déjeune', 'à la', 'cantine'], ok: ['je déjeune à la cantine à midi,'], x: ['au'], e: '*la cantine*: feminin.' },
  { ro: 'La desert luăm înghețată.', w: ['En dessert,', 'nous prenons', 'de la', 'glace'], ok: ['nous prenons de la glace en dessert,'], x: ['du'], e: '*la glace → de la glace*' },
]);
mountWrite($('#scrieQ'), [
  ['Scrie în franceză, cu articol: masa de seară.', ['le dîner', 'le diner', 'un dîner'], 'Se acceptă și *diner*, fără accent (din 1990).'],
  ['Completează cu un cuvânt: *Le matin, je prends mon petit ….*', ['déjeuner', 'Le matin, je prends mon petit déjeuner'], '„Micul prânz”.'],
  ['Completează cu un cuvânt: *Pour manger la soupe, il faut une ….*', ['cuillère', 'cuiller', 'Pour manger la soupe, il faut une cuillère'], '„Lingură”.'],
]);
quest();
