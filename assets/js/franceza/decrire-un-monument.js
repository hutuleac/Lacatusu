import { $, lesson, heroRows, mountCards, mountLab, mountOrder, mountSort, mountWrite } from './kit.js';
const quest = lesson('decrire-un-monument');
heroRows([
  ['Elle se trouve…', 'à Paris', '#5ad1ff', 'Unde e?', 'Unde', 'se trouver = a se afla'], ['Elle date de…', '1889', '#ffd23f', 'De când?', 'Când', 'dater de + an'], ['Elle mesure…', '330 mètres', '#4ade80', 'Cât de înalt?', 'Cât', 'Cu antena din 2022.'], ['Je la trouve…', 'impressionnante', '#c084fc', 'Părerea ta', 'Părerea', 'trouver + adjectiv'],
]);
mountCards($('#carti'), [
  ['une tour', 'un turn', 'Feminin!'], ['une cathédrale', 'o catedrală', ''], ['haut, haute', 'înalt, înaltă', ''], ['un mur', 'un zid, un perete', ''], ['un toit', 'un acoperiș', ''], ['le fer', 'fierul', ''], ['la pierre', 'piatra', ''], ['le verre', 'sticla; paharul', ''], ['une marche', 'o treaptă', ''], ['construire', 'a construi', 'Participiu: *construit*.'],
]);
const M = [['La tour Eiffel', 'à Paris', 'en 1889', 'mesure 330 mètres'], ['La pyramide du Louvre', 'à Paris', 'en 1989', 'est en verre et en métal'], ["L'Arc de Triomphe", 'à Paris', 'en 1836', 'mesure 50 mètres']];
mountLab($('#lab'), [['Monumentul', M.map(m => m[0])], ['Informația', ['unde', 'când', 'cum e']]], (i, k) => ({ t: k === 0 ? `${M[i][0]} se trouve ${M[i][1]}.` : k === 1 ? `On a inauguré ${M[i][0].replace(/^L/, 'l')} ${M[i][2]}.` : `${M[i][0]} ${M[i][3]}.`, e: ['*se trouver* = a se afla', '*inaugurer* = a inaugura; *en* + an', '*mesurer* + metri; *en* + material'][k] }));
mountSort($('#sort'), {
  bins: [['f', 'un fapt'], ['p', 'o părere']],
  items: [['La tour Eiffel date de 1889.', 'f', 'Se poate verifica.'], ['Les tours de Notre-Dame mesurent 69 mètres.', 'f', 'Se poate măsura.'], ['La pyramide est en verre.', 'f', 'Se vede.'], ['Le musée ferme à 18 heures.', 'f', 'Se poate verifica.'], ['Cette église est magnifique.', 'p', 'Un gust.'], ['Je trouve ce pont trop moderne.', 'p', '*je trouve* = părere.'], ["C'est le plus joli village du monde !", 'p', 'Nimeni nu poate măsura.']],
});
mountOrder($('#ordine'), [
  { ro: 'Turnul are o sută de metri.', w: ['La tour', 'mesure', 'cent', 'mètres'], x: ['a'], e: '*mesurer*' },
  { ro: 'Castelul se află pe un deal.', w: ['Le château', 'se trouve', 'sur', 'une colline'], x: ['trouve'], e: '*se trouver*' },
]);
mountWrite($('#scrieQ'), [
  ['Pune la feminin: *haut → une tour …*', ['haute', 'une tour haute'], '*t* se aude acum.'],
  ['Completează cu un cuvânt: *Ce pont date … 1900.*', ['de', 'Ce pont date de 1900'], '*dater de*'],
]);
quest();
