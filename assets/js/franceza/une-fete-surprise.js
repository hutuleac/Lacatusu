import { $, lesson, heroRows, mountCards, mountDialog, mountOrder, mountSort, mountWrite } from './kit.js';
const quest = lesson('une-fete-surprise');
heroRows([
  ['inviter', 'les amis', '#5ad1ff', 'Inviți', 'Inviți', 'On invite toute la classe ?'], ['décorer', 'le salon', '#ffd23f', 'Decorezi', 'Decorezi', 'avec des ballons'], ['apporter', 'le gâteau', '#ff6b5e', 'Aduci', 'Aduci', "J'apporte le gâteau."], ['crier', 'Surprise !', '#4ade80', 'Surpriză!', 'Surpriză', 'Când intră sărbătoritul.'],
]);
mountCards($('#carti'), [
  ['une fête', 'o petrecere; o sărbătoare', ''], ['inviter', 'a invita', ''], ['un invité', 'un invitat', ''], ['apporter', 'a aduce', ''], ['un cadeau', 'un cadou', '*des cadeaux*'], ['une bougie', 'o lumânare', ''], ['un ballon', 'un balon; o minge', ''], ['garder un secret', 'a păstra un secret', ''], ['avoir envie de', 'a avea chef de', ''], ['prêt', 'gata, pregătit', ''],
]);
mountSort($('#sort'), {
  bins: [['o', 'acceptă'], ['n', 'refuză'], ['h', 'încă nu știe']],
  items: [['Avec plaisir !', 'o', 'Cu plăcere!'], ['Bonne idée !', 'o', 'Bună idee!'], ["D'accord, j'apporte des chips.", 'o', 'De acord.'], ['Désolée, je ne peux pas.', 'n', 'Îmi pare rău, nu pot.'], ["C'est gentil, mais je suis pris.", 'n', 'Drăguț, dar sunt ocupat.'], ['Peut-être, je demande à mes parents.', 'h', 'Poate: întreabă părinții.'], ['Je ne sais pas encore.', 'h', 'Încă nu știu.']],
});
mountDialog($('#chat'), [
  { who: 'Inès', says: 'Samedi, c\'est l\'anniversaire de Hugo. On fait une fête surprise ?', opts: [['Bonne idée ! On invite toute la classe ?', true, '*on* + *invite*, persoana a III-a.'], ['Bonne idée ! On invitons la classe ?', false, '*on* cere *invite*.'], ['Bonne année, Hugo !', false, '*Bonne année* se spune la Anul Nou.']] },
  { who: 'Inès', says: 'Oui ! Et qui fait le gâteau ?', opts: [["Moi, j'apporte un gâteau au chocolat.", true, '*apporter* = a aduce.'], ['Moi, je suis un gâteau.', false, 'Ai spus că ești un tort.'], ["J'ai faim, merci.", false, 'Întreabă cine face tortul.']] },
  { who: 'Inès', says: 'Parfait. On se retrouve à quelle heure ?', opts: [['À trois heures, chez moi.', true, 'Oră + loc.'], ['Trois heures, au moi.', false, 'La mine = *chez moi*.'], ['En samedi.', false, 'Întreabă ora; iar ziua se spune *samedi*.']] },
  { who: 'Inès', says: "Et si Hugo pose des questions ?", opts: [['On ne dit rien ! C\'est un secret.', true, '*ne … rien* = nimic.'], ['On dit tout à Hugo.', false, 'Adio, surpriză!'], ['On ne disons rien.', false, '*on ne dit rien*']] },
  { who: 'Inès', says: 'Promis ! Hugo va être fou de joie.' },
]);
mountOrder($('#ordine'), [
  { ro: 'Facem o petrecere sâmbătă?', w: ['On', 'fait', 'une fête', 'samedi'], ok: ['samedi on fait une fête'], x: ['faisons'], e: '*on* + persoana a III-a.' },
  { ro: 'Aduc baloanele și lumânările.', w: ["J'apporte", 'les ballons', 'et', 'les bougies'], ok: ["j'apporte les bougies et les ballons"], x: ['je porte'], e: '*apporter* = a aduce.' },
]);
mountWrite($('#scrieQ'), [
  ['*On … (inviter) Nina ?*', ['invite', 'On invite Nina'], '*on* = ca *il*.'],
  ['Completează cu un cuvânt: *Désolé, je ne … pas venir.* (pouvoir)', ['peux', 'Désolé, je ne peux pas venir'], '*je peux*'],
  ['Spune același lucru cu *on*: *Nous sommes prêts.*', ['On est prêts', 'On est prêt'], '*nous sommes = on est*'],
]);
quest();
