// Teste recapitulative cu notă: 5 subiecte, punctaj parțial la completare și asociere, 1 punct din oficiu.
import { mark, dot, sameText, WRITE_ATTRS, lang, setLang, accentOnly, accentKeys } from './text.js';
import { initSay } from './say.js';
import { initPage, loadProgress, KEY, $, $$, esc, shuffle, parseNum, sameNum, dropUnit, NOT_NUM } from './common.js';
initPage();
const root = $('#tests'), U = root.dataset.u;
if (root.dataset.say) { setLang(root.dataset.say); initSay(root.dataset.say); }
const { TESTE } = await import(`../data/${root.dataset.dir || ''}teste-${U}.js`);
const slug = `teste-${U}`;
const LESSON = { laboratorul: 'Laboratorul', substante: 'Substanțe', fenomene: 'Fenomene', amestecuri: 'Amestecuri', separare: 'Separarea', aerul: 'Aerul', apa: 'Apa', solul: 'Solul', solutii: 'Soluții', concentratia: 'Concentrația', atomul: 'Atomul', izotopi: 'Izotopi', invelisul: 'Învelișul de electroni', tabelul: 'Tabelul periodic', metalele: 'Metale', nemetalele: 'Nemetale', 'compusii-ionici': 'Compuși ionici', moleculele: 'Molecule', valenta: 'Valența', formulele: 'Formule', 'masa-molara': 'Masa molară', calcule: 'Calcule', 'ioni-molecule': 'Recapitulare' };
const grades = () => loadProgress()[slug]?.grades || {};
function saveGrade(i, g) {
  const s = loadProgress(), r = s[slug] || { grades: {} }; r.grades ||= {};
  r.grades[i] = Math.max(g, r.grades[i] || 0); r.grade = Math.max(...Object.values(r.grades));
  s[slug] = r; try { localStorage.setItem(KEY, JSON.stringify(s)); } catch {}
}

function menu() {
  const g = grades();
  root.innerHTML = `<div class="tgrid">${TESTE.tests.map((_, i) => `<button class="tcard" data-t="${i}"><span class="mute">Testul</span><b>${i + 1}</b><span class="${g[i] ? 'ok' : 'mute'}">${g[i] ? 'nota ' + g[i] : 'nedat'}</span></button>`).join('')}</div>`;
  $$('[data-t]', root).forEach(b => b.onclick = () => open(+b.dataset.t));
}

function body(q, id) {
  if (q.t === 'mcq') return `<div class="opts">${q.o.map((o, j) => `<button class="opt" data-j="${j}"><span class="k">${'abcd'[j]}</span><span>${mark(esc(o))}</span></button>`).join('')}</div>`;
  if (q.t === 'tf') return `<div class="row"><button class="opt" data-j="0" style="flex:1"><span class="k">A</span>adevărat</button><button class="opt" data-j="1" style="flex:1"><span class="k">F</span>fals</button></div>`;
  if (q.t === 'num') return `<div class="row"><input class="num" type="text" inputmode="decimal" autocomplete="off" aria-label="Răspuns">${q.u ? `<span class="mute">${esc(q.u)}</span>` : ''}</div>`;
  if (q.t === 'write') return `<div class="row"><input class="num write" ${WRITE_ATTRS}></div>${accentKeys()}`;
  const en = k => q.en?.includes(k) ? ` lang="${lang()}"` : '';
  if (q.t === 'fill') {
    let k = 0; const txt = mark(esc(q.q)).replace(/___/g, () => `<button class="blank" data-b="${k++}" aria-label="Spațiul ${k}">…</button>`);
    return `<p class="qtext" style="font-weight:400"${en('l')}>${txt}</p><p class="mute" style="font-size:15px;margin:0 0 6px">Apasă un spațiu, apoi cuvântul potrivit.</p><div class="picker">${shuffle(q.o).map(o => `<button class="chip"${en('l')} data-w="${esc(o)}">${esc(o)}</button>`).join('')}</div>`;
  }
  return `<div class="scroll-x"><table class="tbl"><tr><th>${esc(q.ha || 'A')}</th><th>${esc(q.hb || 'B')}</th></tr>${q.left.map((l, j) => `<tr><td>${j + 1}. <span${en('l')}>${esc(l)}</span></td><td><select class="num" style="width:auto" data-m="${j}" aria-label="${esc(l)}"><option value="">alege…</option>${q.right.map(r => `<option${en('r')}>${esc(r)}</option>`).join('')}</select></td></tr>`).join('')}</table></div>`;
}

let cur;
function open(i) {
  cur = { i, start: Date.now() };
  const T = TESTE.tests[i];
  root.innerHTML = `<div class="row" style="justify-content:space-between"><button class="btn ghost" data-back>← Toate testele</button><span class="mute" id="clock" aria-live="off"></span></div>
    <h2 style="margin-top:20px">Testul ${i + 1}</h2>` +
    T.map(sec => `<div class="tsec"><h3>${sec.r}. ${esc(sec.title)} <span class="mute" style="font-weight:400;font-size:.8em">(${sec.qs.length} × ${String(sec.pts).replace('.', ',')} p)</span></h3>` +
      sec.qs.map(id => { const q = TESTE.q[id]; return `<div class="tq" data-id="${id}">${q.t === 'fill' ? '' : `<p class="qtext" style="font-weight:600;font-size:1.1rem">${mark(esc(q.q))}</p>`}${body(q, id)}<div class="fb"></div></div>`; }).join('') + '</div>').join('') +
    `<div class="row" style="margin-top:24px"><button class="btn" data-finish>Predau testul</button></div>`;
  $('[data-back]', root).onclick = () => { clearInterval(cur.tick); menu(); };
  cur.tick = setInterval(() => { const m = Math.floor((Date.now() - cur.start) / 60000); const c = $('#clock'); if (c) c.textContent = `${m} min din ${TESTE.time}`; }, 1000);
  // alegere și adevărat/fals
  $$('.tq', root).forEach(el => {
    $$('.opt', el).forEach(b => b.onclick = () => { $$('.opt', el).forEach(x => x.classList.toggle('picked', x === b)); });
    // un răspuns care nu se poate citi ca număr e semnalat înainte de predare
    const inp = $('input', el), u = TESTE.q[el.dataset.id].u;
    if (inp && TESTE.q[el.dataset.id].t === 'num') inp.onchange = () => { $('.fb', el).textContent = inp.value.trim() && isNaN(parseNum(dropUnit(inp.value, u))) ? NOT_NUM(inp.value) : ''; };
    let blank = null;
    $$('.blank', el).forEach(b => b.onclick = () => { $$('.blank', el).forEach(x => x.classList.toggle('sel', x === b)); blank = b; });
    $$('[data-w]', el).forEach(w => w.onclick = () => { const b = blank || $$('.blank', el).find(x => !x.dataset.v); if (!b) return; b.dataset.v = w.dataset.w; b.textContent = w.dataset.w; b.classList.remove('sel'); blank = null; });
  });
  $('[data-finish]', root).onclick = finish;
  scrollTo({ top: root.offsetTop - 70 });
}

function finish() {
  clearInterval(cur.tick);
  const T = TESTE.tests[cur.i]; let pts = 0; const weak = new Map();
  T.forEach(sec => sec.qs.forEach(id => {
    const q = TESTE.q[id], el = $(`.tq[data-id="${id}"]`, root); let f = 0, note = '';
    if (q.t === 'mcq' || q.t === 'tf') {
      const right = q.t === 'tf' ? (q.a ? 0 : 1) : q.a, p = $('.opt.picked', el);
      f = p && +p.dataset.j === right ? 1 : 0;
      $$('.opt', el).forEach(x => { x.disabled = true; if (+x.dataset.j === right) x.classList.add('right'); else if (x === p) x.classList.add('wrong'); });
      note = q.t === 'tf' ? `Afirmația e ${q.a ? 'adevărată' : 'falsă'}.` : '';
    } else if (q.t === 'num') {
      const inp = $('input', el); inp.disabled = true;
      f = sameNum(inp.value, q.a, q.tol, q.u) ? 1 : 0; note = `Răspuns: ${String(q.a).replace('.', ',')}${q.u ? ' ' + q.u : ''}.`;
    } else if (q.t === 'write') {
      const inp = $('input', el); inp.disabled = true;
      f = sameText(inp.value, q.a) ? 1 : accentOnly(inp.value, q.a) ? .5 : 0; note = `${f === .5 ? 'Verifică accentele. ' : ''}Răspuns: *${q.a[0]}*${dot(q.a[0])}`;
    } else if (q.t === 'fill') {
      const bl = $$('.blank', el); let ok = 0;
      bl.forEach((b, k) => { const r = b.dataset.v === q.a[k]; ok += r; b.classList.add(r ? 'good' : 'bad'); b.disabled = true; });
      $$('[data-w]', el).forEach(w => w.disabled = true);
      f = ok / q.a.length; note = `Corect: ${q.a.join(', ')}.`;
    } else {
      const sels = $$('select', el); let ok = 0;
      sels.forEach((s, k) => { const r = s.value === q.a[k]; ok += r; s.style.borderColor = r ? 'var(--ok)' : 'var(--bad)'; s.disabled = true; });
      f = ok / q.a.length; note = 'Corect: ' + q.left.map((l, j) => `${l} → ${q.a[j]}`).join('; ') + '.';
    }
    pts += f * sec.pts;
    if (f < 1 && q.lectie) weak.set(q.lectie, (weak.get(q.lectie) || 0) + 1);
    const fb = $('.fb', el); fb.className = 'fb ' + (f === 1 ? 'ok' : f > 0 ? '' : 'no');
    fb.innerHTML = `${f === 1 ? 'Corect.' : f > 0 ? `Parțial (${Math.round(f * 100)}%).` : 'Greșit.'} <span style="font-weight:400;color:var(--mute)">${mark(esc(note))} ${mark(esc(q.e || ''))}</span>`;
  }));
  const raw = pts + 1, grade = Math.min(10, Math.round(raw + 1e-9));
  saveGrade(cur.i, grade);
  const recs = [...weak].sort((a, b) => b[1] - a[1]).slice(0, 3);
  const box = document.createElement('div'); box.className = 'quest'; box.style.marginTop = '24px';
  box.innerHTML = `<div class="result"><div class="score">${grade}</div><p>Punctaj: ${raw.toFixed(2).replace('.', ',')} din 10 (cu 1 punct din oficiu).</p>
    ${recs.length ? `<p class="mute">Recitește: ${recs.map(([l]) => `<a href="${l}.html">${LESSON[l] || TESTE.lessons?.[l]?.title || l}</a>`).join(', ')}.</p>` : '<p>Fără greșeli. Felicitări!</p>'}
    <div class="row" style="justify-content:center"><button class="btn" data-again>Reia testul</button>${cur.i + 1 < TESTE.tests.length ? '<button class="btn ghost" data-next>Testul următor</button>' : ''}<button class="btn ghost" data-menu>Toate testele</button></div></div>`;
  root.prepend(box); $('[data-finish]', root).remove();
  $('[data-again]', box).onclick = () => open(cur.i); $('[data-menu]', box).onclick = menu;
  $('[data-next]', box)?.addEventListener('click', () => open(cur.i + 1));
  scrollTo({ top: root.offsetTop - 70, behavior: 'smooth' });
}
menu();
