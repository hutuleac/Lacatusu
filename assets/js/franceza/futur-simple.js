import { $, lesson, box, lay, layers, mountLab, mountOrder, mountSort, mountWrite, tx } from './kit.js';
import { futur } from './gram.js';
const quest = lesson('futur-simple');
layers('hero', lay(0, box(120, 110, 170, 'parler', '#5ad1ff', 50, 22) + tx(120, 160, 'infinitivul', '#5ad1ff', 17)) + lay(1, tx(222, 118, '+', '#e8edf7', 30) + box(290, 110, 90, 'ai', '#ffd23f', 50, 22) + tx(290, 160, 'avoir', '#ffd23f', 17)) + lay(2, box(200, 226, 260, 'je parlerai', '#4ade80', 56, 24)),
  [['Infinitivul întreg', '#5ad1ff'], ['+ terminația lui avoir', '#ffd23f'], ['voi vorbi', '#4ade80']], [['Infinitiv', 'parler, finir, prendr(e)'], ['+ ai', '-ai, -as, -a, -ons, -ez, -ont'], ['Viitor', 'je parlerai = voi vorbi']]);
const V = [['parler', 'Regulat.'], ['finir', 'Regulat: tot infinitivul.'], ['prendre', 'Pierde *e*-ul final.'], ['être', 'Rădăcina *ser-*.'], ['avoir', 'Rădăcina *aur-*.'], ['aller', 'Rădăcina *ir-*.'], ['faire', 'Rădăcina *fer-*.'], ['pouvoir', 'Rădăcina *pourr-*, cu doi *r*.'], ['voir', 'Rădăcina *verr-*, cu doi *r*.']];
mountLab($('#lab'), [['Persoana', ['je', 'tu', 'il / elle', 'nous', 'vous', 'ils / elles']], ['Verbul', V.map(v => v[0])]], (i, j) => ({ t: futur(V[j][0], i), e: V[j][1] }));
mountSort($('#sort'), {
  bins: [['e', 'être'], ['a', 'avoir'], ['l', 'aller'], ['f', 'faire']],
  items: [['je serai', 'e', 'ser-'], ['ils seront', 'e', 'ser-'], ["j'aurai", 'a', 'aur-'], ['vous aurez', 'a', 'aur-'], ["nous irons", 'l', 'ir-'], ['tu iras', 'l', 'ir-'], ['il fera', 'f', 'fer-'], ['nous ferons', 'f', 'fer-']],
});
mountOrder($('#ordine'), [
  { ro: 'Mâine vom vizita muzeul.', w: ['Demain,', 'nous', 'visiterons', 'le musée'], ok: ['nous visiterons le musée demain,'], x: ['visiteront'], e: '*nous* → *-ons*.' },
  { ro: 'Într-o zi voi merge la Paris.', w: ['Un jour,', "j'irai", 'à Paris'], x: ['allerai'], e: '*aller → ir-*' },
  { ro: 'Când voi fi mare, voi avea un câine.', w: ['Quand', 'je', 'serai', 'grand,', "j'aurai", 'un chien'], x: ['suis'], e: 'După *quand*, tot viitor.' },
]);
mountWrite($('#scrieQ'), [
  ['Pune verbul la viitor: *Tu … (être) content.*', ['seras', 'Tu seras content'], '*ser-* + *as*'],
  ['La viitor: *Ils … (jouer) demain.*', ['joueront', 'Ils joueront demain'], '*jouer* + *ont*'],
  ['La viitor: *Nous … (prendre) le train.*', ['prendrons', 'Nous prendrons le train'], 'Fără *e*-ul final.'],
  ['La viitor: *Je … (faire) mes devoirs ce soir.*', ['ferai', 'Je ferai mes devoirs ce soir'], '*fer-* + *ai*'],
]);
quest();
