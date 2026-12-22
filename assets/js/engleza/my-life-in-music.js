import { $, lesson, heroRows, mountOrder, mountSort, mountWrite } from './kit.js';
const quest = lesson('my-life-in-music', 10, ['singer-songwriter', 'perfect-continuous', 'perfect-simple-continuous', 'making-music', 'out-phrasal', 'helpful-suggestions', 'music-of-ireland', 'band-story']);
heroRows([
  ["I've been playing", 'How long?', '#5ad1ff', 'Activitatea', 'How long', 'have been + -ing'], ["I've played", 'How many?', '#ffd23f', 'Rezultatul', 'How many', 'have + participiu'],
  ['for two years', 'durata', '#4ade80', 'for + durata', 'for', 'for ten minutes, for ages'], ['since 2022', 'începutul', '#c084fc', 'since + începutul', 'since', 'since Monday, since I was six'],
]);
mountSort($('#sort'), {
  bins: [['c', 'Corect'], ['g', 'Greșit']],
  items: [["He's been sleeping for ten hours.", 'c', 'for + durată'], ["I've known Mara since 2020.", 'c', 'know: fără -ing'], ["We've run out of time.", 'c', 'run out of'], ['Have you tried asking him?', 'c', 'try + -ing'], ["I'm learning English for five years.", 'g', "Corect: I've been learning English for five years."], ['She plays at the piano.', 'g', 'Corect: She plays the piano.'], ["It's been raining since two hours.", 'g', "Corect: It's been raining for two hours."], ['You could to call her.', 'g', 'Corect: You could call her.']],
});
mountWrite($('#scrieQ'), [
  ['Corectează cuvântul greșit: *I\'ve lived here since ten years.* Scrie doar cuvântul corect.', ['for', "I've lived here for ten years"], 'Zece ani = durată.'],
  ['Completează cu un cuvânt: *How … have you been waiting?*', ['long', 'How long have you been waiting?'], 'Întrebi de durată.'],
  ['Cine cântă la vioară? *a …*', ['violinist', 'a violinist'], '*violin* + terminația.'],
]);
mountOrder($('#ordine'), [
  { ro: 'De cât timp cânți în formația asta?', w: ['How long', 'have', 'you', 'been', 'playing', 'in this band'], x: ['are'], e: '*How long have you been* + -ing.' },
  { ro: 'Am aflat numele cântecului.', w: ['I', 'found', 'out', 'the name', 'of the song'], ok: ['I found the name of the song out'], x: ['looked'], e: '*find out* = a afla.' },
  { ro: 'Au scris șase piese până acum.', w: ["They've", 'written', 'six songs', 'so far'], ok: ["so far they've written six songs"], x: ['been writing'], e: 'Un număr: forma simplă.' },
]);
quest();
