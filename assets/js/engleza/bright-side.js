import { $, lesson, heroRows, mountOrder, mountSort, mountWrite } from './kit.js';
const quest = lesson('bright-side', 10, ['my-take-on-the-world', 'future-continuous', 'about-to', 'future-feelings', 'cheering-up', 'strange-laws', 'silver-lining']);
heroRows([
  ["I'll be flying", 'în desfășurare', '#5ad1ff', 'will + be + -ing', 'Future continuous', 'This time tomorrow…'], ['about to leave', 'gata să', '#ffd23f', 'about to + verb', 'about to', 'on the point of + -ing'], ['forward to seeing', 'aștept cu drag', '#4ade80', 'look forward to + -ing', 'look forward to', 'to e prepoziție aici.'], ["can't wait to go", 'abia aștept', '#c084fc', "can't wait to + verb", "can't wait", 'Verb simplu.'],
]);
mountSort($('#sort'), {
  bins: [['c', 'Corect'], ['g', 'Greșit']],
  items: [["At six I'll be doing my homework.", 'c', 'will be + -ing'], ["We're about to have lunch.", 'c', 'about to + verb'], ["I can't wait to meet them.", 'c', "can't wait to + verb"], ["I'm sorry to hear that.", 'c', 'sorry to + verb'], ["She'll sleeping at ten.", 'g', "Corect: She'll be sleeping at ten."], ['I look forward to meet you.', 'g', 'Corect: I look forward to meeting you.'], ["I'm worried for the exam.", 'g', "Corect: I'm worried about the exam."], ["He's on the point to leave.", 'g', "Corect: He's on the point of leaving."]],
});
mountWrite($('#scrieQ'), [
  ['*This time tomorrow we … (sit) on the train.*', ["'ll be sitting", 'will be sitting', "we'll be sitting", 'we will be sitting', "This time tomorrow we'll be sitting on the train"], '*will be* + -ing.'],
  ['Completează cu un cuvânt: *Sh! The show is about … start.*', ['to', 'The show is about to start'], '*about to* + verb.'],
  ['Completează cu un cuvânt: *Every cloud has a silver ….*', ['lining', 'Every cloud has a silver lining'], 'Marginea argintie.'],
]);
mountOrder($('#ordine'), [
  { ro: 'La opt vom lua cina.', w: ['At eight', "we'll", 'be', 'having', 'dinner'], ok: ["we'll be having dinner at eight"], x: ['have'], e: '*will be* + -ing.' },
  { ro: 'Aștept cu drag vacanța.', w: ["I'm", 'looking', 'forward', 'to', 'the holidays'], x: ['at'], e: '*look forward to* + substantiv.' },
  { ro: 'Nu-ți face griji pentru mine.', w: ["Don't", 'worry', 'about', 'me'], x: ['for'], e: '*worry about*' },
]);
quest();
