import { $, lesson, heroRows, mountLab, mountOrder, mountSort, mountWrite } from './kit.js';
const quest = lesson('pronom-quoi');
heroRows([
  ['penser à', 'À quoi ?', '#5ad1ff', 'La ce?', 'à', 'À quoi penses-tu ?'], ['avoir besoin de', 'De quoi ?', '#ffd23f', 'De ce anume?', 'de', 'De quoi as-tu besoin ?'], ['écrire avec', 'Avec quoi ?', '#4ade80', 'Cu ce?', 'avec', 'Avec quoi écris-tu ?'], ['compter sur', 'Sur quoi ?', '#c084fc', 'Pe ce?', 'sur', 'Sur quoi comptes-tu ?'],
]);
const V = [['penser à', 'À', 'penses-tu', 'La ce te gândești?'], ['parler de', 'De', 'parles-tu', 'Despre ce vorbești?'], ['jouer à', 'À', 'joues-tu', 'Ce joci?'], ['écrire avec', 'Avec', 'écris-tu', 'Cu ce scrii?'], ['avoir besoin de', 'De', 'as-tu besoin', 'De ce ai nevoie?'], ['commencer par', 'Par', 'commences-tu', 'Cu ce începi?']];
mountLab($('#lab'), [['Verbul', V.map(v => v[0])]], i => ({ t: `${V[i][1]} quoi ${V[i][2]} ?`, x: `${V[i][1]} que ${V[i][2]} ?`, ro: V[i][3], e: `*${V[i][0]}* → *${V[i][1].toLowerCase()} quoi*` }));
mountSort($('#sort'), {
  bins: [['a', 'à quoi'], ['d', 'de quoi'], ['v', 'avec quoi']],
  items: [['… tu penses ? — À mes vacances.', 'a', 'penser à'], ['… vous jouez ? — Aux cartes.', 'a', 'jouer à un jeu'], ['… ça sert ? — À couper le pain.', 'a', 'servir à'], ['… tu as peur ? — Des serpents.', 'd', 'avoir peur de'], ['… vous parlez ? — Du film.', 'd', 'parler de'], ['… tu as besoin ? — D\'un stylo.', 'd', 'avoir besoin de'], ['… tu dessines ? — Avec un crayon.', 'v', 'dessiner avec'], ['… on fait une omelette ? — Avec des œufs.', 'v', 'faire avec']],
});
mountOrder($('#ordine'), [
  { ro: 'La ce te gândești?', w: ['À', 'quoi', 'penses-tu'], x: ['que'], e: 'Prepoziție + *quoi*.' },
  { ro: 'Ce faci?', w: ['Que', 'fais-tu'], x: ['quoi'], e: 'Fără prepoziție: *que*.' },
  { ro: 'La ce folosește asta?', w: ['À', 'quoi', 'ça', 'sert'], ok: ['ça sert à quoi'], x: ['que'], e: '*servir à*' },
]);
mountWrite($('#scrieQ'), [
  ['Completează: *De … parles-tu ? — De mon chien.*', ['quoi', 'De quoi parles-tu'], 'Un lucru sau un animal: *quoi*.'],
  ['Completează cu *que* sau *quoi*: *… manges-tu ?*', ['que', 'Que manges-tu'], 'Înaintea verbului.'],
  ['Completează cu *qui* sau *quoi*: *À … téléphones-tu ? — À ma tante.*', ['qui', 'À qui téléphones-tu'], 'O persoană.'],
]);
quest();
