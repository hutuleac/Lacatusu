import { ELEMENTS, MAX_Z, element, shells, describe } from './elements.js';
import { initPage, saveBest } from './common.js';

const $ = s => document.querySelector(s);
initPage();

/* ---------- Atom 3D (încărcat doar dacă există WebGL) ---------- */
const stage = $('#stage3d'), pick = $('#pick3d');
const show3d = el => { $('#t3sym').textContent = el.sym; $('#t3name').textContent = `${el.name} · Z = ${el.z}`; };
const picks = [1, 2, 6, 8, 11, 17, 20];
let atom3d;
picks.forEach(z => {
  const b = document.createElement('button');
  b.className = 'chip'; b.textContent = ELEMENTS[z][0]; b.title = ELEMENTS[z][1];
  b.setAttribute('aria-pressed', z === 6);
  b.onclick = () => { pick.querySelectorAll('.chip').forEach(c => c.setAttribute('aria-pressed', c === b)); atom3d ? atom3d.set(z) : show3d(element(z)); };
  pick.append(b);
});
import('./atom3d.js').then(m => { atom3d = m.mountAtom(stage, { z: 6, onChange: show3d }); })
  .catch(() => { stage.querySelector('.hint').textContent = 'Modelul 3D nu s-a putut încărca pe acest dispozitiv.'; });

/* ---------- Predicție ---------- */
document.querySelectorAll('[data-predict]').forEach(box => {
  const opts = box.querySelectorAll('.opt');
  opts.forEach(o => o.onclick = () => {
    opts.forEach(x => { x.disabled = true; if (x.dataset.ok === '1') x.classList.add('right'); });
    if (o.dataset.ok !== '1') o.classList.add('wrong');
    box.nextElementSibling.classList.add('open');
  });
});

/* ---------- Zoom (puteri ale lui 10) ---------- */
const Z = [
  ['1 mm', 'Vârful minei de creion', 'Mina e făcută din grafit, adică din atomi de carbon. Pe lățimea ei încap câteva milioane de atomi, unul lângă altul.'],
  ['0,1 mm', 'Un fir de păr', 'Cam cel mai subțire lucru pe care îl mai vezi cu ochiul liber. De aici în jos ai nevoie de microscop.'],
  ['0,001 mm', 'O bacterie', 'Încap aproximativ 100 de bacterii pe grosimea unui fir de păr.'],
  ['0,0001 mm', 'Un virus', 'E de vreo 10 ori mai mic decât o bacterie. Îl vezi doar cu microscopul electronic.'],
  ['0,0000001 mm', 'Un atom', 'Adică 0,1 nanometri. Ca să-i „vadă”, cercetătorii folosesc microscopul cu efect de tunel, inventat în 1981.'],
  ['0,000000000001 mm', 'Nucleul atomului', 'E de circa 100 000 de ori mai mic decât atomul. Totuși, aproape toată masa atomului e aici.'],
];
const ns = 'http://www.w3.org/2000/svg';
const ART = [
  `<polygon points="200,40 330,300 70,300" fill="#e9c98f"/><polygon points="200,40 245,130 155,130" fill="#3b4150"/><rect x="70" y="300" width="260" height="60" fill="#f2b84b"/>`,
  `<rect x="0" y="150" width="400" height="100" rx="50" fill="#7a5a3a"/><rect x="0" y="165" width="400" height="18" fill="#9b7650" opacity=".6"/>`,
  `<rect x="100" y="150" width="200" height="100" rx="50" fill="#4ade9b" opacity=".85"/><path d="M300 200 C340 180 350 230 390 205" stroke="#4ade9b" stroke-width="5" fill="none"/>`,
  `<circle cx="200" cy="200" r="70" fill="#c06cff" opacity=".85"/>` + Array.from({ length: 12 }, (_, i) => { const a = i * Math.PI / 6, x = 200 + Math.cos(a) * 92, y = 200 + Math.sin(a) * 92; return `<line x1="${200 + Math.cos(a) * 70}" y1="${200 + Math.sin(a) * 70}" x2="${x}" y2="${y}" stroke="#c06cff" stroke-width="5"/><circle cx="${x}" cy="${y}" r="8" fill="#e2b6ff"/>`; }).join(''),
  `<circle cx="200" cy="200" r="150" fill="url(#cloud)"/><circle cx="200" cy="200" r="3" fill="#ff6b5e"/>`,
  Array.from({ length: 12 }, (_, i) => { const t = i / 11, ph = Math.acos(1 - 2 * t), th = i * 2.4; return `<circle cx="${200 + 60 * Math.sin(ph) * Math.cos(th)}" cy="${200 + 60 * Math.cos(ph)}" r="38" fill="${i % 2 ? '#a9b4c9' : '#ff6b5e'}" stroke="#0b1020" stroke-width="2"/>`; }).join(''),
];
const zsvg = $('#zsvg');
zsvg.innerHTML = `<defs><radialGradient id="cloud"><stop offset="0" stop-color="#ffd23f" stop-opacity=".05"/><stop offset=".7" stop-color="#ffd23f" stop-opacity=".25"/><stop offset="1" stop-color="#ffd23f" stop-opacity="0"/></radialGradient></defs><g id="zg"></g>`;
const zr = $('#zr');
function zoom() {
  const i = +zr.value, g = zsvg.querySelector('#zg');
  g.innerHTML = ART[i];
  g.animate([{ transform: 'scale(.3)', opacity: 0, transformOrigin: '200px 200px' }, { transform: 'scale(1)', opacity: 1, transformOrigin: '200px 200px' }], { duration: 600, easing: 'cubic-bezier(.16,1,.3,1)' });
  [$('#zsize').textContent, $('#zname').textContent, $('#ztext').textContent] = Z[i];
}
zr.oninput = zoom; zoom();

/* ---------- Cântar: barele cresc la vedere ---------- */
new IntersectionObserver(([e], o) => {
  if (!e.isIntersecting) return;
  document.querySelectorAll('.beam .blk').forEach(b => b.style.height = b.dataset.h + '%'); o.disconnect();
}, { threshold: .5 }).observe($('#scale'));

/* ---------- Notația: hover leagă cifra de explicație ---------- */
const keys = document.querySelectorAll('[data-k]');
keys.forEach(k => {
  const on = v => () => keys.forEach(x => x.classList.toggle('hl', v && x.dataset.k === k.dataset.k));
  k.addEventListener('mouseenter', on(true)); k.addEventListener('mouseleave', on(false));
  k.addEventListener('focus', on(true)); k.addEventListener('blur', on(false));
});

/* ---------- Pași ---------- */
const steps = [...document.querySelectorAll('#steps li')]; let st = 0;
$('#next').onclick = e => {
  if (st < steps.length - 1) steps[++st].classList.add('on');
  if (st === steps.length - 1) { e.target.textContent = 'Ia-o de la capăt'; e.target.onclick = () => location.reload(); }
};
$('#alGo').onclick = () => {
  const v = +$('#alN').value, fb = $('#alFb');
  fb.className = 'fb ' + (v === 14 ? 'ok' : 'no');
  fb.textContent = v === 14 ? 'Corect! 27 − 13 = 14 neutroni. Și 13 protoni, 13 electroni.'
    : v === 27 ? 'Ai scris A. A înseamnă protoni + neutroni împreună. Scade Z.' : v === 13 ? 'Ăsta e Z, adică protonii. Neutronii = A − Z.' : 'Nu chiar. Folosește N = A − Z.';
};

/* ---------- Laborator 2D ---------- */
const lab = { p: 1, n: 0, e: 1 };
const MISSIONS = [
  ['Construiește un atom de heliu (Z = 2) cu 2 neutroni.', s => s.p === 2 && s.n === 2 && s.e === 2],
  ['Fă un atom de carbon cu A = 12.', s => s.p === 6 && s.n === 6 && s.e === 6],
  ['Transformă-l în azot fără să schimbi neutronii. Ce trebuie adăugat?', s => s.p === 7 && s.n === 6 && s.e === 7],
  ['Construiește un ion: sodiu (Z = 11) cu sarcina 1+.', s => s.p === 11 && s.e === 10],
];
let mi = 0;
const labsvg = $('#labsvg');
function drawLab() {
  const d = describe(lab.p, lab.n, lab.e);
  $('#cp').value = lab.p; $('#cn').value = lab.n; $('#ce').value = lab.e;
  $('#labSym').innerHTML = d.el ? `<sup style="font-size:.35em">${d.A}</sup>${d.el.sym}<sup style="font-size:.35em">${d.chargeLabel}</sup>` : '?';
  $('#labName').textContent = d.el ? `${d.el.name}${d.kind !== 'atom' ? ' · ' + d.kind : ''}` : 'Niciun proton = niciun element';
  $('#labInfo').textContent = d.el ? `Z = ${lab.p} · A = ${d.A} · sarcină ${d.charge > 0 ? '+' : ''}${d.charge}` : 'Adaugă cel puțin un proton.';
  const nuc = [], total = lab.p + lab.n;
  for (let i = 0, pu = 0, nu = 0; i < total; i++) {
    const isP = nu >= lab.n || (pu < lab.p && pu / lab.p <= nu / Math.max(lab.n, 1));
    isP ? pu++ : nu++;
    const r = 9 * Math.sqrt(i), a = i * 2.39996;
    nuc.push(`<circle cx="${r * Math.cos(a)}" cy="${r * Math.sin(a)}" r="9" fill="${isP ? '#ff6b5e' : '#a9b4c9'}" stroke="#0b1020" stroke-width="1.5"/>`);
  }
  const R = [70, 115, 160, 190];
  const sh = shells(lab.e).map((c, s) => `<circle r="${R[s]}" fill="none" stroke="#5ad1ff" stroke-opacity=".3" stroke-dasharray="4 6"/>` +
    `<g class="spin" style="animation-duration:${10 + s * 6}s">` +
    Array.from({ length: c }, (_, k) => { const a = (k / c) * Math.PI * 2; return `<circle cx="${R[s] * Math.cos(a)}" cy="${R[s] * Math.sin(a)}" r="7" fill="#ffd23f"/>`; }).join('') + '</g>').join('');
  labsvg.innerHTML = `<style>.spin{animation:spin linear infinite;transform-origin:0 0}@keyframes spin{to{transform:rotate(360deg)}}</style>${sh}<g>${nuc.reverse().join('')}</g>`;
  const m = $('#mission');
  if (mi < MISSIONS.length && MISSIONS[mi][1](lab)) {
    mi++; m.classList.add('done'); m.textContent = mi < MISSIONS.length ? '✓ Reușit! Următoarea provocare apare imediat…' : '✓ Toate provocările rezolvate. Bravo, constructorule!';
    if (mi < MISSIONS.length) setTimeout(() => { m.classList.remove('done'); m.textContent = `Provocarea ${mi + 1}/${MISSIONS.length}: ${MISSIONS[mi][0]}`; }, 1600);
  } else if (mi < MISSIONS.length && !m.classList.contains('done')) m.textContent = `Provocarea ${mi + 1}/${MISSIONS.length}: ${MISSIONS[mi][0]}`;
}
document.querySelectorAll('.cnt button').forEach(b => b.onclick = () => {
  const [k, d] = b.dataset.d.split(','); const max = { p: MAX_Z, n: 22, e: MAX_Z };
  lab[k] = Math.max(0, Math.min(max[k], lab[k] + +d)); drawLab();
});
drawLab();

/* ---------- Joc simboluri ---------- */
const PAIRS = [['Na', 'sodiu'], ['K', 'potasiu'], ['Fe', 'fier'], ['Au', 'aur'], ['Ag', 'argint'], ['Hg', 'mercur']];
const shuffle = a => a.map(v => [Math.random(), v]).sort((x, y) => x[0] - y[0]).map(v => v[1]);
const match = $('#match'); let sel = null, left = PAIRS.length;
const L = shuffle(PAIRS.map(p => p[0])), Rr = shuffle(PAIRS.map(p => p[1]));
L.forEach((s, i) => {
  for (const [txt, cls] of [[s, 'sym'], [Rr[i], 'nm']]) {
    const t = document.createElement('button'); t.className = 'tile ' + cls; t.textContent = txt; match.append(t);
    t.onclick = () => {
      if (t.classList.contains('done')) return;
      if (!sel || sel.classList.contains(cls)) { sel?.classList.remove('sel'); sel = t; t.classList.add('sel'); return; }
      const [sy, nm] = cls === 'sym' ? [t, sel] : [sel, t];
      if (PAIRS.some(p => p[0] === sy.textContent && p[1] === nm.textContent)) {
        sy.classList.add('done'); nm.classList.add('done'); sel.classList.remove('sel'); sel = null;
        $('#matchFb').className = 'fb ok'; $('#matchFb').textContent = --left ? `Corect! Mai ai ${left}.` : 'Toate perechile găsite! Cele din latină sunt cele mai grele. Le-ai prins.';
      } else { [sy, nm].forEach(x => { x.classList.remove('sel'); x.classList.add('shake'); setTimeout(() => x.classList.remove('shake'), 400); }); sel = null; }
    };
  }
});

/* ---------- Co / CO ---------- */
let co = false;
$('#coBtn').onclick = () => {
  co = !co; $('#coBig').textContent = co ? 'CO' : 'Co';
  $('#coTxt').innerHTML = co ? '<b>CO</b> = două elemente: <b>C</b> carbon + <b>O</b> oxigen. Împreună formează un gaz otrăvitor.' : '<b>Co</b> = un singur element: <b>cobalt</b>, un metal.';
  $('#coBig').animate([{ transform: 'rotateX(90deg)' }, { transform: 'none' }], { duration: 400, easing: 'ease-out' });
};

/* ---------- Carduri greșit/corect ---------- */
document.querySelectorAll('.flip').forEach(f => f.onclick = () => f.classList.toggle('on'));

/* ---------- Misiunea finală ---------- */
const Q = [
  { q: 'Un atom are 17 protoni. Ce element e?', o: ['oxigen', 'clor', 'argon'], a: 1, e: 'Z = 17 înseamnă clor (Cl). Numărul de protoni decide elementul.' },
  { q: 'Câți neutroni are ³⁵₁₇Cl?', num: 18, e: 'N = A − Z = 35 − 17 = 18.' },
  { q: 'Unde se află aproape toată masa atomului?', o: ['în electroni', 'în nucleu', 'împărțită egal'], a: 1, e: 'Protonii și neutronii (în nucleu) au ≈ 1 u fiecare, electronii aproape 0.' },
  { q: 'Care e scrierea corectă pentru magneziu?', o: ['MG', 'mg', 'Mg'], a: 2, e: 'Prima literă mare, a doua mică: Mg.' },
  { q: 'Un atom de oxigen are Z = 8. Câți electroni are, dacă e neutru?', num: 8, e: 'Atom neutru: electroni = protoni = Z = 8.' },
  { q: 'Doi atomi au amândoi 6 protoni, dar unul are 6 neutroni și celălalt 8. Sunt…', o: ['elemente diferite', 'același element', 'ioni'], a: 1, e: 'Același Z, deci același element (carbon). Vei afla în lecția următoare că se numesc izotopi.' },
];
const quest = $('#quest'); let qi, score, marks;
function startQuest() { qi = 0; score = 0; marks = []; renderQ(); }
function renderQ() {
  const locks = `<div class="locks" aria-hidden="true">${Q.map((_, i) => `<i class="${marks[i] ?? (i === qi ? 'cur' : '')}"></i>`).join('')}</div>`;
  if (qi === Q.length) {
    const best = saveBest('atomul', score, Q.length);
    quest.innerHTML = locks + `<div class="result"><div class="score">${score}/${Q.length}</div><p style="margin:10px auto">${score === Q.length ? 'Seif deschis! Ești gata de test.' : score >= 4 ? 'Aproape! Uită-te încă o dată la ce ai greșit.' : 'Reia laboratorul și încearcă din nou. Așa se învață.'}</p><p class="mute" style="margin:0 auto 18px">Cel mai bun scor: ${best}/${Q.length}</p><button class="btn" id="again">Încearcă din nou</button></div>`;
    $('#again').onclick = startQuest; return;
  }
  const c = Q[qi];
  const body = c.o ? `<div class="opts">${c.o.map((o, j) => `<button class="opt" data-j="${j}"><span class="k">${'ABC'[j]}</span>${o}</button>`).join('')}</div>`
    : `<div class="row" style="margin-top:14px"><input class="num" type="number" inputmode="numeric" aria-label="Răspuns"><button class="btn" data-go>Verifică</button></div>`;
  quest.innerHTML = `${locks}<p class="mute" style="margin:0">Lacătul ${qi + 1} din ${Q.length}</p><div class="qtext">${c.q}</div>${body}<div class="fb" aria-live="polite"></div><button class="btn" data-next hidden style="margin-top:12px">${qi === Q.length - 1 ? 'Vezi rezultatul' : 'Lacătul următor →'}</button>`;
  const fb = quest.querySelector('.fb'), nx = quest.querySelector('[data-next]');
  const done = ok => {
    marks[qi] = ok ? 'ok' : 'no'; if (ok) score++;
    fb.className = 'fb ' + (ok ? 'ok' : 'no'); fb.textContent = (ok ? 'Corect! ' : 'Nu de data asta. ') + c.e;
    nx.hidden = false; nx.focus();
  };
  nx.onclick = () => { qi++; renderQ(); };
  if (c.o) quest.querySelectorAll('.opt').forEach(b => b.onclick = () => {
    quest.querySelectorAll('.opt').forEach(x => { x.disabled = true; if (+x.dataset.j === c.a) x.classList.add('right'); });
    if (+b.dataset.j !== c.a) b.classList.add('wrong'); done(+b.dataset.j === c.a);
  });
  else {
    const inp = quest.querySelector('input'), go = quest.querySelector('[data-go]');
    const check = () => { if (inp.value === '') return; inp.disabled = go.disabled = true; done(+inp.value === c.num); };
    go.onclick = check; inp.onkeydown = e => e.key === 'Enter' && check();
  }
}
startQuest();
