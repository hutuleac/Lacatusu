import { $, lesson, gone, lay, layers, mountLab, mountOrder, mountSort, mountWrite, tx } from './kit.js';
import { heure } from './gram.js';
const quest = lesson('situer-dans-le-temps');
const ceas = (h, m) => { const a = (h % 12 + m / 60) * Math.PI / 6, b = m * Math.PI / 30, p = (u, r) => `${(200 + r * Math.sin(u)).toFixed(1)}" y2="${(140 - r * Math.cos(u)).toFixed(1)}`; return `<line x1="200" y1="140" x2="${p(a, 44)}" stroke="#ffd23f" stroke-width="7" stroke-linecap="round"/><line x1="200" y1="140" x2="${p(b, 68)}" stroke="#5ad1ff" stroke-width="5" stroke-linecap="round"/>`; };
const fata = '<circle cx="200" cy="140" r="88" fill="none" stroke="#a9b4c9" stroke-width="4"/>' + Array.from({ length: 12 }, (_, i) => `<circle cx="${(200 + 76 * Math.sin(i * Math.PI / 6)).toFixed(1)}" cy="${(140 - 76 * Math.cos(i * Math.PI / 6)).toFixed(1)}" r="${i % 3 ? 2 : 4}" fill="#a9b4c9"/>`).join('');
const H = [[7, 0], [7, 15], [7, 30], [7, 45]];
layers('hero', fata + H.map(([h, m], i) => lay(i, (i < 3 ? gone(i + 1, ceas(h, m) + tx(200, 264, heure(h, m), '#e8edf7', 20)) : ceas(h, m) + tx(200, 264, heure(h, m), '#e8edf7', 20)))).join(''),
  [['Ora fixă', '#5ad1ff'], ['și un sfert', '#ffd23f'], ['și jumătate', '#4ade80'], ['fără un sfert', '#c084fc']], [['7:00', 'sept heures'], ['7:15', 'sept heures et quart'], ['7:30', 'sept heures et demie'], ['7:45', 'huit heures moins le quart']]);
const O = [1, 3, 7, 11, 12], M = [0, 10, 15, 30, 45, 55];
mountLab($('#lab'), [['Ora', O.map(String)], ['Minutele', M.map(m => ':' + String(m).padStart(2, '0'))]], (i, j) => ({ t: `Il est ${heure(O[i], M[j])}.`, ro: `Ceasul arată ${O[i]}:${String(M[j]).padStart(2, '0')}.`, e: M[j] > 30 ? 'După jumătate: ora următoare, *moins…*' : M[j] === 30 ? (O[i] === 12 ? '*midi* e masculin: *et demi*.' : '*et demie*') : M[j] === 15 ? '*et quart*' : M[j] ? 'Minutele vin direct după oră.' : 'Oră fixă.' }));
mountSort($('#sort'), {
  bins: [['m', 'le matin'], ['a', "l'après-midi"], ['s', 'le soir'], ['n', 'la nuit']],
  items: [['7:00, je me réveille.', 'm', 'Dimineața.'], ['8:15, le cours commence.', 'm', 'Dimineața.'], ['14:30, je joue au parc.', 'a', 'După-amiaza.'], ['16:30, je goûte.', 'a', 'Gustarea de după-amiază.'], ['19:30, on dîne.', 's', 'Seara.'], ['21:00, je lis au lit.', 's', 'Seara.'], ['3:00, toute la ville dort.', 'n', 'Noaptea.'], ['0:30, je rêve.', 'n', 'Noaptea.']],
});
mountOrder($('#ordine'), [
  { ro: 'E ora opt fără un sfert.', w: ['Il est', 'huit heures', 'moins', 'le quart'], x: ['et', 'sept heures'], e: '*moins le quart*' },
  { ro: 'Seara fac lecțiile.', w: ['Le soir,', 'je fais', 'mes devoirs'], ok: ['je fais mes devoirs le soir,'], x: ['dans'], e: '*le soir*, fără prepoziție.' },
]);
mountWrite($('#scrieQ'), [
  ['Scrie ora în litere: 10:15 → *Il est dix heures …*', ['et quart', 'Il est dix heures et quart', 'quinze', 'Il est dix heures quinze'], '*et quart*'],
  ['Scrie ora în litere: 3:30 → *Il est trois heures …*', ['et demie', 'Il est trois heures et demie', 'trente', 'Il est trois heures trente'], '*et demie*, cu *-e*.'],
  ['Scrie cu un cuvânt: ora 12 ziua.', ['midi', 'Il est midi'], 'Noaptea: *minuit*.'],
]);
quest();
