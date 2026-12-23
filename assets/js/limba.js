// Unelte comune lecțiilor de limbi străine (fiecare materie le ia prin kit.js al ei, care alege limba și banca): pronunție, cartonașe, construit propoziții, dialoguri, dovezi din text, răspunsuri scrise.
import { initPage, mountQuest, pickQuestions, shuffle, esc, $, $$ } from './common.js';
import { sameText, isBlank, mark, dot, NOT_TEXT, WRITE_ATTRS, lang, setLang, accentOnly, ACCENT_MSG, accentKeys } from './text.js';
import { mountSort as sortBase } from './sort.js';
import { initSay, say } from './say.js';
export { $, $$, mark, say };
export const mountSort = (root, o) => sortBase(root, { lang: lang(), ...o });
import { layers, lay } from './layers.js';
export * from './layers.js';
export const seg = (id, on) => $$(`#${id} button`).forEach(b => b.onclick = () => {
  $$(`#${id} button`).forEach(x => x.setAttribute('aria-pressed', x === b)); on?.(b);
});
export const val = id => +$(`#${id} [aria-pressed=true]`).dataset.v;
// casetă cu text, în SVG
const fit = (t, w, s) => Math.min(s, +((w - 12) / (t.length * .56)).toFixed(1)); // textul lung se micșorează cât să încapă
export const box = (x, y, w, t, c, h = 38, m = 16, s = fit(t, w, m)) => `<rect x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" rx="12" fill="${c}"/><text x="${x}" y="${y + s * .36}" text-anchor="middle" font-size="${s}" font-weight="800" fill="#0b1020">${t}</text>`;
// slugs: lecțiile din care vin întrebările (la recapitulare, toată unitatea)
export function makeLesson(l, BANK) {
  setLang(l);
  return (slug, n = 7, slugs = [slug]) => {
    initPage(); initSay(l);
    return () => mountQuest($('#quest'), slug, () => pickQuestions(slugs.flatMap(s => BANK[s]), n));
  };
}
const T = s => mark(esc(s));
const feed = (fb, ok, html) => { fb.className = 'fb ' + (ok ? 'ok' : 'no'); fb.innerHTML = html; };

// Cartonașe: W = [[cuvânt, română, notă], ...]. Explorezi, apoi alegi cuvântul potrivit.
export function mountCards(root, W, rounds = 8) {
  root.innerHTML = `<div class="panel"><div class="seg" role="group" aria-label="Mod"><button data-m="0" aria-pressed="true">Cartonașe</button><button data-m="1" aria-pressed="false">Provocare</button></div><div data-b></div></div>`;
  const b = $('[data-b]', root), btns = $$('[data-m]', root);
  const explore = () => {
    b.innerHTML = `<div class="picker words">${W.map((w, i) => `<button class="chip" lang="${lang()}" data-i="${i}" aria-pressed="false">${esc(w[0])}</button>`).join('')}</div><div class="def" aria-live="polite">Atinge un cuvânt ca să-i afli sensul.</div>`;
    $$('.chip', b).forEach(c => c.onclick = () => {
      const w = W[+c.dataset.i]; $$('.chip', b).forEach(x => x.setAttribute('aria-pressed', x === c)); say(w[0]);
      $('.def', b).innerHTML = `<b lang="${lang()}">${esc(w[0])}</b> = ${esc(w[1])}${w[2] ? `<br><span class="mute">${T(w[2])}</span>` : ''}`;
    });
  };
  const play = () => {
    const Q = shuffle(W).slice(0, rounds); let i = 0, score = 0;
    const next = () => {
      if (i === Q.length) {
        b.innerHTML = `<p class="qtext">${score} din ${Q.length}</p><p>${score === Q.length ? 'Le știi pe toate.' : 'Mai treci o dată prin cartonașe, apoi reia.'}</p><button class="btn" data-a>Încă o rundă</button>`;
        $('[data-a]', b).onclick = play; return;
      }
      const q = Q[i], o = shuffle([q, ...shuffle(W.filter(w => w !== q && w[1] !== q[1])).slice(0, 3)]);
      b.innerHTML = `<p class="mute" style="margin:14px 0 0">${i + 1} din ${Q.length}</p><p class="qtext">${esc(q[1])}</p><div class="opts">${o.map((w, j) => `<button class="opt" data-j="${j}"><span class="k">${'ABCD'[j]}</span><span lang="${lang()}">${esc(w[0])}</span></button>`).join('')}</div><div class="fb" aria-live="polite"></div><button class="btn" data-n hidden>Următorul →</button>`;
      $$('.opt', b).forEach(x => x.onclick = () => {
        const w = o[+x.dataset.j], ok = w === q; if (ok) score++; say(q[0]);
        $$('.opt', b).forEach(y => { y.disabled = true; if (o[+y.dataset.j] === q) y.classList.add('right'); }); if (!ok) x.classList.add('wrong');
        feed($('.fb', b), ok, ok ? 'Corect!' : `Nu: <span lang="${lang()}" class="en">${esc(w[0])}</span> = ${esc(w[1])}.`);
        const n = $('[data-n]', b); n.hidden = false; n.focus({ preventScroll: true }); n.onclick = () => { i++; next(); };
      });
    };
    next();
  };
  btns.forEach((x, k) => x.onclick = () => { btns.forEach(y => y.setAttribute('aria-pressed', y === x)); k ? play() : explore(); });
  explore();
}

// Construiește propoziția: I = [{ ro, w: ['I', 'have lived', ...], ok: [alte ordini corecte], x: [cuvinte în plus], e }]
export function mountOrder(root, I) {
  let k = 0;
  const draw = () => {
    const q = I[k], base = q.w.join(' '), pool = shuffle([...q.w, ...(q.x || [])].map((t, i) => ({ t, i })));
    let line = [];
    root.innerHTML = `<div class="panel"><p class="mute" style="margin:0">Propoziția ${k + 1} din ${I.length}</p><p class="qtext">${T(q.ro)}</p><div class="built" lang="${lang()}" aria-label="Propoziția ta" aria-live="polite"></div><div class="picker" lang="${lang()}" data-pool></div><div class="fb" aria-live="polite"></div><div class="row"><button class="btn" data-c>Verifică</button><button class="btn" data-n hidden>${k === I.length - 1 ? 'De la capăt' : 'Următoarea →'}</button></div></div>`;
    const built = $('.built', root), pl = $('[data-pool]', root), fb = $('.fb', root), chk = $('[data-c]', root), nx = $('[data-n]', root);
    const chip = c => `<button class="chip" data-i="${c.i}">${esc(c.t)}</button>`;
    const paint = () => {
      built.innerHTML = line.map(chip).join('') || '<span class="mute" lang="ro">Atinge cuvintele, în ordine.</span>'; pl.innerHTML = pool.filter(c => !line.includes(c)).map(chip).join('');
      $$('.chip', pl).forEach(b => b.onclick = () => { line.push(pool.find(c => c.i === +b.dataset.i)); fb.textContent = ''; paint(); });
      $$('.chip', built).forEach(b => b.onclick = () => { line = line.filter(c => c.i !== +b.dataset.i); fb.textContent = ''; paint(); });
    };
    chk.onclick = () => {
      if (!line.length) { fb.className = 'fb'; fb.textContent = 'Atinge întâi cuvintele, în ordine.'; return; }
      const s = line.map(c => c.t).join(' '), ok = [base, ...(q.ok || [])].find(a => sameText(s, a));
      if (!ok) return feed(fb, false, line.length < q.w.length ? 'Mai lipsesc cuvinte.' : `Încă nu. ${T(q.e || 'Verifică ordinea: cine, verbul, restul.')}`);
      feed(fb, true, `Corect: ${T(`*${ok}*`)} ${T(q.e || '')}`); say(ok);
      $$('.chip', root).forEach(b => b.disabled = true); chk.hidden = true; nx.hidden = false; nx.focus({ preventScroll: true });
    };
    nx.onclick = () => { k = (k + 1) % I.length; draw(); };
    paint();
  };
  draw();
}

// Dialog: D = [{ who, says, opts: [[replică, corect?, explicație], ...] }]
export function mountDialog(root, D, end = 'Gata! Ai dus conversația până la capăt.') {
  const start = () => {
    root.innerHTML = '<div class="panel"><div class="chat"></div><div class="opts" style="margin-top:14px"></div><div class="fb" aria-live="polite"></div></div>';
    const chat = $('.chat', root), op = $('.opts', root), fb = $('.fb', root); let i = 0;
    const bubble = (t, me, who) => chat.insertAdjacentHTML('beforeend', `<p class="msg${me ? ' me' : ''}">${who ? `<b>${esc(who)}</b>` : ''}<span lang="${lang()}" class="en">${esc(t)}</span></p>`);
    const turn = () => {
      const d = D[i];
      if (d?.says) bubble(d.says, false, d.who);
      if (!d?.opts) { op.innerHTML = ''; fb.className = 'fb ok'; fb.innerHTML = `${esc(end)} <button class="btn ghost" data-a>Încă o dată</button>`; $('[data-a]', root).onclick = start; return; }
      op.innerHTML = shuffle(d.opts.map((o, j) => j)).map((j, n) => `<button class="opt" data-j="${j}"><span class="k">${'ABC'[n]}</span><span lang="${lang()}">${esc(d.opts[j][0])}</span></button>`).join('');
      $$('.opt', op).forEach(b => b.onclick = () => {
        const [t, ok, why] = d.opts[+b.dataset.j];
        if (!ok) { b.disabled = true; b.classList.add('wrong'); return feed(fb, false, T(why)); }
        bubble(t, true); say(t); feed(fb, true, T(why)); i++; turn();
      });
    };
    turn();
  };
  start();
}

// Dovada din text: fiecare propoziție din text are .s; Q = [[întrebare, indicii propozițiilor bune, explicație], ...]
export function mountEvidence(text, root, Q) {
  const S = $$('.s', text); let k = 0;
  $$('p', text).forEach(p => p.insertAdjacentHTML('beforeend', ` <button class="listen" lang="ro" data-say="${esc(p.textContent.replace(/\s+/g, ' ').trim())}">Ascultă</button>`));
  S.forEach(s => { s.tabIndex = 0; s.setAttribute('role', 'button'); });
  const draw = () => {
    S.forEach(s => s.classList.remove('hit', 'miss'));
    root.innerHTML = `<p class="mute" style="margin:0">Întrebarea ${k + 1} din ${Q.length}</p><p class="qtext" lang="${lang()}">${esc(Q[k][0])}</p><div class="fb" aria-live="polite">Atinge în text propoziția care răspunde.</div><button class="btn" data-n hidden>${k === Q.length - 1 ? 'De la capăt' : 'Următoarea →'}</button>`;
    $('.fb', root).style.fontWeight = 400;
  };
  const tap = i => {
    const nx = $('[data-n]', root), fb = $('.fb', root); if (!nx.hidden) return;
    const [, good, why] = Q[k], ok = [].concat(good).includes(i);
    S.forEach(s => s.classList.remove('miss')); S[i].classList.add(ok ? 'hit' : 'miss');
    feed(fb, ok, ok ? `Da. ${T(why)}` : 'Nu aici. Caută cuvintele din întrebare sau unele cu același sens.');
    if (ok) { nx.hidden = false; nx.onclick = () => { k = (k + 1) % Q.length; draw(); }; }
  };
  S.forEach((s, i) => {
    s.onclick = e => { if (!e.target.closest('.term')) tap(i); };
    s.onkeydown = e => { if (e.target === s && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); tap(i); } };
  });
  draw();
}

// Răspunsuri scrise: Q = [[cerință, [răspunsuri acceptate], explicație], ...]
export function mountWrite(root, Q) {
  root.innerHTML = Q.map(([q], i) => `<div class="try" data-i="${i}"><p>${i + 1}. ${T(q)}</p><div class="row"><input class="num write" ${WRITE_ATTRS}><button class="btn">Verifică</button></div>${accentKeys()}<div class="fb" aria-live="polite"></div></div>`).join('');
  $$('.try', root).forEach(b => {
    const [, a, e] = Q[+b.dataset.i], inp = $('input', b), fb = $('.fb', b); let miss = 0;
    const go = () => {
      if (isBlank(inp.value)) { fb.className = 'fb'; fb.textContent = NOT_TEXT; return; }
      if (accentOnly(inp.value, a)) return feed(fb, false, ACCENT_MSG);
      const ok = sameText(inp.value, a); if (ok) say(a[0]); else miss++;
      feed(fb, ok, ok ? `Corect: ${T(`*${a[0]}*`)}${dot(a[0])} ${T(e)}` : `Încă nu. ${T(e)}${miss > 1 ? T(` Un răspuns bun: *${a[0]}*`) : ''}`);
    };
    $('.btn', b).onclick = go; inp.onkeydown = ev => { if (ev.key === 'Enter') { ev.preventDefault(); go(); } };
  });
}

// Pune în ordine: O = texte sau [text, indiciu], în ordinea corectă
export function mountSeq(root, O, hint, done = 'Toate sunt în ordine.') {
  const start = () => {
    let k = 0;
    root.innerHTML = `<div class="opts">${shuffle(O.map((_, i) => i)).map(i => `<button class="opt" data-i="${i}"><span class="k">·</span><span lang="${lang()}">${esc([].concat(O[i])[0])}</span></button>`).join('')}</div><div class="fb" aria-live="polite"></div>`;
    const fb = $('.fb', root);
    $$('.opt', root).forEach(b => b.onclick = () => {
      if (+b.dataset.i !== k) { b.classList.add('wrong'); setTimeout(() => b.classList.remove('wrong'), 700); return feed(fb, false, `Nu încă. ${T([].concat(O[k])[1] || hint)}`); }
      k++; b.disabled = true; b.classList.add('right'); $('.k', b).textContent = k; feed(fb, true, k < O.length ? 'Da. Ce urmează?' : `${esc(done)} <button class="btn ghost">Încă o dată</button>`);
      if (k === O.length) $('button', fb).onclick = start;
    });
  };
  start();
}

// Text lung scris de copil: se salvează pe dispozitiv, iar lista check(text) = [[cerință, îndeplinită?], ...] se bifează singură
export function mountDraft(area, list, key, check) {
  try { area.value = localStorage.getItem(key) || ''; } catch {}
  const draw = () => {
    list.innerHTML = check(area.value).map(([t, ok]) => `<li class="${ok ? 'ok' : ''}"><span aria-hidden="true">${ok ? '✓' : '○'}</span> ${mark(t)}<span class="sr">${ok ? ' (gata)' : ' (lipsește)'}</span></li>`).join('');
    try { localStorage.setItem(key, area.value); } catch {}
  };
  area.oninput = draw; draw();
}

// Laborator de propoziții: G = [[nume, [variante], alesul], ...]; f(i, j, …) = { t: corect (text sau listă), x: greșit, ro, e }
export function mountLab(root, G, f) {
  const sel = G.map(g => g[2] || 0);
  root.innerHTML = `<div class="panel">${G.map(([n, o], g) => `<div class="${o.length > 4 ? 'picker words' : 'seg'}" role="group" aria-label="${esc(n)}" style="margin-top:${g ? 14 : 0}px">${o.map((t, i) => `<button class="${o.length > 4 ? 'chip' : ''}" data-g="${g}" data-i="${i}">${T(t)}</button>`).join('')}</div>`).join('')}<div class="def" aria-live="polite"></div></div>`;
  const draw = spoken => {
    const r = f(...sel), ok = [].concat(r.t);
    $$('[data-g]', root).forEach(b => b.setAttribute('aria-pressed', sel[+b.dataset.g] === +b.dataset.i));
    $('.def', root).innerHTML = ok.map(t => `<b lang="${lang()}" class="en">${esc(t)}</b>`).join('<br>') + (r.x ? `<br><span class="mute">Nu: <i lang="${lang()}">${esc(r.x)}</i></span>` : '') + (r.ro ? `<br>${esc(r.ro)}` : '') + (r.e ? `<br><span class="mute">${T(r.e)}</span>` : '');
    if (spoken) say(ok[0]);
  };
  $$('[data-g]', root).forEach(b => b.onclick = () => { sel[+b.dataset.g] = +b.dataset.i; draw(true); }); draw();
}

// Animație din rânduri de casete: R = [[stânga, dreapta, culoare, titlul de sus, numele pasului, explicația], ...]
export function heroRows(R) {
  const n = R.length, g = Math.min(64, 208 / (n - 1)), y0 = 176 - g * (n - 1) / 2, h = Math.min(42, g - 8);
  return layers('hero', R.map(([a, b, c], i) => lay(i, (b ? box(108, y0 + i * g, 172, a, c, h, 17) + box(292, y0 + i * g, 172, b, c, h, 17) : box(200, y0 + i * g, 320, a, c, h, 18)))).join(''), R.map(r => [r[3], r[2]]), R.map(r => [r[4], r[5]]));
}
