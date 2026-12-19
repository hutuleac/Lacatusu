import { lesson } from './kit.js';
import { mountCronologie, mountOrdine } from './recap.js';
const quest = lesson('lumea-in-razboi', 10, ['agresiunea', 'al-doilea-razboi', 'romania-al-doilea', 'holocaustul']);

// [an, eveniment]
const E = [
  [1931, 'Japonia ocupă Manciuria.'],
  [1936, 'Germania remilitarizează Renania. Începe războiul civil din Spania.'],
  [1938, 'Anschluss-ul și Acordul de la München.'],
  [1939, '23 august: Pactul Ribbentrop-Molotov. 1 septembrie: Germania atacă Polonia.'],
  [1940, 'Cade Franța. România pierde Basarabia, nordul Bucovinei, nordul Transilvaniei și Cadrilaterul.'],
  [1941, 'Germania și România atacă URSS. Pogromul de la Iași. Pearl Harbor.'],
  [1943, 'Capitularea germană de la Stalingrad.'],
  [1944, '6 iunie: debarcarea din Normandia. 23 august: România trece de partea Aliaților.'],
  [1945, '27 ianuarie: eliberarea lagărului Auschwitz. 8 mai: capitularea Germaniei. Hiroshima, Nagasaki. ONU.'],
  [1947, '10 februarie: tratatele de pace de la Paris.'],
];
mountCronologie(E, 3);
mountOrdine([['Acordul de la München', 1938], ['Dictatul de la Viena', 1940], ['Bătălia de la Stalingrad se încheie', 1943], ['Debarcarea din Normandia', 1944], ['Tratatul de pace de la Paris', 1947]]);

quest();
