import { $, lesson, heroRows, mountCards, mountEvidence, mountOrder, mountSort, mountWrite } from './kit.js';
const quest = lesson('zoo-de-beauval');
heroRows([
  ['1980', '2 000 oiseaux', '#ffd23f', 'Un parc de păsări', '1980', 'Françoise Delord deschide parcul.'], ['2012', 'deux pandas', '#5ad1ff', 'Doi panda, din China', '2012', 'Vin din China.'], ['2017', 'Yuan Meng', '#4ade80', 'Primul pui', '2017', 'Primul panda născut în Franța.'],
]);
mountCards($('#carti'), [
  ['un oiseau', 'o pasăre', '*des oiseaux*'], ['ouvrir', 'a deschide', ''], ['seulement', 'numai, doar', ''], ['peu à peu', 'treptat', ''], ['un bébé', 'un pui, un bebeluș', ''], ['naître', 'a se naște', '*il naît, il est né*'], ['un millier', 'o mie, cam o mie', ''], ['une espèce', 'o specie', ''], ['protéger', 'a proteja', ''], ['appartenir à', 'a aparține', ''],
]);
mountEvidence($('#text'), $('#dovezi'), [
  ['Qui a ouvert le parc ?', 0, 'Françoise Delord.'], ['Quels animaux y a-t-il au début ?', 1, 'Doar păsări.'], ["D'où viennent les pandas ?", 3, 'Din China.'], ['Pourquoi Yuan Meng est-il célèbre ?', 4, 'Primul panda născut în Franța.'], ['Que fait le parc pour la nature ?', 6, 'Ajută la protejarea speciilor amenințate.'], ['À qui appartiennent les pandas ?', 7, 'Chinei.'],
]);
mountSort($('#sort'), {
  bins: [['v', 'Vrai'], ['f', 'Faux'], ['n', 'On ne sait pas']],
  items: [['Le parc ouvre en 1980.', 'v', 'En 1980, Françoise Delord ouvre un parc.'], ['Au début, il y a des éléphants.', 'f', 'seulement des oiseaux'], ['Yuan Meng naît en Chine.', 'f', 'naît au parc'], ['Les pandas appartiennent à la Chine.', 'v', 'Ils appartiennent à la Chine'], ['Le parc protège des espèces.', 'v', 'aide à protéger les espèces'], ["L'entrée est gratuite.", 'n', 'Textul nu dă prețul.'], ['Françoise aime le chocolat.', 'n', 'Textul nu spune.']],
});
mountOrder($('#ordine'), [
  { ro: 'Mii de animale trăiesc aici.', w: ['Des milliers', "d'animaux", 'vivent', 'ici'], ok: ["ici vivent des milliers d'animaux"], x: ['des animaux'], e: '*des milliers de*' },
  { ro: 'E o specie amenințată.', w: ["C'est", 'une espèce', 'en', 'danger'], x: ['de'], e: '*en danger*' },
]);
mountWrite($('#scrieQ'), [
  ['Pune la plural: *un oiseau → des …*', ['oiseaux', 'des oiseaux'], '*-eau* + *x*'],
  ['Completează cu un cuvânt: *Il faut … la nature.* („să protejăm”)', ['protéger', 'Il faut protéger la nature'], 'Infinitiv.'],
]);
quest();
