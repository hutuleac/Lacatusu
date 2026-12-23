import { $, lesson, heroRows, mountDraft, mountSeq, mountSort } from './kit.js';
import { checkText } from './gram.js';
const quest = lesson('mon-appli-video');
heroRows([
  ['Mon appli, c\'est…', 'numele', '#ffd23f', '1. Ce e', 'Ce e', 'Spui numele sau tipul aplicației.'], ['Elle sert à…', 'folosirea', '#5ad1ff', '2. La ce folosește', 'La ce', 'servir à + infinitiv'], ["Je l'aime parce que…", 'motivul', '#4ade80', '3. De ce îți place', 'De ce', "parce qu'elle est gratuite"], ['Un petit défaut…', 'un minus', '#ff6b5e', '4. Un defect', 'Dar', 'Ca să fii credibil.'],
]);
mountSort($('#sort'), {
  bins: [['a', 'un avantage'], ['d', 'un défaut']],
  items: [['Elle est gratuite.', 'a', 'E gratuită.'], ['Elle est facile à utiliser.', 'a', 'E ușor de folosit.'], ['Elle marche sans Internet.', 'a', 'Merge fără internet.'], ['Il y a trop de publicité.', 'd', 'Prea multă reclamă.'], ['Elle est lente.', 'd', 'E lentă.'], ['Elle vide la batterie.', 'd', 'Golește bateria.'], ['Elle demande mon adresse.', 'd', 'Cere date personale.']],
});
mountSeq($('#ordine'), [['Bonjour à tous, moi, c\'est Karim !', 'Întâi salutul.'], ['Je vous présente une appli pour dessiner.', 'Ce prezinți.'], ['Elle permet de créer des affiches en cinq minutes.', 'La ce folosește.'], ["Je l'adore parce qu'il y a cent couleurs.", 'De ce îți place.'], ['Mais attention, il y a beaucoup de publicité.', '*Mais*: vine defectul.'], ['Merci et à bientôt !', 'Încheierea.']], '', 'Clipul e gata de filmat.');
mountDraft($('#draft'), $('#lista'), 'ia-franceza7-appli', t => checkText(t, [
  ['Salutul: *Bonjour / Salut à tous*', /^\s*(bonjour|salut|coucou)/i], ['Ce prezinți: *appli*', /\bappli/i], ['La ce folosește: *elle sert à…* / *elle permet de…*', /\b(sert (à|aux?)|permet (de |d['’]))/i],
  ['De ce: *parce que / parce qu\'*', /\b(parce qu(e|['’])|car )/i], ['Un defect: *défaut, mais*', /(défaut|(?<!\p{L})mais(?!\p{L})|dommage)/iu], ['O întrebare sau un rămas-bun', /(\?|à bientôt|au revoir|merci)/i],
], 50, 100));
quest();
