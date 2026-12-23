// Kitul lecțiilor de franceză: uneltele comune din limba.js, cu banca de franceză.
import { makeLesson } from '../limba.js';
import { BANK } from '../../data/franceza/bank.js';
export * from '../limba.js';
export const lesson = makeLesson('fr', BANK);
