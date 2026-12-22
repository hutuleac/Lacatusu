import { $, lesson, layers, lay, gone, ln, box, tx, mountCards, mountEvidence, mountSort, mountOrder } from './kit.js';
const quest = lesson('tinkering-school');
const Y = '#ffd23f', B = '#5ad1ff', G = '#2a3557';
const rows = [100, 122, 144, 178, 200, 222], line = (y, c, w = 5, x2 = 300) => ln([60, y], [x2, y], c, w);

layers('hero',
  `<rect x="40" y="56" width="320" height="196" rx="16" fill="#0e1530" stroke="${G}" stroke-width="2"/>` + rows.map((y, i) => line(y, G, 5, i % 3 === 2 ? 220 : 330)).join('') +
  tx(200, 82, 'A school with real tools', '#e8edf7', 16) +
  lay(0, `<rect x="86" y="64" width="228" height="26" rx="8" fill="none" stroke="${Y}" stroke-width="3"/>`, 1) +
  lay(1, rows.map((y, i) => line(y, B, 5, i % 3 === 2 ? 220 : 330)).join(''), 2) +
  lay(2, box(200, 276, 300, 'When did the school start?', Y, 36, 16)) +
  lay(3, box(195, 200, 270, '…in California in 2005.', '#4ade80', 30, 16)),
  [['1. Titlul', Y], ['2. Tot textul, repede', B], ['3. Întrebarea', Y], ['4. Dovada', '#4ade80']],
  [['Titlul', 'Titlul îți spune despre ce e vorba: o școală și unelte adevărate.'], ['Citire rapidă', 'Citești până la capăt fără să te oprești la fiecare cuvânt.'], ['Întrebarea', 'Cauți cuvântul-cheie. When cere un timp: un an, o zi, o oră.'], ['Dovada', 'Găsești propoziția care răspunde. Abia apoi scrii răspunsul.']]);

mountCards($('#carti'), [
  ['a tool', 'o unealtă', '*You need the right tool.*'], ['a hammer', 'un ciocan', 'Bați cuie cu el.'], ['a saw', 'un ferăstrău', '*Saw* e și trecutul lui *see*.'], ['wood', 'lemn', 'Material: fără *a*.'], ['a bridge', 'un pod', '*They have built a bridge.*'],
  ['a tree house', 'o căsuță în copac', ''], ['a roller coaster', 'un montagne russe', ''], ['to go wrong', 'a nu ieși bine', '*Things often go wrong.*'], ['dangerous', 'periculos', 'Opusul e *safe*.'], ['a pupil', 'un elev', 'În engleza britanică, mai ales la școlile pentru copii.'],
]);
// propozițiile din text sunt numerotate de la 0
mountEvidence($('#text'), $('#dovezi'), [
  ['Who started Tinkering School?', 2, 'A început-o *Gever Tulley*.'],
  ['What is the bridge made of?', 4, '*Made of plastic bags*: făcut din pungi de plastic.'],
  ['Is a mistake a bad thing at this school?', 5, 'Greșelile fac parte din lecție: *part of the lesson*.'],
  ['Who builds the projects, the adults or the children?', 8, '*The children do the building.*'],
  ['Do pupils at Brightworks take tests?', 10, '*There are no tests or grades.*'],
]);
mountSort($('#sort'), {
  bins: [['t', 'True'], ['f', 'False'], ['n', "Doesn't say"]],
  items: [['Tulley is a computer scientist.', 't', 'Scrie în primul paragraf.'], ['The roller coaster works.', 't', '„that really works”.'], ['Brightworks opened in 2005.', 'f', 'În 2005 a început școala de vară. Brightworks s-a deschis în 2011.'], ['Adults build everything.', 'f', 'Copiii construiesc, adulții ajută.'],
    ['The summer school is expensive.', 'n', 'Textul nu spune nimic despre preț.'], ['The children sleep in the tree house.', 'n', 'Textul spune doar că au construit-o.']],
});
mountOrder($('#ordine'), [
  { ro: 'Mi-ar plăcea școala asta, pentru că îmi place să construiesc lucruri.', w: ['I', 'would like', 'this school', 'because', 'I love', 'building things'], ok: ['because I love building things I would like this school'], e: 'Părerea, *because*, motivul.' },
  { ro: 'Cred că uneltele adevărate sunt periculoase.', w: ['I think', 'real tools', 'are', 'dangerous'], x: ['is'], e: '*Tools* e la plural, deci *are*.' },
  { ro: 'Copiii au construit un pod.', w: ['The children', 'have', 'built', 'a bridge'], x: ['has'], e: '*Children* e plural: *have built*.' },
]);
quest();
