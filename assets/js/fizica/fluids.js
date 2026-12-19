// Statica fluidelor: formulele din manual, în unități SI (g = 10 N/kg, ca la clasă).
export const G = 10;
export const RHO = { apa: 1000, sarata: 1200, alcool: 800, mare: 1025, aur: 19300, argint: 10500, gheata: 917 };
// forța arhimedică: F = ρ_f · V_f · g
export const buoyancy = (rhoF, V, g = G) => rhoF * V * g;
// greutatea aparentă: ce arată dinamometrul cu corpul în lichid
export const apparent = (rhoC, rhoF, V, sub = 1, g = G) => rhoC * V * g - buoyancy(rhoF, V * sub, g);
// partea scufundată a unui corp care plutește (1 = se scufundă de tot)
export const floatFraction = (rhoC, rhoF) => Math.min(1, rhoC / rhoF);
// volumul unei coroane de masă m, cu fracțiunea p de argint (restul aur)
export const crownVolume = (m, p) => m * (1 - p) / RHO.aur + m * p / RHO.argint;
// presiunea: p = F / S; hidrostatică: p = ρ · g · h
export const pressure = (F, S) => F / S;
export const hydro = (rho, h, g = G) => rho * g * h;
// presa hidraulică: F₂ = F₁ · S₂ / S₁
export const press = (F1, S1, S2) => F1 * S2 / S1;
// atmosfera standard (15 °C la nivelul mării): presiunea la altitudinea h, în Pa
export const P0 = 101325;
export const atmosphere = h => P0 * (1 - 2.25577e-5 * h) ** 5.25588;
// înălțimea coloanei de lichid care echilibrează presiunea p
export const column = (p, rho, g = 9.8) => p / (rho * g);
