// Termoreglarea ca buclă de feedback negativ (model simplificat, pentru laborator).
// sub 36,5 °C corpul se încălzește, peste 37,5 °C se răcește
export const raspuns = t => t < 36.5 ? 'frig' : t > 37.5 ? 'cald' : 'normal';
// un pas: mediul adaugă `mediu` °C, corpul corectează 30% din abaterea față de 37 °C
export const pas = (t, mediu) => Math.round((t + mediu - .3 * (t - 37)) * 10) / 10;
