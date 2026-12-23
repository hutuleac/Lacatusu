import { $, lesson, heroRows, mountLab, mountOrder, mountSeq, mountWrite } from './kit.js';
import { conj, futur, passe } from './gram.js';
const quest = lesson('raconter-au-passe');
heroRows([
  ['hier', "j'ai joué", '#5ad1ff', 'Ieri', 'Ieri', 'passé composé'], ["aujourd'hui", 'je joue', '#ffd23f', 'Azi', 'Azi', 'présent'], ['demain', 'je jouerai', '#4ade80', 'Mâine', 'Mâine', 'futur simple'],
]);
const T = ['Hier', "Aujourd'hui", 'Demain'], V = [['jouer', ' au ballon'], ['visiter', ' un château'], ['finir', ' un livre'], ['faire', ' du vélo']];
mountLab($('#lab'), [['Când', T], ['Persoana', ['je', 'nous', 'ils']], ['Acțiunea', V.map(v => v[0] + v[1])]], (t, p, j) => { const i = [0, 3, 5][p], [v, c] = V[j]; return { t: `${T[t]}, ${[passe(v, i), conj(v, i), futur(v, i)][t]}${c}.`, e: ['S-a terminat: *avoir* + participiu.', 'Acum: prezent.', 'Va fi: infinitiv + terminație.'][t] }; });
mountSeq($('#ordine2'), [['Samedi dernier, nous avons fait une promenade en forêt.', 'Când și unde începe.'], ["D'abord, nous avons suivi un petit chemin.", '*D\'abord*: primul pas.'], ['Ensuite, il a commencé à pleuvoir.', '*Ensuite*: apare problema.'], ["Alors, nous avons couru jusqu'à une vieille cabane.", '*Alors*: urmarea ploii.'], ['Là, nous avons attendu une heure et mangé nos sandwichs.', '*Là*: în cabană.'], ['Enfin, le soleil a brillé et nous avons vu un arc-en-ciel !', '*Enfin*: finalul.']], '', 'O poveste cu început și sfârșit.');
mountOrder($('#ordine'), [
  { ro: 'Ieri am văzut o vulpe.', w: ['Hier,', 'nous', 'avons vu', 'un renard'], ok: ['nous avons vu un renard hier,'], x: ['demain,'], e: '*hier* + trecut.' },
  { ro: 'Acum două zile, ea a găsit o cheie.', w: ['Il y a', 'deux jours,', 'elle', 'a trouvé', 'une clé'], ok: ['elle a trouvé une clé il y a deux jours,'], x: ['dans'], e: '*il y a* = în urmă cu.' },
]);
mountWrite($('#scrieQ'), [
  ['Scrie cuvântul: ziua dinaintea celei de azi.', ['hier'], 'Opusul: *demain*.'],
  ['Completează cu un cuvânt: *la semaine …* („trecută”)', ['dernière', 'la semaine dernière', 'passée', 'la semaine passée'], 'Feminin.'],
  ['Completează cu un cuvânt: *Je pars … deux jours.* („peste”)', ['dans', 'Je pars dans deux jours'], 'Viitor.'],
]);
quest();
