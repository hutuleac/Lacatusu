import { $, lesson, heroRows, mountOrder, mountSort, mountWrite } from './kit.js';
const quest = lesson('j-adore-les-voyages', 10, ['un-week-end-a-paris', 's-orienter', 'decrire-un-monument', 'en-ville', 'article-contracte', 'pronom-ca', 'verbe-voir', 'lire-le-voyage', 'attractions-paris', 'carnet-de-voyage']);
heroRows([
  ['à + le', 'au', '#ffd23f', 'au musée', 'au', 'Je vais au musée.'], ['de + le', 'du', '#4ade80', 'du musée', 'du', 'Je viens du musée.'], ["c'est", 'ça marche', '#5ad1ff', "c'est / ça", "c'est / ça", 'ce + être, ça + alt verb'], ['nous voyons', 'ils voient', '#ff6b5e', 'voir', 'voir', 'y la nous și vous.'],
]);
mountSort($('#sort'), {
  bins: [['c', 'Corect'], ['g', 'Greșit']],
  items: [['Je vais au marché.', 'c', 'à + le = au'], ["Il vient de l'hôtel.", 'c', "de l' nu se schimbă"], ['Vous voyez le pont ?', 'c', 'vous voyez'], ['Ça coûte cher.', 'c', 'ça + alt verb'], ['Je vais à le cinéma.', 'g', 'Corect: Je vais au cinéma.'], ['Tournez à droit.', 'g', 'Corect: Tournez à droite.'], ['Ça est loin.', 'g', "Corect: C'est loin."], ['Ils voyent la mer.', 'g', 'Corect: Ils voient la mer.']],
});
mountWrite($('#scrieQ'), [
  ['Corectează: *près de le parc*', ['près du parc'], '*de + le = du*'],
  ['Corectează: *Je viens en pied.*', ['Je viens à pied'], '*à pied*'],
  ['Corectează: *Nous voions la tour.*', ['Nous voyons la tour'], '*i → y*'],
]);
mountOrder($('#ordine'), [
  { ro: 'Mergem la hotel cu metroul.', w: ['Nous allons', "à l'hôtel", 'en', 'métro'], ok: ["nous allons en métro à l'hôtel"], x: ['au'], e: '*en métro*' },
  { ro: 'Gara este lângă muzeu.', w: ['La gare', 'est', 'à côté', 'du musée'], x: ['de le musée'], e: '*à côté de + le = du*' },
]);
quest();
