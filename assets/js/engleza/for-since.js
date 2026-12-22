import { $, lesson, layers, lay, ln, tx, box, seg, val, say, mountSort, mountOrder, mountWrite } from './kit.js';
import { span } from './gram.js';
const quest = lesson('for-since');
const Y = '#ffd23f', B = '#5ad1ff', R = '#ff6b5e', G = '#a9b4c9';

layers('hero',
  ln([40, 170], [360, 170], '#2a3557', 6) + tx(330, 205, 'NOW', '#e8edf7', 16) + ln([330, 156], [330, 184], '#e8edf7', 4) +
  lay(0, ln([90, 150], [90, 190], Y, 5) + tx(90, 215, 'January', Y, 17)) +
  lay(1, ln([90, 170], [330, 170], B, 8)) +
  lay(2, box(90, 116, 128, 'since January', Y)) +
  lay(3, box(222, 116, 128, 'for six months', B)) + lay(3, tx(200, 262, 'I have lived here…', '#e8edf7', 20)),
  [['Începutul', Y], ['Continuă până acum', B], ['since: de când', Y], ['for: cât timp', B]],
  [['Începutul', 'Te-ai mutat în ianuarie. E un moment din trecut.'], ['Până acum', 'Locuiești tot acolo. Acțiunea ține din ianuarie până acum.'], ['since', 'since arată momentul de început: since January.'], ['for', 'for arată durata: for six months. Ambele stau lângă have lived.']]);

{
  const L = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'], F = ['January', 'February', 'March', 'April', 'May'], X = i => 40 + i * 62;
  const draw = () => {
    const k = val('luna'), n = 5 - k, m = (X(k) + X(5)) / 2;
    $('#axa').innerHTML = ln([X(0), 110], [X(5), 110], '#2a3557', 6) + ln([X(k), 110], [X(5), 110], B, 8) +
      L.map((l, i) => ln([X(i), 100], [X(i), 120], i === k ? Y : G, i === k ? 5 : 2) + tx(X(i), 146, l, i === k ? Y : G, 15)).join('') +
      tx(X(5), 170, 'NOW', '#e8edf7', 14) + tx(Math.max(X(k), 62), 40, 'since ' + F[k], Y, 17) + ln([X(k), 50], [X(k), 92], Y, 2) + tx(Math.min(m, 320), 84, span(n), B, 16);
    const a = `Ana has played the guitar since ${F[k]}.`, b = `Ana has played the guitar ${span(n)}.`;
    $('#axaTxt').innerHTML = `<span lang="en" class="en">${a}</span><br><span lang="en" class="en">${b}</span><br><span class="mute">Aceeași idee, spusă în două feluri.</span>`;
  };
  seg('luna', draw); draw();
}

mountSort($('#sort'), {
  bins: [['f', 'for + durată'], ['s', 'since + început']],
  items: [['two years', 'f', 'Doi ani: cât a durat.'], ['Monday', 's', 'Luni: ziua în care a început.'], ['a long time', 'f', 'Mult timp e o durată.'], ['2023', 's', 'Un an anume e un început.'], ['I was ten', 's', 'De când aveam zece ani: un moment.'],
    ['three hours', 'f', 'Trei ore: cât a durat.'], ['last summer', 's', 'Vara trecută e un moment.'], ['five minutes', 'f', 'Cinci minute: cât a durat.'], ['my birthday', 's', 'Ziua mea e un moment.'], ['ages', 'f', 'for ages = de foarte mult timp.']],
});
mountOrder($('#ordine'), [
  { ro: 'Locuiesc aici de ianuarie.', w: ['I', 'have', 'lived', 'here', 'since January'], ok: ['since January I have lived here'], x: ['for'], e: '*have* + participiu, apoi *since* + început.' },
  { ro: 'El n-a mâncat de două zile.', w: ['He', "hasn't", 'eaten', 'for', 'two days'], ok: ["for two days he hasn't eaten"], x: ["haven't"], e: 'La *he* folosești *hasn\'t*, iar două zile e o durată.' },
  { ro: 'De cât timp îl cunoști?', w: ['How long', 'have', 'you', 'known', 'him'], x: ['do'], e: 'În întrebare, *have* stă înaintea lui *you*.' },
  { ro: 'Suntem prieteni de când aveam șase ani.', w: ['We', 'have', 'been', 'friends', 'since', 'we were six'], ok: ['since we were six we have been friends'], x: ['for'], e: '*since* + momentul de început, spus printr-o propoziție.' },
]);
mountWrite($('#scrie'), [
  ['Completează cu *for* sau *since*: *I have had this phone … two years.*', ['for', 'I have had this phone for two years'], 'Doi ani e o durată.'],
  ['Pune verbul *know* la forma potrivită: *I … her since 2020.*', ['have known', 'I have known her since 2020'], 'Forma e *have* + participiul lui *know*.'],
  ['Scrie în engleză: „Ea studiază engleza de cinci ani.” (*study*)', ['She has studied English for five years.', "She's studied English for five years.", 'She has studied English for 5 years.', "She's studied English for 5 years.", 'She has been studying English for five years.', "She's been studying English for five years.", 'She has been studying English for 5 years.', "She's been studying English for 5 years."], '*She has* + participiu + *for* + durată.'],
]);
quest();
