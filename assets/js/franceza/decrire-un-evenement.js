import { $, lesson, heroRows, mountLab, mountOrder, mountSort, mountWrite } from './kit.js';
const quest = lesson('decrire-un-evenement');
heroRows([
  ['Quoi ?', 'un concert', '#ffd23f', 'Ce', 'Ce', "C'est un concert."], ['Quand ?', 'le 12 mai', '#5ad1ff', 'Când', 'Când', 'Il a lieu le 12 mai.'], ['Où ?', 'au parc', '#4ade80', 'Unde', 'Unde', 'Il a lieu au parc.'], ['Pourquoi ?', 'pour fêter…', '#c084fc', 'De ce', 'De ce', 'pour + infinitiv'],
]);
const E = [['Le concert', 'Concertul'], ['La fête du collège', 'Serbarea școlii'], ['Le match', 'Meciul']], Z = [['samedi', 'sâmbătă'], ['le premier mai', 'pe 1 mai'], ['le 12 juin, à 16 heures', 'pe 12 iunie, la ora 16']], U = [['au stade', 'la stadion'], ['dans la cour', 'în curte'], ['à la salle des fêtes', 'la sala de festivități']];
mountLab($('#lab'), [['Quoi ?', E.map(x => x[0])], ['Quand ?', Z.map(x => x[0])], ['Où ?', U.map(x => x[0])]], (i, j, k) => ({ t: `${E[i][0]} a lieu ${Z[j][0]}, ${U[k][0]}.`, ro: `${E[i][1]} are loc ${Z[j][1]}, ${U[k][1]}.`, e: j ? 'Data are articol: *le*.' : 'Ziua care vine: fără articol.' }));
mountSort($('#sort'), {
  bins: [['q', 'Quoi ?'], ['d', 'Quand ?'], ['o', 'Où ?'], ['p', 'Pourquoi ?']],
  items: [["C'est une course à vélo.", 'q', 'Ce: o cursă de biciclete.'], ["C'est un spectacle de magie.", 'q', 'Ce: un spectacol de magie.'], ['le 8 juillet', 'd', 'O dată.'], ['ce soir, à 20 heures', 'd', 'O oră.'], ['sur la place du village', 'o', 'Un loc.'], ['devant la mairie', 'o', 'Un loc: în fața primăriei.'], ["pour aider un hôpital", 'p', 'Un scop.'], ["parce que c'est la fin de l'année", 'p', 'Un motiv.']],
});
mountOrder($('#ordine'), [
  { ro: 'Serbarea are loc în curte.', w: ['La fête', 'a', 'lieu', 'dans la cour'], x: ['place'], e: '*avoir lieu*' },
  { ro: 'Meciul începe la ora cinci.', w: ['Le match', 'commence', 'à', 'cinq heures'], x: ['a lieu'], e: '*commencer à*' },
]);
mountWrite($('#scrieQ'), [
  ['Completează cu un cuvânt: *Le spectacle a … dimanche.*', ['lieu', 'Le spectacle a lieu dimanche'], '*avoir lieu*'],
  ['Scrie întrebarea cu un cuvânt: „De ce?”', ['pourquoi', 'Pourquoi ?'], 'Răspuns: *parce que* sau *pour*.'],
  ['Scrie în litere: *le 1er mai → le … mai*', ['premier', 'le premier mai'], 'Doar ziua 1.'],
]);
quest();
