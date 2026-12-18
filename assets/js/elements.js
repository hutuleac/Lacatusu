// Date și reguli pure pentru atom (fără DOM), ca să poată fi testate.
export const ELEMENTS = [
  null,
  ['H','hidrogen',0],['He','heliu',2],['Li','litiu',4],['Be','beriliu',5],['B','bor',6],
  ['C','carbon',6],['N','azot',7],['O','oxigen',8],['F','fluor',10],['Ne','neon',10],
  ['Na','sodiu',12],['Mg','magneziu',12],['Al','aluminiu',14],['Si','siliciu',14],['P','fosfor',16],
  ['S','sulf',16],['Cl','clor',18],['Ar','argon',22],['K','potasiu',20],['Ca','calciu',20],
];
export const MAX_Z = 20;

export const element = z => {
  const e = ELEMENTS[z];
  return e ? { z, sym: e[0], name: e[1], n: e[2] } : null;
};

// Straturile K, L, M, N umplute 2, 8, 8, 2 (modelul din manual pentru Z ≤ 20).
export function shells(electrons) {
  const cap = [2, 8, 8, 2], out = [];
  let left = Math.max(0, electrons);
  for (const c of cap) { if (!left) break; const k = Math.min(c, left); out.push(k); left -= k; }
  return out;
}

export function describe(p, n, e) {
  const el = element(p);
  const charge = p - e;
  return {
    el,
    A: p + n,
    charge,
    kind: !p ? 'nimic' : charge === 0 ? 'atom' : charge > 0 ? 'ion pozitiv' : 'ion negativ',
    chargeLabel: charge === 0 ? '' : (Math.abs(charge) > 1 ? Math.abs(charge) : '') + (charge > 0 ? '+' : '−'),
  };
}

// Mase atomice rotunjite, ca în manual (clorul 35,5).
export const MASS = { H: 1, He: 4, Li: 7, Be: 9, B: 11, C: 12, N: 14, O: 16, F: 19, Ne: 20, Na: 23, Mg: 24, Al: 27, Si: 28, P: 31, S: 32, Cl: 35.5, Ar: 40, K: 39, Ca: 40, Fe: 56, Cu: 64, Zn: 65, Br: 80, Ag: 108, I: 127 };

// Poziția în tabel pentru Z ≤ 20: perioada = straturi ocupate; grupa din electronii de valență.
export function position(z) {
  const s = shells(z), v = s[s.length - 1];
  const group = z === 2 ? 18 : v <= 2 ? v : v + 10;
  return { period: s.length, group, valence: v };
}

// „Fe2O3” → [['Fe',2],['O',3]]; acceptă și indici unicode (Fe₂O₃).
export function parseFormula(f) {
  const t = f.replace(/[₀-₉]/g, c => String(c.charCodeAt(0) - 8320));
  return [...t.matchAll(/([A-Z][a-z]?)(\d*)/g)].map(m => [m[1], +(m[2] || 1)]);
}
export const molarMass = f => parseFormula(f).reduce((s, [el, n]) => s + MASS[el] * n, 0);
export const sub = n => n === 1 ? '' : String(n).replace(/\d/g, d => '₀₁₂₃₄₅₆₇₈₉'[d]);
export const gcd = (a, b) => b ? gcd(b, a % b) : a;
// Formula din valențe: indicii „în cruce”, simplificați.
export function crossFormula(a, va, b, vb) {
  const g = gcd(va, vb); const na = vb / g, nb = va / g;
  return { na, nb, text: a + sub(na) + b + sub(nb) };
}
