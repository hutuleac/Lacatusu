import { $, lesson, heroRows, mountLab, mountOrder, mountSort, mountWrite } from './kit.js';
import { de, elide, maj, present, PRON } from './gram.js';
const quest = lesson('parler-experiences');
heroRows([
  ['Je vais lire.', 'peste puțin', '#ffd23f', 'O să citesc', 'Imediat', 'aller + infinitiv'], ['Je suis en train de…', 'chiar acum', '#4ade80', 'Tocmai citesc', 'Acum', 'être en train de + infinitiv'], ['Je lis depuis…', 'de ceva vreme', '#5ad1ff', 'Citesc de o oră', 'De o vreme', 'Je lis depuis une heure.'],
]);
const A = [['manger', 'a mânca'], ['observer les oiseaux', 'a observa păsările'], ['nourrir les loutres', 'a hrăni vidrele'], ['écouter le guide', 'a asculta ghidul']];
mountLab($('#lab'), [['Persoana', ['je', 'tu', 'il / elle', 'nous', 'vous', 'ils / elles']], ['Acțiunea', A.map(a => a[0])], ['Când', ['chiar acum', 'peste puțin']]], (i, j, k) => ({ t: k ? `${maj(PRON[i])} ${present('aller', i)} ${A[j][0]}.` : `${maj(PRON[i])} ${present('être', i)} en train ${de(A[j][0])}.`, e: k ? '*aller* + infinitiv' : elide(A[j][0]) ? 'Vocală: *en train d\'*.' : '*être en train de* + infinitiv' }));
mountSort($('#sort'), {
  bins: [['a', 'chiar acum'], ['o', 'de obicei'], ['v', 'în curând']],
  items: [['Chut ! Le bébé est en train de dormir.', 'a', 'în clipa asta'], ['Regarde, il est en train de grimper !', 'a', 'în clipa asta'], ['Je suis en train de téléphoner.', 'a', 'în clipa asta'], ['Je nourris le chat tous les matins.', 'o', 'tous les matins'], ['En général, les hiboux chassent la nuit.', 'o', 'en général'], ['Il va pleuvoir.', 'v', 'aller + infinitiv'], ['Nous allons partir.', 'v', 'aller + infinitiv']],
});
mountOrder($('#ordine'), [
  { ro: 'Ei tocmai mănâncă.', w: ['Ils', 'sont', 'en train', 'de manger'], x: ['à manger'], e: '*en train de*' },
  { ro: 'Lucrez aici de trei ani.', w: ['Je', 'travaille', 'ici', 'depuis', 'trois ans'], ok: ['depuis trois ans je travaille ici'], x: ['pour'], e: '*depuis* + prezent' },
]);
mountWrite($('#scrieQ'), [
  ['Completează cu un cuvânt: *Je suis en … de lire.*', ['train', 'Je suis en train de lire'], 'Fără nicio gară.'],
  ['Completează cu un cuvânt: *Elle habite ici … 2020.* („din 2020 încoace”)', ['depuis', 'Elle habite ici depuis 2020'], '„Din 2020 încoace”.'],
  ['*Nous … (être) en train de jouer.*', ['sommes', 'Nous sommes en train de jouer'], '*nous sommes*'],
]);
quest();
