import { lesson } from './kit.js';
import { mountCronologie, mountOrdine } from './recap.js';
const quest = lesson('interbelica', 10, ['viata-cotidiana', 'marea-criza', 'democratie-totalitarism', 'comunism-nazism']);

// [an, eveniment]
const E = [
  [1917, 'Bolșevicii lui Lenin preiau puterea în Rusia.'],
  [1921, 'Reforma agrară în România.'],
  [1922, 'Mussolini ajunge la putere în Italia. Se formează URSS.'],
  [1923, 'Constituția democratică a României.'],
  [1927, 'Primul film lung cu dialog sincronizat.'],
  [1928, 'Începe radioul public în România. Penicilina e descoperită.'],
  [1929, '24 octombrie: prăbușirea bursei de pe Wall Street. Începe Marea Criză.'],
  [1933, 'Hitler e numit cancelar. Roosevelt lansează New Deal-ul.'],
  [1935, 'Legile de la Nürnberg.'],
  [1938, 'Dictatura regală a lui Carol al II-lea. Noaptea de cristal.'],
];
mountCronologie(E, 6);
mountOrdine([['Revoluția bolșevică', 1917], ['Constituția României', 1923], ['Joia Neagră', 1929], ['Hitler devine cancelar', 1933], ['Dictatura regală', 1938]]);

quest();
