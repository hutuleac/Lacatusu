import { $, lesson, box, lay, layers, mountLab, mountOrder, mountSort, mountWrite, tx } from './kit.js';
import { maj, passe } from './gram.js';
const quest = lesson('passe-compose');
layers('hero', lay(0, box(110, 105, 130, "j'ai", '#5ad1ff', 54, 24) + tx(110, 158, 'avoir, prezent', '#5ad1ff', 17)) + lay(1, tx(200, 113, '+', '#e8edf7', 28) + box(294, 105, 140, 'mangé', '#ffd23f', 54, 24) + tx(294, 158, 'participiu', '#ffd23f', 17)) + lay(2, box(200, 228, 300, "j'ai mangé = am mâncat", '#4ade80', 54, 20)),
  [['am', '#5ad1ff'], ['+ mâncat', '#ffd23f'], ['Ca în română', '#4ade80']], [["j'ai", 'Conjugi doar avoir.'], ['mangé', 'Participiul rămâne pe loc.'], ["j'ai mangé", 'am mâncat']]);
const V = [['manger', '*-er → -é*'], ['finir', '*-ir → -i*'], ['attendre', '*-re → -u*'], ['faire', 'Neregulat: *fait*.'], ['prendre', 'Neregulat: *pris*.'], ['voir', 'Neregulat: *vu*.'], ['boire', 'Neregulat: *bu*.']];
mountLab($('#lab'), [['Persoana', ['je', 'tu', 'il / elle', 'nous', 'vous', 'ils / elles']], ['Verbul', V.map(v => v[0])], ['Forma', ['afirmativ', 'negativ']]], (i, j, f) => ({ t: `${maj(passe(V[j][0], i, !!f))}.`, e: f ? '*n\'* + avoir + *pas* + participiu' : V[j][1] }));
mountSort($('#sort'), {
  bins: [['e', '-é'], ['i', '-i'], ['u', '-u'], ['n', 'neregulat, în -s sau -t']],
  items: [['regarder', 'e', 'regardé'], ['aider', 'e', 'aidé'], ['choisir', 'i', 'choisi'], ['dormir', 'i', 'dormi'], ['attendre', 'u', 'attendu'], ['voir', 'u', 'vu: neregulat, dar tot în -u'], ['prendre', 'n', 'pris'], ['faire', 'n', 'fait']],
});
mountOrder($('#ordine'), [
  { ro: 'Am terminat temele.', w: ["J'ai", 'fini', 'mes devoirs'], x: ['finir'], e: '*finir → fini*' },
  { ro: 'Nu am băut cafea.', w: ['Nous', "n'avons", 'pas', 'bu', 'de café'], x: ['boire'], e: '*ne … pas* în jurul auxiliarului.' },
  { ro: 'Au văzut un film.', w: ['Ils', 'ont', 'vu', 'un film'], x: ['sont'], e: '*ils ont* = au.' },
]);
mountWrite($('#scrieQ'), [
  ['La trecut: *Nous … (jouer) au tennis.*', ['avons joué', 'Nous avons joué au tennis'], 'Două cuvinte.'],
  ['La trecut: *Elle … (vendre) son vélo.*', ['a vendu', 'Elle a vendu son vélo'], '*-re → -u*'],
  ['La trecut: *Tu … (faire) un gâteau.*', ['as fait', 'Tu as fait un gâteau'], '*fait*'],
  ['Pune la negativ: *J\'ai dormi.*', ["Je n'ai pas dormi"], '*n\'ai pas* + participiu.'],
]);
quest();
