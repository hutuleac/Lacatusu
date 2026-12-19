// Mecanică, unitatea 4: formulele din manual, în SI (g = 10 N/kg).
export const G = 10;
const rad = d => d * Math.PI / 180;
// rezultanta unor forțe date ca [mărime, unghi în grade]
export function resultant(forces) {
  const x = forces.reduce((s, [F, a]) => s + F * Math.cos(rad(a)), 0);
  const y = forces.reduce((s, [F, a]) => s + F * Math.sin(rad(a)), 0);
  const R = Math.hypot(x, y);
  return { x, y, R: R < 1e-9 ? 0 : R };
}
// alungirea resortului la echilibru: k · Δl = m · g
export const springStretch = (m, k, g = G) => m * g / k;
// tracțiunea la mișcare uniformă: F = μ · m · g
export const friction = (mu, m, g = G) => mu * m * g;
// momentul forței: M = F · b
export const torque = (F, b) => F * b;
// pârghia în echilibru: F · bF = R · bR
export const leverForce = (R, bR, bF) => R * bR / bF;
// scripeți: fix (F = G), mobil (F = G / 2), palan cu n scripeți mobili (F = G / 2ⁿ)
export const pulleyForce = (Gw, mobile = 0) => Gw / 2 ** mobile;
// centrul de greutate al unor mase punctiforme pe o axă
export const centerOfMass = items => items.reduce((s, [m, x]) => s + m * x, 0) / items.reduce((s, [m]) => s + m, 0);
// energia potențială gravitațională: Ep = m · g · h
export const potential = (m, h, g = G) => m * g * h;
// centrul de greutate al unei plăci poligonale omogene: [[x, y], …]
export function centroid(pts) {
  let A = 0, x = 0, y = 0;
  pts.forEach(([x1, y1], i) => { const [x2, y2] = pts[(i + 1) % pts.length], c = x1 * y2 - x2 * y1; A += c; x += (x1 + x2) * c; y += (y1 + y2) * c; });
  return [x / (3 * A), y / (3 * A)];
}
// unghiul de răsturnare al unei cutii omogene pe pantă: tg α = lățime / înălțime
export const tipAngle = (w, h) => Math.atan(w / h) * 180 / Math.PI;
// unitățile 1–3: componentele unui vector, lucrul mecanic, puterea, randamentul, energia
export const components = (F, deg) => ({ x: F * Math.cos(rad(deg)), y: F * Math.sin(rad(deg)) });
export const work = (F, d, deg = 0) => { const L = F * d * Math.cos(rad(deg)); return Math.abs(L) < 1e-9 ? 0 : L; };
export const power = (L, t) => L / t;
// plan înclinat de înălțime h și lungime l, frecare mu: forța de urcare uniformă și randamentul
export function incline(m, h, l, mu = 0, g = G) {
  const sin = h / l, cos = Math.sqrt(1 - sin * sin), F = m * g * (sin + mu * cos);
  return { F, eta: m * g * h / (F * l) };
}
export const kinetic = (m, v) => m * v * v / 2;
export const elastic = (k, x) => k * x * x / 2;
