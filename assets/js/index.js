import { ELEMENTS } from './elements.js';
import { loadProgress } from './common.js';
import { initFx } from './fx.js';
const strip = document.getElementById('strip'), info = document.getElementById('stripInfo');
if (strip) ELEMENTS.forEach((e, z) => {
  if (!e) return;
  const b = document.createElement('button'); b.className = 'chip'; b.textContent = e[0];
  const say = () => info.textContent = `${e[0]} · ${e[1]} · Z = ${z}: ${z} protoni și ${z} electroni, ${e[2]} neutroni în varianta cea mai răspândită.`;
  b.onmouseenter = b.onfocus = b.onclick = say; strip.append(b);
});

// Progres: eticheta fiecărei lecții, bara fiecărei unități, butonul „Continuă”
const p = loadProgress(), links = [...document.querySelectorAll('[data-l]')];
links.forEach(a => {
  const r = p[a.dataset.l]; if (!r) return;
  const st = a.querySelector('.st');
  st.textContent = r.grade ? `Nota maximă: ${r.grade}` : `Misiune: ${r.best}/${r.total}`; st.classList.add('ok');
});
document.querySelectorAll('.usec').forEach(sec => {
  const all = sec.querySelectorAll('[data-l]'), done = [...all].filter(a => p[a.dataset.l]).length;
  const tile = document.querySelector(`.utile[data-u="${sec.dataset.u}"]`);
  tile.querySelector('.ubar i').style.width = `${100 * done / all.length}%`;
  tile.querySelector('.uprog').textContent = done ? `Făcute: ${done} din ${all.length}` : 'Neîncepută';
});
const lastDone = links.findLastIndex(a => p[a.dataset.l]);
if (lastDone >= 0 && links[lastDone + 1]) {
  const resume = document.getElementById('resume');
  resume.href = links[lastDone + 1].getAttribute('href');
  resume.textContent = `Continuă: ${links[lastDone + 1].querySelector('b').textContent} →`;
}

// Căutare: ascunde cardurile și unitățile care nu se potrivesc
const norm = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const q = document.getElementById('q'), none = document.getElementById('none');
links.forEach(a => a.dataset.k = norm(a.textContent));
q.oninput = () => {
  const t = norm(q.value.trim());
  let any = false;
  document.querySelectorAll('.usec').forEach(sec => {
    let hit = 0;
    sec.querySelectorAll('[data-l]').forEach(a => { const ok = !t || a.dataset.k.includes(t); a.parentElement.hidden = !ok; hit += ok; });
    sec.hidden = !hit; any ||= !!hit;
  });
  none.hidden = any;
  document.querySelector('.utiles').hidden = !!t;
};
q.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); document.querySelector('.usec:not([hidden]) li:not([hidden]) a')?.focus(); } };
initFx();
