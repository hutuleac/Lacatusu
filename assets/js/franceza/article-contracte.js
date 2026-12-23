import { $, lesson, heroRows, mountLab, mountOrder, mountSort, mountWrite } from './kit.js';
import { contract, elide, le } from './gram.js';
const quest = lesson('article-contracte');
heroRows([
  ['à + le', 'au', '#ffd23f', 'Se topesc', 'à + le', 'au musée'], ['à + les', 'aux', '#ff6b5e', 'Se topesc', 'à + les', 'aux toilettes'], ['de + le', 'du', '#4ade80', 'Se topesc', 'de + le', 'du parc'], ['de + les', 'des', '#c084fc', 'Se topesc', 'de + les', 'des magasins'],
]);
const L = [['musée', 'm'], ['parc', 'm'], ['gare', 'f'], ['piscine', 'f'], ['hôtel', 'm'], ['école', 'f'], ['magasins', 'p'], ['toilettes', 'p']];
mountLab($('#lab'), [['Direcția', ['Je vais (à)', 'Je viens (de)']], ['Locul', L.map(l => le(...l))]], (d, i) => { const p = d ? 'de' : 'à', [w, g] = L[i], art = le(w, g); return { t: `Je ${d ? 'viens' : 'vais'} ${contract(p, w, g)}.`, x: g === 'p' || (g === 'm' && !elide(w)) ? `Je ${d ? 'viens' : 'vais'} ${p} ${art}.` : '', e: g === 'p' ? `*${p} + les = ${d ? 'des' : 'aux'}*` : elide(w) ? 'Cu *l\'* nu se schimbă nimic.' : g === 'f' ? 'Cu *la* nu se schimbă nimic.' : `*${p} + le = ${d ? 'du' : 'au'}*` }; });
mountSort($('#sort'), {
  bins: [['m', 'au'], ['f', 'à la'], ['l', "à l'"], ['p', 'aux']],
  items: [['le cinéma', 'm', 'au cinéma'], ['le marché', 'm', 'au marché'], ['la poste', 'f', 'à la poste'], ['la plage', 'f', 'à la plage'], ["l'hôpital", 'l', "à l'hôpital"], ["l'aéroport", 'l', "à l'aéroport"], ['les Galeries', 'p', 'aux Galeries'], ['les enfants', 'p', 'aux enfants']],
});
mountOrder($('#ordine'), [
  { ro: 'Merg la muzeu cu clasa.', w: ['Je vais', 'au', 'musée', 'avec ma classe'], ok: ['je vais avec ma classe au musée'], x: ['à le'], e: '*à + le = au*' },
  { ro: 'Hotelul e lângă pod.', w: ["L'hôtel", 'est', 'près', 'du pont'], x: ['de le pont'], e: '*de + le = du*' },
]);
mountWrite($('#scrieQ'), [
  ['Completează: *Nous allons … restaurant.* (*le restaurant*)', ['au', 'Nous allons au restaurant'], '*à + le*'],
  ['Completează: *Il vient … Pays-Bas.* (*les Pays-Bas*)', ['des', 'Il vient des Pays-Bas'], '*de + les*'],
  ['Completează: *Je parle … voisins.* („vecinilor”)', ['aux', 'Je parle aux voisins'], '*à + les*'],
  ['Completează: *la porte … garage* (*le garage*)', ['du', 'la porte du garage'], '*de + le*'],
]);
quest();
