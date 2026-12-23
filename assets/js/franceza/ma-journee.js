import { $, lesson, heroRows, mountOrder, mountSort, mountWrite } from './kit.js';
const quest = lesson('ma-journee', 10, ['ma-matinee', 'situer-dans-le-temps', 'activites-quotidiennes', 'les-repas', 'verbes-pronominaux', 'tout-chaque', 'verbe-boire', 'lire-une-journee', 'repas-en-france', 'un-menu-francais']);
heroRows([
  ['je me lève', 'nous nous levons', '#5ad1ff', 'Pronominalele', 'Pronominal', 'me, te, se, nous, vous, se'], ['tous les jours', 'chaque jour', '#ffd23f', 'În fiecare zi', 'tout, chaque', 'chaque + singular'], ['je bois', 'nous buvons', '#ff6b5e', 'Boire', 'Boire', 'boi- / buv- / boiv-'], ['7:45', 'huit moins le quart', '#4ade80', 'Ora', 'Ora', 'huit heures moins le quart'],
]);
mountSort($('#sort'), {
  bins: [['c', 'Corect'], ['g', 'Greșit']],
  items: [['Nous nous reposons.', 'c', 'nous nous'], ['Il est midi et demi.', 'c', 'midi: masculin'], ['tous les samedis', 'c', 'tous les'], ['Vous buvez du thé.', 'c', 'vous buvez'], ['Je se couche tard.', 'g', 'Corect: Je me couche tard.'], ['chaque les jours', 'g', 'Corect: chaque jour'], ['Ils buvent du lait.', 'g', 'Corect: Ils boivent du lait.'], ['Il est deux heure.', 'g', 'Corect: Il est deux heures.']],
});
mountWrite($('#scrieQ'), [
  ['Corectează: *Je me ne lave pas.*', ['Je ne me lave pas'], '*ne* înaintea lui *me*.'],
  ['Corectează: *toutes le monde*', ['tout le monde'], 'Masculin singular.'],
  ['Corectează: *Nous boivons de l\'eau.*', ["Nous buvons de l'eau"], '*nous buvons*'],
]);
mountOrder($('#ordine'), [
  { ro: 'În fiecare dimineață mă trezesc la șase.', w: ['Chaque', 'matin,', 'je', 'me réveille', 'à six heures'], ok: ['je me réveille à six heures chaque matin,', 'je me réveille chaque matin, à six heures'], x: ['les'], e: '*chaque* fără articol.' },
  { ro: 'Se culcă la zece fără un sfert.', w: ['Elle', 'se couche', 'à dix heures', 'moins le quart'], x: ['et quart'], e: '*moins le quart*' },
]);
quest();
