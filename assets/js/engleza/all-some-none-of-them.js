import { $, $$, lesson, layers, lay, box, say, mountSort, mountOrder, mountWrite } from './kit.js';
import { quant } from './gram.js';
const quest = lesson('all-some-none-of-them');
const Y = '#ffd23f', B = '#5ad1ff', V = '#4ade80', R = '#ff6b5e';
const rand = (y, n, c) => [0, 1, 2, 3, 4].map(i => `<circle cx="${40 + i * 34}" cy="${y}" r="13" ${i < n ? `fill="${c}"` : 'fill="none" stroke="#46557f" stroke-width="3"'}/>`).join('');
const rd = (i, n, t, c) => lay(i, rand(86 + i * 54, n, c) + box(296, 86 + i * 54, 170, t, c, 40, 18));

layers('hero', rd(0, 5, 'all of them', V) + rd(1, 2, 'some of them', Y) + rd(2, 0, 'none of them', R) + lay(3, box(200, 256, 300, 'not … any of them', B, 40, 18)),
  [['Toate: 5 din 5', V], ['Unele: 2 din 5', Y], ['Niciunul: 0 din 5', R], ['Cu not: any', B]],
  [['all', 'All of them are full: toate sunt pline.'], ['some', 'Some of them are full: unele sunt pline.'], ['none', 'None of them: niciunul. Verbul rămâne afirmativ.'], ['not … any', 'I didn\'t fill any of them = I filled none of them.']]);
{
  const on = [true, true, false, false, false, false], N = on.length, root = $('#sepci');
  const cap = c => `<svg viewBox="0 0 64 44" width="56" height="38" aria-hidden="true"><path d="M8 32a22 22 0 0 1 44 0z" fill="${c}"/><rect x="6" y="31" width="54" height="7" rx="3.5" fill="${c}"/></svg>`;
  root.innerHTML = on.map((_, i) => `<button class="chip" data-i="${i}"></button>`).join('');
  const draw = spoken => {
    const k = on.filter(Boolean).length, q = quant(k, N), t = `There are six caps. ${q[0].toUpperCase() + q.slice(1)} are red.`;
    $$('button', root).forEach((b, i) => { b.innerHTML = cap(on[i] ? R : '#a9b4c9'); b.setAttribute('aria-pressed', on[i]); b.setAttribute('aria-label', `Șapca ${i + 1}, ${on[i] ? 'roșie' : 'gri'}`); });
    $('#sepciTxt').innerHTML = `<b lang="en" class="en">${t}</b><br>${k} din ${N} ${k === 1 ? 'e roșie' : 'sunt roșii'}: ${k === 0 ? 'niciuna' : k === N ? 'toate' : 'o parte'}.${k === 1 ? ' Pentru una singură, mai exact e <span lang="en" class="en">One of them is red.</span>' : k === 0 ? ' Se acceptă și <span lang="en" class="en">None of them is red.</span>' : ''}`;
    if (spoken) say(t);
  };
  $$('button', root).forEach((b, i) => b.onclick = () => { on[i] = !on[i]; draw(true); }); draw();
}
mountSort($('#sort'), {
  bins: [['a', 'all of them'], ['s', 'some of them'], ['n', 'none of them']],
  items: [['There are 24 pupils. 24 passed the test.', 'a', '24 din 24: toți.'], ['I bought five apples and ate five.', 'a', '5 din 5: toate.'], ['We saw four films. We enjoyed every one.', 'a', 'every one = fiecare, deci toate.'], ['She has ten cousins. Three live in Spain.', 's', '3 din 10: unii.'], ['He took 50 photos and deleted 20.', 's', '20 din 50: unele.'], ['I tried on six jackets. Not one was my size.', 'n', 'not one = niciuna.'], ['There were eight questions. I answered zero.', 'n', '0 din 8: niciuna.']],
});
mountOrder($('#ordine'), [
  { ro: 'Unii dintre ei locuiesc în Cluj.', w: ['Some', 'of', 'them', 'live', 'in Cluj'], x: ['they'], e: 'După *of* vine *them*.' },
  { ro: 'Niciunul dintre ei nu a venit.', w: ['None', 'of', 'them', 'came'], x: ["didn't"], e: '*None* e deja negativ, deci verbul rămâne afirmativ.' },
  { ro: 'N-am citit niciuna dintre ele. (cu *not*)', w: ['I', "haven't", 'read', 'any', 'of them'], x: ['none'], e: 'Verbul e negativ, deci *any*.' },
  { ro: 'Toți prietenii mei au telefon.', w: ['All', 'of', 'my friends', 'have', 'phones'], ok: ['All my friends have phones'], x: ['them'], e: '*all of* + *my friends*. Merge și fără *of*.' },
]);
mountWrite($('#scrie'), [
  ['Completează cu un cuvânt: *I sent ten messages, but he didn\'t answer … of them.*', ['any', "I sent ten messages, but he didn't answer any of them"], 'Verbul e deja negativ: *didn\'t*.'],
  ['Completează cu un cuvânt: *The cakes were delicious. We ate … of them, and now the plate is empty.*', ['all', 'We ate all of them'], 'Farfuria e goală.'],
  ['Completează cu un cuvânt: *I have three brothers, but … of them can cook. I do all the cooking!*', ['none', 'none of them can cook', 'I have three brothers, but none of them can cook'], 'Gătești doar tu, deci niciunul.'],
]);
quest();
