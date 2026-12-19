// Date istorice. România a trecut de la calendarul iulian (stil vechi) la cel gregorian (stil nou) în 1919.
// Între 1 martie 1900 și 28 februarie 2100 diferența e de 13 zile.
const LUNI = ['ianuarie', 'februarie', 'martie', 'aprilie', 'mai', 'iunie', 'iulie', 'august', 'septembrie', 'octombrie', 'noiembrie', 'decembrie'];
const utc = iso => Date.parse(iso + 'T00:00:00Z');
export const zile = (a, b) => Math.round((utc(b) - utc(a)) / 864e5);
export function stilNou(iso) {
  if (iso < '1900-03-01' || iso > '2100-02-15') throw new RangeError('doar între 1900 și 2100');
  const d = new Date(utc(iso)); d.setUTCDate(d.getUTCDate() + 13);
  return d.toISOString().slice(0, 10);
}
export const scrie = iso => { const [y, m, d] = iso.split('-'); return `${+d} ${LUNI[m - 1]} ${y}`; };
// scăderea procentuală de la a la b (ex. bursa: 381,17 → 41,22 puncte)
export const scadere = (a, b) => Math.round((a - b) / a * 1000) / 10;
