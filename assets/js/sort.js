// Joc de sortare: atingi un cartonaș, apoi cutia potrivită. Fiecare cartonaș are explicația lui.
import { $, $$, shuffle } from './common.js';

export function mountSort(root, { bins, items, lang = '', done = 'Gata, toate la locul lor!' }) {
  root.innerHTML = `<div class="panel"><div class="picker" data-pool></div>
    <div class="cases bins" style="grid-template-columns:repeat(${bins.length},1fr);margin-top:14px">${bins.map(([k, t]) =>
      `<button class="case" data-bin="${k}" style="cursor:pointer;color:inherit;font:inherit;text-align:left;min-height:110px"><b>${t}</b><div class="picker" data-got></div></button>`).join('')}</div>
    <div class="fb" aria-live="polite"></div><button class="btn ghost" data-reset hidden>Încă o dată</button></div>`;
  const pool = $('[data-pool]', root), fb = $('.fb', root);
  let sel = null, errors = 0;
  function start() {
    pool.innerHTML = ''; $$('[data-got]', root).forEach(g => g.innerHTML = ''); errors = 0; fb.textContent = ''; $('[data-reset]', root).hidden = true;
    shuffle(items).forEach(([t, k, why]) => { const b = document.createElement('button'); b.className = 'chip'; b.textContent = t; b.lang = lang; b.dataset.k = k; b.dataset.why = why;
      b.onclick = () => { $$('.chip', pool).forEach(x => x.setAttribute('aria-pressed', x === b)); sel = b; }; pool.append(b); });
  }
  $$('[data-bin]', root).forEach(bin => bin.onclick = () => {
    if (!sel) { fb.className = 'fb'; fb.textContent = 'Întâi apasă pe un cartonaș de sus, apoi pe cutie.'; return; }
    if (sel.dataset.k === bin.dataset.bin) {
      // în cutie rămâne doar textul: un buton în interiorul altui buton ar opri atingerea cutiei
      const got = document.createElement('span'); got.className = 'chip'; got.textContent = sel.textContent; got.lang = lang; sel.remove(); $('[data-got]', bin).append(got); fb.className = 'fb ok';
      fb.textContent = pool.children.length ? `Da: ${sel.textContent}. ${sel.dataset.why}` : `${done} ${errors ? `Ai greșit de ${errors} ori pe drum.` : 'Fără nicio greșeală.'}`;
      if (!pool.children.length) $('[data-reset]', root).hidden = false;
    } else {
      errors++; fb.className = 'fb no'; fb.textContent = `Nu chiar: ${sel.textContent}. ${sel.dataset.why}`;
      const s = sel; s.setAttribute('aria-pressed', false); s.classList.add('shake'); setTimeout(() => s.classList.remove('shake'), 400);
    }
    sel = null;
  });
  $('[data-reset]', root).onclick = start;
  start();
}
