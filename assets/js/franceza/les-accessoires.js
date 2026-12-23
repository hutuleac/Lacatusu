import { $, lesson, heroRows, mountCards, mountOrder, mountSort, mountWrite } from './kit.js';
const quest = lesson('les-accessoires');
heroRows([
  ['un chapeau', 'sur la tête', '#ffd23f', 'Pe cap', 'Capul', 'un chapeau, un bonnet, une casquette'], ['une écharpe', 'autour du cou', '#5ad1ff', 'La gât', 'Gâtul', 'une écharpe, un foulard, un collier'], ['une montre', 'au poignet', '#4ade80', 'La încheietură', 'Mâna', 'une montre, un bracelet'], ['des baskets', 'aux pieds', '#ff6b5e', 'În picioare', 'Picioarele', 'des baskets, des bottes, des sandales'],
]);
mountCards($('#carti'), [
  ['un chapeau', 'o pălărie', ''], ['un bonnet', 'o căciulă', 'Nu „bonetă”.'], ['une casquette', 'o șapcă', ''], ['une écharpe', 'un fular', ''], ['des gants', 'mănuși', '*un gant*'], ['une ceinture', 'o curea', 'De aici „centură”.'], ['une montre', 'un ceas de mână', ''], ['une bague', 'un inel', ''], ["des boucles d'oreilles", 'cercei', ''], ['des lunettes de soleil', 'ochelari de soare', 'Mereu la plural.'], ['des baskets', 'adidași', 'Singularul: *une basket*.'], ['des bottes', 'cizme', ''],
], 10);
mountSort($('#sort'), {
  bins: [['t', 'sur la tête'], ['c', 'autour du cou'], ['m', 'aux mains'], ['p', 'aux pieds']],
  items: [['une casquette', 't', 'O șapcă, pe cap.'], ['un bonnet', 't', 'O căciulă, pe cap.'], ['un collier', 'c', 'Un colier, la gât.'], ['une écharpe', 'c', 'Un fular, la gât.'], ['des gants', 'm', 'Mănuși, pe mâini.'], ['une bague', 'm', 'Un inel, pe deget.'], ['des bottes', 'p', 'Cizme, în picioare.'], ['des sandales', 'p', 'Sandale, în picioare.']],
});
mountWrite($('#scrieG'), [
  ['*Elle donne l\'heure et elle est à ton poignet.*', ['une montre', 'la montre', 'montre'], 'Arată ora, la încheietura mâinii.'],
  ['*Tu les portes quand il y a trop de soleil.*', ['des lunettes de soleil', 'les lunettes de soleil', 'lunettes de soleil', 'des lunettes', 'les lunettes'], 'Pentru ochi, la plural.'],
  ['*Elle tient ton pantalon.*', ['une ceinture', 'la ceinture', 'ceinture'], 'Îți ține pantalonii: „centura”.'],
]);
mountOrder($('#ordine'), [
  { ro: 'Port o căciulă pe cap.', w: ['Je', 'porte', 'un bonnet', 'sur la tête'], x: ['aux pieds'], e: '*sur la tête* = pe cap.' },
  { ro: 'Ea are un fular la gât.', w: ['Elle', 'a', 'une écharpe', 'autour du cou'], x: ['est'], e: '*autour de + le* = *autour du*.' },
  { ro: 'Vreau niște cizme de piele.', w: ['Je', 'veux', 'des bottes', 'en cuir'], x: ['de'], e: 'Materialul: *en cuir*.' },
]);
mountWrite($('#scrieQ'), [
  ['Scrie în franceză, cu articol: „o șapcă”.', ['une casquette'], 'Feminin.'],
  ['Scrie în franceză, cu articol: „mănuși”.', ['des gants', 'les gants'], 'Plural.'],
  ['Completează cu un cuvânt: *J\'ai des baskets aux ….*', ['pieds', "J'ai des baskets aux pieds"], 'Partea corpului pentru încălțăminte.'],
]);
quest();
