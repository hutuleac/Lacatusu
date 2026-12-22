// Citește numărul scris de copil: „24,32”, „1.234,5”, „2 500”, „−3”, „3/4”, „1 1/2”. Orice altceva dă NaN, nu o citire pe jumătate.
const N = '(?:\\d+(?:[.,]\\d*)?|[.,]\\d+)', ONE = new RegExp(`^${N}$`), FRAC = new RegExp(`^(${N})/(${N})$`), MII = /^\d{1,3}(\.\d{3})+(,\d+)?$/;
export function parseNum(s) {
  s = String(s).trim().replace(/[−–]/g, '-');
  const sg = s[0] === '-' ? -1 : 1; s = s.replace(/^[-+]\s*/, '');
  const mix = s.match(/^(\d+)\s+(\d+)\s*\/\s*(\d+)$/);
  if (mix && +mix[3]) return sg * (+mix[1] + mix[2] / mix[3]);
  s = s.replace(/\s/g, '');
  // punct la mii doar când nu poate fi zecimal: „1.234,5”, „1.000.000”
  if (MII.test(s) && (s.includes(',') || s.split('.').length > 2)) s = s.replace(/\./g, '');
  const n = x => +x.replace(',', '.'), f = s.match(FRAC);
  if (f) return n(f[2]) ? sg * n(f[1]) / n(f[2]) : NaN;
  return ONE.test(s) ? sg * n(s) : NaN;
}
// fără unitatea cerută, dacă a scris-o și copilul
export const dropUnit = (s, u) => { s = String(s).trim(); return u && s.endsWith(u) ? s.slice(0, -u.length) : s; };
// „1.500” poate fi 1 500 sau 1,5: îl acceptăm în ambele citiri
export function sameNum(s, a, tol = 0.001, u = '') {
  s = dropUnit(s, u); const near = v => Math.abs(v - a) <= tol + 1e-9;
  return near(parseNum(s)) || (/^\s*[-+−–]?\s*[1-9]\d{0,2}\.\d{3}\s*$/.test(s) && near(parseNum(s.replace('.', ''))));
}
export const NOT_NUM = s => String(s).trim() ? 'Scrie doar numărul, de exemplu 2,5 sau 3/4.' : 'Scrie întâi un răspuns în căsuță.';
