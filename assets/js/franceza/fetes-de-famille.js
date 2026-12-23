import { $, lesson, heroRows, mountCards, mountOrder, mountSort, mountWrite } from './kit.js';
const quest = lesson('fetes-de-famille');
heroRows([
  ["l'anniversaire", 'Joyeux anniversaire !', '#5ad1ff', 'Ziua de naștere', 'Naștere', 'Și: Bon anniversaire !'], ['le mariage', 'Félicitations !', '#ff6b5e', 'Nunta', 'Nunta', 'Vive les mariés !'], ['Noël', 'Joyeux Noël !', '#4ade80', 'Crăciunul', 'Crăciun', 'le 25 décembre'], ["le jour de l'An", 'Bonne année !', '#ffd23f', 'Anul Nou', 'Anul Nou', 'le premier janvier'],
]);
mountCards($('#carti'), [
  ['un anniversaire', 'o zi de naștere', ''], ['un mariage', 'o nuntă; o căsătorie', ''], ['la mariée', 'mireasa', 'Mirele: *le marié*.'], ['Pâques', 'Paștele', 'Fără articol.'], ["le jour de l'An", 'ziua de Anul Nou', ''], ['la fête des Mères', 'Ziua Mamei', 'În Franța, de obicei în ultima duminică din mai.'], ['le sapin', 'bradul', ''], ['souhaiter', 'a ura, a dori', ''], ['souffler les bougies', 'a sufla în lumânări', ''], ['Félicitations !', 'Felicitări!', ''],
]);
mountSort($('#sort'), {
  bins: [['a', 'Joyeux anniversaire !'], ['n', 'Bonne année !'], ['f', 'Félicitations !'], ['s', 'Bon courage !']],
  items: [['Ta copine a treize ans aujourd\'hui.', 'a', 'Zi de naștere.'], ['Papi souffle ses bougies.', 'a', 'Lumânările de pe tort.'], ['Il est minuit, le 31 décembre.', 'n', 'Începe anul.'], ["C'est le premier janvier.", 'n', 'Prima zi a anului.'], ['Ta cousine se marie.', 'f', 'O nuntă.'], ['Ton frère a gagné le concours.', 'f', 'O reușită.'], ['Ton ami passe un examen demain.', 's', 'Îi dorești curaj, spor.']],
});
mountOrder($('#ordine'), [
  { ro: 'Vă doresc un an bun.', w: ['Je', 'vous', 'souhaite', 'une bonne année'], x: ['bon'], e: 'Pronumele stă înaintea verbului.' },
  { ro: 'Ziua mea e pe trei mai.', w: ['Mon anniversaire', 'est', 'le trois mai'], ok: ['le trois mai est mon anniversaire'], x: ['sur'], e: 'Dată: *le* + număr.' },
]);
mountWrite($('#scrieQ'), [
  ['Scrie urarea de Crăciun (două cuvinte).', ['Joyeux Noël'], 'Noël e masculin.'],
  ['Completează: *… année !*', ['Bonne', 'Bonne année'], 'Feminin.'],
  ['Completează: *Joyeux … !* (zi de naștere)', ['anniversaire', 'Joyeux anniversaire'], 'Doi *n*.'],
]);
quest();
