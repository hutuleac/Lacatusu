import { $, cap, swap, setAttrs, mountSteps, lesson } from './kit.js';
import { saptamana } from './sarcina.js';
const quest = lesson('dezvoltarea');

/* ---------- Antet ---------- */
{
  const S = [
    ['dZi', 'celula-ou', '#3ddc84', '<circle cx="60" cy="160" r="12" fill="#3ddc84"/>'],
    ['dEm', 'embrionul', '#ffd23f', '<path d="M130 150 c10 -20 34 -14 30 6 c-2 14 -16 22 -26 16 c-6 -4 -8 -12 -4 -22z" fill="#ffd23f"/>'],
    ['dFa', 'fătul', '#ff8f84', '<circle cx="240" cy="140" r="18" fill="#ff8f84"/><ellipse cx="236" cy="176" rx="18" ry="26" fill="#ff8f84"/>'],
    ['dBe', 'bebelușul, la circa 38 de săptămâni', '#5ad1ff', '<circle cx="340" cy="120" r="24" fill="#5ad1ff"/><rect x="316" y="144" width="48" height="70" rx="20" fill="#5ad1ff"/>'],
  ];
  $('#heroDe').innerHTML = S.map(([id, , , g]) => `<g id="${id}" opacity="0">${g}</g>`).join('') + S.map(([, t, c], i) => cap('o' + i, t, c, i ? 0 : 1, 200, 50)).join('') +
    '<line x1="40" y1="250" x2="370" y2="250" stroke="#2a3557" stroke-width="4"/><text x="40" y="272" font-size="12" fill="#6f7a95">fecundația</text><text x="370" y="272" text-anchor="end" font-size="12" fill="#6f7a95">nașterea</text>';
  mountSteps($('#heroDe').parentElement, {
    steps: [
      ['Celula-ou', 'O singură celulă, mai mică decât un punct.'],
      ['Embrionul', 'Primele opt săptămâni: se schițează toate organele; inima bate din a patra săptămână.'],
      ['Fătul', 'Din a noua săptămână: crește și își maturizează organele.'],
      ['Nașterea', 'La circa 38 de săptămâni de la fecundație: cam 50 cm și 3–3,5 kg.'],
    ],
    build(tl) {
      S.forEach(([id], i) => { const s = 's' + i; tl.addLabel(s).to('#' + id, { opacity: 1, duration: .5 }, s); if (i) swap(tl, '#o' + (i - 1), '#o' + i, s); });
      tl.addLabel('s4', '+=.2');
    },
    final() { setAttrs(S.map(([id]) => '#' + id).join(','), { opacity: 1 }); setAttrs('#o0', { opacity: 0 }); setAttrs('#o3', { opacity: 1 }); },
  });
}

/* ---------- Cronologia ---------- */
{
  // [de la săptămâna, ce se întâmplă]
  const E = [
    [0, 'Celula-ou se divide și coboară prin trompă.'],
    [1, 'Embrionul se fixează în peretele uterului.'],
    [3, 'Inima începe să bată. Embrionul are câțiva milimetri.'],
    [8, 'Sfârșitul perioadei embrionare: toate organele sunt schițate; are circa 3 cm. De acum se numește făt.'],
    [12, 'Fătul se mișcă, își suge degetul; are mâini și picioare complete.'],
    [18, 'Mama începe să simtă mișcările.'],
    [26, 'Plămânii și creierul se maturizează; fătul răspunde la sunete.'],
    [34, 'Se adună grăsime sub piele; fătul se întoarce de obicei cu capul în jos.'],
    [38, 'Nașterea: în jur de 50 cm și 3–3,5 kg.'],
  ];
  const draw = () => {
    const w = +$('#dSap').value, ev = E.filter(([a]) => a <= w).pop()[1], f = w / 38;
    const R = 26 + 44 * f, fr = 3 + 40 * f;
    $('#dLab').innerHTML = `<ellipse cx="200" cy="100" rx="${R + 26}" ry="${R + 20}" fill="#f4b6a0"/><ellipse cx="200" cy="100" rx="${R + 10}" ry="${R + 6}" fill="#9fdcff" opacity=".5"/>
      ${w >= 3 ? `<path d="M${200 + R + 6} ${100 - R / 2} Q${210 + R / 2} 100 ${200 + fr * .3} ${100 + fr * .3}" stroke="#ff8f84" stroke-width="3" fill="none"/><ellipse cx="${200 + R + 10}" cy="${100 - R / 2}" rx="8" ry="${10 + f * 12}" fill="#c96b6b"/>` : ''}
      ${w < 2 ? `<circle cx="200" cy="100" r="5" fill="#3ddc84"/>` : w < 9 ? `<path d="M${200 - fr / 2} 100 c0 -${fr} ${fr} -${fr} ${fr} 0 c0 ${fr / 2} -${fr / 2} ${fr} -${fr} ${fr / 3}z" fill="#ffd23f"/>` : `<circle cx="${200 - fr * .3}" cy="${100 - fr * .5}" r="${fr * .35}" fill="#ff8f84"/><ellipse cx="${200 + fr * .1}" cy="${100 + fr * .2}" rx="${fr * .4}" ry="${fr * .55}" fill="#ff8f84"/>`}
      <text x="200" y="200" text-anchor="middle" font-size="13" fill="#a9b4c9"><tspan x="200">săptămâna ${w} de la fecundație</tspan><tspan x="200" dy="16">săptămâna ${saptamana(w * 7)} de sarcină, cum numără medicul</tspan></text>`;
    $('#dTxt').innerHTML = `<b>${w < 1 ? 'Celula-ou' : w < 9 ? 'Embrion' : 'Făt'}, ${w} ${w === 1 ? 'săptămână' : 'săptămâni'}.</b> ${ev}`;
  };
  $('#dSap').oninput = draw; draw();
}

quest();
