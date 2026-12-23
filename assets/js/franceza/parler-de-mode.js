import { $, lesson, heroRows, mountCards, mountDialog, mountOrder, mountSort, mountWrite } from './kit.js';
const quest = lesson('parler-de-mode');
heroRows([
  ['décontracté', 'un jean, des baskets', '#4ade80', 'Lejer', 'Décontracté', 'Comod, de fiecare zi.'], ['classique', 'une chemise', '#ffd23f', 'Clasic', 'Classique', 'Simplu, ordonat, fără modele tari.'], ['sportif', 'un survêtement', '#5ad1ff', 'Sportiv', 'Sportif', 'Trening, tricou, adidași.'], ['Et toi ?', 'Mon style est…', '#c084fc', 'Și tu?', 'Tu', 'Mon style est plutôt…'],
]);
mountCards($('#carti'), [
  ['le style', 'stilul', '*Mon style est plutôt sportif.*'], ['porter', 'a purta', '*Je porte un jean.*'], ['à la mode', 'la modă', ''], ['démodé', 'demodat', ''], ['décontracté', 'lejer, relaxat', ''], ['élégant', 'elegant', 'La feminin: *élégante*.'], ['confortable', 'comod', 'Cu *n*: *confortable*.'], ['une tenue', 'o ținută', ''], ['un ado', 'un adolescent', 'De la *un adolescent*.'], ['une marque', 'o marcă', ''],
]);
mountSort($('#sort'), {
  bins: [['d', 'Décontracté'], ['e', 'Élégant'], ['s', 'Sportif']],
  items: [['un jean et un sweat', 'd', 'Blugi și hanorac.'], ['un tee-shirt et une chemise ouverte', 'd', 'Tricou și cămașă descheiată.'], ['un costume et une cravate', 'e', 'Costum și cravată.'], ['une robe longue', 'e', 'Rochie lungă, de ocazie.'], ['une chemise blanche et une veste noire', 'e', 'une veste = un sacou.'], ['un survêtement', 's', 'Un trening.'], ['un short et un maillot de foot', 's', 'Pantaloni scurți și tricou de fotbal.']],
});
mountDialog($('#chat'), [
  { who: 'Léa', says: 'Salut ! Je fais un sondage sur la mode. Tu as deux minutes ?', opts: [['Oui, bien sûr !', true, 'Accepți cu plăcere.'], ['Oui, je suis deux minutes.', false, 'În franceză *ai* timp: *j\'ai* deux minutes.'], ['Je porte deux minutes.', false, '*porter* = a purta haine.']] },
  { who: 'Léa', says: "Qu'est-ce que tu portes, d'habitude ?", opts: [["D'habitude, je porte un jean et un sweat.", true, '*je porte* + articol + haină.'], ["D'habitude, je porte jean.", false, 'Lipsește articolul: *un jean*.'], ["D'habitude, je suis un jean.", false, 'Tu porți blugii, nu ești blugi.']] },
  { who: 'Léa', says: 'Et comment est ton style ?', opts: [['Plutôt décontracté.', true, '*plutôt* = mai degrabă.'], ['Très bien, merci.', false, 'Așa răspunzi la *Comment vas-tu ?*'], ['Mon style est treize ans.', false, 'Vârsta: *J\'ai treize ans.*']] },
  { who: 'Léa', says: 'La mode, c\'est important pour toi ?', opts: [["Pas trop. Je préfère les vêtements confortables.", true, 'Un răspuns și un motiv.'], ['Je préfère de confortable.', false, 'După *préférer*: *les vêtements confortables*.'], ['Oui, elle est midi.', false, 'Ora: *il est midi*.']] },
  { who: 'Léa', says: 'Merci beaucoup ! À bientôt !' },
], 'Gata! Léa are răspunsurile tale.');
mountOrder($('#ordine'), [
  { ro: 'Port blugi și adidași.', w: ['Je', 'porte', 'un jean', 'et', 'des baskets'], ok: ['Je porte des baskets et un jean'], x: ['suis'], e: '*porter* + articol + haină.' },
  { ro: 'Stilul meu e mai degrabă clasic.', w: ['Mon style', 'est', 'plutôt', 'classique'], x: ['a'], e: '*plutôt* stă înaintea adjectivului.' },
  { ro: 'Această ținută e la modă.', w: ['Cette tenue', 'est', 'à la', 'mode'], x: ['de'], e: '*à la mode* e o expresie fixă.' },
]);
mountWrite($('#scrieQ'), [
  ['Completează cu un cuvânt: *Je … une chemise blanche.* („port”)', ['porte', 'Je porte une chemise blanche', 'mets'], 'De la *porter*, cu *je*.'],
  ['Cum spui „demodat”? *Ce pantalon est …*', ['démodé', 'Ce pantalon est démodé', 'passé de mode'], 'Două accente ascuțite.'],
  ['Completează cu un cuvânt: *Mon … est sportif.* („stilul”)', ['style', 'Mon style est sportif', 'look'], 'Ca în română, dar cu *y*.'],
]);
quest();
