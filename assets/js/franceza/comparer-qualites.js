import { $, lesson, box, lay, layers, ln, mountLab, mountOrder, mountSort, mountWrite } from './kit.js';
import { feminin } from './gram.js';
const quest = lesson('comparer-qualites');
layers('hero', ln([200, 90], [200, 250], '#2a3557', 8) + ln([140, 254], [260, 254], '#2a3557', 8)
  + lay(0, ln([80, 160], [320, 110], '#4ade80', 6) + box(90, 200, 130, 'la robe', '#4ade80') + box(310, 150, 130, 'la jupe', '#a9b4c9'), 1)
  + lay(1, ln([80, 135], [320, 135], '#ffd23f', 6) + box(90, 175, 130, 'la robe', '#ffd23f') + box(310, 175, 130, 'la jupe', '#ffd23f'), 2)
  + lay(2, ln([80, 110], [320, 160], '#ff6b5e', 6) + box(90, 150, 130, 'la robe', '#a9b4c9') + box(310, 200, 130, 'la jupe', '#ff6b5e')),
  [['plus chère que', '#4ade80'], ['aussi chère que', '#ffd23f'], ['moins chère que', '#ff6b5e']], [['plus … que', 'La robe est plus chère que la jupe.'], ['aussi … que', 'La robe est aussi chère que la jupe.'], ['moins … que', 'La robe est moins chère que la jupe.']], { y: 60 });
const S = [['La robe', 'la jupe', 'f'], ['Le jean', 'le short', 'm'], ['La veste', 'le pull', 'f']], A = ['cher', 'joli', 'élégant', 'bon'], D = ['plus', 'aussi', 'moins'];
mountLab($('#lab'), [['Ce compari', S.map(s => `${s[0]} / ${s[1]}`)], ['Cum', D], ['Calitatea', A]], (i, j, k) => {
  const [a, b, g] = S[i], adj = g === 'f' ? feminin(A[k]) : A[k], best = A[k] === 'bon' && j === 0;
  return { t: `${a} est ${best ? (g === 'f' ? 'meilleure' : 'meilleur') : `${D[j]} ${adj}`} que ${b}.`, x: best ? `${a} est plus ${adj} que ${b}.` : '', e: best ? '*plus* + *bon* = *meilleur*.' : g === 'f' ? `*${a.toLowerCase()}* e feminin: *${A[k]} → ${adj}*.` : `*${a.toLowerCase()}* e masculin: *${adj}*.` };
});
mountSort($('#sort'), {
  bins: [['p', 'plus'], ['a', 'aussi'], ['m', 'moins']],
  items: [['Le manteau 90 €, le pull 30 € : le manteau est … cher.', 'p', '90 € > 30 €: plus cher.'], ['La jupe 25 €, le short 25 € : la jupe est … chère que le short.', 'a', 'Același preț: aussi chère.'], ['Le tee-shirt 10 €, la chemise 28 € : le tee-shirt est … cher.', 'm', '10 € < 28 €: moins cher.'], ['Léo 1,60 m, Sami 1,60 m : Léo est … grand que Sami.', 'a', 'Aceeași înălțime.'], ['Zoé 1,65 m, Ana 1,58 m : Zoé est … grande.', 'p', '1,65 > 1,58.'], ['Le bus 40 min, le train 20 min : le bus est … rapide.', 'm', 'Autobuzul face mai mult.']],
});
mountOrder($('#ordine'), [
  { ro: 'Rochia e mai scumpă decât fusta.', w: ['La robe', 'est', 'plus', 'chère', 'que', 'la jupe'], x: ['cher'], e: 'Feminin: *chère*.' },
  { ro: 'Acest pulover e la fel de cald ca paltonul.', w: ['Ce pull', 'est', 'aussi', 'chaud', 'que', 'le manteau'], x: ['comme'], e: '*aussi … que*, nu *comme*.' },
  { ro: 'Această marcă e mai bună.', w: ['Cette marque', 'est', 'meilleure'], x: ['plus', 'bonne'], e: '*meilleure*, nu *plus bonne*.' },
]);
mountWrite($('#scrieQ'), [
  ['Completează cu un cuvânt: *Mon sac est … lourd que ton sac.* („mai puțin”)', ['moins', 'Mon sac est moins lourd que ton sac'], 'Minus.'],
  ['Completează cu un cuvânt: *Elle est plus grande … moi.*', ['que', 'Elle est plus grande que moi'], '„decât”'],
  ['Corectează: *Ce gâteau est plus bon.*', ['Ce gâteau est meilleur', 'meilleur'], 'Un singur cuvânt pentru „mai bun”.'],
]);
quest();
