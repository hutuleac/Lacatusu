import { $, lesson, layers, lay, box, tx, mountCards, mountSort, mountOrder, mountWrite } from './kit.js';
const quest = lesson('school-subjects');
const Y = '#ffd23f', B = '#5ad1ff', R = '#ff6b5e', V = '#4ade80';
const row = (i, h, t, c) => tx(92, 92 + i * 52, h, '#a9b4c9', 17) + box(248, 86 + i * 52, 210, t, c, 40, 18);

layers('hero',
  lay(0, row(0, '8.00', 'Maths', Y)) + lay(1, row(1, '9.00', 'PE', R)) + lay(2, row(2, '10.00', 'ICT', B)) + lay(3, row(3, '11.00', 'Romanian', V)),
  [['Maths: /mæθs/', Y], ['PE: pi-i', R], ['ICT: ai-si-ti', B], ['Limbile, cu majusculă', V]],
  [['Maths', 'Matematica. La sfârșit, limba stă între dinți: th, apoi s.'], ['PE', 'Physical Education, ora de sport. Citești literele pe rând.'], ['ICT', 'Information and Communication Technology, adică informatică și TIC.'], ['Limbile', 'Romanian, English, French: în engleză, limbile se scriu mereu cu majusculă.']]);

mountCards($('#carti'), [
  ['Maths', 'matematică', '/mæθs/. În America: *math*.'], ['Science', 'științe', '/ˈsaɪəns/. Cuprinde *Physics*, *Chemistry* și *Biology*.'], ['Physics', 'fizică', '/ˈfɪzɪks/. *Physics is…*, la singular.'], ['Chemistry', 'chimie', '/ˈkemɪstri/: *ch* se citește „k”.'], ['Biology', 'biologie', 'Accentul cade pe a doua silabă: bai-O-lo-gi.'],
  ['History', 'istorie', '/ˈhɪstəri/'], ['Geography', 'geografie', 'Accentul cade pe *o*.'], ['English', 'limba engleză', 'Mereu cu majusculă.'], ['Romanian', 'limba română', 'Mereu cu majusculă.'], ['Art', 'educație plastică', ''], ['Music', 'muzică', '/ˈmjuːzɪk/'], ['Drama', 'teatru', ''],
  ['PE', 'educație fizică', '*Physical Education*'], ['ICT', 'informatică și TIC', '*Information and Communication Technology*'], ['Design and Technology', 'educație tehnologică', 'Lucrezi cu materiale și unelte.'],
]);
mountSort($('#sort'), {
  bins: [['s', 'Sciences'], ['l', 'Languages'], ['a', 'Arts']],
  items: [['Physics', 's', 'Fizica e o știință.'], ['Chemistry', 's', 'Chimia e o știință.'], ['Biology', 's', 'Biologia e o știință.'], ['French', 'l', 'Franceza e o limbă.'], ['Romanian', 'l', 'Româna e o limbă.'], ['Spanish', 'l', 'Spaniola e o limbă.'], ['Drama', 'a', 'Teatrul e o artă.'], ['Music', 'a', 'Muzica e o artă.'], ['Art', 'a', 'Desen și pictură.']],
});
mountOrder($('#ordine'), [
  { ro: 'Sunt bun la matematică.', w: ["I'm", 'good', 'at', 'Maths'], x: ['in'], e: '*good at*, nu *good in*.' },
  { ro: 'O interesează istoria.', w: ["She's", 'interested', 'in', 'History'], ok: ['She is interested in History'], x: ['for'], e: '*interested in* + ce te interesează.' },
  { ro: 'Materia mea preferată e biologia.', w: ['My', 'favourite', 'subject', 'is', 'Biology'], ok: ['Biology is my favourite subject'], x: ['most'], e: '*favourite* nu are nevoie de *most*.' },
  { ro: 'Învăț engleza de patru ani.', w: ['I', 'have studied', 'English', 'for', 'four years'], ok: ['for four years I have studied English'], x: ['since'], e: 'Patru ani e o durată, deci *for*.' },
]);
mountWrite($('#scrieQ'), [
  ['Cum se numește în engleză ora de sport? (două litere)', ['PE', 'P.E.', 'P E'], 'Vine de la *Physical Education*.'],
  ['Scrie în engleză: „chimie”.', ['Chemistry'], 'Începe cu *Ch*, citit „k”.'],
  ['Completează: *He is bad … drawing.*', ['at', 'He is bad at drawing'], 'La fel ca *good at*.'],
  ['Scrie în engleză: „Mă interesează muzica.”', ['I am interested in music.', 'I am into music.'], 'Folosește *interested in*.'],
]);
quest();
