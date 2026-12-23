import { $, lesson, heroRows, mountCards, mountDialog, mountOrder, mountSeq, mountWrite } from './kit.js';
const quest = lesson('ma-matinee');
heroRows([
  ["D'abord,", 'je me réveille', '#5ad1ff', 'Întâi', 'Întâi', "D'abord, je me réveille."], ['Ensuite,', 'je me lave', '#ffd23f', 'După aceea', 'Apoi', 'Ensuite, je me lave.'], ['Puis,', 'je déjeune', '#4ade80', 'Apoi', 'Pe urmă', 'Puis, je prends mon petit déjeuner.'], ['Enfin,', 'je pars', '#c084fc', 'La sfârșit', 'La sfârșit', 'Enfin, je pars au collège.'],
]);
mountCards($('#carti'), [
  ['le réveil', 'ceasul deșteptător; trezirea', ''], ['se réveiller', 'a se trezi', ''], ['se dépêcher', 'a se grăbi', ''], ['être en retard', 'a fi în întârziere', ''], ["être à l'heure", 'a fi punctual', ''], ['un cartable', 'un ghiozdan', ''], ['partir', 'a pleca', ''], ["d'abord", 'întâi', ''], ['ensuite', 'apoi', ''], ['enfin', 'la sfârșit; în sfârșit', ''],
]);
mountSeq($('#ordine2'), [['Le réveil sonne à six heures et demie.', 'Începe cu ceasul.'], ['Léa se lève et va dans la salle de bains.', 'Se ridică din pat.'], ["Elle se lave et s'habille.", 'Se spală, apoi se îmbracă.'], ['Elle prend son petit déjeuner dans la cuisine.', 'Mănâncă.'], ['Elle met ses livres dans son cartable.', 'Își face ghiozdanul.'], ['À sept heures et demie, elle quitte la maison.', 'Pleacă.'], ['Elle arrive au collège à huit heures moins cinq.', 'Ajunge la timp.']], '', 'Léa ajunge la timp.');
mountDialog($('#chat'), [
  { who: 'Karim', says: 'Salut ! Tu te réveilles à quelle heure ?', opts: [['Je me réveille à sept heures.', true, 'Pronume + verb + oră.'], ['Je réveille sept heures.', false, 'Lipsesc *me* și *à*.'], ['Il est sept heures.', false, 'Asta spune cât e ceasul acum.']] },
  { who: 'Karim', says: "Qu'est-ce que tu fais d'abord ?", opts: [["D'abord, je me lave.", true, '*d\'abord* = întâi.'], ['Enfin, je me lave.', false, '*enfin* e pentru ultimul pas.'], ['Je me lave hier.', false, '*hier* = ieri. Aici vorbim la prezent.']] },
  { who: 'Karim', says: 'Tu prends un petit déjeuner ?', opts: [['Oui, je mange des céréales avec du lait.', true, 'Partitivul: *des, du*.'], ['Oui, je mange céréales.', false, 'Lipsește articolul: *des céréales*.'], ['Oui, au dîner.', false, '*le dîner* e seara.']] },
  { who: 'Karim', says: 'Et tu vas au collège comment ?', opts: [["J'y vais à pied, c'est tout près.", true, '*à pied* = pe jos.'], ['Je vais en pied.', false, '*à pied*'], ['Je vais bien, merci.', false, 'Întreabă cu ce mergi, nu cum te simți.']] },
  { who: 'Karim', says: 'Quelle chance ! Moi, je prends le bus et je suis toujours en retard.' },
]);
mountOrder($('#ordine'), [
  { ro: 'Întâi mă spăl.', w: ["D'abord,", 'je', 'me', 'lave'], ok: ["je me lave d'abord,"], x: ['se'], e: '*je me*' },
  { ro: 'Plec la școală la șapte și jumătate.', w: ['Je pars', "à l'école", 'à sept heures', 'et demie'], ok: ["à sept heures et demie je pars à l'école"], x: ['demi'], e: '*une heure et demie*, cu *-e*.' },
]);
mountWrite($('#scrieQ'), [
  ['Completează cu un cuvânt: *Vite ! Je suis en … !* („întârziere”)', ['retard', 'Je suis en retard'], '*en retard*'],
  ['Completează cu un cuvânt: *Je … mon petit déjeuner à sept heures.* (prendre)', ['prends', 'Je prends mon petit déjeuner à sept heures'], '*je prends*'],
]);
quest();
