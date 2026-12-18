// Laboratorul de ioni: atomul cedează sau acceptă electroni (folosit la metale și nemetale).
import { $, $$ } from './common.js';
import { element, shells, ELEMENTS } from './elements.js';
import { nucleus, shellsSVG, SPIN_CSS, COL } from './draw.js';

const NOBLE = { 2: 'heliul (He)', 10: 'neonul (Ne)', 18: 'argonul (Ar)' };
const L = ['K', 'L', 'M', 'N'];
export const ionLabel = (sym, q) => q === 0 ? sym : `${sym}${Math.abs(q) > 1 ? Math.abs(q) : ''}${q > 0 ? '⁺' : '⁻'}`.replace(/\d/g, d => '⁰¹²³⁴⁵⁶⁷⁸⁹'[d]);

export function mountIonLab(root, { list, start, missions = [], accept = false }) {
  root.innerHTML = `<div class="lab">
    <div><div class="seg" data-els role="group" aria-label="Atomul"></div>
      <svg viewBox="-200 -200 400 400" data-svg role="img" aria-label="Atomul și electronii lui" style="max-width:380px;margin:10px auto 0"></svg></div>
    <div class="ctrl">
      <div class="card-id" aria-live="polite"><div class="big" data-sym></div><div><b data-name></b><br><span class="mute" data-info></span></div></div>
      <div class="row"><button class="btn${accept ? ' ghost' : ''}" data-give>− Cedează un electron</button><button class="btn${accept ? '' : ' ghost'}" data-take>+ Acceptă un electron</button></div>
      <button class="btn ghost" data-reset style="justify-self:start">Înapoi la atom</button>
      <div class="def" data-status style="margin:0"></div>
      <div class="mission" data-mission aria-live="polite"></div>
    </div></div>`;
  let z = start, e = start, mi = 0;
  const seg = $('[data-els]', root), svg = $('[data-svg]', root);
  list.forEach(k => { const b = document.createElement('button'); b.textContent = ELEMENTS[k][0]; b.title = ELEMENTS[k][1]; b.onclick = () => { z = e = k; draw(); }; seg.append(b); });
  const flyOut = () => {
    const s = shells(e), R = [62, 104, 146, 184][s.length - 1], a = ((s[s.length - 1] - 1) / s[s.length - 1]) * Math.PI * 2 - Math.PI / 2;
    const c = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    c.setAttribute('r', 7); c.setAttribute('fill', COL.e); c.setAttribute('cx', R * Math.cos(a)); c.setAttribute('cy', R * Math.sin(a)); svg.append(c);
    c.animate([{ transform: 'translate(0,0)', opacity: 1 }, { transform: `translate(${Math.cos(a) * 160}px,${Math.sin(a) * 160}px)`, opacity: 0 }], { duration: 700, easing: 'cubic-bezier(.16,1,.3,1)' }).onfinish = () => c.remove();
  };
  $('[data-give]', root).onclick = () => { if (e > 0) { e--; draw(); flyOut(); } };
  $('[data-take]', root).onclick = () => { if (e < 20) { e++; draw(true); } };
  $('[data-reset]', root).onclick = () => { e = z; draw(); };

  function draw(arrived) {
    const el = element(z), q = z - e, s = shells(e);
    $$('button', seg).forEach((b, i) => b.setAttribute('aria-pressed', list[i] === z));
    svg.innerHTML = SPIN_CSS + nucleus(z, el.n, 6) + shellsSVG(s, { spin: false }) +
      (arrived ? (() => { const R = [62, 104, 146, 184][s.length - 1], k = s[s.length - 1], a = ((k - 1) / k) * Math.PI * 2 - Math.PI / 2; return `<circle cx="${R * Math.cos(a)}" cy="${R * Math.sin(a)}" r="9" fill="${COL.acc}"><animate attributeName="r" from="22" to="9" dur=".5s"/></circle>`; })() : '');
    $('[data-sym]', root).textContent = ionLabel(el.sym, q);
    $('[data-name]', root).textContent = q === 0 ? `atom de ${el.name}` : `ion ${q > 0 ? 'pozitiv' : 'negativ'} de ${el.name}`;
    $('[data-info]', root).textContent = `${z} protoni · ${e} electroni · ${s.map((k, i) => `${L[i]} ${k}`).join(', ')}`;
    const last = s[s.length - 1], full = e === 2 || last === 8;
    const st = $('[data-status]', root);
    if (q === 0) st.innerHTML = `Are <b>${shells(z).at(-1)}</b> electroni pe ultimul strat. ${last === 8 || z === 2 ? 'E deja un gaz nobil.' : 'Încă nu are configurație stabilă.'}`;
    else if (full && NOBLE[e]) st.innerHTML = `<b style="color:var(--ok)">Configurație stabilă!</b> ${ionLabel(el.sym, q)} are ${e} electroni, ca ${NOBLE[e]}. Sunt <b>specii izoelectronice</b>. Protonii au rămas ${z}, deci e tot ${el.name}.`;
    else st.innerHTML = `Sarcina ${q > 0 ? '+' : '−'}${Math.abs(q)}: ${q > 0 ? `${z} protoni (+) și doar ${e} electroni (−)` : `${e} electroni (−) și doar ${z} protoni (+)`}. ${Math.abs(q) > 3 ? '<b style="color:var(--bad)">Prea mulți electroni mutați: în realitate nu se întâmplă.</b>' : 'Încă nu e configurație de gaz nobil.'}`;
    const m = $('[data-mission]', root);
    if (mi < missions.length && missions[mi][1](z, e)) { m.classList.add('done'); m.textContent = '✓ ' + missions[mi][2]; mi++;
      setTimeout(() => { if (mi < missions.length) { m.classList.remove('done'); m.textContent = `Provocarea ${mi + 1}/${missions.length}: ${missions[mi][0]}`; } }, 2200); }
    else if (mi < missions.length && !m.classList.contains('done')) m.textContent = `Provocarea ${mi + 1}/${missions.length}: ${missions[mi][0]}`;
    else if (mi >= missions.length && missions.length) { m.classList.add('done'); m.textContent = '✓ Toate provocările rezolvate.'; }
  }
  draw();
}
