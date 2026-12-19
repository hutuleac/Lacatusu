// Geometrie plană pentru lecțiile de matematică: puncte [x, y], unghiuri în grade.
const EPS = 1e-9;
export const dist = (A, B) => Math.hypot(B[0] - A[0], B[1] - A[1]);
export const mid = (A, B) => [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2];
export const centroid = (A, B, C) => [(A[0] + B[0] + C[0]) / 3, (A[1] + B[1] + C[1]) / 3];
const cross = (O, A, B) => (A[0] - O[0]) * (B[1] - O[1]) - (A[1] - O[1]) * (B[0] - O[0]);
const signed = pts => pts.reduce((s, P, i) => { const Q = pts[(i + 1) % pts.length]; return s + P[0] * Q[1] - Q[0] * P[1]; }, 0) / 2;

// unghiul PQR, cu vârful în Q, între 0 și 180
export function angleAt(P, Q, R) {
  const a = Math.atan2(P[1] - Q[1], P[0] - Q[0]), b = Math.atan2(R[1] - Q[1], R[0] - Q[0]);
  let d = Math.abs(a - b) * 180 / Math.PI;
  return d > 180 ? 360 - d : d;
}
// unghiurile interioare ale poligonului; la cel concav, unghiul scobit trece de 180
export function polyAngles(pts) {
  const o = Math.sign(signed(pts)), n = pts.length;
  return pts.map((Q, i) => {
    const P = pts[(i + n - 1) % n], R = pts[(i + 1) % n], a = angleAt(P, Q, R);
    return cross(P, Q, R) * o < 0 ? 360 - a : a;
  });
}
// convex: toate cotiturile în același sens și laturile nu se taie (fundița are aceeași orientare la colțuri opuse)
export function isConvex(pts) {
  const n = pts.length, s = pts.map((Q, i) => Math.sign(cross(pts[(i + n - 1) % n], Q, pts[(i + 1) % n])));
  return s.every(x => x !== 0 && x === s[0]) && Math.abs(polyAngles(pts).reduce((a, b) => a + b) - (n - 2) * 180) < 1e-6;
}
export const area = pts => Math.abs(signed(pts));
export const perimeter = pts => pts.reduce((s, P, i) => s + dist(P, pts[(i + 1) % pts.length]), 0);
export const parallel = (A, B, C, D, eps = EPS) =>
  Math.abs((B[0] - A[0]) * (D[1] - C[1]) - (B[1] - A[1]) * (D[0] - C[0])) <= eps * Math.max(1, dist(A, B) * dist(C, D));

// patrulaterul ABCD, după definițiile din manual (pătratul e și romb și dreptunghi: întoarcem cel mai precis nume)
export function classify([A, B, C, D], eps = 1e-6) {
  if (!isConvex([A, B, C, D])) return 'concav';
  const p1 = parallel(A, B, D, C, eps), p2 = parallel(B, C, A, D, eps);
  if (!p1 && !p2) return 'oarecare';
  if (!(p1 && p2)) return 'trapez';
  const drept = Math.abs(angleAt(D, A, B) - 90) < 1e-4, romb = Math.abs(dist(A, B) - dist(B, C)) < eps * dist(A, B);
  return drept && romb ? 'pătrat' : romb ? 'romb' : drept ? 'dreptunghi' : 'paralelogram';
}
// rotunjire la întreg care păstrează suma (metoda resturilor celor mai mari): unghiurile afișate dau exact 360
export function roundSum(xs) {
  const total = Math.round(xs.reduce((a, b) => a + b, 0)), fl = xs.map(Math.floor);
  let rest = total - fl.reduce((a, b) => a + b, 0);
  xs.map((x, i) => [x - fl[i], i]).sort((a, b) => b[0] - a[0]).forEach(([, i]) => { if (rest > 0) { fl[i]++; rest--; } });
  return fl;
}
// segmentele PQ și RS se taie (strict, fără capete)
const cuts = (P, Q, R, S) => cross(P, Q, R) * cross(P, Q, S) < 0 && cross(R, S, P) * cross(R, S, Q) < 0;
// ABCD e patrulater: laturile opuse nu se taie (fundița nu e)
// și nu e degenerat: oricare trei vârfuri consecutive necoliniare (acoperă și vârfurile suprapuse sau un vârf pe o latură)
export const isSimple = (q) => { const [A, B, C, D] = q;
  return q.every((Q, i) => Math.abs(cross(q[(i + 3) % 4], Q, q[(i + 1) % 4])) > 1e-9) && !cuts(A, B, C, D) && !cuts(B, C, D, A); };
// figura f (din classify) e și de felul t? pătratul e romb și dreptunghi; toate sunt paralelograme, în afară de trapez
const UP = { 'pătrat': ['romb', 'dreptunghi', 'paralelogram'], 'romb': ['paralelogram'], 'dreptunghi': ['paralelogram'] };
export const isKind = (f, t) => f === t || (UP[f] || []).includes(t);
