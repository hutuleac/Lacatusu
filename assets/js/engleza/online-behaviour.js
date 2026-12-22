import { $, lesson, layers, lay, gone, ln, tx, mountCards, mountEvidence, mountSort } from './kit.js';
const quest = lesson('online-behaviour');
const Y = '#ffd23f', B = '#5ad1ff', R = '#ff6b5e', O = [200, 172];
const at = (r, a) => [O[0] + r * 1.25 * Math.cos(a), O[1] + r * Math.sin(a)], dot = ([x, y], r, c) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
const F = [...Array(5)].map((_, i) => at(58, i * 2 * Math.PI / 5 - Math.PI / 2)), G = [...Array(15)].map((_, i) => at(106, (i - 1) * 2 * Math.PI / 15 - Math.PI / 2));

layers('hero',
  lay(2, G.map((p, i) => ln(F[Math.floor(i / 3)], p, '#46557f', 2)).join('') + G.map(p => dot(p, 9, R)).join('')) +
  lay(1, F.map(p => dot(p, 13, B)).join('')) + `<g class="k1 o3" opacity="0">${F.map(p => ln(O, p, '#46557f', 3)).join('')}</g>` +
  gone(3, dot(O, 22, Y)) + lay(3, `<circle cx="200" cy="172" r="21" fill="#0b1020" stroke="${Y}" stroke-width="3" stroke-dasharray="5 6"/>` + ln([192, 164], [208, 180], Y, 4) + ln([208, 164], [192, 180], Y, 4)),
  [['Postezi', Y], ['5 prieteni o văd', B], ['Fiecare o arată la încă 3', R], ['Ștergi. Copiile rămân.']],
  [['Post', 'Ai scris ceva în zece secunde și ai apăsat Post.'], ['Friends', 'Cinci prieteni văd postarea. Unul face o captură: a screenshot.'], ['Share', 'Dacă fiecare o arată la încă trei, o știu deja 20 de oameni: 5 + 15.'], ['Delete', 'Ștergi postarea ta. Copiile de la ceilalți nu dispar.']]);

mountCards($('#carti'), [
  ['to post', 'a publica online', '*He posted a joke.*'], ['rude', 'nepoliticos, jignitor', 'Opusul e *polite*.'], ['a joke', 'o glumă', '/dʒəʊk/'], ['to delete', 'a șterge', '*Delete the message.*'], ['to apologise', 'a-și cere scuze', '*He apologised to the captain.*'],
  ['a stranger', 'un necunoscut', 'Nu înseamnă „străin din altă țară”: acela e *a foreigner*.'], ['public', 'vizibil pentru oricine', 'Opusul e *private*.'], ['a password', 'o parolă', '*Keep your password secret.*'], ['a rumour', 'un zvon', '/ˈruːmə/'], ['to share', 'a distribui, a împărți', '*Think before you share.*'],
]);
mountEvidence($('#text'), $('#dovezi'), [
  ['How did Dan feel when he wrote the joke?', 0, '*Very angry*: scria la nervi.'],
  ['Why was it too late to delete the post?', 4, 'Doi oameni aveau deja o captură de ecran.'],
  ['What did Dan do in front of the team?', 5, '*Apologised*: și-a cerut scuze.'],
  ['Who could read Eva\'s post?', 8, '*Any stranger*, pentru că profilul era public.'],
  ['What did Eva\'s aunt tell her to do?', 9, '*To delete it*: s-o șteargă.'],
  ['What question should you ask yourself?', 11, 'Cum m-aș simți dacă ar vedea-o familia sau profesorii?'],
]);
mountSort($('#sort'), {
  bins: [['a', 'Corect (A)'], ['b', 'Greșit (B)']],
  items: [['Dan deleted his post on the same evening.', 'a', 'A șters-o după zece minute.'], ['Only Dan\'s friends saw the joke.', 'b', 'Only schimbă sensul: a văzut-o jumătate de școală.'], ['Dan said sorry to the captain in private.', 'b', 'Și-a cerut scuze în fața echipei.'], ['Eva\'s profile was public.', 'a', 'Textul o spune direct.'], ['Eva\'s post said that her family was away.', 'a', 'nobody at home = nu e nimeni acasă.'], ['You can always control who sees your post.', 'b', 'Textul spune contrariul: nobody can fully control a post.']],
});
mountSort($('#sort2'), {
  bins: [['d', 'Do'], ['n', "Don't"]],
  items: [['Think before you post.', 'd', 'Prima regulă.'], ['Tell an adult if someone bullies you.', 'd', 'Nu trebuie să rezolvi singur.'], ['Keep your password secret.', 'd', 'Nici prietenii nu au nevoie de ea.'], ['Ask before you post a photo of a friend.', 'd', 'Ceri voie.'], ['Post your home address.', 'n', 'O poate citi oricine.'], ['Write a comment when you are angry.', 'n', 'Așteaptă să te calmezi.'], ['Forward a rumour about a classmate.', 'n', 'Un zvon dat mai departe rănește.'], ['Write everything in CAPITALS.', 'n', 'Pare că țipi.']],
});
quest();
