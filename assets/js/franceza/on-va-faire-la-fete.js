import { $, lesson, heroRows, mountOrder, mountSort, mountWrite } from './kit.js';
const quest = lesson('on-va-faire-la-fete', 10, ['une-fete-surprise', 'decrire-un-evenement', 'fetes-de-famille', 'plats-traditionnels', 'nombres-60-100', 'verbe-vouloir', 'pronom-cod', 'lire-la-fete', 'repas-de-noel', 'livret-de-cuisine']);
heroRows([
  ['80 + 15', 'quatre-vingt-quinze', '#5ad1ff', 'Numerele', 'Numerele', '95 = 4 × 20 + 15'], ['je veux', 'nous voulons', '#ffd23f', 'Vouloir', 'Vouloir', 'eu / ou'], ['Je vois Léa.', 'Je la vois.', '#ff6b5e', 'Pronumele', 'Pronumele', 'Înaintea verbului.'], ['La fête', 'a lieu samedi', '#4ade80', 'Evenimentul', 'avoir lieu', 'quoi, quand, où, pourquoi'],
]);
mountSort($('#sort'), {
  bins: [['c', 'Corect'], ['g', 'Greșit']],
  items: [['On invite Paul.', 'c', 'on + persoana a III-a'], ['Je ne les vois pas.', 'c', 'ne + les + verb'], ['quatre-vingt-trois', 'c', '80 + 3, fără -s'], ['Bonne année !', 'c', 'année: feminin'], ['Je vois la.', 'g', 'Corect: Je la vois.'], ['Il veux danser.', 'g', 'Corect: Il veut danser.'], ['On allons à la fête.', 'g', 'Corect: On va à la fête.'], ['soixante-un', 'g', 'Corect: soixante et un']],
});
mountWrite($('#scrieQ'), [
  ['Corectează: *J\'invite les.* (pe ei)', ['Je les invite'], 'Pronumele înaintea verbului.'],
  ['Corectează: *Ils voulent partir.*', ['Ils veulent partir'], '*ils veulent*'],
  ['Corectează: *quatre-vingts-cinq*', ['quatre-vingt-cinq', 'quatre vingt cinq'], 'Fără *-s* când urmează alt număr.'],
]);
mountOrder($('#ordine'), [
  { ro: 'Vrem să îl invităm.', w: ['Nous', 'voulons', "l'inviter"], x: ['lui'], e: 'Pronumele lângă infinitiv.' },
  { ro: 'Petrecerea are loc pe întâi mai.', w: ['La fête', 'a lieu', 'le', 'premier', 'mai'], x: ['un'], e: '*le premier mai*' },
]);
quest();
