import { $, lesson, heroRows, mountLab, mountOrder, mountSort, mountWrite } from './kit.js';
import { pluriel, un } from './gram.js';
const quest = lesson('pluriel-noms');
heroRows([
  ['un ami', 'des amis', '#5ad1ff', '+ s', '+ s', 'Nu se aude, dar se scrie.'], ['un gâteau', 'des gâteaux', '#ffd23f', '-eau + x', '+ x', 'un jeu → des jeux'], ['un journal', 'des journaux', '#4ade80', '-al → -aux', '-aux', 'un animal → des animaux'], ['une souris', 'des souris', '#c084fc', '-s, -x, -z: la fel', 'La fel', 'un prix → des prix'],
]);
const W = [['écran', 'm', '+ *s*'], ['clavier', 'm', '+ *s*'], ['réseau', 'm', '*-eau* + *x*'], ['jeu', 'm', '*-eu* + *x*'], ['pneu', 'm', 'Excepție: *pneus*, cu *s*.'], ['journal', 'm', '*-al → -aux*'], ['festival', 'm', 'Excepție: + *s*.'], ['bijou', 'm', 'Unul dintre cei șapte cu *x*.'], ['souris', 'f', 'Se termină în *-s*: la fel.'], ['œil', 'm', 'Neregulat.']];
mountLab($('#lab'), [['Cuvântul', W.map(w => w[0])], ['Câte', ['unul', 'mai multe']]], (i, p) => ({ t: p ? `des ${pluriel(W[i][0])}` : un(W[i][0], W[i][1]), e: p ? W[i][2] : 'Singular.' }));
mountSort($('#sort'), {
  bins: [['s', '-s'], ['x', '-x'], ['a', '-aux'], ['z', 'la fel']],
  items: [['un écran', 's', 'des écrans'], ['un festival', 's', 'des festivals: excepție'], ['un pneu', 's', 'des pneus: excepție'], ['un cadeau', 'x', 'des cadeaux'], ['un genou', 'x', 'des genoux: unul din cei șapte'], ['un animal', 'a', 'des animaux'], ['un cheval', 'a', 'des chevaux'], ['un nez', 'z', 'des nez'], ['un prix', 'z', 'des prix']],
});
mountOrder($('#ordine'), [
  { ro: 'Îmi plac jocurile video.', w: ["J'aime", 'les jeux', 'vidéo'], x: ['vidéos', 'jeus'], e: '*vidéo* rămâne neschimbat aici.' },
  { ro: 'Caii au ochi mari.', w: ['Les chevaux', 'ont', 'de grands', 'yeux'], x: ['œils'], e: '*un œil, des yeux*' },
]);
mountWrite($('#scrieQ'), [
  ['Pune la plural: *un gâteau → des …*', ['gâteaux', 'des gâteaux'], '+ *x*'],
  ['Pune la plural: *un animal → des …*', ['animaux', 'des animaux'], '*-al → -aux*'],
  ['Pune la plural: *un bras → des …*', ['bras', 'des bras'], 'Se termină deja în *-s*.'],
  ['Pune la plural: *un bijou → des …*', ['bijoux', 'des bijoux'], 'Unul din cei șapte.'],
]);
quest();
