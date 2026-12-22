import { $, lesson, heroRows, mountCards, mountOrder, mountSort, mountWrite } from './kit.js';
const quest = lesson('future-feelings');
heroRows([
  ["I can't wait!", 'abia aștept', '#4ade80', 'Cel mai entuziasmat', "can't wait", "can't wait to + verb"], ['looking forward to it', 'aștept cu drag', '#5ad1ff', 'Politicos și cald', 'look forward to', 'look forward to + -ing'], ["I'm nervous about it.", 'am emoții', '#ffd23f', 'Emoții', 'nervous', 'nervous about + -ing sau substantiv'], ["I'm dreading it.", 'mi-e groază', '#ff6b5e', 'Cel mai îngrijorat', 'dread', '/dred/: ea se citește e.'],
]);
mountCards($('#carti'), [
  ['look forward to', 'a aștepta cu nerăbdare', '+ -ing sau substantiv'], ["can't wait to", 'abia aștept să', '+ verb simplu'], ['excited about', 'entuziasmat de', 'Nu *exciting*!'], ['nervous about', 'emoționat, cu emoții', 'Nu înseamnă „nervos”, furios!'], ['to dread', 'a-ți fi groază de', '/dred/'],
  ['hopeful', 'plin de speranță', '*hope* + *-ful*'], ['afraid of', 'speriat de', ''], ['confident', 'încrezător', 'Fals prieten: „confident” e altceva în română.'], ['calm', 'calm', '*l* nu se aude.'], ['disappointed', 'dezamăgit', 'Un *s*, doi *p*.'],
]);
mountSort($('#sort'), {
  bins: [['b', 'Bucurie'], ['g', 'Grijă']],
  items: [["I can't wait for the holidays!", 'b', "can't wait = abia aștept"], ["I'm looking forward to the concert.", 'b', 'Aștept cu drag.'], ["I'm really excited about the trip.", 'b', 'entuziasmat'], ["I'm dreading the dentist.", 'g', 'Mi-e groază.'], ["I'm nervous about my first day.", 'g', 'Am emoții.'], ["I'm afraid of failing.", 'g', 'Mi-e teamă.']],
});
mountSort($('#sort2'), {
  bins: [['a', 'about'], ['t', 'to'], ['o', 'of']],
  items: [["I'm excited … the match.", 'a', 'excited about'], ["She's nervous … her exam.", 'a', 'nervous about'], ["We're worried … Dad.", 'a', 'worried about'], ['I look forward … hearing from you.', 't', 'look forward to'], ["I can't wait … meet her.", 't', "can't wait to"], ["He's afraid … the dark.", 'o', 'afraid of'], ["Are you scared … spiders?", 'o', 'scared of']],
});
mountOrder($('#ordine'), [
  { ro: 'Aștept cu drag să te văd.', w: ["I'm", 'looking', 'forward', 'to', 'seeing', 'you'], x: ['see'], e: '*look forward to* + -ing.' },
  { ro: 'Abia aștept să deschid cadoul.', w: ['I', "can't", 'wait', 'to', 'open', 'the present'], x: ['opening'], e: '*can\'t wait to* + verb simplu.' },
  { ro: 'Are emoții din cauza testului.', w: ["She's", 'nervous', 'about', 'the test'], x: ['of'], e: '*nervous about*' },
]);
mountWrite($('#scrieQ'), [
  ['*We\'re looking forward to … (go) camping.*', ['going', "We're looking forward to going camping"], 'După *look forward to*: -ing.'],
  ['*exciting* sau *excited*? *I\'m so … about tomorrow!*', ['excited', "I'm so excited about tomorrow!"], 'Cum te simți: *-ed*.'],
  ['Completează cu un cuvânt: *I can\'t … to see the film!*', ['wait', "I can't wait to see the film!"], '„Abia aștept.”'],
]);
quest();
