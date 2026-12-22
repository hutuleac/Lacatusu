// Calcule pentru unitatea 6: proporții, Thales, asemănare.
export const split = (L, parts) => { const s = parts.reduce((a, b) => a + b, 0); return parts.map(p => L * p / s); };
export const fourth = (a, b, c) => b * c / a; // a/b = c/x
export const at = (P, Q, t) => [P[0] + (Q[0] - P[0]) * t, P[1] + (Q[1] - P[1]) * t];
export const isParallel = (am, mb, an, nc) => Math.abs(am * nc - an * mb) < 1e-9; // reciproca teoremei lui Thales
// raportul laturilor (al doilea triunghi : primul) sau 0 dacă nu sunt asemenea
export function similar(p, q) {
  const s = x => [...x].sort((a, b) => a - b), a = s(p), b = s(q), k = b[0] / a[0];
  return a.every((x, i) => Math.abs(b[i] - k * x) < 1e-9) ? k : 0;
}
