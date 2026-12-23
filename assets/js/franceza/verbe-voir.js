import { $, lesson, heroRows, mountLab, mountOrder, mountSort, mountWrite } from './kit.js';
import { maj, present, PRON } from './gram.js';
const quest = lesson('verbe-voir');
heroRows([
  ['je vois', 'nous voyons', '#5ad1ff', 'i devine y', 'je / nous', 'nous voyons, vous voyez'], ['tu vois', 'vous voyez', '#ffd23f', '-s / -ez', 'tu / vous', 'Vous voyez le pont ?'], ['il voit', 'ils voient', '#ff6b5e', 'Se aud la fel', 'il / ils', '-ent nu se aude.'],
]);
const O = ['la tour', 'les bateaux', 'ta sœur'];
mountLab($('#lab'), [['Persoana', ['je', 'tu', 'il / elle', 'nous', 'vous', 'ils / elles']], ['Forma', ['afirmativ', 'negativ', 'întrebare']], ['Ce se vede', O]], (i, f, j) => { const p = PRON[i], v = present('voir', i), c = O[j]; return { t: f === 1 ? `${maj(p)} ne ${v} pas ${c}.` : `${maj(p)} ${v} ${c}${f ? ' ?' : '.'}`, e: f === 2 ? 'Aceleași cuvinte: vocea urcă la final.' : i === 3 || i === 4 ? '*i → y*' : i === 5 ? '*voient*: cu *i*, nu cu *y*.' : 'Coboară la final.' }; });
mountSort($('#sort'), {
  bins: [['u', 'vocea urcă ↗'], ['c', 'vocea coboară ↘']],
  items: [['Tu viens ?', 'u', 'Răspuns: oui / non.'], ['Vous aimez Paris ?', 'u', 'Răspuns: oui / non.'], ["C'est loin ?", 'u', 'Răspuns: oui / non.'], ['Il voit le pont.', 'c', 'O afirmație.'], ["Nous partons demain.", 'c', 'O afirmație.'], ['Où est la gare ?', 'c', 'Are deja cuvântul où.'], ['Quand partez-vous ?', 'c', 'Are deja cuvântul quand.']],
});
mountOrder($('#ordine'), [
  { ro: 'Vedem marea.', w: ['Nous', 'voyons', 'la mer'], x: ['voions'], e: '*i → y*' },
  { ro: 'Nu văd podul.', w: ['Je', 'ne', 'vois', 'pas', 'le pont'], x: ['voit'], e: '*je vois*' },
]);
mountWrite($('#scrieQ'), [
  ['*Vous … (voir) cette étoile ?*', ['voyez', 'Vous voyez cette étoile'], '*y*'],
  ['*Ils … (voir) la plage.*', ['voient', 'Ils voient la plage'], '*i*, nu *y*.'],
  ['La trecut: *Elle a … (voir) un film.*', ['vu', 'Elle a vu un film'], 'Neregulat.'],
]);
quest();
