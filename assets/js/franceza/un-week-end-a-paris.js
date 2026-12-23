import { $, lesson, heroRows, mountCards, mountDialog, mountOrder, mountSort, mountWrite } from './kit.js';
const quest = lesson('un-week-end-a-paris');
heroRows([
  ['un aller-retour', 'biletul', '#5ad1ff', 'Dus-întors', 'Biletul', 'Un aller-retour pour Paris, s\'il vous plaît.'], ['une chambre', 'hotelul', '#ffd23f', 'O cameră', 'Hotelul', 'Je voudrais une chambre pour deux nuits.'], ['un plan', 'harta', '#4ade80', 'O hartă a orașului', 'Harta', 'Vous avez un plan de la ville ?'],
]);
mountCards($('#carti'), [
  ['un voyage', 'o călătorie', ''], ['réserver', 'a rezerva', ''], ['un billet', 'un bilet', 'La metrou se spune și *un ticket*.'], ['un aller simple', 'un bilet dus', ''], ['un aller-retour', 'un bilet dus-întors', ''], ['une valise', 'o valiză', ''], ['un lit', 'un pat', ''], ['une clé', 'o cheie', 'Se scrie și *clef*.'], ['le petit déjeuner', 'micul dejun', ''], ['un étage', 'un etaj', ''],
]);
mountSort($('#sort'), {
  bins: [['a', 'înainte de plecare'], ['p', 'la Paris']],
  items: [['faire sa valise', 'a', 'A-ți face bagajul.'], ['réserver un hôtel', 'a', 'Din timp.'], ['acheter les billets de train', 'a', 'Biletele de tren.'], ['regarder la météo', 'a', 'Ca să știi ce iei.'], ['monter à la tour Eiffel', 'p', 'Acolo.'], ['visiter le Louvre', 'p', 'Acolo.'], ['prendre un bateau sur la Seine', 'p', 'Sena trece prin Paris.']],
});
mountDialog($('#chat'), [
  { who: 'Réception', says: 'Bonsoir ! Bienvenue à l\'hôtel des Arts. Je peux vous aider ?', opts: [["Bonsoir ! Nous avons réservé une chambre.", true, 'Saluți, apoi spui ce vrei.'], ["Bonsoir ! Nous avons réserver une chambre.", false, 'După *avons*: *réservé*.'], ['Donne la clé !', false, 'Prea direct, și cu *tu*.']] },
  { who: 'Réception', says: 'Très bien. Pour combien de nuits ?', opts: [['Pour deux nuits, du vendredi au dimanche.', true, '*du … au …*'], ['Pour deux nuit.', false, 'Plural: *nuits*.'], ['Il fait nuit.', false, 'Nu întreabă dacă e întuneric.']] },
  { who: 'Réception', says: 'Voici la clé. Chambre 12, au premier étage.', opts: [["Merci. Le petit déjeuner est à quelle heure ?", true, 'Întrebare utilă.'], ["Merci. Le petit déjeuner est quelle heure ?", false, 'Lipsește *à*.'], ['Merci, je suis un étage.', false, 'Ești un etaj?']] },
  { who: 'Réception', says: 'De sept heures à dix heures. Autre chose ?', opts: [['Oui, vous avez un plan de la ville, s\'il vous plaît ?', true, 'Politicos.'], ['Oui, tu as un plan ?', false, 'La hotel: *vous*.'], ['Oui, un croissant de lune.', false, 'Frumos, dar nu se închiriază.']] },
  { who: 'Réception', says: 'Bien sûr, voilà. Bonne soirée et bon séjour à Paris !' },
]);
mountOrder($('#ordine'), [
  { ro: 'Aș vrea o cameră pentru trei nopți.', w: ['Je voudrais', 'une chambre', 'pour', 'trois nuits'], x: ['nuit'], e: 'Plural.' },
  { ro: 'Trenul pleacă la ora opt.', w: ['Le train', 'part', 'à', 'huit heures'], x: ['de'], e: '*partir: il part*' },
]);
mountWrite($('#scrieQ'), [
  ['Completează cu un cuvânt: *Je … deux billets, s\'il vous plaît.* („aș vrea”)', ['voudrais', "Je voudrais deux billets, s'il vous plaît"], 'Condiționalul de politețe.'],
  ['Completează cu un cuvânt: *Un aller-… pour Lyon.*', ['retour', 'Un aller-retour pour Lyon'], 'Dus-întors.'],
]);
quest();
