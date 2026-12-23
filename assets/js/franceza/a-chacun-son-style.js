import { $, lesson, heroRows, mountOrder, mountSort, mountWrite } from './kit.js';
const quest = lesson('a-chacun-son-style', 10, ['parler-de-mode', 'gouts-preferences', 'comparer-qualites', 'les-vetements', 'les-accessoires', 'verbe-mettre', 'feminin-adjectifs', 'degres-comparaison', 'lire-la-mode', 'grands-magasins', 'defile-de-mode']);
heroRows([
  ["J'adore", 'le bleu', '#4ade80', 'verb de gust + le, la, les', 'Gusturi', "Și la negativ: je n'aime pas le bleu."], ['plus … que', 'le plus … de', '#5ad1ff', 'mai / cel mai', 'Comparație', 'bon → meilleur → le meilleur'], ['neuf', 'neuve', '#ffd23f', 'adjectivul se acordă', 'Feminin', '-f → -ve, -x → -se, -er → -ère'], ['je mets', 'nous mettons', '#c084fc', 'un t, doi t', 'Mettre', 'mets, mets, met, mettons, mettez, mettent'],
]);
mountSort($('#sort'), {
  bins: [['c', 'Corect'], ['g', 'Greșit']],
  items: [["Je n'aime pas les cravates.", 'c', 'Articolul rămâne la negativ.'], ['Elle est plus grande que moi.', 'c', 'Acord și que.'], ['une chemise blanche', 'c', 'blanc → blanche'], ["C'est le meilleur magasin de la ville.", 'c', 'bon → le meilleur'], ['Je met mon pull.', 'g', 'Corect: Je mets mon pull.'], ['Ce gâteau est plus bon.', 'g', 'Corect: Ce gâteau est meilleur.'], ['Je porte jean.', 'g', 'Corect: Je porte un jean.'], ['une noire jupe', 'g', 'Corect: une jupe noire']],
});
mountWrite($('#scrieQ'), [
  ['Corectează: *Il est plus grand comme moi.*', ['Il est plus grand que moi'], '„decât” = *que*.'],
  ['Corectează: *Nous metons la table.*', ['Nous mettons la table'], 'Doi *t*.'],
  ['Corectează: *une veste neufe*', ['une veste neuve'], '*-f → -ve*'],
]);
mountOrder($('#ordine'), [
  { ro: 'Prefer hainele comode.', w: ['Je', 'préfère', 'les vêtements', 'confortables'], x: ['de'], e: 'Articol hotărât după *préférer*.' },
  { ro: 'Fusta e mai puțin scumpă decât rochia.', w: ['La jupe', 'est', 'moins', 'chère', 'que', 'la robe'], x: ['cher'], e: 'Feminin: *chère*.' },
  { ro: 'Ei își pun mănușile și căciula.', w: ['Ils', 'mettent', 'leurs gants', 'et', 'leur bonnet'], ok: ['Ils mettent leur bonnet et leurs gants'], x: ['mettons'], e: '*ils mettent*' },
]);
quest();
