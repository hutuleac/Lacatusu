// Calcule pentru unitatea 2: ecuații ax + b = 0 și sisteme de două ecuații, cu coeficienți întregi.
const gcd = (a, b) => b ? gcd(b, a % b) : Math.abs(a);
export const nr = x => String(x).replace('-', '−').replace('.', ',');
// fracția n/d simplificată, cu semnul în față
export function frac(n, d) {
  const g = gcd(n, d) * Math.sign(d); n /= g; d /= g;
  return d === 1 ? nr(n || 0) : `${nr(n)}/${d}`;
}
export function linear(a, b) {
  if (a === 0) return b === 0 ? { kind: 'oricare' } : { kind: 'niciuna' };
  return { kind: 'una', x: -b / a || 0, text: frac(-b, a) };
}
// ax + by = c, dx + ey = f
export function system(a, b, c, d, e, f) {
  const D = a * e - b * d;
  if (D) return [(c * e - b * f) / D, (a * f - c * d) / D];
  return a * f === c * d && b * f === c * e ? 'o infinitate' : 'niciuna';
}
// k·ec1 + m·ec2, pe coeficienți
export const combine = (p, q, k, m) => p.map((x, i) => k * x + m * q[i]);
// scrie ax + by ca în caiet: 3x − 2y
export function lhs(a, b) {
  const t = (k, v) => (Math.abs(k) === 1 ? '' : Math.abs(k)) + v;
  let s = a ? (a < 0 ? '−' : '') + t(a, 'x') : '';
  if (b) s += s ? (b < 0 ? ' − ' : ' + ') + t(b, 'y') : (b < 0 ? '−' : '') + t(b, 'y');
  return s || '0';
}
