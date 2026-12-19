import { lesson } from './kit.js';
import { mountCronologie, mountOrdine } from './recap.js';
const quest = lesson('lumea-1914', 10, ['aliantele', 'primul-razboi', 'romania-razboi', 'tratatele']);

// [an, eveniment]
const E = [
  [1882, 'Tripla Alianță: Germania, Austro-Ungaria, Italia.'],
  [1894, 'Alianța dintre Franța și Rusia.'],
  [1907, 'Tripla Înțelegere (Antanta): Franța, Rusia, Marea Britanie.'],
  [1913, 'Pacea de la București încheie al doilea război balcanic.'],
  [1914, '28 iunie: atentatul de la Sarajevo. 28 iulie: începe războiul. România rămâne neutră.'],
  [1916, 'Verdun și Somme. România intră în război alături de Antanta.'],
  [1917, 'SUA intră în război; Rusia iese. Mărăști, Mărășești, Oituz.'],
  [1918, '11 noiembrie: armistițiul. Marea Unire: Basarabia, Bucovina, Transilvania.'],
  [1919, 'Conferința de pace de la Paris. Tratatul de la Versailles.'],
  [1920, 'Tratatul de la Trianon. Liga Națiunilor.'],
];
mountCronologie(E, 4);
mountOrdine([['Tripla Alianță', 1882], ['Atentatul de la Sarajevo', 1914], ['Bătălia de la Mărășești', 1917], ['Adunarea de la Alba Iulia', 1918], ['Tratatul de la Trianon', 1920]]);

quest();
