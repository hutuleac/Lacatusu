import { $, lesson, heroRows, mountLab, mountOrder, mountSort, mountWrite } from './kit.js';
import { feminin } from './gram.js';
const quest = lesson('feminin-adjectifs');
heroRows([
  ['petit', 'petite', '#5ad1ff', 'Regula: + e', '+ e', 'Acum se aude și t.'], ['neuf', 'neuve', '#ffd23f', '-f → -ve', '-ve', 'sportif → sportive'], ['sérieux', 'sérieuse', '#4ade80', '-x → -se', '-se', 'heureux → heureuse'], ['léger', 'légère', '#c084fc', '-er → -ère', '-ère', 'cher → chère'], ['bon', 'bonne', '#ff6b5e', '-on → -onne', '-nne', 'Consoana se dublează.'],
]);
const N = [['un pull', 'une chemise'], ['un pantalon', 'une veste']], A = ['noir', 'rouge', 'neuf', 'léger', 'blanc', 'long', 'marron'], R = { noir: '+ *e*', rouge: 'Avea deja *-e*.', neuf: '*-f → -ve*', léger: '*-er → -ère*', blanc: 'Neregulat: *-che*.', long: 'Neregulat: *-gue*.', marron: '*marron* nu se schimbă niciodată.' };
mountLab($('#lab'), [['Haina', N.flat()], ['Adjectivul', A]], (i, j) => { const f = i % 2; return { t: `${N.flat()[i]} ${f ? feminin(A[j]) : A[j]}`, e: f ? `Feminin: ${R[A[j]]}` : 'Masculin: forma din dicționar.' }; });
mountSort($('#sort'), {
  bins: [['v', '-ve'], ['s', '-se'], ['r', '-ère'], ['n', '-nne'], ['e', '+ e']],
  items: [['actif', 'v', 'active'], ['créatif', 'v', 'créative'], ['généreux', 's', 'généreuse'], ['heureux', 's', 'heureuse'], ['cher', 'r', 'chère'], ['premier', 'r', 'première'], ['bon', 'n', 'bonne'], ['ancien', 'n', 'ancienne'], ['grand', 'e', 'grande'], ['bleu', 'e', 'bleue']],
});
mountOrder($('#ordine'), [
  { ro: 'Ea are o rochie nouă.', w: ['Elle', 'a', 'une', 'nouvelle', 'robe'], x: ['nouveau'], e: '*nouveau → nouvelle*, înaintea substantivului.' },
  { ro: 'Sora mea e foarte sportivă.', w: ['Ma sœur', 'est', 'très', 'sportive'], x: ['sportif'], e: '*-f → -ve*' },
  { ro: 'E o cămașă albă și ușoară.', w: ["C'est", 'une chemise', 'blanche', 'et', 'légère'], ok: ["C'est une chemise légère et blanche"], x: ['léger'], e: '*blanche*, *légère*.' },
]);
mountWrite($('#scrieQ'), [
  ['Pune la feminin: *un garçon sérieux → une fille …*', ['sérieuse', 'une fille sérieuse'], '*-x → -se*'],
  ['Pune la feminin: *un vieux manteau → une … veste*', ['vieille', 'une vieille veste'], 'Neregulat, cu doi *l*.'],
  ['Pune la feminin: *un beau pull → une … robe*', ['belle', 'une belle robe'], 'Neregulat.'],
  ['Pune la feminin: *un prix cher → une robe …*', ['chère', 'une robe chère'], '*-er → -ère*'],
]);
quest();
