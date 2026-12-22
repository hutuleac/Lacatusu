import { $, lesson, heroRows, mountDraft, mountSeq, mountSort } from './kit.js';
import { checkText } from './gram.js';
const quest = lesson('sports-article');
heroRows([
  ['Last-minute goal!', '', '#ffd23f', '1. Titlul', 'Titlul', 'Scurt și cu un verb sau o surpriză.'],
  ['Who? Where? When?', '', '#5ad1ff', '2. Introducerea', 'Introducerea', 'Cine a jucat, unde, când.'],
  ['We were losing when…', '', '#ff6b5e', '3. Momentul-cheie', 'Momentul', 'O singură clipă, povestită bine.'],
  ['We won 16–15!', '', '#4ade80', '4. Finalul', 'Finalul', 'Scorul și ce ai simțit.'],
]);
mountSeq($('#ordine'), [['Snow, wind and a surprise winner', 'Întâi, titlul.'], ['On 12 January, our school had its ski race in Predeal.', 'Introducerea: cine, unde, când.'], ['At first, Radu was the fastest.', 'Povestea începe cu *At first*.'], ['But while he was turning, he lost one ski.', 'Aici se schimbă totul: *But while…*'], ['In the end, little Sofia from 5B won the race.', 'Rezultatul: *In the end*.']], '', 'Articolul e complet.');
mountSort($('#sort'), {
  bins: [['b', 'Titlu bun'], ['s', 'Titlu slab']],
  items: [['Ten players, one goal, no rain!', 'b', 'Scurt și te face curios.'], ['Our girls beat the champions', 'b', 'Spune rezultatul în cinci cuvinte.'], ['Snow stops the final', 'b', 'Un verb și o surpriză.'], ['Sport', 's', 'Prea general.'], ['This is an article about the match on Friday', 's', 'Nu spune nimic nou.'], ['A match that we played and that was very nice', 's', 'Lung și fără nicio informație.']],
});
mountDraft($('#draft'), $('#lista'), 'ia-engleza7-articol', t => checkText(t, [
  ['Un titlu pe primul rând, apoi textul', /^\s*\S[^\n]{3,60}\n+\s*\S/], ['Când: *last Friday, yesterday, on 12 May*…', /\b(last \w+|yesterday|on \w+day|on \d+ \w+|in (january|february|march|april|may|june|july|august|september|october|november|december))\b/i],
  ['Past continuous, pentru fundal: *was / were … -ing*', /\b(was|were) (\w+ )?\w+ing\b/i], ['Cuvinte de ordine: *at first, then, suddenly, finally*…', /\b(at first|then|after that|suddenly|finally|in the end)\b/i],
  ['Rezultatul: *won, lost, beat, draw, finished*', /\b(won|lost|beat|draw|finished|came (first|second|third))\b/i],
], 80, 130));
quest();
