// Antebrațul ca pârghie: cotul e punctul de sprijin, bicepsul trage aproape de el, greutatea e în palmă.
// Antebraț orizontal, greutatea antebrațului neglijată; distanțe tipice pentru un adult.
export const ARM = { insert: 0.04, hand: 0.35, g: 10 };
// forța bicepsului, în newtoni, ca să țină masa m (kg) în palmă: F · d1 = G · d2
export const bicepsForce = (m, { insert, hand, g } = ARM) => m * g * hand / insert;
