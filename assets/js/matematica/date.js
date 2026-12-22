// Calcule pentru unitatea 3: produs cartezian, cadrane, distanțe exacte, frecvențe.
import { simplify, rad } from './reale.js';
export const product = (A, B) => A.flatMap(a => B.map(b => [a, b]));
export const quadrant = (x, y) => !x && !y ? 'originea O' : !y ? 'pe axa Ox' : !x ? 'pe axa Oy' : 'cadranul ' + (y > 0 ? (x > 0 ? 'I' : 'II') : (x < 0 ? 'III' : 'IV'));
// distanța dintre două puncte cu coordonate întregi: pătratul ei și forma simplificată
export function distExact([a, b], [c, d]) { const sq = (c - a) ** 2 + (d - b) ** 2; return { sq, text: rad(...simplify(sq)) }; }
export const freq = xs => [...new Set(xs)].sort((a, b) => a - b).map(v => [v, xs.filter(x => x === v).length]);
export const mean = xs => xs.reduce((s, x) => s + x, 0) / xs.length;
export const modes = xs => { const f = freq(xs), m = Math.max(...f.map(p => p[1])); return f.filter(p => p[1] === m).map(p => p[0]); };
