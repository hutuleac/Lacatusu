// Unde mecanice și sunet, unitatea 6.
export const SOUND = { aer: 340, apa: 1480, otel: 5000 };
export const frequency = T => 1 / T;
// perioada pendulului simplu, pentru unghiuri mici
export const pendulum = (l, g = 9.8) => 2 * Math.PI * Math.sqrt(l / g);
export const wavelength = (v, f) => v / f;
// ecoul: sunetul merge până la obstacol și înapoi
export const echo = (t, v = SOUND.aer) => v * t / 2;
export const audible = f => f >= 20 && f <= 20000;
