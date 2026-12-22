// Calcule pentru unitatea 7: relații metrice în triunghiul dreptunghic și poligoane regulate.
import { simplify, rad } from './reale.js';
const gcd = (a, b) => b ? gcd(b, a % b) : a;
export const sq = n => rad(...simplify(n)); // √n, simplificat, ca text
// (n√r)/d ca text, cu fracția simplificată
export function term(n, d, r = 1) { const g = gcd(n, d); n /= g; d /= g; return rad(n, r) + (d === 1 ? '' : '/' + d); }
// ∢A = 90°, AD ⊥ BC, m = BD, n = DC. ad, ab, ac sunt pătratele lungimilor
export const fromProj = (m, n) => ({ bc: m + n, ad: m * n, ab: m * (m + n), ac: n * (m + n) });
export function isRight(...s) { const [a, b, c] = s.sort((x, y) => x - y); return Math.abs(a * a + b * b - c * c) < 1e-9; }
// triunghi echilateral, pătrat, hexagon regulat cu latura l (întreagă)
export function regulat(n, l) {
  const r3 = Math.sqrt(3);
  return n === 3 ? { per: 3 * l, ap: term(l, 6, 3), apV: l * r3 / 6, arie: term(l * l, 4, 3), arieV: l * l * r3 / 4, R: term(l, 3, 3), extra: ['Înălțimea', term(l, 2, 3)] }
    : n === 4 ? { per: 4 * l, ap: term(l, 2), apV: l / 2, arie: String(l * l), arieV: l * l, R: term(l, 2, 2), extra: ['Diagonala', term(l, 1, 2)] }
      : { per: 6 * l, ap: term(l, 2, 3), apV: l * r3 / 2, arie: term(3 * l * l, 2, 3), arieV: 1.5 * l * l * r3, R: String(l), extra: ['Diagonala mare', String(2 * l)] };
}
// sin, cos, tg, ctg
export const TRIG = { 30: ['1/2', '√3/2', '√3/3', '√3'], 45: ['√2/2', '√2/2', '1', '1'], 60: ['√3/2', '1/2', '√3', '√3/3'] };
