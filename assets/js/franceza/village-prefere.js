import { $, lesson, heroRows, mountCards, mountEvidence, mountOrder, mountSort, mountWrite } from './kit.js';
const quest = lesson('village-prefere');
heroRows([
  ['quatorze villages', 'participent', '#5ad1ff', 'Paisprezece sate', '14 sate', 'În 2026.'], ['le public', 'vote', '#ffd23f', 'Publicul votează', 'Votul', 'Fiecare își alege favoritul.'], ['le gagnant', 'Bormes-les-Mimosas', '#4ade80', 'Câștigătorul din 2026', 'Câștigă', 'Un sat din sud, lângă mare.'],
]);
mountCards($('#carti'), [
  ['une émission', 'o emisiune', ''], ['célèbre', 'celebru', ''], ['une abbaye', 'o abație, o mănăstire', ''], ['remporter', 'a câștiga (un titlu)', ''], ['un gagnant', 'un câștigător', ''], ['une rue', 'o stradă', ''], ['un château', 'un castel', '*des châteaux*'], ['près de', 'aproape de', ''], ['vieux, vieille', 'vechi, bătrân', ''], ['une chance', 'un noroc; o șansă', ''],
]);
mountEvidence($('#text'), $('#dovezi'), [
  ['Qui choisit le gagnant ?', 2, 'Publicul, prin vot.'], ['Quel village a gagné en 2025 ?', 3, "Saint-Antoine-l'Abbaye."], ['Combien de villages ont participé en 2026 ?', 5, 'Paisprezece.'], ['Où se trouve Bormes-les-Mimosas ?', 6, 'În sud, lângă mare.'], ['De quelle couleur est le village en hiver ?', 7, 'Galben, de la mimoze.'], ['Quel est le risque après la victoire ?', 9, 'Se poate pierde liniștea satului.'],
]);
mountSort($('#sort'), {
  bins: [['v', 'Vrai'], ['f', 'Faux'], ['n', 'On ne sait pas']],
  items: [['Le public choisit le gagnant.', 'v', 'Le public vote.'], ['Bormes-les-Mimosas est dans le nord.', 'f', 'dans le sud'], ["Saint-Antoine-l'Abbaye a gagné en 2025.", 'v', 'En 2025… a gagné.'], ['Il y a un château à Bormes.', 'v', 'un vieux château'], ['Les mimosas sont bleus.', 'f', 'le colorent en jaune'], ['Bormes a cent habitants.', 'n', 'Textul nu spune câți locuitori are.'], ['Le gagnant reçoit une voiture.', 'n', 'Textul nu vorbește de premii.']],
});
mountOrder($('#ordine'), [
  { ro: 'Satul se află aproape de mare.', w: ['Le village', 'se trouve', 'près', 'de la mer'], x: ['la mer'], e: '*près de*' },
  { ro: 'Satul nostru a câștigat.', w: ['Notre village', 'a', 'gagné'], x: ['gagner'], e: '*gagné*, participiu.' },
]);
mountWrite($('#scrieQ'), [
  ['Completează: *près … la gare*', ['de', 'près de la gare'], '*près de*'],
  ['Pune la feminin: *un vieux château → une … maison*', ['vieille', 'une vieille maison'], 'Neregulat.'],
]);
quest();
