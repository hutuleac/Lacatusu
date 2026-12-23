import { $, lesson, heroRows, mountCards, mountOrder, mountSort, mountWrite } from './kit.js';
const quest = lesson('milieux-naturels');
heroRows([
  ['la forêt', "l'ours, le cerf", '#4ade80', 'Pădurea', 'Pădurea', 'dans la forêt'], ['la savane', 'le lion, le zèbre', '#ffd23f', 'Savana', 'Savana', 'dans la savane'], ["l'océan", 'la baleine', '#5ad1ff', 'Oceanul', 'Oceanul', "dans l'océan"], ['la banquise', "l'ours blanc", '#a9b4c9', 'Banchiza', 'Banchiza', 'sur la banquise: gheață pe mare'],
]);
mountCards($('#carti'), [
  ['la forêt', 'pădurea', 'Cu accent circumflex.'], ['la savane', 'savana', ''], ['la banquise', 'banchiza', 'Gheață care plutește pe mare.'], ['une rivière', 'un râu', ''], ['un lac', 'un lac', ''], ['une montagne', 'un munte', ''], ['un chêne', 'un stejar', ''], ['un champignon', 'o ciupercă', ''], ['une feuille', 'o frunză; o foaie', ''], ["l'eau douce", 'apa dulce', 'Apa mării: *l\'eau salée*.'],
]);
mountSort($('#sort'), {
  bins: [['f', 'la forêt'], ['s', 'la savane'], ['o', "l'océan"], ['b', 'la banquise']],
  items: [["l'écureuil", 'f', 'Veverița.'], ['le cerf', 'f', 'Cerbul.'], ["l'éléphant d'Afrique", 's', 'Elefantul.'], ['le zèbre', 's', 'Zebra.'], ['le dauphin', 'o', 'Delfinul.'], ['le requin', 'o', 'Rechinul.'], ["l'ours blanc", 'b', 'Ursul polar.'], ['le manchot empereur', 'b', 'Pinguinul imperial.']],
});
mountOrder($('#ordine'), [
  { ro: 'Pinguinul imperial nu zboară.', w: ['Le manchot empereur', 'ne', 'vole', 'pas'], x: ['le pingouin'], e: '*le manchot* e cel din Antarctica.' },
  { ro: 'Ursul polar trăiește pe banchiză.', w: ["L'ours blanc", 'vit', 'sur', 'la banquise'], x: ['dans'], e: '*sur* la banquise' },
]);
mountWrite($('#scrieQ'), [
  ['Scrie în franceză, cu *la*: „pădurea”.', ['la forêt'], 'Accent circumflex.'],
  ['Completează cu un cuvânt: *L\'eau de la mer est ….*', ['salée', "L'eau de la mer est salée"], 'Feminin.'],
  ['Scrie, cu *le*: pasărea din Antarctica ce nu zboară.', ['le manchot', 'le manchot empereur'], 'Nu *le pingouin*.'],
]);
quest();
