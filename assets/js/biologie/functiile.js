import { $, $$, cap, swap, setAttrs, mountSteps, lesson, arrow } from './kit.js';
import { mountSort } from '../sort.js';
const quest = lesson('functiile');

/* ---------- Antet: stimul -> efector ---------- */
{
  const S = [
    ['fSt', 'stimulul: mingea vine', '#ffd23f', '<circle cx="50" cy="150" r="18" fill="#ffd23f"/>'],
    ['fRe', 'receptorul: ochiul', '#5ad1ff', arrow(72, 150, 110, 150, '#a9b4c9', 3) + '<circle cx="134" cy="150" r="20" fill="#e9e4da"/><circle cx="128" cy="150" r="8" fill="#5ad1ff"/>'],
    ['fCe', 'centrul: creierul', '#ff8f84', arrow(156, 150, 196, 150, '#a9b4c9', 3) + '<ellipse cx="236" cy="150" rx="38" ry="28" fill="#ff8f84"/>'],
    ['fEf', 'efectorul: mușchii mâinii', '#ff6b5e', arrow(276, 150, 312, 150, '#a9b4c9', 3) + '<rect x="318" y="130" width="50" height="40" rx="14" fill="#ff6b5e"/>'],
  ];
  $('#heroFu').innerHTML = S.map(([id, , , g]) => `<g id="${id}" opacity="0">${g}</g>`).join('') + S.map(([, t, c], i) => cap('o' + i, t, c, i ? 0 : 1, 200, 60)).join('');
  mountSteps($('#heroFu').parentElement, {
    steps: [
      ['Stimulul', 'Mingea se apropie: lumina reflectată de ea e stimulul.'],
      ['Receptorul', 'Celulele retinei din ochi o simt și trimit impulsuri pe nervul optic.'],
      ['Centrul', 'Creierul calculează unde va ajunge mingea și dă comanda.'],
      ['Efectorul', 'Mușchii brațului și ai mâinii se contractă: prinzi mingea.'],
    ],
    build(tl) {
      S.forEach(([id], i) => { const s = 's' + i; tl.addLabel(s).to('#' + id, { opacity: 1, duration: .5 }, s); if (i) swap(tl, '#o' + (i - 1), '#o' + i, s); });
      tl.addLabel('s4', '+=.2');
    },
    final() { setAttrs(S.map(([id]) => '#' + id).join(','), { opacity: 1 }); setAttrs('#o0', { opacity: 0 }); setAttrs('#o3', { opacity: 1 }); },
  });
}

mountSort($('#sortFu'), {
  bins: [['r', 'Relație'], ['n', 'Nutriție'], ['p', 'Reproducere']],
  items: [['sistemul nervos', 'r', 'Coordonează tot corpul.'], ['ochiul', 'r', 'Organ de simț.'], ['tiroida', 'r', 'Glandă endocrină.'], ['mușchii scheletici', 'r', 'Sistemul locomotor.'],
    ['stomacul', 'n', 'Sistemul digestiv.'], ['plămânii', 'n', 'Sistemul respirator.'], ['inima', 'n', 'Sistemul circulator.'], ['rinichii', 'n', 'Sistemul excretor.'],
    ['sistemul reproducător', 'p', 'Continuarea speciei.']],
});

{
  const A = [
    ['Organele de simț', 'Ochii urmăresc mingea; urechea internă îți spune cum ți-e poziția corpului.'],
    ['Sistemul nervos', 'Creierul calculează traiectoria și trimite comenzi; cerebelul potrivește mișcarea.'],
    ['Sistemul locomotor', 'Mușchii trag de oase; articulațiile umărului, cotului și degetelor se mișcă.'],
    ['Sistemul endocrin', 'Dacă mingea vine brusc, adrenalina îți grăbește inima.'],
    ['Sistemul respirator', 'Respiri mai repede, ca mușchii să primească oxigen.'],
    ['Sistemul circulator', 'Inima pompează mai mult sânge spre mușchi.'],
  ];
  $('#fSis').innerHTML = A.map(([t], i) => `<button class="opt" data-i="${i}">${t}</button>`).join('');
  $$('#fSis .opt').forEach(b => b.onclick = () => { $$('#fSis .opt').forEach(x => x.setAttribute('aria-pressed', x === b)); const [t, w] = A[+b.dataset.i]; $('#fTxt').innerHTML = `<b>${t}</b>: ${w}`; });
  $('#fTxt').textContent = 'Alege un sistem.';
}

quest();
