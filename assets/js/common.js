// Comun tuturor lecțiilor: bara de progres, secțiunea activă, intrări la scroll, scoruri salvate local.
const KEY = 'ia-chimie7';

export const loadProgress = () => { try { return JSON.parse(localStorage.getItem(KEY) || '{}'); } catch { return {}; } };

export function saveBest(lesson, score, total) {
  const s = loadProgress(), best = Math.max(score, s[lesson]?.best ?? 0);
  s[lesson] = { best, total };
  try { localStorage.setItem(KEY, JSON.stringify(s)); } catch {}
  return best;
}

export function initPage() {
  const bar = document.getElementById('bar');
  if (bar) addEventListener('scroll', () => {
    const h = document.documentElement; bar.style.width = (h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100 + '%';
  }, { passive: true });

  const links = [...document.querySelectorAll('.top nav a')];
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) links.forEach(a => a.classList.toggle('on', a.hash === '#' + e.target.id));
  }), { rootMargin: '-45% 0px -50% 0px' });
  links.forEach(a => { const t = document.querySelector(a.hash); t && io.observe(t); });

  const seen = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('seen'); seen.unobserve(e.target); } }), { threshold: .15 });
  document.querySelectorAll('.in-view').forEach(el => seen.observe(el));
}
