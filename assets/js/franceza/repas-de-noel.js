import { $, lesson, heroRows, mountCards, mountEvidence, mountOrder, mountSort, mountWrite } from './kit.js';
const quest = lesson('repas-de-noel');
heroRows([
  ['la cheminée', 'șemineul', '#ff6b5e', 'Șemineul', 'Șemineul', 'Aici ardea buturuga.'], ['la bûche', 'buturuga', '#ffd23f', 'Buturuga', 'Buturuga', 'Una mare, pentru o noapte lungă.'], ['le gâteau', 'ruladă cu cremă', '#4ade80', 'Prăjitura', 'Prăjitura', 'Decorată ca o scoarță de copac.'], ['le réveillon', 'cina din ajun', '#5ad1ff', 'Cina din ajun', 'Ajunul', 'le soir du 24 décembre'],
]);
mountCards($('#carti'), [
  ['autrefois', 'odinioară', ''], ["aujourd'hui", 'astăzi', ''], ['brûler', 'a arde', ''], ['la cheminée', 'șemineul; coșul', ''], ['le bois', 'lemnul; pădurea', ''], ['durer', 'a dura', ''], ['protéger', 'a proteja', ''], ['devenir', 'a deveni', ''], ['décorer', 'a decora', ''], ['servir', 'a servi', ''],
]);
mountEvidence($('#text'), $('#dovezi'), [
  ['Que brûlaient les familles autrefois ?', 0, 'O buturugă mare.'], ['À quoi servait la bûche, selon la tradition ?', 2, 'Se spunea că protejează casa.'], ['Pourquoi est-ce que la tradition a changé ?', 3, 'Multe case nu mai au șemineu.'], ["Qu'est-ce que la bûche aujourd'hui ?", 4, 'Un desert.'], ['Comment s\'appelle le repas du 24 décembre ?', 6, 'Le réveillon.'], ['Combien de desserts sert-on en Provence ?', 8, 'Treisprezece.'],
]);
mountSort($('#sort'), {
  bins: [['v', 'Vrai'], ['f', 'Faux'], ['n', 'On ne sait pas']],
  items: [['La bûche est un gâteau roulé.', 'v', 'un gâteau roulé, plein de crème'], ['Le réveillon a lieu le 25 au matin.', 'f', 'le soir du 24 décembre'], ['En Provence, il y a treize desserts.', 'v', 'on sert treize desserts'], ['Toutes les maisons ont une cheminée.', 'f', "beaucoup de maisons n'ont plus de cheminée"], ['On décore souvent la bûche avec du chocolat.', 'v', 'avec du chocolat'], ['La bûche coûte vingt euros.', 'n', 'Prețul nu apare.'], ['Les enfants préfèrent la bûche à la glace.', 'n', 'Textul nu spune.']],
});
mountOrder($('#ordine'), [
  { ro: 'Pe masă e un curcan.', w: ['Sur', 'la table,', 'il y a', 'une dinde'], ok: ['il y a une dinde sur la table,'], x: ['sous'], e: '*sur* = pe.' },
  { ro: 'Decorăm bradul împreună.', w: ['Nous', 'décorons', 'le sapin', 'ensemble'], ok: ['ensemble nous décorons le sapin'], x: ['décorez'], e: '*nous* → *-ons*' },
]);
mountWrite($('#scrieQ'), [
  ['Completează cu un cuvânt: *Le soir du 24 décembre, c\'est le ….*', ['réveillon', "Le soir du 24 décembre, c'est le réveillon"], 'De la *réveil*.'],
  ['Scrie în franceză: „astăzi”.', ["aujourd'hui"], 'Cu apostrof.'],
]);
quest();
