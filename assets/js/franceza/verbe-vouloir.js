import { $, lesson, heroRows, mountLab, mountOrder, mountSort, mountWrite } from './kit.js';
import { elide, maj, present, PRON } from './gram.js';
const quest = lesson('verbe-vouloir');
heroRows([
  ['je veux', 'nous voulons', '#5ad1ff', 'eu / ou', 'je / nous', 'Ca la pouvoir.'], ['tu veux', 'vous voulez', '#ffd23f', '-x / -ez', 'tu / vous', 'Tu veux du gâteau ?'], ['il veut', 'ils veulent', '#ff6b5e', '-t / -lent', 'il / ils', 'La ils se aude l.'],
]);
const A = ['danser', 'venir à la fête', 'ouvrir les cadeaux'];
mountLab($('#lab'), [['Persoana', ['je', 'tu', 'il / elle', 'nous', 'vous', 'ils / elles']], ['Forma', ['afirmativ', 'negativ', 'întrebare']], ['Dorința', A]], (i, f, j) => { const p = PRON[i], v = present('vouloir', i), a = A[j]; return { t: f === 0 ? `${maj(p)} ${v} ${a}.` : f === 1 ? `${maj(p)} ne ${v} pas ${a}.` : `Est-ce ${elide(p) ? `qu'${p}` : `que ${p}`} ${v} ${a} ?`, e: i < 2 ? '*je, tu* → *-x*' : i === 2 ? '*il* → *-t*' : i < 5 ? '*nous, vous* → *voul-*' : '*ils* → *veulent*' }; });
mountSort($('#sort'), {
  bins: [['p', 'politicos'], ['b', 'brusc'], ['a', 'accepți']],
  items: [['Je voudrais une crêpe.', 'p', 'Aș vrea…'], ["Vous voulez bien m'aider, s'il vous plaît ?", 'p', 'Sunteți amabil să…'], ["Est-ce que je pourrais avoir de l'eau ?", 'p', 'Aș putea…'], ['Je veux du gâteau, vite !', 'b', 'Sună ca un ordin.'], ['Donne-moi ça !', 'b', 'Fără nicio formulă de politețe.'], ['Oui, je veux bien.', 'a', 'Da, cu plăcere.'], ['Avec plaisir !', 'a', 'Cu plăcere.']],
});
mountOrder($('#ordine'), [
  { ro: 'Vrem să dansăm.', w: ['Nous', 'voulons', 'danser'], x: ['de'], e: 'Direct infinitivul.' },
  { ro: 'Ei nu vor să plece.', w: ['Ils', 'ne', 'veulent', 'pas', 'partir'], x: ['voulent'], e: '*ils veulent*' },
  { ro: 'Ce înseamnă asta?', w: ['Ça', 'veut', 'dire', 'quoi'], x: ['veux'], e: '*vouloir dire* = a însemna.' },
]);
mountWrite($('#scrieQ'), [
  ['*Vous … (vouloir) du thé ?*', ['voulez', 'Vous voulez du thé'], '*voul-* + *ez*'],
  ['*Mes cousins … (vouloir) jouer.*', ['veulent', 'Mes cousins veulent jouer'], '*ils veulent*'],
  ['Spune politicos: *Je veux un jus.* → *Je … un jus.*', ['voudrais', 'Je voudrais un jus'], '„Aș vrea”.'],
]);
quest();
