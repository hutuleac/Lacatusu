// Triunghiul dreptunghic ABC (∢A = 90°) cu înălțimea AD, desenat din proiecțiile m = BD și n = DC.
import { pg, ln, tx, right, dot } from './kit.js';
export function coord(m, n, x0, y0, w) { const u = w / (m + n); return { B: [x0, y0], C: [x0 + w, y0], D: [x0 + m * u, y0], A: [x0 + m * u, y0 - Math.sqrt(m * n) * u] }; }
export function draw({ A, B, C, D }) {
  return pg([A, B, C], '#e8edf7', '#16203a') + right(A, B, C, 12) + right(D, A, C, 10) + ln(B, D, '#ffd23f', 5) + ln(D, C, '#5ad1ff', 5) + ln(A, D, '#4ade9b', 3.5) + dot(D, '#e8edf7', 4) +
    tx(A[0], A[1] - 10, 'A', '#e8edf7', 17) + tx(B[0] - 12, B[1] + 6, 'B', '#e8edf7', 17) + tx(C[0] + 13, C[1] + 6, 'C', '#e8edf7', 17) + tx(D[0], D[1] + 22, 'D', '#e8edf7', 17);
}
