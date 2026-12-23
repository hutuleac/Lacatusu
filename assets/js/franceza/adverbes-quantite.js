import { $, lesson, lay, layers, mountLab, mountOrder, mountSort, mountWrite, tx } from './kit.js';
import { de, elide } from './gram.js';
const quest = lesson('adverbes-quantite');
layers('hero', [['peu de', 1, '#5ad1ff'], ['assez de', 2, '#4ade80'], ['beaucoup de', 3, '#ffd23f'], ['trop de', 4, '#ff6b5e']].map(([t, n, c], i) => lay(i, tx(74, 86 + i * 54, t, c, 16) + `<rect x="150" y="${64 + i * 54}" width="${n * 52}" height="32" rx="6" fill="${c}"/>`)).join(''),
  [['Puțin', '#5ad1ff'], ['Destul', '#4ade80'], ['Mult', '#ffd23f'], ['Prea mult', '#ff6b5e']], [['peu de', 'puțin'], ['assez de', 'destul'], ['beaucoup de', 'mult'], ['trop de', 'prea mult']]);
const V = [['peu', 'puțin'], ['assez', 'destul'], ['beaucoup', 'mult'], ['trop', 'prea mult']], N = ['pain', 'fruits', 'oranges', '(doar verbul)'];
mountLab($('#lab'), [['Cât', V.map(v => v[0])], ['Ce urmează', N]], (i, j) => ({ t: `Je mange ${V[i][0]}${j < 3 ? ' ' + de(N[j]) : ''}.`, e: j === 3 ? `Lângă verb, fără *de*: mănânc ${V[i][1]}.` : elide(N[j]) ? 'Substantiv cu vocală: *d\'*.' : 'Substantiv: *de*, la singular și la plural.' }));
mountSort($('#sort'), {
  bins: [['p', 'prea puțin'], ['a', 'cât trebuie'], ['t', 'prea mult']],
  items: [["Il n'y a pas assez de chaises.", 'p', 'pas assez = nu destule'], ["J'ai trop peu d'argent.", 'p', 'trop peu = prea puțin'], ["Il n'y a plus de pain.", 'p', 'Nu mai e deloc.'], ['Nous avons assez de temps.', 'a', 'Timp destul.'], ["C'est assez, merci.", 'a', 'Ajunge.'], ['Il y a trop de bruit.', 't', 'Prea mult zgomot.'], ['Tu mets trop de sel !', 't', 'Prea multă sare.'], ['Cette valise est trop lourde.', 't', 'Prea grea.']],
});
mountOrder($('#ordine'), [
  { ro: 'Sunt prea multe mașini.', w: ['Il y a', 'trop', 'de voitures'], x: ['des voitures', 'très'], e: '*trop de*' },
  { ro: 'Sora mea citește mult.', w: ['Ma sœur', 'lit', 'beaucoup'], x: ['de'], e: 'Lângă verb, fără *de*.' },
  { ro: 'Nu avem destule ouă.', w: ['Nous', "n'avons", 'pas', 'assez', "d'œufs"], x: ['des œufs'], e: '*assez d\'* + vocală.' },
]);
mountWrite($('#scrieQ'), [
  ['*Il y a beaucoup … monde.*', ['de', 'Il y a beaucoup de monde'], '*beaucoup de monde* = multă lume.'],
  ['Completează cu un cuvânt: *Aïe ! Il y a … de sel dans la soupe !* („prea multă”)', ['trop', 'Il y a trop de sel dans la soupe', 'Aïe ! Il y a trop de sel dans la soupe'], '*trop* = prea.'],
  ['*J\'ai assez … amis.*', ["d'", 'd', "J'ai assez d'amis"], 'Vocală.'],
]);
quest();
