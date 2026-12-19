// Microscopul: mărirea totală = ocular × obiectiv; mărimea aparentă, în mm, a unui obiect de d µm.
export const marire = (ocular, obiectiv) => ocular * obiectiv;
export const aparent = (um, m) => Math.round(um * m) / 1000;
