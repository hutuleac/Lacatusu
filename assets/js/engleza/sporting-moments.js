import { $, lesson, heroRows, mountOrder, mountSort, mountWrite } from './kit.js';
const quest = lesson('sporting-moments', 10, ['never-give-up', 'past-continuous', 'past-simple-continuous', 'sports', 'sequence-adverbs', 'talking-about-feelings', 'olympic-games', 'sports-article']);
heroRows([
  ['was sleeping', 'lungă', '#5ad1ff', 'Era în desfășurare', 'Lungă', 'was / were + verb cu -ing, des cu while.'], ['the phone rang', 'scurtă', '#ffd23f', 'A întrerupt', 'Scurtă', 'Past simple, des cu when.'],
  ['go swimming', 'play tennis', '#4ade80', 'go + -ing, play + joc', 'Sport', 'Și do karate, do gymnastics.'], ["I'm bored", "it's boring", '#c084fc', '-ed simți, -ing provoacă', 'Emoții', 'O literă schimbă sensul.'],
]);
mountSort($('#sort'), {
  bins: [['c', 'Corect'], ['g', 'Greșit']],
  items: [['What were you doing at six?', 'c', 'were + you + -ing'], ['I fell while I was skiing.', 'c', 'while + acțiunea lungă'], ['We beat them 2–0.', 'c', 'beat + adversar'], ['She does judo.', 'c', 'do judo'], ['They was laughing.', 'g', 'Corect: They were laughing.'], ['I go to swimming.', 'g', 'Corect: I go swimming.'], ["I'm very exciting.", 'g', "Corect: I'm very excited."], ['We won the other team.', 'g', 'Corect: We beat the other team.']],
});
mountWrite($('#scrieQ'), [
  ['Corectează cuvântul greșit: *He were running.* Scrie doar cuvântul corect.', ['was', 'He was running'], '*He* cere cealaltă formă.'],
  ['Corectează cuvântul greșit: *I\'m proud with my team.* Scrie doar cuvântul corect.', ['of', "I'm proud of my team"], 'Prepoziția lui *proud*.'],
  ['Pune verbul *break* la forma potrivită: *She … her arm while she was climbing.*', ['broke', 'She broke her arm while she was climbing'], 'Acțiunea scurtă: past simple.'],
]);
mountOrder($('#ordine'), [
  { ro: 'Jucam șah când a sunat telefonul.', w: ['We', 'were playing', 'chess', 'when', 'the phone', 'rang'], ok: ['when the phone rang we were playing chess'], x: ['was ringing'], e: 'Lungă: *were playing*. Scurtă: *rang*.' },
  { ro: 'La început mi-a fost frică.', w: ['At', 'first', 'I', 'was', 'scared'], ok: ['I was scared at first'], x: ['last'], e: '*At first* = la început.' },
  { ro: 'Ea merge la schi în fiecare iarnă.', w: ['She', 'goes', 'skiing', 'every winter'], ok: ['every winter she goes skiing'], x: ['to'], e: '*go* + -ing, fără *to*.' },
]);
quest();
