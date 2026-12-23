// Comun tuturor lecțiilor: bara de progres, secțiunea activă, intrări la scroll,
// predicții, pași, carduri, misiunea finală și scorurile salvate local.
import { initFx } from './fx.js';
import { mark, sameText, isBlank, NOT_TEXT, WRITE_ATTRS, lang, accentOnly, ACCENT_MSG, accentKeys } from './text.js';
import { parseNum, sameNum, dropUnit, NOT_NUM } from './num.js';
export { parseNum, sameNum, dropUnit, NOT_NUM };
// progres separat pe materie: chimie-7 → ia-chimie7, fizica-7 → ia-fizica7
export const KEY = 'ia-' + (location.pathname.match(/\/([a-z]+)-(\d+)\/[^/]*$/)?.slice(1).join('') || 'chimie7');
export const $ = (s, r = document) => r.querySelector(s);
export const $$ = (s, r = document) => [...r.querySelectorAll(s)];
export const shuffle = a => a.map(v => [Math.random(), v]).sort((x, y) => x[0] - y[0]).map(v => v[1]);
export const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

export const loadProgress = () => { try { return JSON.parse(localStorage.getItem(KEY) || '{}'); } catch { return {}; } };
export function saveBest(lesson, score, total) {
  const s = loadProgress(), best = Math.max(score, s[lesson]?.best ?? 0);
  s[lesson] = { best, total };
  try { localStorage.setItem(KEY, JSON.stringify(s)); } catch {}
  return best;
}

export function initPage() {
  const bar = $('#bar');
  if (bar) addEventListener('scroll', () => {
    const h = document.documentElement; bar.style.width = (h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100 + '%';
  }, { passive: true });

  const links = $$('.top nav a');
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    links.forEach(a => { const on = a.hash === '#' + e.target.id; a.classList.toggle('on', on);
      // pe telefon, meniul derulează singur până la secțiunea curentă
      if (on) { const n = a.parentElement; n.scrollTo({ left: a.offsetLeft - n.clientWidth / 2 + a.clientWidth / 2, behavior: 'smooth' }); } });
  }), { rootMargin: '-45% 0px -50% 0px' });
  links.forEach(a => { const t = a.hash && $(a.hash); t && io.observe(t); });

  const seen = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('seen'); seen.unobserve(e.target); } }), { threshold: .12 });
  $$('.in-view').forEach(el => seen.observe(el));

  // „Tu ce crezi?”: alegi, apoi se dezvăluie explicația
  $$('[data-predict]').forEach(box => {
    const opts = $$('.opt', box);
    opts.forEach(o => o.onclick = () => {
      opts.forEach(x => { x.disabled = true; if (x.dataset.ok === '1') x.classList.add('right'); });
      if (o.dataset.ok !== '1') o.classList.add('wrong');
      box.nextElementSibling.classList.add('open');
    });
  });
  // Exemple rezolvate pas cu pas
  $$('[data-steps]').forEach(wrap => {
    const steps = $$('li', wrap), btn = $('button', wrap); let i = 0;
    steps[0].classList.add('on');
    btn.onclick = () => {
      if (i < steps.length - 1) steps[++i].classList.add('on');
      if (i === steps.length - 1) { btn.disabled = true; btn.textContent = 'Gata ✓'; }
    };
  });
  // „Încearcă singur”: dezvăluie rezolvarea
  $$('[data-try]').forEach(b => b.onclick = () => { b.nextElementSibling.classList.add('open'); b.remove(); });
  // Răspuns numeric rapid
  $$('[data-check]').forEach(box => {
    const inp = $('input', box), fb = $('.fb', box), ok = parseNum(box.dataset.check), tol = +(box.dataset.tol || 0.001), unit = $('.mute', box)?.textContent.trim();
    const go = () => {
      if (isNaN(parseNum(dropUnit(inp.value, unit)))) { fb.className = 'fb'; fb.textContent = NOT_NUM(inp.value); return; }
      const r = sameNum(inp.value, ok, tol, unit);
      fb.className = 'fb ' + (r ? 'ok' : 'no'); fb.textContent = r ? box.dataset.yes : box.dataset.no; };
    $('button', box).onclick = go; inp.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); go(); } };
  });
  $$('.flip').forEach(f => f.onclick = () => f.classList.toggle('on'));
  initFx();
}

/* ---------- Misiunea finală ---------- */
export function pickQuestions(pool, n = 6) {
  const s = shuffle(pool); const out = []; let matches = 0;
  for (const q of s) { if (out.length === n) break; if (q.t === 'match' && matches++) continue; out.push(q); }
  return out;
}

export function mountQuest(el, lesson, getQuestions) {
  let Q, qi, score, marks;
  const start = () => { Q = getQuestions(); qi = 0; score = 0; marks = []; render(); };
  function render() {
    const locks = `<div class="locks" aria-hidden="true">${Q.map((_, i) => `<i class="${marks[i] ?? (i === qi ? 'cur' : '')}"></i>`).join('')}</div>`;
    if (qi === Q.length) {
      const best = saveBest(lesson, score, Q.length), n = Q.length;
      el.innerHTML = locks + `<div class="result"><div class="score">${score}/${n}</div><p style="margin:10px auto">${score === n ? 'Seif deschis! Ești gata de test.' : score >= n - 2 ? 'Aproape! Mai uită-te o dată la ce ai greșit.' : 'Reia laboratorul și încearcă din nou. Întrebările se schimbă.'}</p><p class="mute" style="margin:0 auto 18px">Cel mai bun scor al tău: ${best}/${n}</p><button class="btn" data-again>Altă rundă</button></div>`;
      $('[data-again]', el).onclick = start; return;
    }
    const c = Q[qi]; let body;
    if (c.t === 'mcq' || c.t === 'tf') {
      const o = c.t === 'tf' ? ['Adevărat', 'Fals'] : c.o;
      body = `<div class="opts">${o.map((x, j) => `<button class="opt" data-j="${j}"><span class="k">${'ABCDE'[j]}</span><span>${mark(esc(x))}</span></button>`).join('')}</div>`;
    } else if (c.t === 'num') {
      body = `<div class="row" style="margin-top:14px"><input class="num" type="text" inputmode="decimal" autocomplete="off" aria-label="Răspuns">${c.u ? `<span class="mute">${esc(c.u)}</span>` : ''}<button class="btn" data-go>Verifică</button></div>${accentKeys()}`;
    } else if (c.t === 'write') {
      body = `<div class="row" style="margin-top:14px"><input class="num write" ${WRITE_ATTRS}><button class="btn" data-go>Verifică</button></div>${accentKeys()}`;
    } else {
      const R = shuffle(c.pairs.map(p => p[1]));
      body = `<p class="mute" style="margin:0">Apasă un element din stânga, apoi perechea lui din dreapta.</p><div class="match">${c.pairs.map((p, i) => `<button class="tile${c.en || p[0].length > 8 ? '' : ' sym'}" data-l="${i}"${c.en?.includes('l') ? ` lang="${lang()}"` : ''}>${esc(p[0])}</button><button class="tile" data-r="${esc(R[i])}"${c.en?.includes('r') ? ` lang="${lang()}"` : ''}>${esc(R[i])}</button>`).join('')}</div>`;
    }
    el.innerHTML = `${locks}<p class="mute" style="margin:0">Lacătul ${qi + 1} din ${Q.length}</p><div class="qtext">${mark(esc(c.q))}</div>${body}<div class="fb" aria-live="polite"></div><button class="btn" data-next hidden style="margin-top:12px">${qi === Q.length - 1 ? 'Vezi rezultatul' : 'Lacătul următor →'}</button>`;
    const fb = $('.fb', el), nx = $('[data-next]', el);
    const done = ok => {
      marks[qi] = ok ? 'ok' : 'no'; if (ok) score++;
      fb.className = 'fb ' + (ok ? 'ok' : 'no'); fb.innerHTML = (ok ? 'Corect! ' : 'Nu de data asta. ') + mark(esc(c.e || ''));
      nx.hidden = false; nx.focus({ preventScroll: true });
    };
    nx.onclick = () => { qi++; render(); el.scrollIntoView({ block: 'nearest' }); };
    if (c.t === 'mcq' || c.t === 'tf') {
      const right = c.t === 'tf' ? (c.a ? 0 : 1) : c.a;
      $$('.opt', el).forEach(b => b.onclick = () => {
        $$('.opt', el).forEach(x => { x.disabled = true; if (+x.dataset.j === right) x.classList.add('right'); });
        if (+b.dataset.j !== right) b.classList.add('wrong'); done(+b.dataset.j === right);
      });
    } else if (c.t === 'num') {
      const inp = $('input', el), go = $('[data-go]', el);
      const check = () => {
        if (isNaN(parseNum(dropUnit(inp.value, c.u)))) { fb.className = 'fb'; fb.textContent = NOT_NUM(inp.value); return; }
        inp.disabled = go.disabled = true; done(sameNum(inp.value, c.a, c.tol, c.u));
      };
      go.onclick = check; inp.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); check(); } };
    } else if (c.t === 'write') {
      const inp = $('input', el), go = $('[data-go]', el); let hint = false;
      const check = () => {
        if (isBlank(inp.value)) { fb.className = 'fb'; fb.textContent = NOT_TEXT; return; }
        if (!hint && accentOnly(inp.value, c.a)) { hint = true; fb.className = 'fb'; fb.textContent = ACCENT_MSG + ' Mai ai o încercare.'; return; }
        inp.disabled = go.disabled = true; const ok = sameText(inp.value, c.a); done(ok);
        if (!ok) fb.insertAdjacentHTML('beforeend', mark(` Răspuns: *${esc(c.a[0])}*`));
      };
      go.onclick = check; inp.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); check(); } };
    } else {
      let sel = null, left = c.pairs.length, errors = 0;
      $$('.tile', el).forEach(t => t.onclick = () => {
        if (t.classList.contains('done')) return;
        const isL = 'l' in t.dataset;
        if (!sel || ('l' in sel.dataset) === isL) { sel?.classList.remove('sel'); sel = t; t.classList.add('sel'); return; }
        const [L, R] = isL ? [t, sel] : [sel, t];
        if (c.pairs[+L.dataset.l][1] === R.dataset.r) { L.classList.add('done'); R.classList.add('done'); if (!--left) done(errors === 0); }
        else { errors++; [L, R].forEach(x => { x.classList.add('shake'); setTimeout(() => x.classList.remove('shake'), 400); }); }
        sel.classList.remove('sel'); sel = null;
      });
    }
  }
  start();
}
