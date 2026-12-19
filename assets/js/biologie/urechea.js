import { $, $$, cap, swap, setAttrs, mountSteps, lesson } from './kit.js';
import { shuffle } from '../common.js';
import { EAR, earSVG } from './ear.js';
const quest = lesson('urechea');

/* ---------- Antet: drumul sunetului ---------- */
{
  const ids = EAR.map(([k]) => '#h' + k);
  $('#heroUr').innerHTML = `<g opacity=".25" id="hAll">${earSVG('h')}</g>
    <g id="hWav" fill="none" stroke="#eef1f8" stroke-width="2"><path d="M10 110 q6 22 0 44"/><path d="M22 104 q8 28 0 56"/></g>` +
    cap('o0', 'undele intră în pavilion', '#eef1f8', 1, 200, 26) + cap('o1', 'timpanul vibrează', '#ff6b5e', 0, 200, 26) +
    cap('o2', 'oscioarele duc vibrația', '#ffd23f', 0, 200, 26) + cap('o3', 'melcul: vibrație → impuls', '#5ad1ff', 0, 200, 26) + cap('o4', 'lobul temporal: auzi', '#ff6b5e', 0, 200, 26);
  const on = (tl, sel, at) => tl.to(sel, { opacity: 1, duration: .4 }, at);
  mountSteps($('#heroUr').parentElement, {
    steps: [
      ['Pavilionul', 'Pavilionul strânge undele sonore și le trimite prin conductul auditiv.'],
      ['Timpanul', 'Undele lovesc timpanul, o membrană subțire, care începe să vibreze.'],
      ['Oscioarele', 'Ciocanul, nicovala și scărița, legate în lanț, duc vibrația până la fereastra ovală.'],
      ['Melcul', 'Vibrația mișcă lichidul din melc. Celulele cu perișori din organul lui Corti o transformă în impulsuri nervoase.'],
      ['Creierul', 'Nervul auditiv duce impulsurile în lobul temporal. Abia aici sunetul e „auzit” și recunoscut.'],
    ],
    build(tl) {
      tl.set(ids, { opacity: .15 });
      tl.addLabel('s0'); on(tl, ['#hpav', '#hcan'], 's0'); tl.fromTo('#hWav', { x: 0 }, { x: 60, opacity: 0, duration: 1 }, 's0');
      tl.addLabel('s1'); on(tl, '#htim', 's1'); tl.to('#htim', { x: 3, yoyo: true, repeat: 5, duration: .08 }, 's1'); swap(tl, '#o0', '#o1', 's1');
      tl.addLabel('s2'); on(tl, ['#hcio', '#hnic', '#hsca', '#hfer'], 's2'); swap(tl, '#o1', '#o2', 's2');
      tl.addLabel('s3'); on(tl, '#hmel', 's3'); swap(tl, '#o2', '#o3', 's3');
      tl.addLabel('s4'); on(tl, ['#hner', '#htem'], 's4'); swap(tl, '#o3', '#o4', 's4');
      tl.addLabel('s5', '+=.2');
    },
    final() { setAttrs(ids.join(','), { opacity: 1 }); setAttrs('#o0', { opacity: 0 }); setAttrs('#o4', { opacity: 1 }); },
  });
  setAttrs('#hAll', { opacity: 1 });
}

/* ---------- Laborator: ordinea drumului ---------- */
{
  $('#urLab').innerHTML = earSVG('l');
  ['#lcs', '#ltro'].forEach(s => $(s).style.opacity = .3);
  let next = 0;
  const dim = () => EAR.forEach(([k], i) => $('#l' + k).style.opacity = i < next ? 1 : .2);
  function start() {
    next = 0; dim();
    $('#urChips').innerHTML = shuffle(EAR).map(([k, n]) => `<button class="chip" data-k="${k}">${n}</button>`).join('');
    $('#urTxt').textContent = 'Începe cu partea pe care o vezi din afară.';
    $$('#urChips .chip').forEach(c => c.onclick = () => {
      if (c.disabled) return;
      const [k, n, zona, rol] = EAR[next];
      if (c.dataset.k !== k) { $('#urTxt').innerHTML = `<b style="color:var(--p)">Nu încă.</b> ${c.textContent} vine mai târziu. Ce urmează după ${next ? EAR[next - 1][1].toLowerCase() : 'aer'}?`; return; }
      c.disabled = true; c.setAttribute('aria-pressed', true); next++; dim();
      const where = { externă: 'urechea externă', medie: 'urechea medie', internă: 'urechea internă', cale: 'calea de conducere', centru: 'centrul din creier' }[zona];
      $('#urTxt').innerHTML = next === EAR.length ? '<b style="color:var(--ok)">Gata, tot drumul!</b> Aer → membrană → oase → lichid → impuls nervos → creier.' : `<b style="color:var(--ok)">${next}. ${n}</b> (${where}). ${rol}`;
    });
  }
  $('#urReset').onclick = start;
  start();
}

quest();
