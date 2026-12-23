import { $, lesson, heroRows, mountLab, mountOrder, mountSort, mountWrite } from './kit.js';
import { de } from './gram.js';
const quest = lesson('exprimer-intention');
heroRows([
  ['Je voudrais voyager.', 'aș vrea', '#c084fc', 'O dorință', 'Aș vrea', 'Politicos și blând.'], ["J'espère voyager.", 'sper', '#ffd23f', 'O speranță', 'Sper', 'Fără de.'], ["J'ai l'intention de…", 'am de gând', '#5ad1ff', 'O intenție', 'Am de gând', 'Cu de + infinitiv.'], ['Je vais voyager.', 'o să', '#4ade80', 'Un plan aproape sigur', 'O să', 'aller + infinitiv: viitorul apropiat.'],
]);
const X = [['Je veux', '', 'Vreau'], ['Je voudrais', '', 'Aș vrea'], ["J'espère", '', 'Sper'], ["J'ai l'intention", 'de', 'Am de gând'], ["J'ai envie", 'de', 'Am chef'], ['Je vais', '', 'O']], V = [['voyager en train', 'să călătoresc cu trenul'], ['apprendre le piano', 'să învăț pian'], ['changer de portable', 'să-mi schimb telefonul']];
mountLab($('#lab'), [['Expresia', X.map(x => x[0])], ['Planul', V.map(v => v[0])]], (i, j) => { const [a, d, r] = X[i], v = V[j][0]; return { t: `${a} ${d ? de(v) : v}.`, x: d ? `${a} ${v}.` : `${a} ${de(v)}.`, ro: `${r} ${V[j][1]}.`, e: d ? 'Cu *de*; înaintea unei vocale, *d\'*.' : 'Infinitivul vine direct.' }; });
mountSort($('#sort'), {
  bins: [['p', 'Un plan'], ['n', 'Altceva']],
  items: [["J'ai l'intention de créer un blog.", 'p', 'Am de gând să fac un blog.'], ['Nous allons acheter un ordinateur.', 'p', 'aller + infinitiv.'], ['Il espère gagner le concours.', 'p', 'Speră să câștige.'], ['Je compte partir en juillet.', 'p', 'compter + infinitiv = a se gândi să.'], ['Je compte les jours.', 'n', 'compter + substantiv = a număra.'], ['Nous allons au cinéma.', 'n', 'aller + loc: unde mergem.'], ['Elle a besoin d\'aide.', 'n', 'O nevoie, nu un plan.'], ['Je lis un roman.', 'n', 'Ce fac acum.']],
});
mountOrder($('#ordine'), [
  { ro: 'Am de gând să învăț spaniola.', w: ["J'ai", "l'intention", "d'apprendre", "l'espagnol"], x: ['apprendre'], e: '*avoir l\'intention de*' },
  { ro: 'Aș vrea să devin inginer.', w: ['Je', 'voudrais', 'devenir', 'ingénieur'], x: ['de'], e: 'Fără *de* și fără *un* la meserii.' },
  { ro: 'O să ne schimbăm parola.', w: ['Nous', 'allons', 'changer', 'de', 'mot de passe'], x: ['changeons'], e: '*changer de* + ceva = a schimba.' },
]);
mountWrite($('#scrieQ'), [
  ['Completează cu un cuvânt: *J\'ai envie … partir.*', ['de', "J'ai envie de partir"], '*avoir envie de*'],
  ['Spune politicos: *Je veux un thé.* → *Je … un thé.*', ['voudrais', 'Je voudrais un thé', 'Je voudrais un thé, s\'il vous plaît'], '„Aș vrea”.'],
  ['Viitor apropiat: *Demain, je … (aller) voir un film.*', ['vais', 'Demain, je vais voir un film'], '*aller* la prezent + infinitiv.'],
]);
quest();
