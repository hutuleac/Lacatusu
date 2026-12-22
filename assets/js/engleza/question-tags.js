import { $, lesson, box, lay, layers, mountLab, mountOrder, mountSort, mountWrite, tx } from './kit.js';
const quest = lesson('question-tags');
const Y = '#ffd23f', B = '#5ad1ff', R = '#ff6b5e', V = '#4ade80';
layers('hero', lay(0, box(120, 108, 190, "It's cold,", V, 52, 23)) + lay(1, box(308, 108, 140, "isn't it?", R, 52, 23)) + lay(2, box(120, 206, 190, "It isn't far,", R, 52, 23)) + lay(3, box(308, 206, 140, 'is it?', V, 52, 23)) + lay(3, tx(200, 276, 'semnul se schimbă', Y, 20)),
  [['Propoziția e afirmativă', V], ['Întrebarea e negativă', R], ['Propoziția e negativă', R], ['Întrebarea e afirmativă', V]], [["It's cold,", 'Verbul: is. Semnul: plus.'], ["isn't it?", 'Același verb, cu minus.'], ["It isn't far,", 'Verbul: is. Semnul: minus.'], ['is it?', 'Același verb, cu plus.']]);
const S = [["You're tired", "aren't you", "You aren't tired", 'are you', 'Ești obosit', 'Nu ești obosit', 'Verbul e *are*.'], ['Ana can dance', "can't she", "Ana can't dance", 'can she', 'Ana știe să danseze', 'Ana nu știe să danseze', 'Verbul e *can*, iar *Ana* devine *she*.'], ['He plays chess', "doesn't he", "He doesn't play chess", 'does he', 'El joacă șah', 'El nu joacă șah', 'Fără auxiliar, folosești *does*.'], ['They won', "didn't they", "They didn't win", 'did they', 'Au câștigat', 'N-au câștigat', '*won* e past simple, deci *did*.']];
mountLab($('#lab'), [['Propoziția', S.map(s => `*${s[0]}*`)], ['Semnul', ['Afirmativ', 'Negativ']]], (i, n) => ({ t: `${S[i][n * 2]}, ${S[i][n * 2 + 1]}?`, ro: `${S[i][4 + n]}, nu-i așa?`, e: S[i][6] }));
mountSort($('#sort'), {
  bins: [['i', "isn't it?"], ['d', "don't you?"], ['h', 'have you?'], ['w', "won't he?"]],
  items: [["It's a nice day,", 'i', "is → isn't"], ["That's your bag,", 'i', "That devine it: isn't it?"], ['You like maths,', 'd', "like → don't"], ['You live in Iași,', 'd', "live → don't"], ["You haven't eaten,", 'h', "haven't → have"], ["You've never flown,", 'h', 'never e negativ → have'], ["He'll be here soon,", 'w', "will → won't"], ['Tom will help us,', 'w', "will → won't"]],
});
mountOrder($('#ordine'), [
  { ro: 'Ești din Cluj, nu-i așa?', w: ["You're", 'from Cluj', "aren't", 'you'], x: ["don't"], e: "*are* → *aren't*" },
  { ro: 'N-ai uitat, nu-i așa?', w: ['You', "haven't", 'forgotten', 'have', 'you'], x: ["don't"], e: "*haven't* → *have*" },
  { ro: 'Ea vorbește franceza, nu-i așa?', w: ['She', 'speaks', 'French', "doesn't", 'she'], x: ["isn't"], e: '*speaks* → *doesn\'t*' },
]);
mountWrite($('#scrieQ'), [
  ['Scrie întrebarea de confirmare: *You can swim, …?*', ["can't you", "You can swim, can't you?"], '*can* devine negativ.'],
  ['Scrie întrebarea de confirmare: *They didn\'t come, …?*', ['did they', "They didn't come, did they?"], 'Negativ → afirmativ.'],
  ['Excepția: *I\'m late, …?*', ["aren't I", "I'm late, aren't I?", 'am I not'], 'Nu *amn\'t*.'],
]);
quest();
