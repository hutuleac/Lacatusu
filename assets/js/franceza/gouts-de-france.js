import { $, lesson, heroRows, mountCards, mountEvidence, mountOrder, mountSort, mountWrite } from './kit.js';
const quest = lesson('gouts-de-france');
heroRows([
  ['la farine', 'făina', '#ffd23f', 'Făină', 'Făina', 'de la farine'], ["l'eau", 'apa', '#5ad1ff', 'Apă', 'Apa', "de l'eau"], ['le sel', 'sarea', '#a9b4c9', 'Sare', 'Sarea', 'du sel'], ['la levure', 'drojdia', '#4ade80', 'Drojdie', 'Drojdia', 'de la levure'],
]);
mountCards($('#carti'), [
  ['mélanger', 'a amesteca', ''], ['la farine', 'făina', ''], ['le sel', 'sarea', 'Masculin.'], ['la levure', 'drojdia', ''], ['une vache', 'o vacă', ''], ['une brebis', 'o oaie', ''], ['une chèvre', 'o capră', ''], ['la pâte', 'aluatul', 'La plural, *les pâtes* = pastele.'], ['le beurre', 'untul', ''], ['le patrimoine', 'patrimoniul', ''],
]);
mountEvidence($('#text'), $('#dovezi'), [
  ['Quels sont les ingrédients de la baguette ?', 1, 'Făină, apă, sare și drojdie.'], ["Que s'est-il passé en 2022 ?", 2, 'UNESCO a înscris meșteșugul pe listă.'], ["D'où vient le camembert ?", 4, 'Din Normandia.'], ['Quel fromage est bleu ?', 5, 'Roquefort.'], ["D'où vient l'ancêtre du croissant ?", 7, 'Din Austria.'],
]);
mountSort($('#sort'), {
  bins: [['v', 'Vrai'], ['f', 'Faux'], ['n', 'On ne sait pas']],
  items: [['Il y a du sel dans la baguette.', 'v', 'du sel, printre cele patru ingrediente'], ['La recette de la baguette contient du beurre.', 'f', 'Untul e în croissant.'], ['Le roquefort est au lait de brebis.', 'v', 'au lait de brebis'], ["L'ancêtre du croissant vient d'Italie.", 'f', "Textul: d'Autriche."], ['Le camembert vient de Normandie.', 'v', 'vient de Normandie'], ['Un croissant coûte deux euros.', 'n', 'Textul nu dă prețul.'], ['La baguette est ronde.', 'n', 'Textul nu spune ce formă are.']],
});
mountOrder($('#ordine'), [
  { ro: 'Brânza aceasta vine din Normandia.', w: ['Ce fromage', 'vient', 'de Normandie'], x: ['de la'], e: '*venir de* + regiune.' },
  { ro: 'Brutarul amestecă făină și apă.', w: ['Le boulanger', 'mélange', 'de la farine', 'et', "de l'eau"], ok: ["le boulanger mélange de l'eau et de la farine"], x: ['du'], e: 'Partitiv: *de la, de l\'*.' },
]);
mountWrite($('#scrieQ'), [
  ['Completează: *un fromage … lait de chèvre*', ['au', 'un fromage au lait de chèvre'], '*à + le = au*'],
  ['Completează cu un cuvânt: *Le camembert … de Normandie.*', ['vient', 'Le camembert vient de Normandie'], 'De la *venir*.'],
]);
quest();
