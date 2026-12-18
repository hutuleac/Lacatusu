import { ELEMENTS } from './elements.js';
import { loadProgress } from './common.js';
import { initFx } from './fx.js';
const strip = document.getElementById('strip'), info = document.getElementById('stripInfo');
ELEMENTS.forEach((e, z) => {
  if (!e) return;
  const b = document.createElement('button'); b.className = 'chip'; b.textContent = e[0];
  const say = () => info.textContent = `${e[0]} · ${e[1]} · Z = ${z}: ${z} protoni și ${z} electroni, ${e[2]} neutroni în varianta cea mai răspândită.`;
  b.onmouseenter = b.onfocus = b.onclick = say; strip.append(b);
});
const p = loadProgress();
document.querySelectorAll('[data-l]').forEach(a => {
  const r = p[a.dataset.l]; if (!r) return;
  const st = a.querySelector('.st');
  st.textContent = r.grade ? `Nota maximă: ${r.grade}` : `Misiune: ${r.best}/${r.total}`; st.classList.add('ok');
});
initFx();
