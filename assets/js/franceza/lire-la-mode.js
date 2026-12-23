import { $, lesson, heroRows, mountCards, mountEvidence, mountOrder, mountSort, mountWrite } from './kit.js';
const quest = lesson('lire-la-mode');
heroRows([
  ['Vrai', 'textul spune la fel', '#4ade80', 'Vrai', 'Vrai', 'Poate cu alte cuvinte.'], ['Faux', 'textul spune altceva', '#ff6b5e', 'Faux', 'Faux', 'Găsești propoziția care contrazice.'], ['On ne sait pas', 'textul tace', '#ffd23f', 'On ne sait pas', 'Nu se știe', 'Nu ghici: caută dovada.'],
]);
mountCards($('#carti'), [
  ['une friperie', 'un magazin de haine la mâna a doua', ''], ['essayer', 'a proba, a încerca', "*Elle essaie une veste.*"], ['pas cher', 'ieftin', 'Opusul: *cher*.'], ['à rayures', 'în dungi', ''], ['une marque', 'o marcă', ''], ["Ça m'est égal.", 'Mi-e indiferent.', ''], ["à l'aise", 'în largul meu', ''], ['la même chose', 'același lucru', ''], ['tout le monde', 'toată lumea', '+ verb la singular'], ['un anniversaire', 'o zi de naștere, o aniversare', ''],
]);
mountEvidence($('#text'), $('#dovezi'), [
  ['Où habite Inès ?', 0, 'La Lyon.'], ['Avec qui va-t-elle à la friperie ?', 1, 'Cu verișoara ei, Jade.'], ["Pourquoi la veste en jean est-elle intéressante ?", 4, 'E mai ieftină decât cele de la mall.'],
  ['Les marques sont-elles importantes pour Inès ?', 6, "*Ça m'est égal* = mi-e indiferent."], ['Qui reçoit la casquette ?', 8, 'Fratele lui Jade.'],
]);
mountSort($('#sort'), {
  bins: [['v', 'Vrai'], ['f', 'Faux'], ['n', 'On ne sait pas']],
  items: [['Inès habite à Lyon.', 'v', 'Prima propoziție.'], ['La veste est trop petite.', 'f', 'Textul: un peu grande.'], ['Jade préfère le pull rouge.', 'v', 'Puloverul roșu, în dungi.'], ['La veste coûte vingt euros.', 'n', 'Prețul nu apare.'], ['Jade est la sœur d\'Inès.', 'f', 'Textul: sa cousine.'], ['Le frère de Jade a dix ans.', 'n', 'Vârsta lui nu apare.'], ['Inès cherche des vêtements originaux.', 'v', 'Des vêtements originaux et pas chers.'], ['Il y a trois friperies à Lyon.', 'n', 'Textul nu spune câte sunt.']],
});
mountOrder($('#ordine'), [
  { ro: 'Haina e puțin cam mare.', w: ['La veste', 'est', 'un peu', 'grande'], x: ['grand'], e: '*la veste*: feminin.' },
  { ro: 'Marca mi-e indiferentă.', w: ['La marque,', 'ça', "m'est", 'égal'], x: ['suis'], e: "Expresie fixă: *ça m'est égal*." },
]);
mountWrite($('#scrieQ'), [
  ['Răspunde cu numele: *Qui essaie une veste en jean ?*', ['Inès', 'Inès essaie une veste en jean', "C'est Inès"], 'Al doilea paragraf.'],
  ['Opusul lui *cher*: *Ce pull n\'est … cher.*', ['pas', "Ce pull n'est pas cher"], '*pas cher* = ieftin.'],
]);
quest();
