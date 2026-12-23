import { $, lesson, heroRows, mountLab, mountOrder, mountSort, mountWrite } from './kit.js';
import { le, pluriel } from './gram.js';
const quest = lesson('tout-chaque');
heroRows([
  ['tout le gâteau', 'tous les gâteaux', '#5ad1ff', 'Masculin', 'Masculin', 'tous, fără t'], ['toute la semaine', 'toutes les semaines', '#ff6b5e', 'Feminin', 'Feminin', 'toute, toutes'], ['chaque jour', 'chaque semaine', '#ffd23f', 'chaque: fix', 'chaque', 'Singular, fără articol.'],
]);
const N = [['matin', 'm'], ['semaine', 'f'], ['exercice', 'm'], ['question', 'f'], ['élève', 'm']];
mountLab($('#lab'), [['Substantivul', N.map(n => n[0])], ['Forma', ['tout, singular', 'tout, plural', 'chaque']]], (i, k) => { const [w, g] = N[i]; return k === 0 ? { t: `${g === 'm' ? 'Tout' : 'Toute'} ${le(w, g)}`, e: g === 'm' ? 'Masculin singular: întreg.' : 'Feminin singular: întreagă.' } : k === 1 ? { t: `${g === 'm' ? 'Tous' : 'Toutes'} les ${pluriel(w)}`, e: g === 'm' ? 'Masculin plural: toți.' : 'Feminin plural: toate.' } : { t: `Chaque ${w}`, e: 'Fără articol, la singular: fiecare.' }; });
mountSort($('#sort'), {
  bins: [['a', 'tout'], ['b', 'toute'], ['c', 'tous'], ['d', 'toutes'], ['e', 'chaque']],
  items: [['… le monde', 'a', 'tout le monde = toată lumea'], ['… le week-end', 'a', 'tout le week-end'], ['… la nuit', 'b', 'toute la nuit'], ['… la classe', 'b', 'toute la classe'], ['… les soirs', 'c', 'tous les soirs'], ['… les filles', 'd', 'toutes les filles'], ['… les photos', 'd', 'toutes les photos'], ['… élève', 'e', 'Fără articol: chaque élève.'], ['… fois', 'e', 'Fără articol: chaque fois.']],
});
mountOrder($('#ordine'), [
  { ro: 'Mă trezesc la șapte în fiecare zi.', w: ['Je me réveille', 'à sept heures', 'tous', 'les jours'], ok: ['tous les jours je me réveille à sept heures', 'je me réveille tous les jours à sept heures'], x: ['chaque'], e: '*tous les jours*' },
  { ro: 'Plouă toată ziua.', w: ['Il pleut', 'toute', 'la journée'], ok: ['toute la journée il pleut'], x: ['tout'], e: '*la journée*: feminin.' },
]);
mountWrite($('#scrieQ'), [
  ['Completează cu *tout, toute, tous* sau *toutes*: *Elle travaille … la semaine.*', ['toute', 'Elle travaille toute la semaine'], 'Feminin singular.'],
  ['Completează cu *tout, toute, tous* sau *toutes*: *Je connais … les réponses.*', ['toutes', 'Je connais toutes les réponses'], 'Feminin plural.'],
  ['Completează cu un cuvânt: *… matin, je bois du lait.* („în fiecare”)', ['chaque', 'Chaque matin, je bois du lait'], 'Fără articol.'],
]);
quest();
