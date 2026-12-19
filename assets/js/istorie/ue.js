// Statele membre ale Comunităților Europene / Uniunii Europene, după anul aderării.
// Marea Britanie a ieșit pe 31 ianuarie 2020.
export const ADERARI = {
  1957: ['Belgia', 'Franța', 'Germania (de Vest)', 'Italia', 'Luxemburg', 'Țările de Jos'],
  1973: ['Danemarca', 'Irlanda', 'Marea Britanie'],
  1981: ['Grecia'],
  1986: ['Portugalia', 'Spania'],
  1995: ['Austria', 'Finlanda', 'Suedia'],
  2004: ['Cipru', 'Cehia', 'Estonia', 'Ungaria', 'Letonia', 'Lituania', 'Malta', 'Polonia', 'Slovacia', 'Slovenia'],
  2007: ['Bulgaria', 'România'],
  2013: ['Croația'],
};
export const IESIRI = { 2020: ['Marea Britanie'] };
export function membri(an) {
  const m = new Set();
  for (const [a, s] of Object.entries(ADERARI)) if (+a <= an) s.forEach(x => m.add(x));
  for (const [a, s] of Object.entries(IESIRI)) if (+a <= an) s.forEach(x => m.delete(x));
  return [...m];
}
