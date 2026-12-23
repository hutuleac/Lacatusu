import { $, lesson, lay, layers, mountCards, mountEvidence, mountLab, mountOrder, mountWrite, tx } from './kit.js';
import { maj, nombre } from './gram.js';
const quest = lesson('youtubeurs');
const D = [['la vidéo', 84, '#4ade80'], ['Squeezie', 22, '#5ad1ff'], ['Michou', 17, '#ffd23f'], ['Cyprien', 9, '#c084fc']];
layers('hero', D.map(([n, v, c], i) => lay(i, tx(66, 88 + i * 54, n, c, 17) + `<rect x="126" y="${66 + i * 54}" width="${v * 2.2}" height="32" rx="6" fill="${c}"/>` + tx(126 + v * 2.2 + 34, 89 + i * 54, v + ' %', '#e8edf7', 18))).join(''),
  [['Format preferat: clipul', D[0][2]], ['Numiți ca sursă: Squeezie', D[1][2]], ['Michou', D[2][2]], ['Cyprien', D[3][2]]], [['84 %', 'Preferă videoclipurile ca să se informeze.'], ['22 %', 'Numesc Squeezie drept sursă de informație.'], ['17 %', 'Numesc Michou.'], ['9 %', 'Numesc Cyprien.']]);
mountCards($('#carti'), [
  ["s'informer", 'a se informa', "*je m'informe*"], ['un sondage', 'un sondaj', ''], ['une source', 'o sursă; un izvor', ''], ['en tête', 'pe primul loc, în frunte', ''], ['une chaîne', 'un canal; un lanț', ''], ["s'abonner à", 'a se abona la', ''], ['faux / fausse', 'fals / falsă', 'Feminin neregulat.'], ['partager', 'a distribui', ''], ["d'entre eux", 'dintre ei', ''], ['surtout', 'mai ales', ''],
]);
mountEvidence($('#text'), $('#dovezi'), [
  ['Combien d\'adolescents répondent aux questions ?', 0, '1003 adolescenți.'], ['Quel est leur format préféré ?', 2, 'Clipul, pentru 84%.'], ['Qui est le premier youtubeur cité ?', 4, 'Squeezie, cu 22%.'], ["Qu'est-ce que l'algorithme te montre ?", 7, 'Mai ales ce îți place deja.'], ['Quelle question parle d\'une deuxième source ?', 11, 'Mai spune și altcineva același lucru?'],
]);
mountLab($('#lab'), [['Cifra', D.map(d => `${d[1]} %`)]], i => ({ t: `${maj(nombre(D[i][1]))} pour cent ${i ? `citent ${D[i][0]}` : 'préfèrent la vidéo'}.`, ro: `${D[i][1]}% ${i ? 'îl numesc pe ' + D[i][0] : 'preferă videoclipul'}.`, e: `Din 1003 adolescenți, vreo ${Math.round(D[i][1] * 10.03)}.` }));
mountOrder($('#ordine'), [
  { ro: 'Mă informez pe internet.', w: ['Je', "m'informe", 'sur Internet'], x: ["s'informe"], e: '*je me* → *m\'* înaintea vocalei.' },
  { ro: 'De unde vine informația?', w: ["D'où", 'vient', "l'information"], x: ['Où'], e: '*d\'où* = de unde.' },
]);
mountWrite($('#scrieQ'), [
  ['Completează cu un cuvânt: *Cette information est ….* („falsă”)', ['fausse', 'Cette information est fausse'], 'Femininul lui *faux*.'],
  ['Scrie în litere: *22*', ['vingt-deux', 'vingt deux'], 'Cu cratimă.'],
]);
quest();
