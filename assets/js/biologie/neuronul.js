import { $, cap, swap, setAttrs, mountSteps, lesson, seg, reduce, fmt } from './kit.js';
import { timp } from './nerv.js';
const quest = lesson('neuronul');

/* ---------- Antet: neuronul pe părți ---------- */
{
  const S = [
    ['nDe', 'dendritele primesc', '#5ad1ff', '<g stroke="#5ad1ff" stroke-width="4" stroke-linecap="round" fill="none"><path d="M80 150 L40 110 M80 150 L36 160 M80 150 L50 200 M58 128 L46 96 M50 180 L28 196"/></g>'],
    ['nCo', 'corpul celular', '#ff6b5e', '<circle cx="90" cy="150" r="26" fill="#ff6b5e"/><circle cx="90" cy="150" r="9" fill="#0b1020"/>'],
    ['nAx', 'axonul cu mielină', '#ffd23f', '<line x1="116" y1="150" x2="330" y2="150" stroke="#a9b4c9" stroke-width="4"/>' + [0, 1, 2, 3, 4].map(i => `<rect x="${128 + i * 40}" y="141" width="32" height="18" rx="9" fill="#ffd23f"/>`).join('')],
    ['nBu', 'butonii terminali', '#3ddc84', '<g stroke="#3ddc84" stroke-width="3" fill="#3ddc84"><path d="M330 150 L360 124 M330 150 L366 150 M330 150 L360 176" fill="none"/><circle cx="362" cy="122" r="6"/><circle cx="368" cy="150" r="6"/><circle cx="362" cy="178" r="6"/></g>'],
  ];
  $('#heroNe').innerHTML = S.map(([id, , , g]) => `<g id="${id}" opacity="0">${g}</g>`).join('') + `<circle id="nImp" cx="90" cy="150" r="7" fill="#e9e4da" opacity="0"/>` + S.map(([, t, c], i) => cap('o' + i, t, c, i ? 0 : 1, 200, 50)).join('');
  mountSteps($('#heroNe').parentElement, {
    steps: [
      ['Dendritele', 'Prelungiri scurte și ramificate care primesc impulsul de la alți neuroni sau de la receptori.'],
      ['Corpul celular', 'Are nucleul și prelucrează informația primită.'],
      ['Axonul', 'O prelungire lungă, învelită în mielină, pe care impulsul aleargă spre capăt.'],
      ['Butonii terminali', 'La capăt, impulsul e predat următoarei celule, prin sinapsă.'],
    ],
    build(tl) {
      S.forEach(([id], i) => { const s = 's' + i; tl.addLabel(s).to('#' + id, { opacity: 1, duration: .5 }, s); if (i) swap(tl, '#o' + (i - 1), '#o' + i, s); });
      tl.set('#nImp', { opacity: 1 }, 's2').fromTo('#nImp', { attr: { cx: 90 } }, { attr: { cx: 330 }, duration: 1, ease: 'none' }, 's2');
      tl.to('#nImp', { attr: { cx: 362 }, duration: .3 }, 's3');
      tl.addLabel('s4', '+=.2');
    },
    final() { setAttrs(S.map(([id]) => '#' + id).join(','), { opacity: 1 }); setAttrs('#o0', { opacity: 0 }); setAttrs('#o3', { opacity: 1 }); },
  });
}

/* ---------- Laborator: cursa ---------- */
{
  const D = 1.5, SLOW = 20;
  let raf = 0;
  const draw = (f = 0) => {
    const v = +$('#nFib [aria-pressed=true]').dataset.v, x = 40 + 320 * f;
    $('#nLab').innerHTML = `<line x1="40" y1="100" x2="360" y2="100" stroke="#a9b4c9" stroke-width="4"/>` +
      (v > 1 ? Array.from({ length: 8 }, (_, i) => `<rect x="${44 + i * 40}" y="91" width="32" height="18" rx="9" fill="#ffd23f"/>`).join('') : '') +
      `<circle cx="${x}" cy="100" r="9" fill="#ff6b5e"/><text x="40" y="140" font-size="13" fill="#a9b4c9">degetul piciorului</text><text x="360" y="140" text-anchor="end" font-size="13" fill="#a9b4c9">creierul</text>
      <text x="200" y="50" text-anchor="middle" font-size="22" font-weight="800" fill="#e9e4da">${fmt(timp(D, v) * f, v > 1 ? 3 : 2)} s</text>`;
  };
  const go = () => {
    cancelAnimationFrame(raf);
    const v = +$('#nFib [aria-pressed=true]').dataset.v, T = timp(D, v), dur = Math.min(T * SLOW, 8) * 1000, t0 = performance.now();
    const done = () => { draw(1); $('#nTxt').innerHTML = `t = d / v = 1,5 / ${v} = <b>${fmt(T, v > 1 ? 3 : 1)} s</b>. ${v > 1 ? 'Ajunge într-o clipă: de aceea simți imediat o înțepătură.' : 'De o sută de ori mai încet. Fibrele fără mielină duc, de exemplu, durerea surdă și continuă.'}`; };
    if (reduce) return done();
    const step = now => { const f = Math.min(1, (now - t0) / dur); draw(f); f < 1 ? raf = requestAnimationFrame(step) : done(); };
    raf = requestAnimationFrame(step);
  };
  seg('nFib', () => { cancelAnimationFrame(raf); draw(0); $('#nTxt').textContent = 'Apasă „Pornește impulsul”.'; });
  $('#nGo').onclick = go;
  draw(0); $('#nTxt').textContent = 'Apasă „Pornește impulsul”.';
}

quest();
