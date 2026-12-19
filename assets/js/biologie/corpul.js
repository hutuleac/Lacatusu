import { $, $$, cap, swap, setAttrs, mountSteps, lesson } from './kit.js';
import { mountSort } from '../sort.js';
const quest = lesson('corpul');

/* ---------- Antet: niveluri ---------- */
{
  const cel = (x, y, r, c) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" opacity=".8"/><circle cx="${x}" cy="${y}" r="${r / 3}" fill="#0b1020"/>`;
  const S = [
    ['lCe', 'celula', '#ffd23f', cel(60, 150, 18, '#ffd23f')],
    ['lTe', 'țesutul', '#ff8f84', Array.from({ length: 9 }, (_, i) => cel(110 + (i % 3) * 18, 132 + Math.floor(i / 3) * 18, 8, '#ff8f84')).join('')],
    ['lOr', 'organul: stomacul', '#ff6b5e', '<path d="M200 120 C240 110 262 140 250 170 C240 196 200 196 196 172 C194 160 210 156 214 146 C214 136 204 132 200 120z" fill="#ff6b5e"/>'],
    ['lSi', 'sistemul digestiv', '#3ddc84', '<path d="M310 70 V110 M300 120 C330 112 340 140 326 160 M300 170 h50 v20 h-50 v20 h50" stroke="#3ddc84" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'],
  ];
  $('#heroCo').innerHTML = S.map(([id, , , g]) => `<g id="${id}" opacity="0">${g}</g>`).join('') + S.map(([, t, c], i) => cap('o' + i, t, c, i ? 0 : 1, 200, 40)).join('') +
    '<text x="200" y="270" text-anchor="middle" font-size="13" fill="#a9b4c9">celulă → țesut → organ → sistem → organism</text>';
  mountSteps($('#heroCo').parentElement, {
    steps: [
      ['Celula', 'Cea mai mică parte vie: o celulă a peretelui stomacului.'],
      ['Țesutul', 'Multe celule la fel, cu același rol, formează un țesut.'],
      ['Organul', 'Mai multe țesuturi formează un organ: stomacul.'],
      ['Sistemul', 'Organele care lucrează împreună formează un sistem: gura, esofagul, stomacul, intestinele.'],
    ],
    build(tl) {
      S.forEach(([id], i) => { const s = 's' + i; tl.addLabel(s).to('#' + id, { opacity: 1, duration: .5 }, s); if (i) swap(tl, '#o' + (i - 1), '#o' + i, s); });
      tl.addLabel('s4', '+=.2');
    },
    final() { setAttrs(S.map(([id]) => '#' + id).join(','), { opacity: 1 }); setAttrs('#o0', { opacity: 0 }); setAttrs('#o3', { opacity: 1 }); },
  });
}

/* ---------- Harta organelor (privit din față: dreapta omului = stânga desenului) ---------- */
{
  const O = [
    ['Plămânii', '#9fdcff', 'toracică', 'Doi, de o parte și de alta a inimii; cel drept are trei lobi, cel stâng doi, ca să facă loc inimii.', '<path d="M100 70 C70 90 64 160 80 190 L134 180 L134 80z M200 70 C230 90 236 160 220 190 L166 180 L166 80z"/>'],
    ['Inima', '#ff6b5e', 'toracică', 'Între plămâni, în spatele sternului, cu vârful spre stânga.', '<path d="M150 110 c-24 -18 -40 14 6 48 c40 -26 26 -58 0 -46z" transform="translate(10 0)"/>'],
    ['Diafragma', '#e9c46a', 'între torace și abdomen', 'Mușchiul în formă de cupolă care desparte toracele de abdomen.', '<path d="M64 196 C110 176 190 176 236 196 L236 204 C190 186 110 186 64 204z"/>'],
    ['Ficatul', '#b5651d', 'abdominală', 'Cel mai mare organ intern, în dreapta, sub diafragmă.', '<path d="M70 206 C110 200 160 204 170 214 C150 236 110 250 76 242z"/>'],
    ['Stomacul', '#ff8f84', 'abdominală', 'În stânga, sub diafragmă.', '<path d="M176 210 C214 200 236 224 226 250 C214 272 182 268 180 250 C178 238 196 236 196 226 C194 218 180 220 176 210z"/>'],
    ['Pancreasul', '#3ddc84', 'abdominală', 'În spatele stomacului, culcat de-a curmezișul.', '<path d="M120 262 C150 254 190 256 214 262 L212 272 C186 268 150 268 122 274z"/>'],
    ['Intestinul gros', '#c9a27e', 'abdominală și pelviană', 'Ca o ramă în jurul intestinului subțire.', '<path d="M86 340 V272 H214 V340" stroke="#c9a27e" stroke-width="16" fill="none" stroke-linejoin="round"/>'],
    ['Intestinul subțire', '#ffd23f', 'abdominală', 'Lung de câțiva metri, strâns în anse la mijlocul abdomenului.', '<path d="M104 290 h90 v12 h-90 v12 h90 v12 h-90" stroke="#ffd23f" stroke-width="8" fill="none" stroke-linejoin="round"/>'],
    ['Rinichii', '#b68cff', 'abdominală', 'Doi, lipiți de peretele din spate, de o parte și de alta a coloanei; cel drept puțin mai jos, sub ficat.', '<ellipse cx="104" cy="246" rx="11" ry="18"/><ellipse cx="196" cy="240" rx="11" ry="18"/>'],
    ['Vezica urinară', '#5ad1ff', 'pelviană', 'Jos, în bazin, în spatele oaselor pubiene.', '<ellipse cx="150" cy="366" rx="20" ry="14"/>'],
  ];
  const draw = sel => {
    $('#cHarta').innerHTML = `<path d="M90 30 C110 20 190 20 210 30 L246 60 C250 160 244 300 230 380 C200 400 100 400 70 380 C56 300 50 160 54 60z" fill="#1b2747" stroke="#a9b4c9" stroke-width="2"/>
      <text x="40" y="414" font-size="12" fill="#6f7a95">dreapta omului</text><text x="260" y="414" text-anchor="end" font-size="12" fill="#6f7a95">stânga omului</text>` +
      O.map(([n, c, , , g], i) => `<g data-i="${i}" fill="${c}" opacity="${sel === undefined || sel === i ? 1 : .3}" style="cursor:pointer">${g}</g>`).join('');
    $$('#cHarta g[data-i]').forEach(g => g.onclick = () => pick(+g.dataset.i));
  };
  const pick = i => {
    const [n, , cav, info] = O[i];
    draw(i);
    $('#cTxt').innerHTML = `<b>${n}</b> (cavitatea ${cav}): ${info}`;
    $$('#cParts .chip').forEach((c, k) => c.setAttribute('aria-pressed', k === i));
  };
  $('#cParts').innerHTML = O.map(([n]) => `<button class="chip">${n}</button>`).join('');
  $$('#cParts .chip').forEach((c, i) => c.onclick = () => pick(i));
  draw();
}

mountSort($('#sortCa'), {
  bins: [['c', 'Craniană'], ['t', 'Toracică'], ['a', 'Abdominală'], ['p', 'Pelviană']],
  items: [['encefalul', 'c', 'Apărat de oasele craniului.'], ['inima', 't', 'Între plămâni.'], ['plămânii', 't', 'Apărați de coaste.'], ['esofagul', 't', 'Trece prin torace spre stomac.'],
    ['ficatul', 'a', 'În dreapta, sub diafragmă.'], ['stomacul', 'a', 'În stânga, sub diafragmă.'], ['rinichii', 'a', 'Lipiți de peretele din spate al abdomenului.'], ['vezica urinară', 'p', 'Jos, în bazin.']],
});

quest();
