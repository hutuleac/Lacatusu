// Numere scrise ca în manual: virgulă zecimală, puteri ale lui 10.
export const fmt = (x, d = 2) => new Intl.NumberFormat('ro-RO', { maximumFractionDigits: d }).format(x);
const SUP = { '-': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };
export function sci(x, d = 4) {
  if (x === 0) return '0';
  const e = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** e;
  return `${fmt(m, d)} · 10${String(e).replace(/./g, c => SUP[c])}`;
}
