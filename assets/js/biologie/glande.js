// Glicemia și pulsul, calculate (lecțiile despre pancreas și suprarenale).
// 1 g/l = 100 mg/dl. Pragurile pe nemâncate: sub 70 scăzută, 70–99 normală, 100–125 prediabet, de la 126 diabet.
export const toGL = mgdl => Math.round(mgdl) / 100;
export const glicemie = mgdl => mgdl < 70 ? 'scăzută' : mgdl < 100 ? 'normală' : mgdl < 126 ? 'prediabet' : 'diabet';
// bătăi numărate în 15 secunde -> bătăi pe minut
export const puls = n15 => n15 * 4;
