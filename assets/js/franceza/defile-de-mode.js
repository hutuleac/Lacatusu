import { $, lesson, heroRows, mountDraft, mountSeq, mountSort } from './kit.js';
import { checkText } from './gram.js';
const quest = lesson('defile-de-mode');
heroRows([
  ['Je préfère le style…', 'stilul', '#ffd23f', '1. Stilul', 'Stilul', 'Je préfère le style décontracté.'], ['Je porte…', 'hainele', '#5ad1ff', '2. Hainele', 'Hainele', 'Je porte un jean noir.'], ['Comme chaussures…', 'încălțămintea', '#4ade80', '3. Încălțămintea', 'Încălțămintea', "Comme chaussures, j'ai des baskets."], ['parce que…', 'motivul', '#c084fc', '4. Motivul', 'Motivul', "parce qu'elles sont confortables"], ['Pour compléter…', 'accesoriile', '#ff6b5e', '5. Accesoriile', 'Accesoriile', 'je mets une casquette'],
]);
mountSort($('#sort'), {
  bins: [['i', 'înainte'], ['d', 'după']],
  items: [['petit', 'i', 'un petit sac'], ['beau', 'i', 'un beau manteau'], ['nouveau', 'i', 'un nouveau pull'], ['joli', 'i', 'un joli bracelet'], ['noir', 'd', 'un sac noir'], ['élégant', 'd', 'un pantalon élégant'], ['confortable', 'd', 'un pull confortable'], ['vert', 'd', 'un pull vert']],
});
mountSeq($('#ordine'), [["Bonjour ! Moi, c'est Clara.", 'Întâi saluți și te prezinți.'], ["J'aime le style élégant, mais simple.", 'Apoi spui stilul.'], ['Je porte une robe bleue et une petite veste blanche.', 'Hainele.'], ['Comme chaussures, je mets des ballerines.', 'Încălțămintea.'], ["Elles sont légères et je peux danser avec.", '*Elles* = balerinii, spuși deja.'], ['Et pour finir, un joli collier de ma grand-mère. Merci !', 'Accesoriul și mulțumirea.']], '', 'Prezentarea e completă.');
mountDraft($('#draft'), $('#lista'), 'ia-franceza7-defile', t => checkText(t, [
  ['Salutul: *Bonjour* / *Salut*', /^\s*(bonjour|salut|coucou)/i], ['Stilul: *Je préfère le style…* / *J\'aime le style…*', /\bstyle\b/i], ['Hainele: *je porte…*', /\bje (porte|mets)\b/i], ['Încălțămintea: *chaussures, baskets, bottes*…', /\b(chaussures?|baskets?|bottes?|sandales?|ballerines?|mocassins?|bottines?|tongs)\b/i],
  ['Motivul: *parce que* / *parce qu\'*', /\b(parce qu(e|['’])|car )/i], ['O culoare', /(?<!\p{L})(noir|blanc|bleu|vert|rouge|jaune|gris|rose|violet|marron|orange|beige)/iu],
], 40, 80));
quest();
