import { $, cap, swap, setAttrs, mountSteps, lesson, seg, arrow, fmt } from './kit.js';
import { raspuns, pas } from './termo.js';
const quest = lesson('homeostazia');

/* ---------- Antet: bucla ---------- */
{
  const P = [[200, 70], [320, 150], [200, 240], [80, 150]];
  const node = ([x, y], t, c) => `<circle cx="${x}" cy="${y}" r="34" fill="${c}"/><text x="${x}" y="${y + 5}" text-anchor="middle" font-size="13" font-weight="800" fill="#0b1020">${t}</text>`;
  const S = [
    ['bAb', 'temperatura urcă', '#ff6b5e', node(P[0], 'abatere', '#ff6b5e')],
    ['bRe', 'receptorii o simt', '#5ad1ff', arrow(230, 88, 296, 124, '#a9b4c9', 3) + node(P[1], 'receptor', '#5ad1ff')],
    ['bCe', 'hipotalamusul decide', '#ffd23f', arrow(300, 180, 232, 222, '#a9b4c9', 3) + node(P[2], 'centru', '#ffd23f')],
    ['bEf', 'transpirația răcește', '#3ddc84', arrow(168, 222, 102, 180, '#a9b4c9', 3) + node(P[3], 'efector', '#3ddc84') + arrow(100, 118, 168, 84, '#3ddc84', 3)],
  ];
  $('#heroHo').innerHTML = S.map(([id, , , g]) => `<g id="${id}" opacity="0">${g}</g>`).join('') + S.map(([, t, c], i) => cap('o' + i, t, c, i ? 0 : 1, 200, 24)).join('');
  mountSteps($('#heroHo').parentElement, {
    steps: [
      ['Abaterea', 'Alergi: temperatura corpului începe să urce peste 37 °C.'],
      ['Receptorul', 'Receptorii de cald din piele și din creier simt schimbarea.'],
      ['Centrul', 'Hipotalamusul compară cu valoarea normală și trimite comanda.'],
      ['Efectorul', 'Glandele sudoripare lucrează; transpirația se evaporă și răcește pielea. Temperatura revine.'],
    ],
    build(tl) {
      S.forEach(([id], i) => { const s = 's' + i; tl.addLabel(s).to('#' + id, { opacity: 1, duration: .5 }, s); if (i) swap(tl, '#o' + (i - 1), '#o' + i, s); });
      tl.addLabel('s4', '+=.2');
    },
    final() { setAttrs(S.map(([id]) => '#' + id).join(','), { opacity: 1 }); setAttrs('#o0', { opacity: 0 }); setAttrs('#o3', { opacity: 1 }); },
  });
}

/* ---------- Laborator: termostatul ---------- */
{
  let T = [37];
  const Y = t => 200 - (t - 34) / 6 * 180, X = i => 40 + i * 30;
  const draw = () => {
    const t = T[T.length - 1], r = raspuns(t), reg = $('#hReg [aria-pressed=true]').dataset.v === '1';
    $('#hLab').innerHTML = `<rect x="40" y="${Y(37.5)}" width="340" height="${Y(36.5) - Y(37.5)}" fill="#3ddc84" opacity=".18"/>` +
      [34, 36, 38, 40].map(v => `<text x="32" y="${Y(v) + 4}" text-anchor="end" font-size="11" fill="#6f7a95">${v}</text>`).join('') +
      `<polyline points="${T.map((v, i) => `${X(i)},${Y(v)}`).join(' ')}" fill="none" stroke="#ffd23f" stroke-width="3"/>` +
      T.map((v, i) => `<circle cx="${X(i)}" cy="${Y(v)}" r="4" fill="#ffd23f"/>`).join('') +
      `<text x="380" y="24" text-anchor="end" font-size="20" font-weight="800" fill="${r === 'normal' ? '#3ddc84' : '#ff6b5e'}">${fmt(t, 1)} °C</text><text x="40" y="228" font-size="12" fill="#6f7a95">minute →</text>`;
    const why = { frig: 'Prea rece: hipotalamusul comandă frisoane și strânge vasele din piele.', cald: 'Prea cald: hipotalamusul comandă transpirație și lărgește vasele din piele.', normal: 'În zona normală.' }[r];
    $('#hTxt').innerHTML = reg ? `<b>${why}</b>` : `<b>Fără reglare</b>, temperatura urmează mediul. ${r === 'normal' ? '' : 'Celulele ar suferi: de aceea bucla de reglare e vitală.'}`;
  };
  const step = () => {
    if (T.length > 11) T = T.slice(-11);
    const m = +$('#hMed [aria-pressed=true]').dataset.v, reg = $('#hReg [aria-pressed=true]').dataset.v === '1', t = T[T.length - 1];
    T.push(Math.max(34, Math.min(40, reg ? pas(t, m) : Math.round((t + m) * 10) / 10)));
    draw();
  };
  $('#hStep').onclick = step;
  $('#hReset').onclick = () => { T = [37]; draw(); };
  seg('hMed'); seg('hReg');
  draw();
}

quest();
