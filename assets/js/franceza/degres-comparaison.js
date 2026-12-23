import { $, lesson, lay, layers, ln, mountLab, mountOrder, mountSort, mountWrite, tx } from './kit.js';
import { maj } from './gram.js';
const quest = lesson('degres-comparaison');
const M = [['le Moldoveanu', 2544, '#4ade80'], ['le mont Blanc', 4806, '#5ad1ff'], ["l'Everest", 8849, '#ffd23f']], H = m => m / 8849 * 170;
layers('hero', ln([20, 256], [380, 256], '#2a3557', 6) + M.map(([n, m, c], i) => lay(i, `<path d="M${22 + i * 122} 254 L${78 + i * 122} ${(254 - H(m)).toFixed(1)} L${134 + i * 122} 254z" fill="${c}"/>` + tx(78 + i * 122, 246 - H(m), String(m).replace(/(\d)(\d{3})$/, '$1 $2') + ' m', c, 17) + tx(78 + i * 122, 282, n, '#e8edf7', 17))).join(''),
  [['haut', M[0][2]], ['plus haut', M[1][2]], ['le plus haut', M[2][2]]], [['haut', 'Le Moldoveanu est haut : 2 544 m.'], ['plus haut que', 'Le mont Blanc est plus haut que le Moldoveanu.'], ['le plus haut', "L'Everest est le plus haut du monde."]], { y: 40 });
const P = [[2, 1], [1, 0], [2, 0]];
mountLab($('#lab'), [['Perechea', P.map(([a, b]) => `${maj(M[a][0])} / ${M[b][0]}`)], ['Gradul', ['plus … que', 'moins … que', 'le plus … des deux', 'très']]], (i, j) => {
  const [a, b] = P[i].map(k => M[k]), d = a[1] - b[1];
  return j === 0 ? { t: `${maj(a[0])} est plus haut que ${b[0]}.`, e: `Diferența: ${d} m.` } : j === 1 ? { t: `${maj(b[0])} est moins haut que ${a[0]}.`, e: `Mai jos cu ${d} m.` } : j === 2 ? { t: `${maj(a[0])} est le plus haut des deux.`, e: '*le plus* + adjectiv + *de*; *de + les* = *des*.' } : { t: `${maj(b[0])} est très haut.`, e: 'Fără comparație: *très* = foarte.' };
});
mountSort($('#sort'), {
  bins: [['c', 'mai … decât'], ['s', 'cel mai'], ['a', 'foarte']],
  items: [['Ce pull est plus chaud que ma veste.', 'c', 'plus … que: comparativ.'], ['Elle est moins timide que son frère.', 'c', 'moins … que: comparativ.'], ["C'est le plus beau jour de l'année.", 's', 'le plus … de: superlativ relativ.'], ["C'est la meilleure élève de la classe.", 's', 'la meilleure … de: superlativ relativ.'], ['Voici la robe la moins chère du magasin.', 's', 'la moins … de: cel mai puțin.'], ['Cette tenue est très élégante.', 'a', 'très: superlativ absolut.'], ['Il fait extrêmement froid.', 'a', 'extrêmement: extrem de.']],
});
mountOrder($('#ordine'), [
  { ro: 'E cel mai frumos magazin din oraș.', w: ["C'est", 'le', 'plus', 'beau', 'magasin', 'de la ville'], x: ['dans'], e: '*de* = din.' },
  { ro: 'E rochia cea mai elegantă din vitrină.', w: ["C'est", 'la robe', 'la', 'plus', 'élégante', 'de la vitrine'], x: ['le'], e: 'Adjectivul e după substantiv: articolul se repetă.' },
  { ro: 'E cel mai bun desert din lume.', w: ["C'est", 'le', 'meilleur', 'dessert', 'du monde'], x: ['plus', 'bon'], e: '*bon → le meilleur*' },
]);
mountWrite($('#scrieQ'), [
  ['Completează cu un cuvânt: *C\'est la … grande ville du pays.*', ['plus', "C'est la plus grande ville du pays", 'moins'], 'Superlativ.'],
  ['Completează cu un cuvânt: *Il est le plus rapide … la classe.*', ['de', 'Il est le plus rapide de la classe'], '„din” = *de*.'],
  ['„Cel mai bun prieten al meu” = *mon … ami*', ['meilleur', 'mon meilleur ami'], 'Superlativul lui *bon*.'],
]);
quest();
