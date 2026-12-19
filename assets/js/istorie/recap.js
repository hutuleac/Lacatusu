// Recapitulări: cronologie pe care o atingi și joc „pune în ordine”.
import { $, $$ } from './kit.js';

// E: [[an, eveniment], ...], în ordine; ax: SVG-ul, txt: caseta de text
export function mountCronologie(E, start = 0, ax = '#cAx', txt = '#cTxt') {
  const a0 = Math.floor(E[0][0] / 10) * 10, a1 = Math.ceil(E.at(-1)[0] / 10) * 10 || a0 + 10;
  const X = a => 24 + (a - a0) / (a1 - a0) * 352;
  const ticks = []; for (let a = a0; a <= a1; a += (a1 - a0) > 60 ? 20 : 10) ticks.push(a);
  const draw = k => {
    $(ax).innerHTML = '<line x1="20" y1="80" x2="380" y2="80" stroke="#2a3557" stroke-width="6" stroke-linecap="round"/>' +
      ticks.map(a => `<text x="${X(a)}" y="122" text-anchor="middle" font-size="12" fill="#6f7a95">${a}</text>`).join('') +
      E.map(([a], i) => `<g data-i="${i}" style="cursor:pointer"><circle cx="${X(a)}" cy="80" r="16" fill="transparent"/><circle cx="${X(a)}" cy="80" r="${i === k ? 9 : 6}" fill="${i === k ? '#ffd23f' : '#5ad1ff'}"/></g>`).join('') +
      `<text x="${Math.min(Math.max(X(E[k][0]), 40), 360)}" y="52" text-anchor="middle" font-size="16" font-weight="800" fill="#ffd23f">${E[k][0]}</text>`;
    $(txt).innerHTML = `<b>${E[k][0]}.</b> ${E[k][1]}`;
    $$(`${ax} g[data-i]`).forEach(g => g.onclick = () => draw(+g.dataset.i));
  };
  draw(start);
}

// O: [[eveniment, an], ...], în ordine cronologică
export function mountOrdine(O, box = '#oOpts', fbSel = '#oFb') {
  const el = $(box), fb = $(fbSel);
  const start = () => {
    let next = 0;
    fb.textContent = '';
    el.innerHTML = [...O].sort(() => Math.random() - .5).map(([t, a]) => `<button class="opt" data-a="${a}">${t}</button>`).join('');
    $$(`${box} .opt`).forEach(b => b.onclick = () => {
      if (b.disabled) return;
      if (+b.dataset.a === O[next][1]) {
        b.disabled = true; b.classList.add('right'); b.insertAdjacentHTML('beforeend', ` · <b>${b.dataset.a}</b>`); next++;
        if (next < O.length) { fb.textContent = 'Corect. Care urmează?'; return; }
        fb.innerHTML = 'Perfect: toate în ordine! <button class="btn ghost" data-again>Încă o dată</button>';
        fb.querySelector('[data-again]').onclick = start;
      } else {
        b.classList.add('wrong'); setTimeout(() => b.classList.remove('wrong'), 700);
        fb.textContent = 'Nu încă: caută un eveniment mai vechi.';
      }
    });
  };
  start();
}
