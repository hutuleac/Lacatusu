import { $, lesson, heroRows, mountCards, mountEvidence, mountOrder, mountSort, mountWrite } from './kit.js';
const quest = lesson('lire-les-courses');
heroRows([
  ['un litre', 'de lait', '#5ad1ff', 'Laptele', 'Laptele', "Il n'y a plus de lait."], ['six', 'œufs', '#ffd23f', 'Ouăle', 'Ouăle', "Pour l'omelette."], ['trois', 'tomates', '#4ade80', 'Roșiile', 'Roșiile', 'Il manque des tomates.'], ['le fromage', 'oublié !', '#ff6b5e', 'Uitată: brânza', 'Brânza', 'Où est le fromage ?'],
]);
mountCards($('#carti'), [
  ['oublier', 'a uita', ''], ['chercher', 'a căuta', ''], ['une poche', 'un buzunar', ''], ['fermer les yeux', 'a închide ochii', ''], ['il manque', 'lipsește', ''], ['un panier', 'un coș', ''], ['la caisse', 'casa de marcat', ''], ['payer', 'a plăti', ''], ['sourire', 'a zâmbi', ''], ['la prochaine fois', 'data viitoare', ''],
]);
mountEvidence($('#text'), $('#dovezi'), [
  ['Pour qui est-ce que Hugo fait les courses ?', 0, 'Pentru bunica lui.'], ['Où est la liste ?', 1, 'A rămas pe masa din bucătărie.'], ["Pourquoi est-ce qu'il achète des œufs ?", 5, 'Pentru omletă.'], ['Combien est-ce que Hugo paie ?', 7, 'Opt euro și douăzeci de cenți.'], ["Qu'est-ce qu'il a oublié ?", 9, 'Brânza.'], ['Que fera Hugo la prochaine fois ?', 10, 'Va fotografia lista.'],
]);
mountSort($('#sort'), {
  bins: [['v', 'Vrai'], ['f', 'Faux'], ['n', 'On ne sait pas']],
  items: [["C'est samedi.", 'v', 'Samedi matin.'], ['Hugo va au marché.', 'f', 'Textul: au supermarché.'], ['Il achète six œufs.', 'v', 'six œufs'], ['Il paie douze euros.', 'f', 'Textul: huit euros vingt.'], ['Mamie est en colère.', 'f', 'Textul: elle sourit.'], ['Hugo a douze ans.', 'n', 'Vârsta nu apare.'], ['Mamie habite au troisième étage.', 'n', 'Etajul nu apare.']],
});
mountOrder($('#ordine'), [
  { ro: 'Nu mai e lapte.', w: ["Il n'y a", 'plus', 'de lait'], x: ['du lait'], e: '*ne … plus de*' },
  { ro: 'Mi-am uitat lista acasă.', w: ["J'ai", 'oublié', 'ma liste', 'à la maison'], x: ['oublier'], e: '*oublié*, participiul.' },
]);
mountWrite($('#scrieQ'), [
  ['Completează cu un cuvânt: *On paie à la ….* („casă”)', ['caisse', 'On paie à la caisse'], 'Doi *s*.'],
  ['Completează cu un cuvânt: *Il n\'y a … de sucre.* („nu mai e”)', ['plus', "Il n'y a plus de sucre"], '*ne … plus* = nu mai.'],
]);
quest();
