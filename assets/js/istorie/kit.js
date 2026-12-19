// Unelte comune lecțiilor de istorie: aceleași ca la biologie, cu banca de întrebări a istoriei.
import { initPage, mountQuest, pickQuestions, $ } from '../common.js';
import { BANK } from '../../data/istorie/bank.js';
export * from '../biologie/kit.js';
export function lesson(slug, n = 7, slugs = [slug]) {
  initPage();
  return () => mountQuest($('#quest'), slug, () => pickQuestions(slugs.flatMap(s => BANK[s]), n));
}
