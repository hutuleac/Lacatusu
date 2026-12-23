import { $, lesson, heroRows, mountCards, mountDialog, mountOrder, mountSort, mountWrite } from './kit.js';
const quest = lesson('accro-portable');
heroRows([
  ['téléphoner', 'a suna', '#4ade80', 'Suni', 'Suni', "téléphoner à quelqu'un"], ['prendre des photos', 'a face poze', '#ffd23f', 'Fotografiezi', 'Poze', 'Pozele se „iau”: prendre une photo.'], ['écouter de la musique', 'a asculta muzică', '#5ad1ff', 'Asculți', 'Muzică', 'Fără à după écouter.'], ['chercher un trajet', 'a căuta un drum', '#c084fc', 'Cauți', 'Hartă', 'chercher: tot fără prepoziție.'],
]);
mountCards($('#carti'), [
  ['être accro à', 'a fi dependent de', '*Je suis accro aux jeux.*'], ['passer du temps', 'a petrece timp', '*passer une heure sur…*'], ['regarder une vidéo', 'a se uita la un clip', ''], ['prendre une photo', 'a face o poză', ''], ['éteindre', 'a stinge, a închide', "*J'éteins mon portable.*"], ['allumer', 'a aprinde, a porni', ''], ['télécharger', 'a descărca', ''], ['partager', 'a distribui, a împărți', ''], ['un écran', 'un ecran', 'Masculin.'], ['une appli', 'o aplicație', 'De la *une application*.'],
]);
mountSort($('#sort'), {
  bins: [['c', 'a comunica'], ['d', 'a te distra'], ['u', 'a te descurca']],
  items: [["J'envoie un message à ma mère.", 'c', 'Un mesaj către mama.'], ['Je téléphone à Nina.', 'c', 'téléphoner à = a suna pe cineva.'], ['Je joue en ligne.', 'd', 'Jocuri online.'], ['Je regarde une série.', 'd', 'Un serial.'], ["J'écoute de la musique.", 'd', 'Muzică.'], ['Je cherche un trajet de bus.', 'u', 'Un traseu de autobuz.'], ["Je regarde l'heure.", 'u', 'Te uiți cât e ceasul.'], ['Je traduis un mot.', 'u', 'Traduci un cuvânt.']],
});
mountDialog($('#chat'), [
  { who: 'Maman', says: 'Malik, on mange ! Qu\'est-ce que tu fais encore sur ton portable ?', opts: [["J'envoie un message à Sami. J'arrive !", true, 'Spui ce faci și că vii.'], ['Je suis un message.', false, 'Mesajul se trimite: *j\'envoie*.'], ["J'écoute à la musique.", false, '*écouter* nu are *à*: *j\'écoute de la musique*.']] },
  { who: 'Maman', says: 'Tu passes combien de temps sur ton téléphone ?', opts: [['Environ deux heures par jour.', true, '*par jour* = pe zi.'], ['Il est deux heures.', false, 'Asta e ora, nu durata.'], ["J'ai deux heures.", false, 'Pentru durată: *deux heures par jour*.']] },
  { who: 'Maman', says: 'Deux heures ! Tu es accro, non ?', opts: [["Un peu, c'est vrai. Mais je l'utilise aussi pour mes devoirs.", true, 'Recunoști și nuanțezi.'], ['Oui, je suis à crochet.', false, 'Cuvântul e *accro*.'], ["Non, j'ai accro.", false, '*être accro*, nu *avoir*.']] },
  { who: 'Maman', says: "D'accord. Mais à table, on l'éteint.", opts: [["Tu as raison. Voilà, il est éteint !", true, '*éteint* = închis.'], ["Tu es raison.", false, 'A avea dreptate: *avoir raison*.'], ["Je l'allume !", false, '*allumer* = a porni. Exact invers.']] },
  { who: 'Maman', says: 'Merci ! Alors, comment s\'est passée ta journée ?' },
]);
mountOrder($('#ordine'), [
  { ro: 'Petrec o oră pe telefon.', w: ['Je', 'passe', 'une heure', 'sur', 'mon portable'], x: ['à'], e: '*passer du temps sur*' },
  { ro: 'Ea face poze cu telefonul ei.', w: ['Elle', 'prend', 'des photos', 'avec', 'son portable'], ok: ['avec son portable elle prend des photos'], x: ['met'], e: '*prendre une photo*; se spune și *faire une photo*.' },
  { ro: 'Îmi sting telefonul la masă.', w: ["J'éteins", 'mon portable', 'à table'], ok: ["à table j'éteins mon portable"], x: ["j'allume"], e: '*éteindre* = a stinge.' },
]);
mountWrite($('#scrieQ'), [
  ['Completează cu un cuvânt: *Mon frère est … aux jeux vidéo.* („dependent”)', ['accro', 'Mon frère est accro aux jeux vidéo'], 'Scurt de la *accroché*.'],
  ['Completează cu un cuvânt: *Je … une heure sur Internet.* („petrec”)', ['passe', 'Je passe une heure sur Internet'], 'De la *passer*.'],
  ['Scrie forma: *Tu … (regarder) une vidéo ?*', ['regardes', 'Tu regardes une vidéo'], '*tu* → *-es*.'],
]);
quest();
