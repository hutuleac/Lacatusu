// Kitul lecțiilor de engleză: uneltele comune din limba.js, cu banca de engleză.
import { makeLesson } from '../limba.js';
import { BANK } from '../../data/engleza/bank.js';
export * from '../limba.js';
export const lesson = makeLesson('en', BANK);
