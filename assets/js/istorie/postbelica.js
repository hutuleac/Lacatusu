import { lesson } from './kit.js';
import { mountCronologie, mountOrdine } from './recap.js';
const quest = lesson('postbelica', 10, ['reconstructia', 'razboiul-rece', 'uniunea-europeana', 'lumea-azi']);

// [an, eveniment]
const E = [
  [1947, 'Planul Marshall e propus. Regele Mihai e silit să abdice.'],
  [1948, 'Declarația Universală a Drepturilor Omului.'],
  [1949, 'Se înființează NATO.'],
  [1957, 'Tratatul de la Roma. Sputnik, primul satelit.'],
  [1961, 'Se construiește Zidul Berlinului. Gagarin, primul om în spațiu.'],
  [1969, 'Primii oameni pe Lună.'],
  [1989, 'Cade Zidul Berlinului. Revoluția română. Se inventează Web-ul.'],
  [1991, 'Se destramă URSS.'],
  [2001, '11 septembrie: atentatele din SUA.'],
  [2007, 'România intră în Uniunea Europeană.'],
];
mountCronologie(E, 6);
mountOrdine([['Se înființează NATO', 1949], ['Zidul Berlinului e construit', 1961], ['Revoluția română', 1989], ['Se destramă URSS', 1991], ['România intră în UE', 2007]]);

quest();
