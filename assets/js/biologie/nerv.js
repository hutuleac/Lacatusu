// Calcule pentru sistemul nervos: viteza impulsului și somnul.
// timpul în care impulsul parcurge d metri cu viteza v (m/s)
export const timp = (d, v) => Math.round(d / v * 1e6) / 1e6;
// ora de culcare: ora de trezire minus orele de somn
export function culcare(trezire, ore) {
  const [h, m] = trezire.split(':').map(Number);
  const t = ((h * 60 + m - Math.round(ore * 60)) % 1440 + 1440) % 1440;
  return `${String(Math.floor(t / 60)).padStart(2, '0')}:${String(t % 60).padStart(2, '0')}`;
}
// orele de somn recomandate: 6–12 ani 9–12 h, 13–18 ani 8–10 h (American Academy of Sleep Medicine, 2016)
export const somnOre = varsta => varsta <= 12 ? [9, 12] : [8, 10];
