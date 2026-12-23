import { $, lesson, heroRows, mountDraft, mountSeq, mountSort } from './kit.js';
import { checkText } from './gram.js';
const quest = lesson('depliant-zoo');
heroRows([
  ['Le titre', 'Bienvenue !', '#ffd23f', '1. Titlul', 'Titlul', 'Scurt, ușor de citit.'], ['Les animaux', 'des loups, des ours', '#4ade80', '2. Animalele', 'Ce vezi', 'Venez rencontrer…'], ['Les infos', 'ouvert de 9 h à 18 h', '#5ad1ff', '3. Informațiile', 'Program', 'Program, preț, adresă.'], ["L'invitation", 'À bientôt !', '#ff6b5e', '4. Invitația', 'Invitația', 'Ultima propoziție.'],
]);
mountSort($('#sort'), {
  bins: [['i', 'informează'], ['v', 'îndeamnă']],
  items: [['Ouvert de 9 h à 18 h', 'i', 'Programul.'], ['Entrée : 8 euros', 'i', 'Prețul.'], ['Le parking est gratuit.', 'i', 'O informație practică.'], ['Nous avons deux cents animaux.', 'i', 'O cifră.'], ['Venez en famille !', 'v', 'Imperativ.'], ['Découvrez la forêt des singes !', 'v', 'Imperativ.'], ["N'attendez plus !", 'v', 'Imperativ negativ.']],
});
mountSeq($('#ordine'), [['Bienvenue au Parc du Grand Chêne !', 'Titlul.'], ['Ici, vous pouvez voir des cerfs, des renards et des hiboux.', 'Ce vezi.'], ['À quinze heures, assistez au repas des ours.', 'Ce faci.'], ['Le parc est ouvert tous les jours, de dix heures à dix-sept heures.', 'Programul.'], ["L'entrée coûte sept euros pour les enfants.", 'Prețul.'], ['Venez vite, les animaux vous attendent !', 'Invitația de la final.']], '', 'Pliantul e gata de tipar.');
mountDraft($('#draft'), $('#lista'), 'ia-franceza7-zoo', t => checkText(t, [
  ['Un început: *Bienvenue*', /bienvenue/i], ['Un îndemn: *venez, découvrez, observez…*', /(venez|découvrez|observez|participez|rencontrez|assistez|regardez)/i], ['Programul: *ouvert de … à …*', /ouvert[\s\S]{0,40}(?<!\p{L})à(?!\p{L})/iu],
  ['Prețul: *coûte, euros, lei, gratuit*', /(coûte|euro|(?<!\p{L})lei(?!\p{L})|gratuit)/iu], ['O regulă: *ne … pas, interdit, ne donnez rien*', /(interdit|(?<!\p{L})n(e |['’])[\s\S]{1,25}(pas|rien))/iu], ['Încheierea: *À bientôt !*', /à bientôt/i],
], 50, 100));
quest();
