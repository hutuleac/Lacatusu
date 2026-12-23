import { $, lesson, heroRows, mountCards, mountOrder, mountSort, mountWrite } from './kit.js';
const quest = lesson('activites-quotidiennes');
heroRows([
  ['se réveiller', 'a se trezi', '#5ad1ff', 'Te trezești', 'Te trezești', 'je me réveille'], ['se laver', 'a se spăla', '#ffd23f', 'Te speli', 'Te speli', 'je me lave'], ["s'habiller", 'a se îmbrăca', '#4ade80', 'Te îmbraci', 'Te îmbraci', "je m'habille"], ['prendre le bus', 'a lua autobuzul', '#c084fc', 'Iei autobuzul', 'Pleci', 'je prends le bus: fără se'],
]);
mountCards($('#carti'), [
  ['se réveiller', 'a se trezi', ''], ['se lever', 'a se ridica din pat', ''], ['se laver', 'a se spăla', ''], ["s'habiller", 'a se îmbrăca', ''], ['se brosser les dents', 'a se spăla pe dinți', ''], ['se coiffer', 'a se pieptăna', ''], ['rentrer', 'a se întoarce acasă', ''], ['se reposer', 'a se odihni', ''], ['ranger sa chambre', 'a face ordine în cameră', ''], ['promener le chien', 'a plimba câinele', ''], ['se coucher', 'a se culca', ''], ["s'endormir", 'a adormi', ''],
], 10);
mountSort($('#sort'), {
  bins: [['m', 'le matin'], ['s', 'le soir']],
  items: [['Je me lève.', 'm', 'Te ridici din pat.'], ["Je m'habille pour aller à l'école.", 'm', 'Înainte de școală.'], ['Je prends mon petit déjeuner.', 'm', 'Masa de dimineață.'], ["J'arrive à la première heure de cours.", 'm', 'Prima oră.'], ['Je mets mon pyjama.', 's', 'Îți pui pijamaua.'], ['Je dîne avec mes parents.', 's', 'Cina.'], ['Je me couche.', 's', 'Te culci.'], ["Je m'endors.", 's', 'Adormi.']],
});
mountOrder($('#ordine'), [
  { ro: 'Citesc des seara.', w: ['Je', 'lis', 'souvent', 'le soir'], ok: ['le soir je lis souvent'], x: ['dans'], e: 'Frecvența stă după verb.' },
  { ro: 'Ea nu întârzie niciodată.', w: ['Elle', "n'est", 'jamais', 'en retard'], x: ['pas'], e: '*ne … jamais*, fără *pas*.' },
  { ro: 'Mă spăl pe dinți.', w: ['Je', 'me brosse', 'les', 'dents'], x: ['mes'], e: '*les dents*, fiindcă *me* spune deja ai cui.' },
]);
mountWrite($('#scrieQ'), [
  ['Scrie infinitivul: „a se culca”', ['se coucher'], 'Cu *se*.'],
  ['Completează cu un cuvânt: *Je ne mange … de viande.* („niciodată”)', ['jamais', 'Je ne mange jamais de viande'], '*ne … jamais*'],
  ['Completează cu un cuvânt: *Je me lave … mains.*', ['les', 'Je me lave les mains'], 'Nu *mes*.'],
]);
quest();
