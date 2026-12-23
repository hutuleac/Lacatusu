import { $, lesson, heroRows, mountCards, mountOrder, mountSort, mountWrite } from './kit.js';
const quest = lesson('les-vetements');
heroRows([
  ['un pull', 'un pulover', '#5ad1ff', 'Masculin: un', 'un', 'un pull, un pantalon, un manteau'], ['une jupe', 'o fustă', '#ff6b5e', 'Feminin: une', 'une', 'une jupe, une robe, une chemise'], ['un pantalon', 'pantaloni', '#ffd23f', 'O pereche, la singular', 'Singular', 'un pantalon, un jean, un short'], ['une jupe verte', 'o fustă verde', '#4ade80', 'Culoarea vine după', 'Culoarea', 'Substantiv + culoare acordată.'],
]);
mountCards($('#carti'), [
  ['un pantalon', 'pantaloni', 'La singular!'], ['une chemise', 'o cămașă', ''], ['un manteau', 'un palton', 'De aici „mantou”.'], ['une jupe', 'o fustă', 'De aici „jupă”.'], ['une robe', 'o rochie', ''], ['un pull', 'un pulover', 'Se citește „pül”.'], ['une veste', 'un sacou, o jachetă', 'Nu „vestă”: *un gilet*.'], ['un blouson', 'o geacă', ''], ['un tailleur', 'un taior', ''], ['une salopette', 'o salopetă', ''], ['un tee-shirt', 'un tricou', ''], ['des chaussettes', 'șosete', '*une chaussette*'],
], 10);
mountSort($('#sort'), {
  bins: [['m', 'un'], ['f', 'une']],
  items: [['manteau', 'm', 'un manteau'], ['chemise', 'f', 'une chemise'], ['pull', 'm', 'un pull'], ['robe', 'f', 'une robe'], ['pantalon', 'm', 'un pantalon'], ['veste', 'f', 'une veste'], ['jean', 'm', 'un jean'], ['jupe', 'f', 'une jupe'], ['blouson', 'm', 'un blouson'], ['cravate', 'f', 'une cravate']],
});
mountOrder($('#ordine'), [
  { ro: 'Port o fustă verde și un pulover negru.', w: ['Je', 'porte', 'une jupe', 'verte', 'et', 'un pull', 'noir'], ok: ['Je porte un pull noir et une jupe verte'], x: ['noire'], e: 'Culoarea stă după substantiv: *un pull noir*.' },
  { ro: 'El are o cămașă în carouri.', w: ['Il', 'a', 'une chemise', 'à carreaux'], x: ['de'], e: '*à carreaux, à rayures*' },
  { ro: 'Caut un palton de lână.', w: ['Je', 'cherche', 'un manteau', 'en laine'], x: ['une'], e: 'Materialul se spune cu *en*.' },
]);
mountWrite($('#scrieQ'), [
  ['Scrie în franceză, cu articol: „o rochie”.', ['une robe'], 'Feminin.'],
  ['Scrie în franceză, cu articol: „pantaloni” (o pereche).', ['un pantalon'], 'La singular.'],
  ['Scrie culoarea: *une chemise … (blanc)*', ['blanche', 'une chemise blanche'], 'Feminin neregulat.'],
]);
quest();
