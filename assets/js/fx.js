// Strat comun de mișcare: îi arată copilului ce se poate atinge (indicii care se activează singure),
// răsplătește răspunsurile corecte (confetti) și dă viață paginii (titlu, lumini, efect la apăsare).
import { initExplain } from './explain.js';
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
const qa = (s, r = document) => [...r.querySelectorAll(s)];

// Grupuri interactive și indiciul afișat dacă elevul nu le-a atins încă
const GROUPS = [
  ['[data-predict]', '👆 Alege un răspuns'],
  ['.quest .opts', '👆 Alege un răspuns'],
  ['.match', '👆 Unește perechile'],
  ['.stage, .big3d', '↻ Trage ca să rotești'],
  ['.pt', '👆 Atinge un element'],
  ['.flips', '👆 Întoarce cardul'],
  ['[data-steps]', '👇 Apasă pentru pasul următor'],
  ['[data-check]', '✍️ Scrie răspunsul tău'],
  ['.ctrl:has(.cnt)', '＋ Adaugă particule'],
  ['.picker', '👆 Apasă pe unul'],
  ['.tools', '👆 Alege o ustensilă'],
  ['.seg', '👆 Încearcă altă variantă'],
  ['.tgrid', '👆 Alege un test'],
  [':has(> input[type=range])', '↔ Trage cursorul'],
];
const ITEMS = '.tool,.opt,.chip,.seg button,.flip,.pt-c,.tile,.cnt button,[data-steps] .btn,[data-check] .btn,.tcard,[data-bin]';
const known = new WeakSet(), popped = new WeakSet();
let idleIO;

function hintGroup(g, text) {
  if (known.has(g) || g.closest('.g-touched')) return;
  known.add(g); g.dataset.hint = text; g.classList.add('g-hint');
  qa(ITEMS, g).forEach((el, i) => el.style.setProperty('--i', i % 12));
  const touch = () => { g.classList.remove('g-idle'); g.classList.add('g-touched'); clearTimeout(g._t); };
  g.addEventListener('pointerdown', touch, { once: true }); g.addEventListener('input', touch, { once: true }); g.addEventListener('keydown', touch, { once: true });
  idleIO.observe(g);
}
function scan() { GROUPS.forEach(([s, t]) => qa(s).forEach(g => !g.closest('.top') && hintGroup(g, t))); }

/* ---------- confetti ---------- */
let cv, cx, parts = [], last = 0;
const COLORS = ['#ffd23f', '#ff3d9a', '#5ad1ff', '#c6ff3d', '#9b6bff', '#ff6b5e'];
function burst(x, y, n = 46) {
  if (reduce) return; const now = performance.now(); if (now - last < 250) return; last = now;
  if (!cv) { cv = document.createElement('canvas'); cv.className = 'fx-canvas'; cv.setAttribute('aria-hidden', 'true'); document.body.append(cv); cx = cv.getContext('2d'); }
  cv.width = innerWidth; cv.height = innerHeight;
  for (let i = 0; i < n; i++) { const a = Math.random() * Math.PI * 2, v = 3 + Math.random() * 7;
    parts.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 4, r: 3 + Math.random() * 4, c: COLORS[i % COLORS.length], t: 0, s: Math.random() < .5 }); }
  if (parts.length === n) requestAnimationFrame(tick);
}
function tick() {
  cx.clearRect(0, 0, cv.width, cv.height);
  parts = parts.filter(p => p.t < 70);
  parts.forEach(p => { p.t++; p.vy += .28; p.vx *= .98; p.x += p.vx; p.y += p.vy; cx.globalAlpha = 1 - p.t / 70; cx.fillStyle = p.c;
    if (p.s) cx.fillRect(p.x, p.y, p.r * 1.6, p.r); else { cx.beginPath(); cx.arc(p.x, p.y, p.r, 0, 7); cx.fill(); } });
  if (parts.length) requestAnimationFrame(tick); else cx.clearRect(0, 0, cv.width, cv.height);
}
const centerOf = el => { const r = el.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; };

function countUp(el) {
  const m = el.textContent.match(/^(\d+)(.*)$/); if (!m || reduce) return;
  const to = +m[1], rest = m[2], t0 = performance.now();
  const step = t => { const k = Math.min(1, (t - t0) / 900); el.textContent = Math.round(to * (1 - Math.pow(1 - k, 3))) + rest; if (k < 1) requestAnimationFrame(step); };
  requestAnimationFrame(step);
}

export function initFx() {
  document.documentElement.classList.add('fx');
  initExplain();

  // Titlul intră cuvânt cu cuvânt; ultimul cuvânt primește gradient
  const h1 = document.querySelector('.hero h1');
  if (h1 && !h1.children.length) {
    const w = h1.textContent.trim().split(/\s+/);
    h1.innerHTML = w.map((x, i) => `<span class="w${i === w.length - 1 ? ' grad' : ''}" style="--d:${i * 70}ms">${x}</span>`).join(' ');
  }
  // Lumini colorate care plutesc în spatele primului ecran
  const orbs = document.createElement('div'); orbs.className = 'orbs'; orbs.setAttribute('aria-hidden', 'true');
  orbs.innerHTML = '<i></i><i></i><i></i>'; document.body.prepend(orbs);

  // Indicii proactive: după 1,6 s de stat pe ecran fără atingere, grupul „cheamă” elevul
  idleIO = new IntersectionObserver(es => es.forEach(e => {
    const g = e.target;
    if (g.classList.contains('g-touched')) { idleIO.unobserve(g); return; }
    if (e.isIntersecting) g._t = setTimeout(() => g.classList.add('g-idle'), 1600);
    else { clearTimeout(g._t); g.classList.remove('g-idle'); }
  }), { threshold: .5 });
  scan();

  // Copiii unei liste apar pe rând
  const pop = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return;
    [...e.target.children].forEach((c, i) => { c.style.setProperty('--k', i % 10); c.classList.add('pop'); }); pop.unobserve(e.target); }), { threshold: .15 });
  const popScan = () => qa('.cases,.flips,.recap,.cards,.utiles,.tgrid,.timeline,.parts,.opts,.keys').forEach(l => { if (!popped.has(l)) { popped.add(l); pop.observe(l); } });
  popScan();

  // Secțiunile: sublinierea colorată a titlului și markerul pe termeni
  const secIO = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('lit'); secIO.unobserve(e.target); } }), { threshold: .2 });
  qa('section, .hero').forEach(s => secIO.observe(s));

  // Cursoarele: partea parcursă se colorează
  const fill = r => r.style.setProperty('--p', ((r.value - r.min) / (r.max - r.min)) * 100 + '%');
  qa('input[type=range]').forEach(fill);
  document.addEventListener('input', e => e.target.matches?.('input[type=range]') && fill(e.target));

  // Efect de undă la apăsare
  document.addEventListener('pointerdown', e => {
    const b = e.target.closest?.('.btn,.tool,.chip,.opt,.seg button,.tile,.pt-c,.cnt button,.tcard'); if (!b || reduce) return;
    const r = b.getBoundingClientRect(); b.style.setProperty('--rx', e.clientX - r.left + 'px'); b.style.setProperty('--ry', e.clientY - r.top + 'px');
    b.classList.remove('rip'); void b.offsetWidth; b.classList.add('rip');
  });
  // Lumină care urmărește cursorul pe carduri și o ușoară înclinare
  if (fine) document.addEventListener('pointermove', e => {
    const c = e.target.closest?.('.case,.ask,.panel,.lab,.quest,.tcard,.part,.key,.def'); if (!c) return;
    const r = c.getBoundingClientRect(); c.style.setProperty('--mx', e.clientX - r.left + 'px'); c.style.setProperty('--my', e.clientY - r.top + 'px');
    if (c.matches('.case,.tcard')) { c.style.setProperty('--ty', ((e.clientX - r.left) / r.width - .5) * 6 + 'deg'); c.style.setProperty('--tx', -((e.clientY - r.top) / r.height - .5) * 6 + 'deg'); }
  }, { passive: true });

  // Confetti la răspuns corect, zguduire la greșeală
  document.addEventListener('click', e => {
    const o = e.target.closest?.('.opt'); if (!o) return;
    setTimeout(() => { if (o.classList.contains('right') && !o.classList.contains('picked')) burst(e.clientX, e.clientY); }, 0);
  });
  new MutationObserver(ms => {
    let added = false;
    ms.forEach(m => {
      if (m.type === 'childList') { if (m.addedNodes.length) added = true;
        m.addedNodes.forEach(n => n.nodeType === 1 && qa('.result .score', n).forEach(countUp)); return; }
      const t = m.target, was = m.oldValue || '';
      if (t.matches('.fb.ok, .mission.done') && !/\b(ok|done)\b/.test(was)) burst(...centerOf(t));
      else if (t.matches('.pt-c.good, .tile.done, .locks i.ok') && !/\b(good|done|ok)\b/.test(was)) burst(...centerOf(t), 16);
      else if (t.matches('.fb.no') && !/\bno\b/.test(was)) { t.classList.remove('jolt'); void t.offsetWidth; t.classList.add('jolt'); }
    });
    if (added) { clearTimeout(scan._d); scan._d = setTimeout(() => { scan(); popScan(); }, 120); }
  }).observe(document.body, { subtree: true, childList: true, attributes: true, attributeFilter: ['class'], attributeOldValue: true });
}
