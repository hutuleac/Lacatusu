// Testul riglei: rigla cade liber, d = g · t² / 2, deci timpul de reacție e t = √(2d / g).
export const G = 9.8;
export const dropDistance = t => G * t * t / 2;       // metri, după t secunde
export const reactionTime = d => Math.sqrt(2 * d / G); // secunde, pentru d metri
