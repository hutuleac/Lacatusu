import { $, cap, swap, setAttrs, mountSteps, lesson, seg } from './kit.js';
import { culcare, somnOre } from './nerv.js';
const quest = lesson('igiena-nervos');

/* ---------- Antet: ziua și noaptea ---------- */
{
  const S = [
    ['iZi', 'ziua: înveți', '#ffd23f', '<circle cx="90" cy="150" r="30" fill="#ffd23f"/>' + [0, 1, 2].map(i => `<rect x="${150 + i * 18}" y="${130 + i * 10}" width="40" height="8" rx="4" fill="#a9b4c9"/>`).join('')],
    ['iNo', 'noaptea: dormi', '#5ad1ff', '<path d="M300 120 a30 30 0 1 0 22 48 a24 24 0 1 1 -22 -48z" fill="#5ad1ff"/>'],
    ['iRe', 'creierul reia ziua', '#b68cff', '<path class="iLoop" d="M150 210 C200 250 260 250 310 210" stroke="#b68cff" stroke-width="4" fill="none" stroke-dasharray="8 8"/>'],
    ['iMe', 'amintirea se fixează', '#3ddc84', '<circle cx="200" cy="90" r="22" fill="#3ddc84"/><path d="M190 90 l7 7 l14 -14" stroke="#0b1020" stroke-width="4" fill="none"/>'],
  ];
  $('#heroIg').innerHTML = S.map(([id, , , g]) => `<g id="${id}" opacity="0">${g}</g>`).join('') + S.map(([, t, c], i) => cap('o' + i, t, c, i ? 0 : 1, 200, 40)).join('');
  mountSteps($('#heroIg').parentElement, {
    steps: [
      ['Ziua', 'Citești, asculți, exersezi: neuronii fac legături noi, încă fragile.'],
      ['Noaptea', 'Adormi; somnul are mai multe faze, care se repetă de câteva ori pe noapte.'],
      ['Reluarea', 'În somn, creierul reactivează ce ai învățat.'],
      ['Memoria', 'Legăturile importante se întăresc: a doua zi îți amintești mai bine.'],
    ],
    build(tl) {
      S.forEach(([id], i) => { const s = 's' + i; tl.addLabel(s).to('#' + id, { opacity: 1, duration: .5 }, s); if (i) swap(tl, '#o' + (i - 1), '#o' + i, s); });
      tl.fromTo('.iLoop', { attr: { 'stroke-dashoffset': 0 } }, { attr: { 'stroke-dashoffset': -64 }, duration: 1, ease: 'none' }, 's2');
      tl.addLabel('s4', '+=.2');
    },
    final() { setAttrs(S.map(([id]) => '#' + id).join(','), { opacity: 1 }); setAttrs('#o0', { opacity: 0 }); setAttrs('#o3', { opacity: 1 }); },
  });
}

/* ---------- Calculator de somn ---------- */
{
  const min = t => { const [h, m] = t.split(':').map(Number); return h * 60 + m; };
  const draw = () => {
    const age = +$('#sAge [aria-pressed=true]').dataset.v, wake = $('#sWake [aria-pressed=true]').dataset.v, [lo, hi] = somnOre(age);
    const early = culcare(wake, hi), late = culcare(wake, lo);
    // bara de la 18:00 la 10:00 (16 ore)
    const X = t => { let m = min(t) - 18 * 60; if (m < 0) m += 1440; return 20 + m / 960 * 360; };
    $('#sLab').innerHTML = `<rect x="20" y="80" width="360" height="40" rx="10" fill="#1b2747"/>
      <rect x="${X(early)}" y="80" width="${X(wake) - X(early)}" height="40" rx="10" fill="#5ad1ff" opacity=".35"/>
      <rect x="${X(late)}" y="80" width="${X(wake) - X(late)}" height="40" rx="10" fill="#5ad1ff"/>` +
      ['18:00', '22:00', '02:00', '06:00', '10:00'].map(t => `<text x="${X(t)}" y="140" text-anchor="middle" font-size="12" fill="#6f7a95">${t}</text>`).join('') +
      `<text x="${X(late)}" y="70" text-anchor="middle" font-size="14" font-weight="700" fill="#5ad1ff">${late}</text><text x="${X(wake)}" y="70" text-anchor="middle" font-size="14" font-weight="700" fill="#ffd23f">${wake}</text>`;
    $('#sTxt').innerHTML = `La ${age} ani îți trebuie <b>${lo}–${hi} ore</b>. Ca să te trezești la ${wake}, culcă-te cel târziu la <b>${late}</b> (ideal între ${early} și ${late}). Adormi în câteva minute, nu imediat.`;
  };
  seg('sAge', draw); seg('sWake', draw); draw();
}

quest();
