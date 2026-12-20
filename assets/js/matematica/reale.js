// Calcule pentru unitatea 1 (numere reale): radicali, estimări, raționalizare, medii.
const gcd = (a, b) => b ? gcd(b, a % b) : a;

// √n = a√b, cu b fără pătrate perfecte
export function simplify(n) {
  if (n === 0) return [0, 1];
  let a = 1, b = n;
  for (let k = 2; k * k <= b; k++) while (b % (k * k) === 0) { b /= k * k; a *= k; }
  return [a, b];
}
// a√b scris ca în manual: 2√3, √5, 7
export const rad = (a, b) => b === 1 ? String(a) : (a === 1 ? '' : a) + '√' + b;

// √x între două numere cu d zecimale; calculat pe întregi, ca 1,41² ≤ 2 < 1,42² să iasă exact
export function bounds(x, d) {
  const p = 10 ** d, t = Math.round(x * p * p);
  let k = Math.floor(Math.sqrt(t));
  while (k * k > t) k--;
  while ((k + 1) * (k + 1) <= t) k++;
  return [+(k / p).toFixed(d), +((k + 1) / p).toFixed(d)];
}

// a / (b√c) = num√rad / den, simplificat
export function rationalize(a, b, c) {
  const [s, r] = simplify(c);           // b√c = (b·s)√r
  let num = a, den = b * s * r;         // a√r / (b·s·r)
  const g = gcd(num, den);
  return { num: num / g, rad: r, den: den / g };
}

export const weighted = (v, w) => v.reduce((s, x, i) => s + x * w[i], 0) / w.reduce((s, x) => s + x, 0);
export const geo = (a, b) => Math.sqrt(a * b);
