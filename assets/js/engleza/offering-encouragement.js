import { $, lesson, layers, lay, box, mountCards, mountSort, mountDialog, mountOrder, mountWrite } from './kit.js';
const quest = lesson('offering-encouragement');
const Y = '#ffd23f', B = '#5ad1ff', V = '#4ade80', P = '#c084fc', H = [232, 184, 136, 88], T = ['It’s a great idea!', 'You can do it!', 'I’ll help you.', 'Go for it!'], C = [Y, B, P, V];
const om = (x, y) => `<circle cx="${x}" cy="${y - 34}" r="11" fill="#e8c7a8"/><path d="M${x - 15} ${y}a15 24 0 0 1 30 0z" fill="#e8edf7"/>`;
const tr = i => [54 + i * 34, H[i] + 21];

layers('hero', T.map((t, i) => lay(i, `<rect x="${20 + i * 34}" y="${H[i] + 21}" width="${360 - i * 34}" height="44" rx="10" fill="${C[i]}"/><text x="${(20 + i * 34 + 380) / 2 + 20}" y="${H[i] + 49}" text-anchor="middle" font-size="18" font-weight="800" fill="#0b1020">${t}</text>`)).join('') +
  T.map((_, i) => lay(i, om(...tr(i)), i < 3 ? i + 1 : 0)).join(''),
  [['Ideea e bună', Y], ['Îi dai curaj', B], ['Te oferi să ajuți', P], ['Acum încearcă!', V]],
  [['Ideea', 'It\'s a great idea! Întâi îi spui că merită.'], ['Curajul', 'You can do it! Îi arăți că ai încredere în el.'], ['Ajutorul', 'I\'ll help you. Nu mai e singur.'], ['Pornirea', 'Go for it! Dă-i drumul!']]);

mountCards($('#carti'), [
  ['Go for it!', 'Dă-i drumul, încearcă!', 'Prietenos, între colegi.'], ["Don't give up!", 'Nu renunța!', '*give up* = a renunța'], ["It's worth a try.", 'Merită încercat.', '*worth* = care merită'], ["I'm sure you'll do well.", 'Sunt sigur că te vei descurca.', 'Se potrivește și cu un adult.'], ['Never mind.', 'Nu-i nimic.', 'Când ceva n-a ieșit bine.'], ['Good luck!', 'Succes!', '*luck* = noroc. *Success!* nu se spune ca urare.'], ['Well done!', 'Bravo!', 'După ce a reușit.'],
], 7);
mountSort($('#sort'), {
  bins: [['i', 'Dă curaj'], ['d', 'Taie curajul']],
  items: [["I'm sure you can do it.", 'i', '„Sunt sigur că poți.”'], ["It's worth a try.", 'i', '„Merită încercat.”'], ["I'll help you if you want.", 'i', '„Te ajut, dacă vrei.”'], ['You should definitely do it.', 'i', '„Chiar ar trebui s-o faci.”'], ["Don't give up!", 'i', '„Nu renunța!” E o formă negativă, dar dă curaj.'], ["Don't bother.", 'd', '„Nu te obosi.”'], ["You'll never manage it.", 'd', '„N-o să reușești niciodată.”'], ["Forget it. It's too hard.", 'd', '„Las-o baltă.”']],
});
mountDialog($('#chat'), [
  { who: 'Mia', says: 'I’d like to play the guitar at the school show, but I’m nervous.', opts: [["That's a great idea! You play really well.", true, 'Întâi spui că ideea e bună.'], ["Don't bother. It's a boring show.", false, '*Don\'t bother* îi taie curajul.'], ['Well done!', false, '*Well done* se spune după ce a reușit.']] },
  { who: 'Mia', says: 'Really? But I’ve never played in front of people.', opts: [['You should definitely try. You can do it!', true, '*should* + verbul simplu.'], ['You should to try.', false, 'După *should* nu pui *to*.'], ["You're right. Forget it.", false, 'Asta o face să renunțe.']] },
  { who: 'Mia', says: 'What if I make a mistake?', opts: [["Never mind, everyone makes mistakes. I'll help you practise.", true, 'O liniștești și te oferi să ajuți.'], ['Then everyone will laugh.', false, 'E exact teama ei.'], ['You make always mistakes.', false, 'Nu încurajează. În plus, ordinea corectă e *You always make*.']] },
  { who: 'Mia', says: 'Thanks! Where do we start?', opts: [["Let's go and speak to the Music teacher.", true, 'Propui un prim pas, împreună.'], ["Let's going to the Music teacher.", false, 'După *let\'s* vine verbul simplu: *Let\'s go*.'], ['Good night!', false, 'Mia a întrebat de unde începeți.']] },
  { who: 'Mia', says: 'OK, I’m going for it!' },
]);
mountOrder($('#ordine'), [
  { ro: 'Chiar ar trebui să încerci.', w: ['You', 'should', 'definitely', 'try'], ok: ['You definitely should try'], x: ['to'], e: 'După *should* vine verbul simplu, fără *to*.' },
  { ro: 'Sunt sigur că te vei descurca.', w: ["I'm", 'sure', "you'll", 'do', 'well'], x: ['good'], e: 'Cum? *well*, nu *good*.' },
  { ro: 'Te ajut, dacă vrei.', w: ["I'll", 'help', 'you', 'if', 'you want'], ok: ["if you want I'll help you"], x: ['when'], e: '„Dacă” e *if*.' },
]);
mountWrite($('#scrie'), [
  ['„Nu renunța!”: *Don\'t … up!*', ['give', "Don't give up!"], 'Verbul frazal pentru „a renunța”.'],
  ['„Hai să exersăm!”: *… practise!*', ["Let's", 'Let us', "Let's practise!", "Let's practice!"], 'Un singur cuvânt cu apostrof, apoi *practise*.'],
  ['Urează-i succes unui coleg, în două cuvinte.', ['Good luck!'], 'În engleză îi urezi noroc.'],
]);
quest();
