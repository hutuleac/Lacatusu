import { $, lesson, heroRows, mountCards, mountOrder, mountSort, mountWrite } from './kit.js';
const quest = lesson('animaux-sauvages');
heroRows([
  ['le lion', 'la crinière', '#ffd23f', 'Leul: coama', 'Leul', 'la crinière = coama'], ["l'écureuil", 'les noisettes', '#ff6b5e', 'Veverița: alunele', 'Veverița', 'Se citește cam „lecürö-i”.'], ['le renard', 'la queue rousse', '#4ade80', 'Vulpea: coada roșcată', 'Vulpea', 'Masculin în franceză.'], ['le serpent', 'zéro patte', '#5ad1ff', 'Șarpele: nicio labă', 'Șarpele', 'une patte = o labă'],
]);
mountCards($('#carti'), [
  ['un ours', 'un urs', 'Se citește cu *s*.'], ['un loup', 'un lup', ''], ['un renard', 'o vulpe', 'Masculin.'], ['un écureuil', 'o veveriță', 'Masculin.'], ['un singe', 'o maimuță', 'Masculin.'], ['une baleine', 'o balenă', ''], ['un dauphin', 'un delfin', ''], ['une tortue', 'o broască țestoasă', ''], ['un cerf', 'un cerb', 'Fără *f* în pronunție.'], ['un hibou', 'o bufniță', '*des hiboux*'], ['un sanglier', 'un mistreț', ''], ['une patte', 'o labă, un picior de animal', ''],
], 10);
mountSort($('#sort'), {
  bins: [['p', 'des poils'], ['l', 'des plumes'], ['e', 'des écailles']],
  items: [["l'ours", 'p', 'Blană.'], ['le renard', 'p', 'Blană.'], ['le singe', 'p', 'Blană.'], ['le hibou', 'l', 'Pene.'], ["l'aigle", 'l', 'Vulturul: pene.'], ['le perroquet', 'l', 'Papagalul: pene.'], ['le serpent', 'e', 'Solzi.'], ['le crocodile', 'e', 'Solzi tari.']],
});
mountWrite($('#ghici'), [
  ['*Je suis roux, j\'ai une grande queue et j\'adore les noisettes.*', ["l'écureuil", 'un écureuil', 'écureuil'], 'Veverița.'],
  ['*J\'ai un très long cou et je mange les feuilles des arbres.*', ['la girafe', 'une girafe', 'girafe'], 'Un singur *f*.'],
  ['*Je dors tout l\'hiver et j\'aime le miel.*', ["l'ours", 'un ours', 'ours'], 'Ursul.'],
]);
mountOrder($('#ordine'), [
  { ro: 'Lupul trăiește în pădure.', w: ['Le loup', 'vit', 'dans', 'la forêt'], x: ['sur'], e: '*vivre: il vit*' },
  { ro: 'Maimuțele au o coadă lungă.', w: ['Les singes', 'ont', 'une', 'longue queue'], x: ['a'], e: '*long → longue*' },
]);
mountWrite($('#scrieQ'), [
  ['Scrie în franceză, cu *un* sau *une*: „o vulpe”.', ['un renard'], 'Masculin!'],
  ['Scrie în franceză, cu *un* sau *une*: „un lup”.', ['un loup'], '*p* nu se aude.'],
  ['Pune la plural: *un animal sauvage → des … sauvages*', ['animaux', 'des animaux sauvages'], '*-al → -aux*'],
]);
quest();
