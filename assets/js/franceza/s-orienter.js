import { $, lesson, heroRows, mountCards, mountLab, mountOrder, mountSeq, mountWrite } from './kit.js';
import { contract, elide, le, maj } from './gram.js';
const quest = lesson('s-orienter');
heroRows([
  ['à gauche', '← la stânga', '#ff6b5e', 'La stânga', 'Stânga', 'Tournez à gauche.'], ['tout droit', '↑ drept înainte', '#4ade80', 'Drept înainte', 'Înainte', 't final nu se aude.'], ['à droite', '→ la dreapta', '#5ad1ff', 'La dreapta', 'Dreapta', 't se aude.'],
]);
const D = [['va', 'allez', 'tout droit'], ['tourne', 'tournez', 'à droite'], ['tourne', 'tournez', 'à gauche']], R = [['pont', 'm'], ['gare', 'f'], ['hôtel', 'm'], ['magasins', 'p']];
mountLab($('#lab'), [['Vorbești cu', ['un prieten (tu)', 'un adult (vous)']], ['Direcția', D.map(d => d[2])], ['Reperul', R.map(r => le(...r))]], (p, i, r) => ({ t: `${maj(D[i][p])} ${D[i][2]} ${i ? `près ${contract('de', ...R[r])}` : `jusqu'${contract('à', ...R[r])}`}.`, e: R[r][1] === 'm' && !elide(R[r][0]) ? (i ? '*de + le = du*' : '*à + le = au*') : R[r][1] === 'p' ? (i ? '*de + les = des*' : '*à + les = aux*') : p ? 'Imperativ cu *vous*: *-ez*.' : 'Imperativ cu *tu*: fără *-s*.' }));
mountCards($('#carti'), [
  ['tourner', 'a coti, a vira', ''], ['traverser', 'a traversa', ''], ['continuer', 'a continua', ''], ['un carrefour', 'o intersecție', ''], ['un feu rouge', 'un semafor (roșu)', '*des feux rouges*'], ['un pont', 'un pod', ''], ['en face de', 'vizavi de', ''], ['à côté de', 'lângă', ''], ["jusqu'à", 'până la', ''], ['loin', 'departe', 'Opusul: *près*.'],
]);
mountSeq($('#ordine2'), [["Excusez-moi, madame, où est le musée, s'il vous plaît ?", 'Întrebarea.'], ["Ce n'est pas loin. D'abord, sortez de la gare.", '*D\'abord*: primul pas.'], ["Ensuite, allez tout droit jusqu'au pont.", '*Ensuite*: până la pod.'], ['Traversez ce pont.', '*Ce pont*: podul de care tocmai s-a vorbit.'], ['Juste après, prenez la première rue à gauche.', 'După pod.'], ['Le musée est au bout de cette rue.', '*Cette rue*: strada din pasul dinainte.'], ['Merci beaucoup, madame !', 'Mulțumirea.']], '', 'Ai ajuns la muzeu.');
mountOrder($('#ordine'), [
  { ro: 'Luați-o pe a doua stradă la dreapta.', w: ['Prenez', 'la deuxième rue', 'à', 'droite'], x: ['droit'], e: '*à droite*, cu *-e*.' },
  { ro: 'Poșta este vizavi de bancă.', w: ['La poste', 'est', 'en face', 'de la banque'], x: ['du'], e: '*la banque → de la banque*' },
]);
mountWrite($('#scrieQ'), [
  ['Completează cu un cuvânt: *Allez tout ….*', ['droit', 'Allez tout droit'], 'Fără *-e*.'],
  ['Completează cu un cuvânt: *Tournez à ….* („stânga”)', ['gauche', 'Tournez à gauche'], 'Opusul: *droite*.'],
  ['La imperativ, cu *vous*: *(traverser) … la place.*', ['traversez', 'Traversez la place'], '*-ez*'],
]);
quest();
