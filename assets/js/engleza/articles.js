import { $, $$, lesson, layers, lay, gone, box, tx, seg, val, say, mountSort, mountWrite } from './kit.js';
import { an, plural } from './gram.js';
const quest = lesson('articles');
const Y = '#ffd23f', B = '#5ad1ff', V = '#4ade80';
const dog = (x, y, c, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})" fill="${c}"><rect x="-34" y="-14" width="62" height="28" rx="13"/><rect x="18" y="-38" width="34" height="28" rx="11"/><path d="M22 -36l-8 18 12 2zM-32 -6l-20 -18 6 -4 20 14z"/><rect x="-30" y="8" width="9" height="26" rx="4"/><rect x="-14" y="8" width="9" height="26" rx="4"/><rect x="6" y="8" width="9" height="26" rx="4"/><rect x="18" y="8" width="9" height="26" rx="4"/></g>`;

layers('hero',
  lay(0, dog(200, 150, Y, 1.3), 2) + lay(0, box(200, 236, 250, 'I saw a dog.', Y, 40, 18), 1) +
  lay(1, box(200, 236, 250, 'The dog was black.', B, 40, 18), 2) +
  lay(2, dog(90, 120, V, .8) + dog(210, 170, B, .8) + dog(310, 110, Y, .8) + box(200, 250, 250, 'I like dogs.', V, 40, 18), 3) +
  lay(3, box(200, 110, 260, 'one? → a / an', Y, 42, 18) + box(200, 170, 260, 'we know which → the', B, 42, 18) + box(200, 230, 260, 'in general → —', V, 42, 18)),
  [['a dog: unul oarecare', Y], ['the dog: știm care', B], ['dogs: în general', V], ['Trei întrebări']],
  [['Prima dată', 'Nu știm încă ce câine e: I saw a dog.'], ['A doua oară', 'Acum știm despre care vorbim: The dog was black.'], ['În general', 'Toți câinii, nu unii anume: I like dogs. Fără articol.'], ['Rezumat', 'Unul oarecare: a / an. Știm care: the. În general: nimic.']]);

mountSort($('#sort'), {
  bins: [['c', 'Countable (se numără)'], ['u', 'Uncountable (nu se numără)']],
  items: [['apple', 'c', 'one apple, two apples'], ['chair', 'c', 'one chair, two chairs'], ['idea', 'c', 'one idea, two ideas'], ['teacher', 'c', 'one teacher, two teachers'], ['coin', 'c', 'one coin, two coins'],
    ['sugar', 'u', 'Un kilogram de zahăr, nu „două zahăre”.'], ['money', 'u', 'Numeri monedele (coins), nu money.'], ['homework', 'u', 'I have a lot of homework, fără -s.'], ['information', 'u', 'some information, fără -s.'], ['rice', 'u', 'Numeri boabele, nu orezul.']],
});
{
  const W = ['apple', 'dog', 'hour', 'umbrella', 'uniform', 'sugar', 'music'], U = ['sugar', 'music'], RO = { apple: 'măr', dog: 'câine', hour: 'oră', umbrella: 'umbrelă', uniform: 'uniformă', sugar: 'zahăr', music: 'muzică' };
  let w = 'apple';
  const draw = spoken => {
    const c = val('ctx'), u = U.includes(w), t = c === 1 ? 'the ' + w : c === 2 ? (u ? w : plural(w)) : u ? 'some ' + w : an(w);
    const why = c === 1 ? 'Știm despre care e vorba, deci *the*. Merge la singular și la plural, numărabil sau nu.' : c === 2 ? (u ? 'În general, nenumărabil: fără articol.' : 'În general: pluralul, fără articol.') : u ? 'Nu se numără, deci nu poate avea *a* sau *an*. Spui *some* (niște).' : an(w).startsWith('an') ? 'Unul oarecare, iar cuvântul începe cu un sunet de vocală: *an*.' : 'Unul oarecare, iar cuvântul începe cu un sunet de consoană: *a*.';
    $('#subst').innerHTML = W.map(x => `<button class="chip" lang="en" data-w="${x}" aria-pressed="${x === w}">${x}</button>`).join('');
    $$('#subst .chip').forEach(b => b.onclick = () => { w = b.dataset.w; draw(true); $(`#subst [data-w="${w}"]`).focus({ preventScroll: true }); });
    $('#artTxt').innerHTML = `<b lang="en" class="en">${t}</b> <span class="mute">(${RO[w]})</span><br>${why.replace(/\*([^*]+)\*/g, '<span lang="en" class="en">$1</span>')}`;
    if (spoken) say(t);
  };
  seg('ctx', () => draw(true)); draw();
}
mountSort($('#sort2'), {
  bins: [['a', 'a'], ['an', 'an']],
  items: ['hour', 'university', 'umbrella', 'uniform', 'egg', 'house', 'honest man', 'European country', 'old car', 'yellow car'].map(w => [w, an(w).split(' ')[0], { hour: 'h nu se aude.', 'honest man': 'h nu se aude.', house: 'h se aude.', university: 'Începe cu sunetul „iu”.', uniform: 'Începe cu sunetul „iu”.', 'European country': 'Începe cu sunetul „iu”.', umbrella: 'Începe cu un sunet de vocală.', egg: 'Începe cu o vocală.', 'old car': 'Contează cuvântul imediat următor: old.', 'yellow car': 'y sună ca o consoană aici.' }[w]]),
});
const none = ['-', '–', '—', 'nothing', 'nimic', 'no article'];
mountWrite($('#scrieQ'), [
  ['*My sister wants to be … engineer.*', ['an', 'My sister wants to be an engineer'], 'La meserii pui articol, iar *engineer* începe cu o vocală.'],
  ['*There is a cat in the garden. … cat is asleep.*', ['the', 'The cat is asleep'], 'O pomenești a doua oară: știm care.'],
  ['*I don\'t like … milk.* (în general)', none, 'În general, la nenumărabile, nu pui articol: scrii o liniuță.'],
  ['*Can you open … door, please?* (e una singură în cameră)', ['the', 'Can you open the door, please?'], 'E una singură, deci știm care.'],
]);
quest();
