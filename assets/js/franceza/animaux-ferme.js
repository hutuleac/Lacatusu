import { $, lesson, heroRows, mountCards, mountOrder, mountSort, mountWrite } from './kit.js';
const quest = lesson('animaux-ferme');
heroRows([
  ['le coq', 'cocorico !', '#ff6b5e', 'Cocoșul', 'Cocoșul', 'Și simbol al Franței.'], ['la vache', 'meuh !', '#5ad1ff', 'Vaca', 'Vaca', 'Puiul: le veau.'], ['le canard', 'coin-coin !', '#ffd23f', 'Rața', 'Rața', 'Puiul: le caneton.'], ['le mouton', 'bêê !', '#4ade80', 'Oaia', 'Oaia', 'Puiul: l\'agneau.'],
]);
mountCards($('#carti'), [
  ['une vache', 'o vacă', ''], ['un cochon', 'un porc', ''], ['une poule', 'o găină', ''], ['un coq', 'un cocoș', 'Se aude *q*.'], ['un canard', 'o rață', ''], ['un mouton', 'o oaie', ''], ['un âne', 'un măgar', 'Cu accent circumflex.'], ['un lapin', 'un iepure', ''], ['un poulain', 'un mânz', ''], ['une étable', 'un grajd', ''], ['pondre un œuf', 'a face un ou', ''], ['garder la maison', 'a păzi casa', ''],
], 10);
mountSort($('#sort'), {
  bins: [['c', 'le coq'], ['v', 'la vache'], ['k', 'le canard'], ['h', 'le chien']],
  items: [['Cocorico !', 'c', 'Cocoșul.'], ['Il réveille la ferme.', 'c', 'El trezește ferma.'], ['Meuh !', 'v', 'Vaca.'], ['Elle donne du lait.', 'v', 'Ea dă lapte.'], ['Coin-coin !', 'k', 'Rața.'], ["Il nage sur l'étang.", 'k', 'Înoată pe iaz.'], ['Ouaf ouaf !', 'h', 'Câinele.'], ['Il garde la maison.', 'h', 'Păzește casa.']],
});
mountOrder($('#ordine'), [
  { ro: 'Găina a făcut două ouă.', w: ['La poule', 'a', 'pondu', 'deux œufs'], x: ['pondre'], e: '*pondre → pondu*' },
  { ro: 'Caii mănâncă iarbă.', w: ['Les chevaux', 'mangent', 'de', "l'herbe"], x: ['la'], e: '*h* mut: *de l\'herbe*.' },
]);
mountWrite($('#scrieQ'), [
  ['Pune la plural: *un cheval → des …*', ['chevaux', 'des chevaux'], '*-al → -aux*'],
  ['Scrie în franceză, cu articol: „o rață”.', ['un canard', 'une cane'], '*un canard*; femela e *une cane*.'],
  ['Scrie ce spune cocoșul francez.', ['cocorico'], 'Un singur cuvânt.'],
]);
quest();
