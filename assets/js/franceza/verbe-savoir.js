import { $, lesson, heroRows, mountLab, mountOrder, mountSort, mountWrite } from './kit.js';
import { elide, maj, present, PRON } from './gram.js';
const quest = lesson('verbe-savoir');
heroRows([
  ['je sais', 'nous savons', '#5ad1ff', 'sai- / sav-', 'je / nous', 'ai devine av.'], ['tu sais', 'vous savez', '#ffd23f', '-s / -ez', 'tu / vous', 'Tu sais nager ?'], ['il sait', 'ils savent', '#ff6b5e', '-t / -ent', 'il / ils', 'La ils se aude v.'],
]);
const A = ['nager', "jouer aux échecs", 'faire du vélo'];
mountLab($('#lab'), [['Persoana', ['je', 'tu', 'il / elle', 'nous', 'vous', 'ils / elles']], ['Forma', ['afirmativ', 'negativ', 'întrebare']], ['Abilitatea', A]], (i, f, j) => { const p = PRON[i], v = present('savoir', i), a = A[j]; return { t: f === 0 ? `${maj(p)} ${v} ${a}.` : f === 1 ? `${maj(p)} ne ${v} pas ${a}.` : `Est-ce ${elide(p) ? `qu'${p}` : `que ${p}`} ${v} ${a} ?`, e: i < 2 ? '*je, tu* → *sais*' : i === 2 ? '*il* → *sait*' : 'Plural: *sav-*' }; });
mountSort($('#sort'), {
  bins: [['m', "l' (h mut)"], ['a', 'le / la (h aspirat)']],
  items: [['homme', 'm', "l'homme"], ['hiver', 'm', "l'hiver"], ['histoire', 'm', "l'histoire"], ['hôpital', 'm', "l'hôpital"], ['hibou', 'a', 'le hibou'], ['hérisson', 'a', 'le hérisson'], ['héros', 'a', 'le héros'], ['hamster', 'a', 'le hamster']],
});
mountOrder($('#ordine'), [
  { ro: 'Știi să înoți?', w: ['Tu', 'sais', 'nager'], ok: ['sais tu nager'], x: ['peux', 'de'], e: 'Abilitate: *savoir*.' },
  { ro: 'Ei nu știu să gătească.', w: ['Ils', 'ne', 'savent', 'pas', 'cuisiner'], x: ['sachent'], e: '*ils savent*' },
  { ro: 'O cunosc pe Nina, dar nu știu unde locuiește.', w: ['Je connais', 'Nina,', 'mais', 'je ne sais pas', 'où', 'elle habite'], x: ['je sais'], e: '*connaître* o persoană, *savoir* o informație.' },
]);
mountWrite($('#scrieQ'), [
  ['*Vous … (savoir) quelle heure il est ?*', ['savez', 'Vous savez quelle heure il est'], '*sav-* + *ez*'],
  ['*Mon père … (savoir) réparer un vélo.*', ['sait', 'Mon père sait réparer un vélo'], '*il sait*'],
  ['Pune articolul hotărât: *… hibou*', ['le', 'le hibou'], '*h* aspirat.'],
  ['Pune articolul hotărât: *… hôpital*', ["l'", 'l', "l'hôpital"], '*h* mut.'],
]);
quest();
