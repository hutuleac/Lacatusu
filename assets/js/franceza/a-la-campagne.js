import { $, lesson, heroRows, mountCards, mountOrder, mountSort, mountWrite } from './kit.js';
const quest = lesson('a-la-campagne');
heroRows([
  ['un chemin', 'o cărare', '#ffd23f', 'Cărarea', 'Cărarea', 'un petit chemin de terre'], ['un champ', 'un câmp', '#4ade80', 'Câmpul', 'Câmpul', 'un champ de blé = un lan de grâu'], ['une colline', 'un deal', '#5ad1ff', 'Dealul', 'Dealul', 'Mai mic decât une montagne.'], ['un coquelicot', 'un mac', '#ff6b5e', 'Macul', 'Macul', 'Roșu, în lanul de grâu.'],
]);
mountCards($('#carti'), [
  ['un paysage', 'un peisaj', ''], ['un chemin', 'o cărare', ''], ['un champ', 'un câmp', ''], ['le blé', 'grâul', ''], ["l'herbe", 'iarba', 'Feminin, *h* mut.'], ['une colline', 'un deal', ''], ['un ruisseau', 'un pârâu', '*des ruisseaux*'], ['un coquelicot', 'un mac', ''], ['un tournesol', 'o floarea-soarelui', ''], ['une marguerite', 'o margaretă', ''], ['un perce-neige', 'un ghiocel', 'Literal: „străpunge-zăpada”.'], ['un sapin', 'un brad', ''],
], 10);
mountSort($('#sort'), {
  bins: [['f', 'une fleur'], ['a', 'un arbre'], ['l', 'un lieu']],
  items: [['la tulipe', 'f', 'Laleaua.'], ['le coquelicot', 'f', 'Macul.'], ['le perce-neige', 'f', 'Ghiocelul.'], ['le chêne', 'a', 'Stejarul.'], ['le sapin', 'a', 'Bradul.'], ['le pommier', 'a', 'Mărul (pomul).'], ['le chemin', 'l', 'Cărarea.'], ['la colline', 'l', 'Dealul.']],
});
mountWrite($('#ghici'), [
  ['*Je suis une grande fleur jaune et je regarde le soleil.*', ['le tournesol', 'un tournesol', 'tournesol'], 'Floarea-soarelui.'],
  ['*Je suis petit et blanc, et je pousse sous la neige.*', ['le perce-neige', 'un perce-neige', 'perce-neige', 'la perce-neige', 'une perce-neige'], 'Ghiocelul.'],
  ['*Je suis rouge et j\'habite dans le blé.*', ['le coquelicot', 'un coquelicot', 'coquelicot'], 'Macul.'],
]);
mountOrder($('#ordine'), [
  { ro: 'Vara stăm la țară.', w: ['En été,', 'nous restons', 'à la', 'campagne'], ok: ['nous restons à la campagne en été,'], x: ['en la'], e: '*à la campagne*' },
  { ro: 'Sunt maci în câmp.', w: ['Il y a', 'des coquelicots', 'dans', 'le champ'], ok: ['dans le champ il y a des coquelicots'], x: ['sur'], e: '*dans le champ*' },
]);
mountWrite($('#scrieQ'), [
  ['Scrie în franceză, cu articol: „un deal”.', ['une colline'], 'Feminin.'],
  ['Pune la plural: *un ruisseau → des …*', ['ruisseaux', 'des ruisseaux'], '*-eau* + *x*'],
]);
quest();
