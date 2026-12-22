import { $, lesson, layers, lay, tx, mountCards, mountSort, mountOrder, mountWrite } from './kit.js';
const quest = lesson('verbs-thinking');
const Y = '#ffd23f', B = '#5ad1ff', V = '#4ade80', P = '#c084fc';
const cloud = (x, y, t, s, c) => `<ellipse cx="${x}" cy="${y}" rx="88" ry="36" fill="${c}"/>` + tx(x, y + 1, t, '#0b1020', 17) + tx(x, y + 19, s, '#0b1020', 13);

layers('hero',
  `<circle cx="200" cy="250" r="24" fill="#e8c7a8"/><path d="M160 300a40 34 0 0 1 80 0z" fill="#46557f"/>` +
  lay(0, cloud(105, 172, 'I wonder…', 'mă întreb', B)) + lay(1, cloud(295, 172, 'I guess…', 'bănuiesc', Y)) + lay(2, cloud(105, 88, 'I realise…', 'îmi dau seama', V)) + lay(3, cloud(295, 88, 'I think…', 'cred', P)),
  [['Nu știu, mă întreb', B], ['Nu știu, dar încerc', Y], ['Acum am înțeles', V], ['Am o părere', P]],
  [['wonder', 'I wonder where my phone is. Îți pui o întrebare.'], ['guess', 'I guess it is in my bag. Răspunzi fără să fii sigur.'], ['realise', 'I realise it is in my hand! Înțelegi ceva, uneori brusc.'], ['think', 'I think I need a holiday. Ai o părere.']]);

mountCards($('#carti'), [
  ['to think', 'a crede, a gândi', '*I think you are right.*'], ['to believe in', 'a crede în', '*Do you believe in ghosts?*'], ['to wonder', 'a se întreba', '*I wonder what time it is.*'], ['to guess', 'a ghici', '*Guess who called me!*'], ['to realise', 'a-și da seama', '*I realised I was late.*'],
  ['to suppose', 'a presupune', '*I suppose he is at school.*'], ['to imagine', 'a-și imagina', '*Imagine a house on Mars.*'], ['to remember', 'a-și aminti', '*I can\'t remember her name.*'], ['to concentrate', 'a se concentra', '*I can\'t concentrate when it\'s noisy.*'],
], 9);
mountOrder($('#ordine'), [
  { ro: 'Mă întreb unde este Ana.', w: ['I', 'wonder', 'where', 'Ana', 'is'], x: ['realise'], e: 'După *wonder*, ordinea e ca într-o afirmație: *where Ana is*.' },
  { ro: 'Nu mă pot concentra la temă.', w: ['I', "can't", 'concentrate', 'on', 'my homework'], x: ['at'], e: '*concentrate on*.' },
  { ro: 'Crezi în fantome?', w: ['Do', 'you', 'believe', 'in', 'ghosts'], x: ['on'], e: '*believe in* + ceva ce crezi că există.' },
  { ro: 'Mi-am dat seama că ai dreptate.', w: ['I', 'realised', 'that', 'you', 'were right'], x: ['guessed'], e: '*realise* = a-ți da seama.' },
]);
mountSort($('#sort'), {
  bins: [['a', 'Sunt sigur acum'], ['b', 'Nu sunt sigur'], ['c', 'Îmi pun o întrebare']],
  items: [['I remember her name: it is Eva.', 'a', 'Știe numele și îl spune.'], ['I realise now that I was wrong.', 'a', 'A înțeles.'], ['I guess he is about forty.', 'b', 'Ghicește vârsta.'], ['I suppose the shop is closed.', 'b', 'Presupune, nu a verificat.'], ['I wonder if it is raining.', 'c', '„Mă întreb dacă…”'], ['I wonder why she is sad.', 'c', '„Mă întreb de ce…”']],
});
mountWrite($('#scrieQ'), [
  ['„Mă întreb”: *I … what is in the box.*', ['wonder', 'I wonder what is in the box'], 'Îți pui o întrebare.'],
  ['„Mi-am dat seama”: *Suddenly I … that my keys were at home.*', ['realised', 'realized', 'Suddenly I realised that my keys were at home', 'Suddenly I realized that my keys were at home'], 'Verbul e la trecut, cu -d.'],
  ['Completează cu un cuvânt: *Please concentrate … the exercise.*', ['on', 'Please concentrate on the exercise'], '*concentrate* + o prepoziție scurtă.'],
]);
quest();
