import { $, lesson, heroRows, mountOrder, mountSort, mountWrite } from './kit.js';
const quest = lesson('the-easy-life', 10, ['inventions', 'have-to', 'should-must', 'gadgets', 'like-expressions', 'asking-clarification', 'inventions-culture', 'housework-paragraph']);
heroRows([
  ['I have to', 'trebuie', '#ffd23f', 'Obligație', 'have to', 'she has to, does she have to…?'], ["I don't have to", 'nu e nevoie', '#4ade80', 'Faci cum vrei', "don't have to", 'Nu e o interdicție.'],
  ['I should', 'ar fi bine', '#5ad1ff', 'Sfat', 'should', '+ verbul simplu, fără to.'], ["I mustn't", 'e interzis', '#ff6b5e', 'Interdicție', "mustn't", "You mustn't eat here."],
]);
mountSort($('#sort'), {
  bins: [['c', 'Corect'], ['g', 'Greșit']],
  items: [['Does she have to cook?', 'c', 'does + have to'], ['You should tell him.', 'c', 'should + verb simplu'], ["What's your teacher like?", 'c', 'Ceri o descriere.'], ['I always make my bed.', 'c', 'make the bed'], ['He must to go now.', 'g', 'Corect: He must go now.'], ['How is he like?', 'g', 'Corect: What is he like?'], ['She do the ironing.', 'g', 'Corect: She does the ironing.'], ['What means this word?', 'g', 'Corect: What does this word mean?']],
});
mountWrite($('#scrieQ'), [
  ['Corectează cuvântul greșit: *My dad have to work today.* Scrie doar cuvântul corect.', ['has', 'My dad has to work today'], '*My dad* = *he*.'],
  ['Corectează cuvântul greșit: *I have to make the washing-up.* Scrie doar cuvântul corect.', ['do', 'I have to do the washing-up'], 'Cele mai multe treburi merg cu alt verb.'],
  ['Completează cu *mustn\'t* sau *don\'t have to*: *It\'s free, so we … pay.*', ["don't have to", "we don't have to pay"], 'E gratuit: nu e nevoie.'],
]);
mountOrder($('#ordine'), [
  { ro: 'Ea nu trebuie să gătească. (nu e nevoie)', w: ['She', "doesn't", 'have to', 'cook'], x: ["mustn't"], e: '„Nu e nevoie”, la *she*.' },
  { ro: 'Ar trebui să faci ordine în camera ta.', w: ['You', 'should', 'tidy up', 'your room'], x: ['to'], e: '*should* + verbul simplu.' },
  { ro: 'Cum e aparatul nou?', w: ['What', 'is', 'the new gadget', 'like'], x: ['how'], e: '*What … like?* cere o descriere.' },
]);
quest();
