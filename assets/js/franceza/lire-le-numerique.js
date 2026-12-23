import { $, lesson, heroRows, mountCards, mountEvidence, mountOrder, mountSort, mountWrite } from './kit.js';
const quest = lesson('lire-le-numerique');
heroRows([
  ['des pièces', '30 euros', '#ffd23f', 'Piese ieftine', 'Piese', 'Environ trente euros.'], ['des plans', 'publics', '#5ad1ff', 'Planuri publice', 'Planuri', 'Oricine le poate descărca.'], ['tes mains', 'monter', '#4ade80', 'Îl montezi tu', 'Montezi', 'monter = a asambla'], ['en panne ?', 'réparer', '#c084fc', 'Și îl repari', 'Repari', 'Știi cum funcționează.'],
]);
mountCards($('#carti'), [
  ['fait maison', 'făcut în casă', ''], ['propre', 'propriu; curat', '*son propre téléphone* / *un téléphone propre*'], ['une pièce', 'o piesă; o cameră; o monedă', ''], ['environ', 'aproximativ', ''], ['un appareil', 'un aparat', ''], ['monter', 'a urca; a asambla', ''], ['réparer', 'a repara', ''], ['tomber en panne', 'a se strica', ''], ['comprendre', 'a înțelege', ''], ['fonctionner', 'a funcționa', ''],
]);
mountEvidence($('#text'), $('#dovezi'), [
  ['Comment s\'appelle le téléphone ?', 1, 'Paxo Phone.'], ['Combien coûtent les pièces ?', 2, 'Vreo treizeci de euro.'], ["Qu'est-ce qu'on peut faire avec ce téléphone ?", 3, 'Să suni și să trimiți mesaje.'], ['Où trouve-t-on les plans ?', 6, 'Pe internet, la liber.'], ['Pourquoi fabriquer son téléphone ?', 9, 'Ca să înțelegi cum merge și să-l poți repara.'],
]);
mountSort($('#sort'), {
  bins: [['v', 'Vrai'], ['f', 'Faux'], ['n', 'On ne sait pas']],
  items: [["L'adolescent a quinze ans.", 'v', 'un adolescent de quinze ans'], ['Les pièces coûtent trois cents euros.', 'f', 'Textul: environ trente euros.'], ['On peut envoyer des textos.', 'v', 'téléphoner et envoyer des textos'], ["C'est le smartphone le plus moderne.", 'f', "Ce n'est pas un smartphone de dernière génération."], ['Les plans sont publics.', 'v', 'Les plans sont publics.'], ['Le téléphone est bleu.', 'n', 'Culoarea nu apare.'], ["L'adolescent habite à Lille.", 'n', 'Orașul nu apare.']],
});
mountOrder($('#ordine'), [
  { ro: 'Telefonul meu s-a stricat.', w: ['Mon téléphone', 'est', 'en panne'], x: ['a'], e: '*être en panne* = a fi stricat.' },
  { ro: 'Toată lumea poate descărca planurile.', w: ['Tout le monde', 'peut', 'télécharger', 'les plans'], x: ['peuvent'], e: '*tout le monde* + verb la singular.' },
]);
mountWrite($('#scrieQ'), [
  ['Completează cu un cuvânt: *Ça coûte … trente euros.* („aproximativ”)', ['environ', 'Ça coûte environ trente euros'], 'Înaintea numărului.'],
  ['Completează cu un cuvânt: *Je veux … mon vélo.* („să repar”)', ['réparer', 'Je veux réparer mon vélo'], 'Infinitiv după *vouloir*.'],
]);
quest();
