import { $, lesson, heroRows, mountCards, mountEvidence, mountOrder, mountSort, mountWrite } from './kit.js';
const quest = lesson('lire-une-journee');
heroRows([
  ['3 h', 'Paul travaille', '#ffd23f', 'La trei noaptea', '3 h', 'La brutărie.'], ['6 h', 'Camille se lève', '#5ad1ff', 'La șase', '6 h', 'Înainte de antrenament.'], ['l\'après-midi', 'Paul dort', '#4ade80', 'După-amiaza', 'Siesta', "L'après-midi: textul nu dă ora exactă."], ['21 h', 'Camille se couche', '#c084fc', 'La nouă seara', '21 h', 'à neuf heures (du soir)'],
]);
mountCards($('#carti'), [
  ['la natation', 'înotul', ''], ['déjà', 'deja', ''], ['encore', 'încă; din nou', ''], ['dormir', 'a dormi', ''], ['fatigant', 'obositor', 'Obosit: *fatigué*.'], ['une sieste', 'un somn de după-amiază', ''], ['les gens', 'oamenii', 'Mereu la plural.'], ['commencer', 'a începe', ''], ['le travail', 'munca', ''], ['chaud', 'cald', ''],
]);
mountEvidence($('#text'), $('#dovezi'), [
  ['Quel sport fait Camille ?', 0, 'Înot.'], ["À quelle heure est-ce qu'elle se lève ?", 1, 'La șase.'], ["Pourquoi est-ce qu'elle continue ?", 4, 'Adoră apa.'], ['Quel est le métier de Paul ?', 5, 'E brutar.'], ['Quand est-ce que les clients arrivent ?', 7, 'La șapte.'], ["Qu'est-ce que Paul aime dans son travail ?", 9, 'Oamenii îi mulțumesc.'],
]);
mountSort($('#sort'), {
  bins: [['c', 'Camille'], ['p', 'Paul'], ['d', 'tous les deux']],
  items: [['va au collège.', 'c', 'Ensuite, elle va au collège.'], ["est dans l'eau à six heures et demie.", 'c', 'elle est déjà dans l\'eau'], ['se couche à neuf heures.', 'c', 'se couche à neuf heures'], ['travaille la nuit.', 'p', 'à trois heures du matin'], ["dort l'après-midi.", 'p', 'une longue sieste'], ['voit peu ses amis le soir.', 'p', 'pas souvent mes amis le soir'], ['commence sa journée tôt.', 'd', 'Unul la trei, celălalt la șase.'], ['aime ce qu\'il fait ou ce qu\'elle fait.', 'd', "« j'adore l'eau » / « les gens me disent merci »"]],
});
mountOrder($('#ordine'), [
  { ro: 'El începe munca la trei noaptea.', w: ['Il commence', 'son travail', 'à trois heures', 'du matin'], x: ['de matin'], e: '*du matin*' },
  { ro: 'Fac înot de două ori pe săptămână.', w: ['Je fais', 'de la natation', 'deux fois', 'par semaine'], ok: ['deux fois par semaine je fais de la natation'], x: ['du natation'], e: '*la natation → de la*' },
]);
mountWrite($('#scrieQ'), [
  ['Completează cu un cuvânt: *Il est cinq heures … matin.*', ['du', 'Il est cinq heures du matin'], '*du matin*'],
  ['Completează cu un cuvânt: *Le pain est … chaud.* („încă”)', ['encore', 'Le pain est encore chaud'], '*encore* = încă.'],
]);
quest();
