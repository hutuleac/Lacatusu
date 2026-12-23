import { $, lesson, heroRows, mountCards, mountEvidence, mountOrder, mountSort, mountWrite } from './kit.js';
const quest = lesson('lire-les-animaux');
heroRows([
  ['vers 1930', 'presque plus de loups', '#ff6b5e', 'Lupii dispar', '1930', 'Oamenii i-au vânat.'], ['1992', 'deux loups', '#ffd23f', 'Doi lupi, din Italia', '1992', 'În parcul Mercantour, în Alpi.'], ['2025-2026', '1 360 loups', '#4ade80', 'O estimare', 'Azi', 'Între 1221 și 1516, spune OFB.'], ['le lynx', 'le Jura', '#5ad1ff', 'Râsul, mai rar', 'Râsul', 'Trăiește mai ales în Jura.'],
]);
mountCards($('#carti'), [
  ['presque', 'aproape', ''], ['chasser', 'a vâna; a alunga', ''], ['augmenter', 'a crește', ''], ['inquiet', 'îngrijorat', 'Feminin: *inquiète*.'], ['un mouton', 'o oaie; un berbec', ''], ['un berger', 'un cioban', ''], ['une oreille', 'o ureche', ''], ['pointu', 'ascuțit', ''], ['dangereux', 'periculos', 'Feminin: *dangereuse*.'], ['une route', 'un drum, o șosea', ''],
]);
mountEvidence($('#text'), $('#dovezi'), [
  ['Pourquoi les loups ont-ils disparu ?', 0, 'Oamenii i-au vânat.'], ["D'où viennent les loups de 1992 ?", 2, 'Din Italia, pe jos.'], ['Combien de loups y a-t-il en France ?', 4, 'Cam 1360, după estimarea din iarna 2025–2026.'], ['Qui est inquiet ?', 5, 'Ciobanii.'], ['Où vit surtout le lynx ?', 7, 'În pădurile din Jura.'], ['Pourquoi construit-on des passages ?', 9, 'Șoselele sunt periculoase pentru râs.'],
]);
mountSort($('#sort'), {
  bins: [['v', 'Vrai'], ['f', 'Faux'], ['n', 'On ne sait pas']],
  items: [['Les loups viennent d\'Italie.', 'v', "ils viennent d'Italie, à pied"], ['On a apporté les loups en camion.', 'f', 'Personne ne les a apportés.'], ['Le nombre de loups augmente.', 'v', 'leur nombre augmente'], ['Les bergers sont contents.', 'f', 'inquiets pour leurs moutons'], ['Le lynx chasse le jour.', 'f', 'chasse la nuit'], ['Le lynx a des oreilles pointues.', 'v', 'des oreilles pointues'], ['Un lynx pèse vingt kilos.', 'n', 'Greutatea nu apare.']],
});
mountOrder($('#ordine'), [
  { ro: 'Sunt aproximativ o sută de lupi.', w: ['Il y a', 'environ', 'cent', 'loups'], ok: ['il y a cent loups environ'], x: ['de'], e: '*environ* + număr, fără *de*.' },
  { ro: 'Râsul vânează noaptea.', w: ['Le lynx', 'chasse', 'la nuit'], x: ['dans'], e: '*la nuit*, fără prepoziție.' },
]);
mountWrite($('#scrieQ'), [
  ['Completează cu un cuvânt: *Je viens à l\'école à ….* („pe jos”)', ['pied', "Je viens à l'école à pied"], 'Singular.'],
  ['Pune la feminin: *dangereux → une route …*', ['dangereuse', 'une route dangereuse'], '*-eux → -euse*'],
]);
quest();
