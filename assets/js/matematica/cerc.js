// Cercul, pentru unitatea 5: puncte [x, y], unghiuri în grade.
const deg = r => r * 180 / Math.PI, rad = d => d * Math.PI / 180;
const dir = (O, X) => Math.atan2(X[1] - O[1], X[0] - O[0]);

// măsura arcului AB (cercul de centru O) care nu trece prin P
export function arcDeg(O, A, B, P) {
  const turn = x => ((x % 360) + 360) % 360;
  const ab = turn(deg(dir(O, B) - dir(O, A))), ap = turn(deg(dir(O, P) - dir(O, A)));
  return ap < ab ? 360 - ab : ab;
}
// coarda care subîntinde un arc de d grade și distanța ei până la centru
export const chordLen = (R, d) => 2 * R * Math.sin(rad(d) / 2);
export const chordDist = (R, d) => R * Math.cos(rad(d) / 2);
// tangentele din P la cercul (O, r): punctele de tangență și lungimea; null dacă P nu e în exterior
export function tangents(O, r, P) {
  const d = Math.hypot(P[0] - O[0], P[1] - O[1]);
  if (d <= r) return null;
  const a = dir(O, P), f = Math.acos(r / d);
  return { len: Math.sqrt(d * d - r * r), pts: [a + f, a - f].map(t => [O[0] + r * Math.cos(t), O[1] + r * Math.sin(t)]) };
}
// dreapta la distanța d de centru, față de cercul de rază r
export const linePos = (d, r, eps = 1e-9) => Math.abs(d - r) <= eps ? 'tangentă' : d > r ? 'exterioară' : 'secantă';
// unghiurile poligonului regulat cu n laturi
export const regular = n => ({ central: 360 / n, interior: (n - 2) * 180 / n, exterior: 360 / n });
