import { $, lesson, layers, lay, box, tx, ln, say, mountCards, mountEvidence, mountSort, mountSeq } from './kit.js';
import { dayTime } from './gram.js';
const quest = lesson('communication-history');
const C = ['#ff6b5e', '#ffd23f', '#c084fc', '#5ad1ff', '#4ade80'];
const M = [['36,000 years ago', 'a painted sign'], ['about 3300 BC', 'signs on clay'], ['about 1450', 'a printing press'], ['1876', 'a telephone'], ['1992', 'a text message']];

layers('hero', ln([26, 74], [26, 274], '#2a3557', 5) + M.map(([a, t], i) => lay(i, `<circle cx="26" cy="${74 + i * 50}" r="9" fill="${C[i]}"/>` + tx(120, 80 + i * 50, a, '#e8edf7', 16) + box(300, 74 + i * 50, 164, t, C[i], 38, 16))).join(''),
  [['Fără cuvinte', C[0]], ['Primul scris', C[1]], ['Tiparul din Europa', C[2]], ['Vocea la distanță', C[3]], ['Primul SMS', C[4]]],
  [['Pictura', 'Cel mai vechi semn pictat din peștera Altamira are cam 36 000 de ani.'], ['Scrisul', 'În Mesopotamia, oamenii apăsau semne în lut moale.'], ['Tiparul', 'Gutenberg tipărea cu litere din metal, la Mainz, în Germania.'], ['Telefonul', 'Bell și-a chemat asistentul din altă cameră.'], ['SMS-ul', 'Primul mesaj: Merry Christmas, pe 3 decembrie 1992.']]);

mountCards($('#carti'), [
  ['a cave', 'o peșteră', '*a cave painting*'], ['clay', 'lut', 'Nenumărabil: *some clay*.'], ['papyrus', 'papirus', 'Din el vine cuvântul *paper*.'], ['a scribe', 'un scrib', 'Scria documente, de mână.'], ['to print', 'a tipări', '*a printed book*'], ['a printing press', 'o presă de tipar', 'O mașină care tipărește.'],
  ['by hand', 'de mână', '*copied by hand*'], ['an engineer', 'un inginer', '/ˌendʒɪˈnɪə/'], ['to invent', 'a inventa', '*an invention* = o invenție'], ['a century', 'un secol', '*the 20th century*'],
]);
mountEvidence($('#text'), $('#dovezi'), [
  ['How old is the oldest sign in the cave?', 1, '*About 36,000 years old.* În engleză, miile se despart prin virgulă.'],
  ['What material did people write on in Egypt?', 4, '*Papyrus*, făcut dintr-o plantă.'],
  ['Why were scribes important?', 5, 'Puțini oameni știau să scrie și să citească.'],
  ['When was the oldest dated book printed?', 7, '*On 11 May 868*: *on* + zi.'],
  ['Who did Bell call in 1876?', 10, '*His assistant*, aflat în altă cameră.'],
  ['What did the first text message say?', 11, '*Merry Christmas*: „Crăciun fericit”.'],
]);
mountSort($('#sort'), {
  bins: [['1', 'Paragraful 1'], ['2', 'Paragraful 2'], ['3', 'Paragraful 3'], ['4', 'Paragraful 4']],
  items: [['Pictures before words', '1', 'Picturi, dar niciun cuvânt scris.'], ['The first writing', '2', 'Lutul și papirusul.'], ['How books were made', '3', 'Hârtia, copiatul de mână și tiparul.'], ['Messages get faster', '4', 'De la telefon la mesajul care ajunge în câteva secunde.']],
});
{
  const A0 = -3300, NOW = new Date().getFullYear();
  const E = [[-3300, 'the first writing', 'primul scris, în Mesopotamia', 'about 3300 BC'], [868, 'a printed book with a date', 'cartea tipărită cu dată exactă, în China', '868'], [1450, 'Gutenberg’s printing press', 'tiparul lui Gutenberg', 'about 1450'], [1876, 'the telephone', 'telefonul lui Bell', '1876'], [1971, 'the first network email', 'primul email trimis printr-o rețea', '1971'], [1992, 'the first text message', 'primul SMS', '1992']];
  const O = [200, 134], P = (m, r) => { const a = m / 720 * Math.PI - Math.PI / 2; return [O[0] + r * Math.cos(a), O[1] + r * Math.sin(a)]; };
  const min = a => { const [h, m] = dayTime(a, A0, NOW).split(':'); return h * 60 + +m; };
  const draw = spoken => {
    const k = +$('#ev').value, [a, t, ro, an] = E[k], h = dayTime(a, A0, NOW), [x, y] = P(min(a), 100), left = 1440 - min(a);
    $('#zi').innerHTML = `<circle cx="200" cy="134" r="100" fill="#0e1530" stroke="#2a3557" stroke-width="5"/>` + [0, 6, 12, 18].map(q => { const [u, v] = P(q * 60, 78); return tx(u, v + 5, q, '#a9b4c9', 15); }).join('') +
      (min(a) > 0 ? `<path d="M200 34A100 100 0 ${min(a) > 720 ? 1 : 0} 1 ${x} ${y}" fill="none" stroke="#5ad1ff" stroke-width="7"/>` : '') + E.map(([b], i) => { const [u, v] = P(min(b), 100); return i === k ? '' : `<circle cx="${u}" cy="${v}" r="5" fill="#a9b4c9"/>`; }).join('') +
      `<circle cx="${x}" cy="${y}" r="10" fill="#ffd23f"/>` + tx(200, 146, h, '#ffd23f', 34);
    $('#ziTxt').innerHTML = `<b lang="en" class="en">${an}: ${t}</b><br>${ro}<br><span class="mute">${k ? `Pe ceasul nostru e ora ${h}. Până la miezul nopții ${left >= 120 ? `mai sunt cam ${Math.round(left / 60)} ore` : `mai sunt cam ${left} ${left % 100 > 19 || left % 100 === 0 ? 'de ' : ''}minute`}.` : 'Aici pornește ceasul: ora 00:00.'}</span>`;
    $('#ev').setAttribute('aria-valuetext', ro); if (spoken) say(t);
  };
  $('#ev').oninput = () => draw(); $('#ev').onchange = () => draw(true); draw();
}
mountSeq($('#ordine'), ['People paint animals in the Altamira cave.', 'People in Mesopotamia press signs into clay.', 'A book is printed in China in 868.', 'Gutenberg starts printing in Germany.', 'Bell makes a telephone call.', 'An engineer sends the first text message.'], 'Caută ceva mai vechi.', 'De la peșteră la SMS, totul e în ordine.');
quest();
