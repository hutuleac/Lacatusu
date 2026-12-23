import { $, lesson, heroRows, mountCards, mountEvidence, mountOrder, mountSeq, mountWrite } from './kit.js';
const quest = lesson('grands-magasins');
heroRows([
  ['1865', 'Le Printemps', '#4ade80', 'Le Printemps', '1865', 'Le plus ancien des deux.'], ['1893', 'Galeries Lafayette', '#5ad1ff', 'Galeries Lafayette', '1893', 'O mică mercerie, la colț de stradă.'], ['1912', 'la coupole', '#ffd23f', 'Cupola de sticlă', '1912', 'Sticlă colorată deasupra raioanelor.'], ['décembre', 'les vitrines', '#c084fc', 'Vitrinele animate', 'Decembrie', 'Păpuși și automate, în fiecare an.'],
]);
mountCards($('#carti'), [
  ['un grand magasin', 'un mare magazin universal', ''], ['célèbre', 'celebru', ''], ['ouvrir', 'a deschide', '*il ouvre*'], ['une vitrine', 'o vitrină', ''], ['une coupole', 'o cupolă', ''], ['le verre', 'sticla', 'Și „pahar”: *un verre*.'], ['une taille', 'o talie; o mărime', ''], ['large', 'larg, lat', 'Nu „mare”: *grand*.'], ['un couturier', 'un creator de modă', 'Și „croitor de lux”.'], ['un rayon', 'un raion', '*le rayon chaussures*'],
]);
mountEvidence($('#text'), $('#dovezi'), [
  ['Quel magasin est le plus ancien ?', 1, 'Le Printemps, deschis în 1865.'], ['Comment commencent les Galeries Lafayette ?', 2, 'Ca o mică mercerie.'], ['De quand date la coupole ?', 4, 'Din 1912.'], ['Que font les poupées et les automates ?', 6, 'Spun povești mici.'], ['Qui crée le New Look ?', 9, 'Christian Dior, în 1947.'],
]);
mountSeq($('#ordine2'), [['Le Printemps ouvre ses portes.', '1865 e cel mai vechi an din text.'], ['Les Galeries Lafayette commencent dans une mercerie.', 'În 1893.'], ['On construit la coupole de verre.', 'În 1912.'], ['Coco Chanel présente la petite robe noire.', 'În 1926.'], ['Christian Dior crée le New Look.', 'În 1947.'], ['Yves Saint Laurent dessine un smoking pour les femmes.', 'În 1966.']], '', 'Un secol de modă, în ordine.');
mountOrder($('#ordine'), [
  { ro: 'E cel mai vechi magazin de pe bulevard.', w: ["C'est", 'le magasin', 'le', 'plus', 'ancien', 'du boulevard'], x: ['que'], e: 'Superlativ: *le plus … de*.' },
  { ro: 'Copiii admiră vitrinele animate.', w: ['Les enfants', 'admirent', 'les vitrines', 'animées'], x: ['animés'], e: '*vitrines*: feminin plural.' },
]);
mountWrite($('#scrieQ'), [
  ['În ce an se deschide *Le Printemps*? Scrie cu cifre.', ['1865', 'en 1865'], 'Primul paragraf.'],
  ['Completează cu un cuvânt: *La coupole est en ….* („sticlă”)', ['verre', 'La coupole est en verre'], 'Același cuvânt ca „pahar”.'],
]);
quest();
