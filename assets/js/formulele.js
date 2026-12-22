import { initPage, mountQuest, pickQuestions, $, $$, shuffle, parseNum, NOT_NUM } from './common.js';
import { BANK } from '../data/bank.js';
import { crossFormula, sub, parseFormula, gcd } from './elements.js';
import { COL } from './draw.js';
import { mountSteps } from './steps.js';
initPage();
const ROM = ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII'];

/* ---------- Hero: valențele trec în cruce, apoi simplificăm, în pași ---------- */
{
  const PAIRS = [['oxidul de aluminiu', 'Al', 3, 'O', 2], ['dioxidul de carbon', 'C', 4, 'O', 2], ['oxidul de calciu', 'Ca', 2, 'O', 2]];
  const svg = $('#crossHero'), panel = svg.parentElement, pick = $('#crossPick');
  const T = (id, x, y, size, fill, t, o = 1) => `<text id="${id}" x="${x}" y="${y}" text-anchor="middle" font-size="${size}" font-weight="800" fill="${fill}" opacity="${o}">${t}</text>`;
  let run = Promise.resolve();
  function mount(k) {
    $$('button', pick).forEach((x, i) => x.setAttribute('aria-pressed', i === k));
    const [name, a, va, b, vb] = PAIRS[k], f = crossFormula(a, va, b, vb), g = gcd(va, vb), tot = va * f.na;
    const idx = n => n === 1 ? '' : n; // indicele 1 nu se scrie
    svg.innerHTML = T('cA', 150, 150, 96, '#eef1f8', a) + T('cB', 400, 150, 96, '#eef1f8', b);
    // indicii stau jos, la dreapta simbolului: x = centru + jumătate din lățime
    const IA = [150 + $('#cA').getBBox().width / 2 + 22, 175], IB = [400 + $('#cB').getBBox().width / 2 + 22, 175];
    svg.insertAdjacentHTML('beforeend', T('va', 150, 50, 40, COL.e, ROM[va], 0) + T('vb', 400, 50, 40, COL.acc, ROM[vb], 0) +
      `<path id="xp" d="M175 62 L${IB[0] - 10} 165 M375 62 L${IA[0] + 5} 165" stroke="#7d88a6" stroke-width="2" stroke-dasharray="6 6" fill="none" opacity="0"/>` +
      T('mvb', 400, 50, 40, COL.acc, ROM[vb], 0) + T('mva', 150, 50, 40, COL.e, ROM[va], 0) +
      T('ia', ...IA, 52, COL.acc, vb, 0) + T('ib', ...IB, 52, COL.e, va, 0) +
      T('ja', ...IA, 52, COL.acc, idx(f.na), 0) + T('jb', ...IB, 52, COL.e, idx(f.nb), 0) +
      T('div', 280, 228, 24, '#eef1f8', g > 1 ? `împărțim indicii la ${g}` : `${vb} și ${va} nu se pot simplifica`, 0) +
      T('chk', 280, 272, 26, '#4ade9b', `${a}: ${ROM[va]} · ${f.na} = ${tot} · ${b}: ${ROM[vb]} · ${f.nb} = ${vb * f.nb}`, 0));
    svg.setAttribute('aria-label', `${a} cu valența ${ROM[va]} și ${b} cu valența ${ROM[vb]}; în cruce dau ${a}${sub(vb)}${b}${sub(va)}` +
      (g > 1 ? `, simplificat cu ${g}: ${f.text}` : `: ${f.text}`) + `. Verificare: ${ROM[va]} · ${f.na} = ${ROM[vb]} · ${f.nb} = ${tot}`);
    const raw = a + sub(vb) + b + sub(va);
    run = run.then(tl => { tl?.kill?.(); panel.querySelectorAll(':scope > :not(svg)').forEach(n => n.remove());
      return mountSteps(panel, {
        steps: [
          ['Simbolurile', `Vrem formula pentru ${name}. Scriem simbolurile: întâi ${a}, apoi ${b}.`],
          ['Valențele', `Deasupra scriem valențele: ${a} are valența ${ROM[va]}, ${b} are valența ${ROM[vb]}.`],
          ['În cruce', `Fiecare valență coboară în cruce și devine indicele celuilalt element. Obținem ${raw}.`],
          ['Simplifică', g > 1 ? `Indicii ${vb} și ${va} se împart amândoi la ${g}. ${raw} devine ${f.text}.${f.na === 1 || f.nb === 1 ? ' Indicele 1 nu se scrie.' : ''}`
            : `Indicii ${vb} și ${va} nu se pot împărți la același număr. Formula rămâne ${f.text}.`],
          ['Verifică', `Valența ori indicele dă același număr de ambele părți: ${ROM[va]} · ${f.na} = ${ROM[vb]} · ${f.nb} = ${tot}. Formula e corectă.`],
        ],
        build(tl) {
          tl.addLabel('s0').to({}, { duration: .8 })
            .addLabel('s1').to('#va, #vb, #mva, #mvb', { opacity: 1, stagger: .15 }, 's1')
            .addLabel('s2', '+=.4').to('#xp', { opacity: 1, duration: .4 }, 's2')
            .to('#mvb', { x: IA[0] - 400, y: IA[1] - 50, duration: 1.3, ease: 'power2.inOut' }, 's2+=.3')
            .to('#mva', { x: IB[0] - 150, y: IB[1] - 50, duration: 1.3, ease: 'power2.inOut' }, '<')
            .to('#mva, #mvb', { opacity: 0, duration: .3 }).to('#ia, #ib', { opacity: 1, duration: .3 }, '<')
            .addLabel('s3', '+=.4').to('#div', { opacity: 1, duration: .4 }, 's3');
          if (g > 1) tl.to('#ia, #ib', { opacity: 0, y: 12, duration: .5 }, 's3+=.6').to('#ja, #jb', { opacity: 1, duration: .5 }, '>-.1');
          else tl.to('#ia, #ib', { scale: 1.3, transformOrigin: '50% 50%', yoyo: true, repeat: 1, duration: .3 }, 's3+=.4');
          tl.addLabel('s4', '+=.5').to('#div', { opacity: 0, duration: .3 }, 's4').to('#chk', { opacity: 1 }, 's4+=.2')
            .addLabel('s5', '+=.6');
        },
        final() { ['va', 'vb', 'xp', 'ja', 'jb', 'chk'].forEach(id => $('#' + id).setAttribute('opacity', 1)); },
        replay: $('#crossReplay'),
      });
    });
  }
  PAIRS.forEach(([, a, va, b, vb], k) => { const x = document.createElement('button'); x.textContent = crossFormula(a, va, b, vb).text; x.onclick = () => mount(k); pick.append(x); });
  mount(0);
}

/* ---------- Anatomia formulei ---------- */
const ANAT = { s1: '<b>C</b>: simbolul carbonului. Fără indice, deci 1 atom.', s2: '<b>H</b>: simbolul hidrogenului.', i: '<b>4</b>: indicele. Arată că sunt 4 atomi de H.' };
$$('#anat [data-p]').forEach(p => { const go = () => { $$('#anat [data-p]').forEach(x => x.style.color = x === p ? 'var(--e)' : ''); $('#anatTxt').innerHTML = ANAT[p.dataset.p]; };
  p.addEventListener('mouseenter', go); p.addEventListener('focus', go); p.addEventListener('click', go); });

/* ---------- Laborator: indicii ---------- */
const A = [['H', 1], ['Na', 1], ['K', 1], ['Ag', 1], ['Mg', 2], ['Ca', 2], ['Zn', 2], ['Cu', 2], ['Fe', 2], ['Fe', 3], ['Al', 3], ['C', 4], ['S', 4], ['S', 6], ['N', 5], ['P', 5]];
const B = [['Cl', 1], ['O', 2], ['S', 2]];
const NONMET = new Set(['C', 'S', 'N', 'P']);
const st = { a: 10, b: 1, ia: 1, ib: 1 }; const solved = new Set();
const chips = (host, list, key) => list.forEach(([s, v], i) => { const b = document.createElement('button'); b.className = 'chip'; b.innerHTML = `${s}<sup>${ROM[v]}</sup>`; b.onclick = () => { st[key] = i; if (key === 'a' && NONMET.has(A[i][0])) st.b = 1; st.ia = st.ib = 1; drawF(); }; host.append(b); });
chips($('#fA'), A, 'a'); chips($('#fB'), B, 'b');
$$('[data-i]').forEach(b => b.onclick = () => { const [k, d] = b.dataset.i.split(','); st['i' + k] = Math.max(1, Math.min(6, st['i' + k] + +d)); drawF(); });
function drawF() {
  const [a, va] = A[st.a], [b, vb] = B[st.b], nm = NONMET.has(a);
  $$('#fA .chip').forEach((c, i) => c.setAttribute('aria-pressed', i === st.a));
  $$('#fB .chip').forEach((c, i) => { c.setAttribute('aria-pressed', i === st.b); c.disabled = nm && i !== 1; c.style.opacity = c.disabled ? .35 : 1; });
  $('#iaL').textContent = `indice ${a}`; $('#ibL').textContent = `indice ${b}`; $('#ia').value = st.ia; $('#ib').value = st.ib;
  const text = a + sub(st.ia) + b + sub(st.ib);
  $('#fSvg').innerHTML = `<text x="210" y="130" text-anchor="middle" font-size="80" font-weight="800" fill="#eef1f8">${text}</text>
    <text x="20" y="185" fill="#a7b1c9" font-size="18">${a}: ${ROM[va]} · ${st.ia} = ${va * st.ia}</text><text x="400" y="185" text-anchor="end" fill="#a7b1c9" font-size="18">${b}: ${ROM[vb]} · ${st.ib} = ${vb * st.ib}</text>`;
  const right = crossFormula(a, va, b, vb), eq = va * st.ia === vb * st.ib, simple = gcd(st.ia, st.ib) === 1, chk = $('#fChk');
  if (eq && simple) { solved.add(right.text); chk.innerHTML = `<b style="color:var(--ok)">Corect: ${right.text}.</b> ${va * st.ia} = ${vb * st.ib}, iar indicii nu se mai pot simplifica.`; }
  else if (eq) chk.innerHTML = `<b style="color:var(--e)">Aproape!</b> Produsele sunt egale, dar indicii ${st.ia} și ${st.ib} se mai pot împărți la ${gcd(st.ia, st.ib)}.`;
  else chk.innerHTML = `<span class="mute">${va * st.ia} ≠ ${vb * st.ib}. Mărește indicele elementului cu produsul mai mic.</span>`;
  $('#fScore').textContent = solved.size ? `Formule găsite: ${[...solved].join(', ')}` : '';
}
$('#fHint').onclick = () => {
  const [a, va] = A[st.a], [b, vb] = B[st.b], f = crossFormula(a, va, b, vb), g = gcd(va, vb);
  $('#fChk').innerHTML = `În cruce: ${a} primește indicele ${vb} (valența lui ${b}), ${b} primește ${va} → ${g > 1 ? `${a}${sub(vb)}${b}${sub(va)}, simplificat cu ${g} → ` : ''}<b>${f.text}</b>.`;
};
drawF();

/* ---------- Valența din formulă ---------- */
const INV = [['SO₂', 'S', 4, '2 atomi O · II = 4, la 1 atom de S.'], ['SO₃', 'S', 6, '3 · II = 6.'], ['FeS', 'Fe', 2, 'Sulful (cu metale) are II, 1 atom → Fe are II.'],
  ['NO₂', 'N', 4, '2 · II = 4.'], ['Fe₂O₃', 'Fe', 3, '3 · II = 6, împărțit la 2 atomi de Fe = III.'], ['CuCl₂', 'Cu', 2, '2 · I = 2.'], ['P₂O₅', 'P', 5, '5 · II = 10, împărțit la 2 atomi de P = V.'], ['Cu₂O', 'Cu', 1, '1 · II = 2, împărțit la 2 atomi de Cu = I.']];
const inv = $('#invGame'); let ii = 0, is = 0, order = shuffle(INV);
function invDraw() {
  if (ii === order.length) { inv.innerHTML = `<div class="result"><div class="score">${is}/${order.length}</div><button class="btn" id="invAgain">Din nou</button></div>`; $('#invAgain').onclick = () => { ii = 0; is = 0; order = shuffle(INV); invDraw(); }; return; }
  const [f, el, v, ex] = order[ii];
  inv.innerHTML = `<p class="mute" style="margin:0">${ii + 1} din ${order.length}</p><div class="qtext">Ce valență are <b>${el}</b> în <span class="formula" style="font-size:2rem">${f}</span>?</div>
    <div class="row">${[1, 2, 3, 4, 5, 6].map(r => `<button class="chip" data-r="${r}" style="min-width:60px">${ROM[r]}</button>`).join('')}</div><div class="fb" aria-live="polite"></div>`;
  $$('[data-r]', inv).forEach(b => b.onclick = () => {
    const ok = +b.dataset.r === v; if (ok) is++;
    $$('[data-r]', inv).forEach(x => { x.disabled = true; if (+x.dataset.r === v) x.setAttribute('aria-pressed', true); });
    const fb = $('.fb', inv); fb.className = 'fb ' + (ok ? 'ok' : 'no'); fb.textContent = (ok ? 'Corect! ' : `Nu, e ${ROM[v]}. `) + ex;
    setTimeout(() => { ii++; invDraw(); }, 2000);
  });
}
invDraw();

/* ---------- Numără atomii ---------- */
const CNT = shuffle(['NaOH', 'H₂SO₄', 'HNO₃', 'KNO₃', 'CaCO₃', 'NH₄NO₃', 'Fe₂O₃', 'C₆H₁₂O₆']);
let ci = 0;
function cntDraw() {
  const f = CNT[ci % CNT.length], parts = parseFormula(f), total = parts.reduce((s, [, n]) => s + n, 0);
  $('#countGame').innerHTML = `<p class="formula">${f}</p><div class="row"><input class="num" type="text" inputmode="numeric" aria-label="Număr total de atomi"><button class="btn" data-go>Verifică</button><button class="btn ghost" data-next>Alta</button></div><div class="fb" aria-live="polite"></div>`;
  const inp = $('#countGame input'), fb = $('#countGame .fb');
  const go = () => { const v = parseNum(inp.value); if (isNaN(v)) { fb.className = 'fb'; fb.textContent = NOT_NUM(inp.value); return; } const ok = v === total;
    fb.className = 'fb ' + (ok ? 'ok' : 'no'); fb.textContent = `${ok ? 'Corect!' : 'Nu chiar.'} ${parts.map(([s, n]) => `${n} ${s}`).join(' + ')} = ${total} atomi.`; };
  $('#countGame [data-go]').onclick = go; inp.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); go(); } };
  $('#countGame [data-next]').onclick = () => { ci++; cntDraw(); };
}
cntDraw();

mountQuest($('#quest'), 'formulele', () => pickQuestions(BANK.formulele, 7));
