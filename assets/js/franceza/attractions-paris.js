import { $, lesson, heroRows, mountCards, mountEvidence, mountOrder, mountSort, mountWrite } from './kit.js';
const quest = lesson('attractions-paris');
heroRows([
  ['la tour Eiffel', '1889', '#ffd23f', 'Turnul Eiffel', 'Turnul', '330 de metri.'], ['le Louvre', 'La Joconde', '#5ad1ff', 'Luvrul', 'Luvrul', 'Fost palat al regilor.'], ['Notre-Dame', 'décembre 2024', '#ff6b5e', 'Redeschisă', 'Catedrala', 'După incendiul din 2019.'], ["l'Arc de Triomphe", 'douze avenues', '#4ade80', 'Douăsprezece străzi', 'Arcul', 'În formă de stea.'], ['Montmartre', 'le Sacré-Cœur', '#c084fc', 'Dealul', 'Dealul', 'De sus se vede tot orașul.'],
]);
mountCards($('#carti'), [
  ['un roi', 'un rege', ''], ['un palais', 'un palat', ''], ['ancien', 'fost; vechi', 'Înaintea substantivului: fost.'], ['un incendie', 'un incendiu', ''], ['détruire', 'a distruge', 'Participiu: *détruit*.'], ['les travaux', 'lucrările', 'Singular: *un travail*.'], ['rouvrir', 'a redeschide', 'Participiu: *rouvert*.'], ['le Moyen Âge', 'Evul Mediu', ''], ['une étoile', 'o stea', ''], ['le ciel', 'cerul', ''],
]);
mountEvidence($('#text'), $('#dovezi'), [
  ['Combien mesure la tour Eiffel ?', 0, '330 de metri.'], ['Combien de temps voulait-on garder la tour ?', 1, 'Douăzeci de ani.'], ['Qui habitait au Louvre autrefois ?', 2, 'Regii.'], ["Qu'est-ce que le feu a détruit ?", 6, 'Acoperișul catedralei.'], ['Quand Notre-Dame a-t-elle rouvert ?', 7, 'În decembrie 2024.'], ["D'où voit-on toute la ville ?", 10, 'Din fața bazilicii Sacré-Cœur.'],
]);
mountSort($('#sort'), {
  bins: [['e', 'la tour Eiffel'], ['l', 'le Louvre'], ['n', 'Notre-Dame'], ['m', 'Montmartre']],
  items: [['Elle date de 1889.', 'e', 'Expoziția universală.'], ['On voulait la garder vingt ans.', 'e', 'seulement vingt ans'], ['On entre par une pyramide.', 'l', 'O piramidă de sticlă.'], ['La Joconde est là.', 'l', 'Mona Lisa.'], ["C'est une cathédrale.", 'n', 'Din Evul Mediu.'], ['Un incendie a détruit son toit.', 'n', 'În 2019.'], ["C'est une colline.", 'm', 'Un deal.'], ['Il y a une basilique.', 'm', 'Sacré-Cœur.']],
});
mountOrder($('#ordine'), [
  { ro: 'E un fost palat.', w: ["C'est", 'un', 'ancien', 'palais'], x: ['Il est'], e: '*ancien* + substantiv = fost' },
  { ro: 'Se vede tot orașul.', w: ['On voit', 'toute', 'la ville'], x: ['tout'], e: '*la ville → toute*' },
]);
mountWrite($('#scrieQ'), [
  ['Pune articolul: *… tour Eiffel*', ['la', 'la tour Eiffel'], '*la tour* = turnul.'],
  ['Scrie numele francez al tabloului Mona Lisa.', ['La Joconde', 'Joconde'], 'La Luvru.'],
]);
quest();
