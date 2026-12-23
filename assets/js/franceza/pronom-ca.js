import { $, lesson, heroRows, mountDialog, mountOrder, mountSort, mountWrite } from './kit.js';
const quest = lesson('pronom-ca');
heroRows([
  ["C'est beau !", 'ce + être', '#5ad1ff', 'Înaintea lui est', "c'est", 'Plural: ce sont.'], ['Ça marche !', 'ça + alt verb', '#ffd23f', 'Cu alte verbe', 'ça', 'În vorbire.'], ['Cela suffit.', 'în scris', '#4ade80', 'Mai îngrijit', 'cela', 'Într-o scrisoare oficială.'],
]);
mountSort($('#sort'), {
  bins: [['c', "c'est"], ['s', 'ce sont'], ['a', 'ça']],
  items: [['… mon frère.', 'c', "C'est mon frère."], ['… une bonne idée.', 'c', "C'est une bonne idée."], ['… facile !', 'c', "C'est facile !"], ['… mes parents.', 's', 'Ce sont mes parents.'], ['… des touristes.', 's', 'Ce sont des touristes.'], ['… marche bien.', 'a', 'Ça marche bien.'], ['… coûte dix euros.', 'a', 'Ça coûte dix euros.'], ['Je déteste … !', 'a', 'Je déteste ça !']],
});
mountDialog($('#chat'), [
  { who: 'Vendeur', says: 'Bonjour ! Vous cherchez quelque chose ?', opts: [["Bonjour ! C'est pour mon frère. Il a huit ans.", true, '*c\'est pour…*'], ["Bonjour ! Ça est pour mon frère.", false, 'Înaintea lui *est*: *c\'*.'], ['Bonjour ! Je cherche mon frère.', false, 'Cauți cadoul, nu fratele.']] },
  { who: 'Vendeur', says: 'Regardez cette petite tour Eiffel. Elle s\'allume !', opts: [['Super ! Ça coûte combien ?', true, '*ça* + alt verb.'], ["Super ! C'est coûte combien ?", false, 'Un singur verb: *ça coûte*.'], ['Super ! Sa coûte combien ?', false, '*sa* = a lui, a ei.']] },
  { who: 'Vendeur', says: 'Neuf euros. Et ces porte-clés sont à deux euros.', opts: [['Ce sont de jolis porte-clés. J\'en prends deux.', true, 'Plural: *ce sont*.'], ['Ça sont jolis.', false, 'Plural: *ce sont*.'], ['Je préfère les pyramides d\'Égypte.', false, 'Acelea nu încap în valiză.']] },
  { who: 'Vendeur', says: 'Très bien, quatre euros. Autre chose ?', opts: [["Non merci, c'est tout.", true, 'Formula de la final.'], ['Non merci, ça tout.', false, '*c\'est tout*'], ['Non, jamais.', false, 'Prea dramatic.']] },
  { who: 'Vendeur', says: 'Voilà. Bonne visite et bonne journée !' },
]);
mountOrder($('#ordine'), [
  { ro: 'Îmi place mult asta.', w: ["J'aime", 'beaucoup', 'ça'], x: ['ce'], e: 'După verb: *ça*.' },
  { ro: 'Sunt prietenii mei.', w: ['Ce', 'sont', 'mes amis'], x: ['Ça'], e: '*ce sont* + plural' },
]);
mountWrite($('#scrieQ'), [
  ['Completează cu *ça* sau *sa*: *… va bien.*', ['ça', 'Ça va bien'], 'Cu sedilă.'],
  ['Completează cu *ça* sau *sa*: *Léa cherche … valise.*', ['sa', 'Léa cherche sa valise'], 'Valiza ei.'],
  ['Pune la plural: *C\'est un ami. → Ce … des amis.*', ['sont', 'Ce sont des amis'], '*ce sont*'],
]);
quest();
