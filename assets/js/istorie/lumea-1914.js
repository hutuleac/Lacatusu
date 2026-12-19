import { $, $$, lesson } from './kit.js';
const quest = lesson('lumea-1914', 10, ['aliantele', 'primul-razboi', 'romania-razboi', 'tratatele']);

/* ---------- Cronologia ---------- */
// [an, eveniment]
const E = [
  [1882, 'Tripla Alianță: Germania, Austro-Ungaria, Italia.'],
  [1894, 'Alianța dintre Franța și Rusia.'],
  [1907, 'Tripla Înțelegere (Antanta): Franța, Rusia, Marea Britanie.'],
  [1913, 'Pacea de la București încheie al doilea război balcanic.'],
  [1914, '28 iunie: atentatul de la Sarajevo. 28 iulie: începe războiul. România rămâne neutră.'],
  [1916, 'Verdun și Somme. România intră în război alături de Antanta.'],
  [1917, 'SUA intră în război; Rusia iese. Mărăști, Mărășești, Oituz.'],
  [1918, '11 noiembrie: armistițiul. Marea Unire: Basarabia, Bucovina, Transilvania.'],
  [1919, 'Conferința de pace de la Paris. Tratatul de la Versailles.'],
  [1920, 'Tratatul de la Trianon. Liga Națiunilor.'],
];
const X = a => 24 + (a - 1880) / 40 * 352;
const draw = k => {
  $('#cAx').innerHTML = '<line x1="20" y1="80" x2="380" y2="80" stroke="#2a3557" stroke-width="6" stroke-linecap="round"/>' +
    [1880, 1890, 1900, 1910, 1920].map(a => `<text x="${X(a)}" y="122" text-anchor="middle" font-size="12" fill="#6f7a95">${a}</text>`).join('') +
    E.map(([a], i) => `<g data-i="${i}" style="cursor:pointer"><circle cx="${X(a)}" cy="80" r="16" fill="transparent"/><circle cx="${X(a)}" cy="80" r="${i === k ? 9 : 6}" fill="${i === k ? '#ffd23f' : '#5ad1ff'}"/></g>`).join('') +
    `<text x="${Math.min(Math.max(X(E[k][0]), 40), 360)}" y="52" text-anchor="middle" font-size="16" font-weight="800" fill="#ffd23f">${E[k][0]}</text>`;
  $('#cTxt').innerHTML = `<b>${E[k][0]}.</b> ${E[k][1]}`;
  $$('#cAx g[data-i]').forEach(g => g.onclick = () => draw(+g.dataset.i));
};
draw(4);

/* ---------- Pune în ordine ---------- */
{
  const O = [['Tripla Alianță', 1882], ['Atentatul de la Sarajevo', 1914], ['Bătălia de la Mărășești', 1917], ['Adunarea de la Alba Iulia', 1918], ['Tratatul de la Trianon', 1920]];
  const box = $('#oOpts'), fb = $('#oFb');
  const start = () => {
    let next = 0;
    fb.textContent = '';
    box.innerHTML = [...O].sort(() => Math.random() - .5).map(([t, a]) => `<button class="opt" data-a="${a}">${t}</button>`).join('');
    $$('#oOpts .opt').forEach(b => b.onclick = () => {
      if (b.disabled) return;
      if (+b.dataset.a === O[next][1]) {
        b.disabled = true; b.classList.add('right'); b.insertAdjacentHTML('beforeend', ` · <b>${b.dataset.a}</b>`); next++;
        if (next < O.length) { fb.textContent = 'Corect. Care urmează?'; return; }
        fb.innerHTML = 'Perfect: toate în ordine! <button class="btn ghost" id="oAgain">Încă o dată</button>';
        $('#oAgain').onclick = start;
      } else {
        b.classList.add('wrong'); setTimeout(() => b.classList.remove('wrong'), 700);
        fb.textContent = 'Nu încă: caută un eveniment mai vechi.';
      }
    });
  };
  start();
}

quest();
