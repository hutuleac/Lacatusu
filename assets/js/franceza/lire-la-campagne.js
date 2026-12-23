import { $, lesson, heroRows, mountCards, mountEvidence, mountOrder, mountSort, mountWrite } from './kit.js';
const quest = lesson('lire-la-campagne');
heroRows([
  ['Jules', 'pas de réseau', '#ff6b5e', 'Jules: fără semnal', 'Jules', 'La început, dezastru.'], ['Jules', "gagne aux échecs", '#ffd23f', 'Jules: câștigă la șah', 'Jules, apoi', 'Heureusement, papi…'], ['Manon', 'nourrit un veau', '#4ade80', 'Manon: hrănește un vițel', 'Manon', 'Il a mangé mon foulard !'], ['ensemble', 'les étoiles', '#5ad1ff', 'Amândoi: stelele', 'Amândoi', '« Bon, d\'accord, ça, c\'est beau. »'],
]);
mountCards($('#carti'), [
  ['le réseau', 'semnalul; rețeaua', ''], ["s'ennuyer", 'a se plictisi', ''], ['une fenêtre', 'o fereastră', ''], ['heureusement', 'din fericire', ''], ['les échecs', 'șahul', 'La singular: *un échec* = un eșec.'], ['gagner', 'a câștiga', ''], ['deux fois', 'de două ori', ''], ['un veau', 'un vițel', ''], ['un foulard', 'un batic, o eșarfă ușoară', ''], ['une étoile', 'o stea', ''],
]);
mountEvidence($('#text'), $('#dovezi'), [
  ['Pourquoi Jules ne peut-il pas jouer en ligne ?', 0, 'Nu e semnal la fermă.'], ["Qu'est-ce qui réveille Jules ?", 1, 'Cocoșul, la cinci dimineața.'], ["Qu'est-ce que Jules a bien aimé ?", 3, 'Partidele de șah cu bunicul.'], ['Comment Manon trouve-t-elle sa semaine ?', 4, '*géniale* = grozavă'], ["Qu'est-ce que le veau a mangé ?", 5, 'Baticul lui Manon.'], ['Est-ce que Jules a aimé les étoiles ?', 8, 'Da: „asta e frumos”.'],
]);
mountSort($('#sort'), {
  bins: [['j', 'Jules'], ['m', 'Manon'], ['d', 'tous les deux']],
  items: [["n'aime pas le chant du coq.", 'j', 'à cinq heures sous ma fenêtre'], ['a joué aux échecs.', 'j', "j'ai gagné deux fois"], ['a voulu jouer en ligne.', 'j', 'impossible !'], ['a donné du lait à un animal.', 'm', 'à un petit veau'], ['a perdu un foulard.', 'm', 'il a mangé mon foulard'], ['a regardé les étoiles.', 'd', 'nous avons regardé les étoiles'], ['a dormi à la ferme.', 'd', 'La aceiași bunici.']],
});
mountOrder($('#ordine'), [
  { ro: 'Am câștigat de două ori.', w: ["J'ai", 'gagné', 'deux', 'fois'], ok: ["deux fois j'ai gagné"], x: ['temps'], e: '*deux fois*' },
  { ro: 'Am privit stelele.', w: ['Nous', 'avons', 'regardé', 'les étoiles'], x: ['regarder'], e: '*regardé*, participiu.' },
]);
mountWrite($('#scrieQ'), [
  ['Completează cu un cuvânt: *J\'ai lu ce livre trois ….* („ori”)', ['fois', "J'ai lu ce livre trois fois"], 'Și la singular tot *fois*.'],
  ['Completează cu un cuvânt: *Il n\'y a pas de …, je ne peux pas t\'appeler.* („semnal”)', ['réseau', "Il n'y a pas de réseau, je ne peux pas t'appeler"], 'Masculin.'],
]);
quest();
