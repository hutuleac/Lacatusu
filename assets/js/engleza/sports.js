import { $, lesson, heroRows, mountCards, mountOrder, mountSort, mountWrite } from './kit.js';
const quest = lesson('sports');
heroRows([
  ['play', 'tennis, football', '#ffd23f', 'Jocuri, de obicei cu minge', 'play', 'play tennis, play football. Și play chess: tot joc e.'],
  ['go', 'swimming, skiing', '#5ad1ff', 'Se termină în -ing', 'go', 'go swimming, go running, go skiing. Fără to.'],
  ['do', 'karate, gymnastics', '#4ade80', 'Restul', 'do', 'do karate, do judo, do gymnastics, do athletics.'],
]);
mountSort($('#sort'), {
  bins: [['p', 'play'], ['g', 'go'], ['d', 'do']],
  items: [['handball', 'p', 'play handball: joc cu minge.'], ['volleyball', 'p', 'play volleyball'], ['chess', 'p', 'play chess: e un joc.'], ['swimming', 'g', 'go swimming'], ['cycling', 'g', 'go cycling'], ['ice skating', 'g', 'go ice skating'], ['judo', 'd', 'do judo'], ['athletics', 'd', 'do athletics'], ['gymnastics', 'd', 'do gymnastics']],
});
mountCards($('#carti'), [
  ['to win', 'a câștiga', '*win, won, won*: *win a match*'], ['to beat', 'a învinge', '*beat, beat, beaten*: *We beat them 2–1.*'], ['to lose', 'a pierde', '*lose, lost, lost*'], ['a draw', 'un meci egal', '*It was a 1–1 draw.*'], ['to score', 'a marca', '*score a goal*'],
  ['a referee', 'un arbitru', 'La tenis: *an umpire*.'], ['a team', 'o echipă', '*play in a team*'], ['an opponent', 'un adversar', '/əˈpəʊnənt/'], ['a racket', 'o rachetă', 'Pentru tenis.'], ['a goalkeeper', 'un portar', 'Pe scurt: *a keeper*.'],
]);
mountOrder($('#ordine'), [
  { ro: 'I-am învins cu 3 la 1.', w: ['We', 'beat', 'them', '3–1'], x: ['won'], e: '*beat* + adversarul.' },
  { ro: 'Mergi la înot în fiecare sâmbătă?', w: ['Do', 'you', 'go', 'swimming', 'every Saturday'], x: ['to'], e: '*go swimming*, fără *to*.' },
  { ro: 'Fratele meu face karate de doi ani.', w: ['My brother', 'has done', 'karate', 'for', 'two years'], ok: ['for two years my brother has done karate'], x: ['played'], e: '*do karate*, la present perfect.' },
]);
mountWrite($('#scrieQ'), [
  ['Completează cu *play*, *go* sau *do*, la forma potrivită: *Yesterday we … skiing.*', ['went', 'Yesterday we went skiing'], 'Past simple al lui *go*.'],
  ['Completează cu *won* sau *beat*: *Romania … France 28–25.*', ['beat', 'Romania beat France 28–25'], 'Urmează adversarul.'],
  ['Completează cu un cuvânt: *Nobody won. The match was a ….*', ['draw', 'tie', 'The match was a draw'], 'Scor egal.'],
]);
quest();
