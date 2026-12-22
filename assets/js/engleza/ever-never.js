import { $, lesson, heroRows, mountLab, mountOrder, mountSort, mountWrite } from './kit.js';
const quest = lesson('ever-never');
heroRows([
  ['Have you ever flown?', '', '#ffd23f', 'ever = vreodată', 'Întrebarea', 'ever stă înaintea participiului.'], ['Yes, I have.', '', '#4ade80', 'Răspuns scurt', 'Da', 'Fără contracție și fără participiu.'],
  ["No, I've never flown.", '', '#ff6b5e', 'never = niciodată', 'Nu', 'Verbul rămâne afirmativ: o singură negație.'],
]);
const E = [['be', 'been to the seaside', 'fost la mare'], ['sleep', 'slept in a tent', 'dormit în cort'], ['ride', 'ridden a horse', 'călărit'], ['meet', 'met a famous person', 'întâlnit o persoană celebră']];
mountLab($('#lab'), [['Experiența', E.map(e => `*${e[1]}*`)], ['Ce spui', ['Întreb', 'Da', 'Nu, niciodată']]], (i, a) => [{ t: `Have you ever ${E[i][1]}?`, ro: `Ai ${E[i][2]} vreodată?`, e: '*ever* stă înaintea participiului.' }, { t: `Yes, I have. I've ${E[i][1]}.`, ro: `Da. Am ${E[i][2]}.`, e: 'Răspunsul scurt: *Yes, I have.*' }, { t: `No, I've never ${E[i][1]}.`, x: `No, I haven't never ${E[i][1]}.`, ro: `Nu, n-am ${E[i][2]} niciodată.`, e: '*never* e deja negativ.' }][a]);
mountSort($('#sort'), {
  bins: [['e', 'ever'], ['n', 'never']],
  items: [['Have you … eaten snails?', 'e', 'Întrebare: ever.'], ['Has your dad … driven a bus?', 'e', 'Întrebare: ever.'], ["It's the best cake I've … had.", 'e', 'După superlativ: ever.'], ["She's … been late. She's always on time!", 'n', 'Nu întârzie niciodată.'], ["I've … seen snow. I live in the desert.", 'n', 'N-am văzut niciodată.'], ["We've … played chess. Can you teach us?", 'n', 'N-am jucat niciodată.']],
});
mountOrder($('#ordine'), [
  { ro: 'Ai fost vreodată la Londra?', w: ['Have', 'you', 'ever', 'been', 'to London'], x: ['went'], e: '*ever* înaintea lui *been*.' },
  { ro: 'Bunica n-a zburat niciodată cu avionul.', w: ['Grandma', 'has', 'never', 'been', 'on a plane'], x: ["hasn't"], e: 'O singură negație: *never*.' },
  { ro: 'E cea mai bună carte pe care am citit-o.', w: ["It's", 'the best book', "I've", 'ever', 'read'], x: ['never'], e: 'Superlativ + *ever*.' },
]);
mountWrite($('#scrieQ'), [
  ['Răspunde scurt, afirmativ: *Have you ever been to Brașov? – Yes, …*', ['I have', 'Yes, I have'], 'Fără contracție.'],
  ['Spune cu *never*: *I haven\'t tried sushi.*', ["I've never tried sushi.", 'I have never tried sushi.'], 'Scoți *not* și pui *never*.'],
  ['*Have you ever … (fly) in a balloon?*', ['flown', 'Have you ever flown in a balloon?'], '*fly, flew, …*'],
]);
quest();
