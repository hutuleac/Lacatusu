import { $, fmt, layers, lesson, lay, tx, ln } from './kit.js';
import { fourth } from './asem.js';
import { mountSort } from '../sort.js';
const quest = lesson('criterii-asemanare');
// om și copac schematici, cu picioarele la y0 și înălțimea dată în pixeli
const man = (x, y0, h) => `<circle cx="${x}" cy="${y0 - h + h * .12}" r="${h * .12}" fill="#ffd23f"/>` + ln([x, y0 - h * .76], [x, y0 - h * .4], '#ffd23f', 3) + ln([x, y0 - h * .4], [x - h * .12, y0], '#ffd23f', 3) + ln([x, y0 - h * .4], [x + h * .12, y0], '#ffd23f', 3) + ln([x - h * .16, y0 - h * .5], [x, y0 - h * .68], '#ffd23f', 3) + ln([x + h * .16, y0 - h * .5], [x, y0 - h * .68], '#ffd23f', 3);
const tree = (x, y0, h) => ln([x, y0], [x, y0 - h * .4], '#a9b4c9', 6) + `<ellipse cx="${x}" cy="${y0 - h * .65}" rx="${Math.min(h * .24, 34)}" ry="${h * .35}" fill="#2f8f5b"/>`;

/* ---------- Hero: 1,6 m și umbra de 2 m; copacul cu umbra de 10 m ---------- */
{
  const h = 1.6, u = 2, U = 10, H = fourth(u, h, U), s = 25, y = 270, x1 = 25, x2 = 125;
  layers('heroCA',
    ln([10, y], [390, y], '#a9b4c9', 3) + man(x1, y, h * s) + tree(x2, y, H * s) +
    lay(1, ln([x1, y - h * s], [x1 + u * s, y], '#ff9f43', 2.5) + ln([x2, y - H * s], [x2 + U * s, y], '#ff9f43', 2.5) + ln([x1, y], [x1 + u * s, y], '#5ad1ff', 6) + ln([x2, y], [x2 + U * s, y], '#5ad1ff', 6)) +
    lay(2, tx(x1 + 26, y + 26, '2 m', '#5ad1ff', 16) + tx(x2 + U * s / 2, y + 26, '10 m', '#5ad1ff', 16) + tx(38, y - h * s - 10, '1,6 m', '#ffd23f', 16)) +
    lay(3, tx(300, 130, 'H/10 = 1,6/2', '#e8edf7', 18) + tx(300, 162, `H = ${H} m`, '#4ade9b', 22)),
    [['Tu și copacul'], ['Razele cad paralel', '#ff9f43'], ['Măsori pe jos', '#5ad1ff'], ['Copacul are 8 m', '#4ade9b']],
    [['Verticale', 'Tu și copacul stați vertical: două unghiuri drepte.'], ['Razele', 'Razele de soare fac același unghi cu solul. Două unghiuri congruente: triunghiuri asemenea (UU).'],
      ['Umbrele', 'Umbra ta: 2 m. Umbra copacului, la aceeași oră: 10 m. Tu ai 1,6 m.'], ['Proporția', 'H/10 = 1,6/2 = 0,8, deci H = 8 m.']]);
}

/* ---------- Laborator ---------- */
{
  const draw = () => {
    const h = +$('#caH').value, u = +$('#caU').value, U = +$('#caC').value, H = fourth(u, h, U); [['caH', h], ['caU', u], ['caC', U]].forEach(([i, v]) => $(`#${i}v`).textContent = fmt(v, 1));
    const s = Math.min(300 / (U + u + 1.5), 185 / Math.max(H, h)), y = 215, x1 = 22, x2 = x1 + (u + 1.5) * s;
    $('#caLab').innerHTML = ln([5, y], [355, y], '#a9b4c9', 3) + man(x1, y, h * s) + tree(x2, y, H * s) + ln([x1, y - h * s], [x1 + u * s, y], '#ff9f43', 2) + ln([x2, y - H * s], [x2 + U * s, y], '#ff9f43', 2) +
      ln([x1, y], [x1 + u * s, y], '#5ad1ff', 5) + ln([x2, y], [x2 + U * s, y], '#5ad1ff', 5) + tx(x2 + U * s / 2, y + 24, `${fmt(U, 1)} m`, '#5ad1ff', 15);
    const ex = Math.abs(H * 100 - Math.round(H * 100)) < 1e-9;
    $('#caOut').textContent = `H ${ex ? '=' : '≈'} ${fmt(H, 2)} m`; $('#caWhy').textContent = `H/${fmt(U, 1)} = ${fmt(h, 1)}/${fmt(u, 1)}, deci H = ${fmt(U, 1)} · ${fmt(h, 1)} : ${fmt(u, 1)}.`;
  };
  ['caH', 'caU', 'caC'].forEach(i => $('#' + i).oninput = draw); draw();
}

mountSort($('#sortCA'), {
  bins: [['u', 'UU'], ['l', 'LUL'], ['3', 'LLL'], ['n', 'Nu sunt asemenea']],
  items: [['30° și 80°; 30° și 80°', 'u', 'Două unghiuri congruente.'], ['40° și 60°; 60° și 80°', 'u', 'Al treilea unghi al primului este 80°.'], ['dreptunghice, cu câte un unghi de 25°', 'u', 'Unghiul drept și cel de 25°.'],
    ['2, 3, 4; 6, 9, 12', '3', 'Rapoartele sunt toate 1/3.'], ['5, 5, 8; 10, 10, 16', '3', 'Rapoartele sunt toate 1/2.'],
    ['2 și 3, cu 50° între ele; 4 și 6, cu 50° între ele', 'l', '2/4 = 3/6 și unghiul dintre laturi e același.'], ['unghi comun A; AM/AB = AN/AC', 'l', 'Două laturi proporționale și unghiul comun dintre ele.'],
    ['3, 4, 5; 5, 6, 7', 'n', '3/5 ≠ 4/6.'], ['unghiuri 50°, 60°; 50°, 80°', 'n', 'Al treilea unghi: 70° la primul, 50° la al doilea.']],
});

quest();
