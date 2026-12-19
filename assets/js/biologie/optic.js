// Ochiul redus, în dioptrii: unde se formează imaginea față de retină.
// Retina e la 1/D metri de cristalin (ochi normal: D = 60). Cristalinul poate merge de la 60 la 64 de dioptrii:
// cele 4 dioptrii de acomodare aduc punctul apropiat la 25 cm, ca la ochiul normal.
export const EYES = { normal: 60, miop: 57, hipermetrop: 63 };
export const RELAX = 60, ACC = 4;
// u: distanța obiectului în metri (Infinity = departe); lens: dioptriile ochelarilor (+ convergentă, − divergentă)
export function focus(eye, u, lens = 0) {
  const d = 1 / EYES[eye], vergence = u === Infinity ? 0 : 1 / u;
  const need = 1 / d + vergence;               // puterea totală care ar pune imaginea pe retină
  const cryst = Math.min(RELAX + ACC, Math.max(RELAX, need - lens));
  const v = 1 / (cryst + lens - vergence);     // unde cade de fapt imaginea
  return { d, v, cryst, sharp: Math.abs(v - d) < 1e-4, where: v < d - 1e-4 ? 'înainte' : v > d + 1e-4 ? 'după' : 'pe' };
}
