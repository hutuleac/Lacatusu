import { $, lesson, heroRows, mountCards, mountLab, mountOrder, mountSort, mountWrite } from './kit.js';
const quest = lesson('like-expressions');
heroRows([
  ['I like it.', 'îmi place', '#4ade80', 'like = a plăcea', 'Verb', 'I like pizza. Aici like e verb.'],
  ["What's it like?", 'cum e?', '#ffd23f', 'like = ca, precum', 'Cum e?', 'Ceri o descriere: big, noisy, friendly.'],
  ['He looks like Dan.', 'seamănă cu', '#5ad1ff', 'look like = a semăna', 'Seamănă', 'look like: despre cum arată cineva.'],
  ["I'd like some tea.", 'aș vrea', '#c084fc', 'would like = aș vrea', 'Aș vrea', 'O cerere politicoasă, mai blândă decât I want.'],
]);
const L = [
  [["What's Leo like?", "He's funny and very kind.", 'Cum e Leo? E amuzant și foarte bun.'], ["What's your new school like?", "It's big and quite noisy.", 'Cum e școala ta nouă? E mare și destul de gălăgioasă.'], 'Întrebi despre caracter sau despre cum e ceva.'],
  [['What does Leo look like?', "He's tall and he has short hair.", 'Cum arată Leo? E înalt și are părul scurt.'], ['What does your new school look like?', "It's a red building with big windows.", 'Cum arată școala ta nouă? E o clădire roșie cu ferestre mari.'], 'Întrebi doar despre înfățișare.'],
  [['What does Leo like?', 'He likes football and maps.', 'Ce îi place lui Leo? Îi plac fotbalul și hărțile.'], ['Do you like your new school?', 'Yes, I love it.', 'Îți place școala ta nouă? Da, o ador.'], 'Aici *like* e verb: „a plăcea”.'],
  [['What would Leo like?', "He'd like a sandwich, please.", 'Ce ar vrea Leo? Ar vrea un sendviș.'], ['Would you like to see my new school?', "Yes, I'd love to.", 'Ai vrea să-mi vezi școala nouă? Da, mi-ar plăcea.'], '*would like* = ar vrea.'],
];
mountLab($('#lab'), [['Ce vrei să afli', ['Cum e', 'Cum arată', 'Ce place', 'Ce ar vrea']], ['Despre cine', ['Un prieten', 'O școală']]], (q, w) => ({ t: L[q][w].slice(0, 2), ro: L[q][w][2], e: L[q][2] }));
mountCards($('#carti'), [
  ["What's it like?", 'Cum e?', 'Răspunzi cu o descriere.'], ['What does he look like?', 'Cum arată?', 'Doar înfățișarea.'], ['to look like', 'a semăna cu', '*You look like your dad.*'], ['It sounds like fun.', 'Pare distractiv.', 'Când auzi o propunere.'], ['I feel like a pizza.', 'Am chef de o pizza.', 'După *feel like*: substantiv sau -ing.'], ['something like that', 'ceva de genul ăsta', 'Când nu știi exact.'], ["I'd like…", 'Aș vrea…', '*I would like*'],
], 7);
mountSort($('#sort'), {
  bins: [['v', 'verb: a plăcea, a vrea'], ['p', 'ca, precum']],
  items: [['I like your jacket.', 'v', 'Îmi place geaca ta.'], ['Do you like cooking?', 'v', 'Îți place să gătești?'], ["I'd like some water.", 'v', 'Aș vrea niște apă.'], ['She swims like a fish.', 'p', 'Înoată ca un pește.'], ["What's the weather like?", 'p', 'Cum e vremea?'], ['It looks like a phone.', 'p', 'Seamănă cu un telefon.'], ['That sounds like a good plan.', 'p', 'Pare un plan bun.']],
});
mountOrder($('#ordine'), [
  { ro: 'Cum e profesoara ta nouă? (ca om)', w: ['What', 'is', 'your', 'new teacher', 'like'], x: ['how'], e: '*What … like?*, nu *How*.' },
  { ro: 'Cum arată fratele tău?', w: ['What', 'does', 'your brother', 'look', 'like'], x: ['looks'], e: 'După *does*, verbul rămâne simplu.' },
  { ro: 'Semeni cu mama ta.', w: ['You', 'look', 'like', 'your mum'], x: ['as'], e: '*look like* = a semăna cu.' },
]);
mountWrite($('#scrieQ'), [
  ['Completează cu un cuvânt: *… is the weather like today?*', ['What', 'What is the weather like today?'], 'Nu e *How*, pentru că există *like*.'],
  ['Cere politicos un suc: *I … like an orange juice, please.*', ['would', "I would like an orange juice, please", "'d"], '„Aș vrea”.'],
  ['Completează cu un cuvânt: *He … like his grandfather: the same eyes and the same nose.*', ['looks', 'He looks like his grandfather'], 'E despre cum arată, iar subiectul e *he*.'],
]);
quest();
