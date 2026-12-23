import { $, lesson, heroRows, mountOrder, mountSort, mountWrite } from './kit.js';
const quest = lesson('mes-vacances-a-la-campagne', 10, ['chez-mes-grands-parents', 'raconter-au-passe', 'a-la-campagne', 'animaux-ferme', 'passe-compose', 'verbe-dire', 'lire-la-campagne', 'village-prefere', 'diaporama-region']);
heroRows([
  ["j'ai", 'mangé', '#5ad1ff', 'avoir + participiu', 'Trecutul', 'am + mâncat'], ["je n'ai pas", 'mangé', '#ff6b5e', 'Negația', 'Negația', 'În jurul lui avoir.'], ['vous', 'dites', '#ffd23f', 'Dire', 'Dire', 'vous êtes, vous faites, vous dites'], ['il y a', 'deux jours', '#4ade80', 'Acum două zile', 'il y a', 'În urmă cu.'],
]);
mountSort($('#sort'), {
  bins: [['c', 'Corect'], ['g', 'Greșit']],
  items: [["J'ai pris le train.", 'c', 'prendre → pris'], ["Je n'ai pas vu le coq.", 'c', "n'ai pas + vu"], ['Vous dites non.', 'c', 'vous dites'], ['Il y a trois jours, il a plu.', 'c', 'il y a = în urmă cu'], ["J'ai regarder le ciel.", 'g', "Corect: J'ai regardé le ciel."], ["Je n'ai dormi pas.", 'g', "Corect: Je n'ai pas dormi."], ['Vous disez merci.', 'g', 'Corect: Vous dites merci.'], ['Demain, nous avons joué.', 'g', 'Corect: Hier, nous avons joué.']],
});
mountWrite($('#scrieQ'), [
  ['Corectează: *Nous avons finir.*', ['Nous avons fini'], '*finir → fini*'],
  ['Corectează: *Elle a faisé un dessin.*', ['Elle a fait un dessin'], '*faire → fait*'],
  ['Corectează: *près la ferme*', ['près de la ferme'], '*près de*'],
]);
mountOrder($('#ordine'), [
  { ro: 'Ieri nu am văzut vacile.', w: ['Hier,', 'je', "n'ai", 'pas', 'vu', 'les vaches'], ok: ["je n'ai pas vu les vaches hier,"], x: ['voir'], e: '*n\'ai pas vu*' },
  { ro: 'Bunicul a spus o glumă.', w: ['Papi', 'a', 'dit', 'une blague'], x: ['dire'], e: '*dire → dit*; se spune și *raconter une blague*.' },
]);
quest();
