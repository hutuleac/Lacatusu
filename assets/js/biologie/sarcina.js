// Sarcina: cam 38 de săptămâni (266 de zile) de la fecundație. Medicii numără de la ultima menstruație,
// cu circa două săptămâni mai devreme, de aceea spun „40 de săptămâni”.
export function nastere(fecundatie) {
  const d = new Date(fecundatie + 'T00:00:00Z');
  d.setUTCDate(d.getUTCDate() + 266);
  return d.toISOString().slice(0, 10);
}
export const saptamana = zile => Math.floor(zile / 7) + 2;
