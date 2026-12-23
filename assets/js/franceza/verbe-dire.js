import { $, lesson, heroRows, mountLab, mountOrder, mountSort, mountWrite } from './kit.js';
import { conj, futur, maj, passe } from './gram.js';
const quest = lesson('verbe-dire');
heroRows([
  ['je dis', 'nous disons', '#5ad1ff', 'di- / dis-', 'je / nous', 'Je dis merci.'], ['tu dis', 'vous dites', '#ffd23f', 'vous dites!', 'tu / vous', 'Ca vous êtes, vous faites.'], ['il dit', 'ils disent', '#ff6b5e', '-t / -sent', 'il / ils', 'La ils, s se aude ca z.'],
]);
const R = ['bonjour', 'la vérité', 'merci à mamie'];
mountLab($('#lab'), [['Persoana', ['je', 'tu', 'il / elle', 'nous', 'vous', 'ils / elles']], ['Timpul', ['azi', 'ieri', 'mâine']], ['Ce spune', R]], (i, t, j) => ({ t: `${maj([conj('dire', i), passe('dire', i), futur('dire', i)][t])} ${R[j]}.`, e: t === 1 ? '*dire → dit*' : t === 2 ? 'Viitor: *dir-* + terminație.' : i === 4 ? 'Atenție: *vous dites*!' : 'Prezent.' }));
mountSort($('#sort'), {
  bins: [['l', 'se leagă'], ['n', 'nu se leagă']],
  items: [['les amis', 'l', '„lez ami”'], ['un arbre', 'l', 'Se aude un n înaintea lui a.'], ['nous avons', 'l', 's se aude ca z.'], ['deux enfants', 'l', 'x se aude ca z.'], ['les livres', 'n', 'Urmează o consoană.'], ['les héros', 'n', 'h aspirat'], ['nous parlons', 'n', 'Urmează o consoană.'], ['et elle', 'n', 'După et nu se face legătura niciodată.']],
});
mountOrder($('#ordine'), [
  { ro: 'Spuneți adevărul?', w: ['Vous', 'dites', 'la vérité'], ok: ['dites vous la vérité'], x: ['disez'], e: '*vous dites*' },
  { ro: 'Îi spun mulțumesc bunicii.', w: ['Je dis', 'merci', 'à', 'ma grand-mère'], ok: ['je dis à ma grand-mère merci'], x: ['pour'], e: '*dire à*' },
]);
mountWrite($('#scrieQ'), [
  ['*Vous … (dire) toujours non !*', ['dites', 'Vous dites toujours non'], 'Nu *disez*.'],
  ['*Ils … (dire) bonjour.*', ['disent', 'Ils disent bonjour'], '*-ent* mut.'],
  ['La trecut: *Il a … (dire) oui.*', ['dit', 'Il a dit oui'], 'Ca la prezent: *il dit*.'],
]);
quest();
