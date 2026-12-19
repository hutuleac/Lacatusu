// Un om schematic, la scară: 100 px = 1 m, picioarele pe linia y = 280.
// o.head, o.hands, o.jaw: cât de mari sunt capul, mâinile și picioarele, falca (1 = normal); o.legs: lungimea picioarelor
export function om(x, H, c = '#a9b4c9', o = {}) {
  const px = H * 100, top = 280 - px, r = px * .07 * (o.head || 1), leg = px * .47 * (o.legs || 1);
  const hip = 280 - leg, sh = top + 2 * r + px * .03, h = px * .028 * (o.hands || 1), j = r * .45 * (o.jaw || 1);
  const w = Math.max(3, px * .045);
  return `<g stroke="${c}" stroke-width="${w}" stroke-linecap="round" fill="${c}">
    <circle cx="${x}" cy="${top + r}" r="${r}" stroke="none"/><ellipse cx="${x}" cy="${top + 2 * r - j * .2}" rx="${j}" ry="${j * .55}" stroke="none"/>
    <line x1="${x}" y1="${sh - px * .02}" x2="${x}" y2="${hip}"/>
    <line x1="${x}" y1="${sh}" x2="${x - px * .14}" y2="${hip}"/><line x1="${x}" y1="${sh}" x2="${x + px * .14}" y2="${hip}"/>
    <circle cx="${x - px * .14}" cy="${hip}" r="${h}" stroke="none"/><circle cx="${x + px * .14}" cy="${hip}" r="${h}" stroke="none"/>
    <line x1="${x}" y1="${hip}" x2="${x - px * .08}" y2="${280 - h}"/><line x1="${x}" y1="${hip}" x2="${x + px * .08}" y2="${280 - h}"/>
    <ellipse cx="${x - px * .08 - h}" cy="${280 - h * .5}" rx="${h * 1.6}" ry="${h * .6}" stroke="none"/><ellipse cx="${x + px * .08 + h}" cy="${280 - h * .5}" rx="${h * 1.6}" ry="${h * .6}" stroke="none"/>
  </g>`;
}
// fundalul: podeaua și liniile de 1 m și 2 m
export const rigla = (x1 = 20, x2 = 380) => [1, 2].map(m => `<line x1="${x1}" y1="${280 - m * 100}" x2="${x2}" y2="${280 - m * 100}" stroke="#2a3557" stroke-dasharray="4 6"/><text x="${x1}" y="${276 - m * 100}" font-size="12" fill="#6f7a95">${m} m</text>`).join('') +
  `<line x1="${x1}" y1="280" x2="${x2}" y2="280" stroke="#a9b4c9" stroke-width="2"/>`;
