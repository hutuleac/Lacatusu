// Tabel periodic mic: perioadele 1–4, grupele principale (1, 2, 13–18), Z ≤ 20.
import { ELEMENTS, position } from './elements.js';
const COLS = [1, 2, 13, 14, 15, 16, 17, 18];
export const METALS = new Set([3, 4, 11, 12, 13, 19, 20]);
export const FAMILY = z => {
  const g = position(z).group;
  if (z === 1) return ['nemetal', '#5ad1ff'];
  if (g === 1) return ['metal alcalin', '#ff9f5e'];
  if (g === 2) return ['metal alcalino-pământos', '#ffd23f'];
  if (g === 17) return ['halogen', '#4ade9b'];
  if (g === 18) return ['gaz nobil', '#c08bff'];
  return METALS.has(z) ? ['metal', '#ff9f5e'] : ['nemetal', '#5ad1ff'];
};

// Construiește grila; `label(z)` decide ce scrie mic în celulă. Returnează celulele.
export function buildTable(host, { onPick, label = z => z } = {}) {
  host.classList.add('pt');
  host.innerHTML = '<span></span>' + COLS.map(g => `<span class="pt-h">${g}</span>`).join('') +
    [1, 2, 3, 4].map(p => `<span class="pt-h">${p}</span>` + COLS.map(g => {
      const z = ELEMENTS.findIndex((e, i) => e && position(i).period === p && position(i).group === g);
      if (z < 1) return '<span></span>';
      const [fam, col] = FAMILY(z);
      return `<button class="pt-c${METALS.has(z) ? ' metal' : ''}" data-z="${z}" style="--c:${col}" aria-label="${ELEMENTS[z][1]}, ${fam}"><small>${label(z)}</small><b>${ELEMENTS[z][0]}</b></button>`;
    }).join('')).join('');
  const cells = [...host.querySelectorAll('.pt-c')];
  cells.forEach(c => { const z = +c.dataset.z; const go = () => onPick?.(z, c); c.addEventListener('mouseenter', go); c.addEventListener('focus', go); c.addEventListener('click', go); });
  return cells;
}
