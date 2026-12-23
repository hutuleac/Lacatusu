import { $, lesson, heroRows, mountCards, mountEvidence, mountOrder, mountSort, mountWrite } from './kit.js';
const quest = lesson('repas-en-france');
heroRows([
  ["l'entrée", 'primul fel', '#4ade80', '1. Entrée', 'Entrée', 'Salată, supă, crudités.'], ['le plat', 'felul principal', '#ff6b5e', '2. Plat', 'Plat', 'Carne sau pește, cu garnitură.'], ['le fromage', 'brânza', '#ffd23f', '3. Fromage', 'Fromage', 'Un plateau cu mai multe feluri.'], ['le dessert', 'desertul', '#c084fc', '4. Dessert', 'Dessert', 'La sfârșit, ceva dulce.'],
]);
mountCards($('#carti'), [
  ['sucré', 'dulce', ''], ['salé', 'sărat', ''], ['une tartine', 'o felie de pâine unsă', ''], ['un bol', 'un castron, un bol', ''], ['une compote', 'un piure de fructe', ''], ['durer', 'a dura', ''], ['longtemps', 'mult timp', ''], ['commencer par', 'a începe cu', ''], ['finir par', 'a termina cu', ''], ['ensemble', 'împreună', ''],
]);
mountEvidence($('#text'), $('#dovezi'), [
  ['Que mangent souvent les Français le matin ?', 0, 'Felii de pâine cu unt și gem.'], ['Où mangent beaucoup d\'élèves à midi ?', 1, 'La cantină.'], ['À quelle heure est le goûter ?', 3, 'Pe la patru și jumătate.'], ['Quand est-ce que le repas dure longtemps ?', 5, 'În zilele de sărbătoare.'], ['Quand mange-t-on le fromage ?', 7, 'După felul principal, înainte de desert.'], ['Quel est le plus important ?', 8, 'Să fiți împreună.'],
]);
mountSort($('#sort'), {
  bins: [['v', 'Vrai'], ['f', 'Faux'], ['n', 'On ne sait pas']],
  items: [['Le petit déjeuner est souvent sucré.', 'v', 'souvent sucré'], ['On mange le fromage après le dessert.', 'f', 'Desertul e ultimul.'], ['Le menu de la cantine change chaque jour.', 'v', 'change chaque jour'], ['Le goûter est à neuf heures.', 'f', 'Vers quatre heures et demie.'], ['La cantine coûte trois euros.', 'n', 'Prețul nu apare.'], ['Le repas de fête est rapide.', 'f', 'Le repas dure longtemps.'], ["Tous les élèves aiment la cantine.", 'n', 'Textul nu spune.']],
});
mountOrder($('#ordine'), [
  { ro: 'Începem cu o salată.', w: ['On commence', 'par', 'une salade'], x: ['de'], e: '*commencer par*' },
  { ro: 'Masa durează mult.', w: ['Le repas', 'dure', 'longtemps'], x: ['beaucoup de'], e: '*longtemps* = mult timp.' },
]);
mountWrite($('#scrieQ'), [
  ['Completează cu un cuvânt: *Nous mangeons tous ….* („împreună”)', ['ensemble', 'Nous mangeons tous ensemble'], '*ensemble* nu se schimbă.'],
  ['Scrie contrariul lui *sucré*.', ['salé'], 'De la *le sel*.'],
]);
quest();
