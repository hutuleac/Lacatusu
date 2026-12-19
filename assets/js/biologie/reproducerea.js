import { $, cap, swap, setAttrs, mountSteps, lesson, seg } from './kit.js';
const quest = lesson('reproducerea');

/* ---------- Antet: doi gameți, o celulă-ou ---------- */
{
  const S = [
    ['gOv', 'ovulul: 23 de cromozomi', '#ff8f84', '<circle cx="220" cy="160" r="50" fill="#ff8f84" opacity=".85"/><circle cx="220" cy="160" r="14" fill="#7b3fbf"/>'],
    ['gSp', 'spermatozoidul: 23', '#5ad1ff', '<g id="gSpm"><ellipse cx="70" cy="160" rx="10" ry="7" fill="#5ad1ff"/><path d="M60 160 q-15 -10 -30 0 q-15 10 -30 0" stroke="#5ad1ff" stroke-width="3" fill="none"/></g>'],
    ['gFe', 'fecundația', '#ffd23f', '<circle cx="220" cy="160" r="54" fill="none" stroke="#ffd23f" stroke-width="4"/>'],
    ['gZi', 'celula-ou: 46', '#3ddc84', '<circle cx="220" cy="160" r="50" fill="#3ddc84" opacity=".85"/><circle cx="220" cy="160" r="16" fill="#0b6b3a"/>'],
  ];
  $('#heroRp').innerHTML = S.map(([id, , , g]) => `<g id="${id}" opacity="0">${g}</g>`).join('') + S.map(([, t, c], i) => cap('o' + i, t, c, i ? 0 : 1, 200, 40)).join('');
  mountSteps($('#heroRp').parentElement, {
    steps: [
      ['Ovulul', 'Gametul feminin: o celulă mare, cu jumătate din cromozomi.'],
      ['Spermatozoidul', 'Gametul masculin: mic, cu un flagel cu care înoată.'],
      ['Fecundația', 'Un singur spermatozoid pătrunde în ovul.'],
      ['Celula-ou', 'Se formează celula-ou (zigotul), cu 46 de cromozomi: începutul unui nou om.'],
    ],
    build(tl) {
      S.forEach(([id], i) => { const s = 's' + i; tl.addLabel(s).to('#' + id, { opacity: 1, duration: .5 }, s); if (i) swap(tl, '#o' + (i - 1), '#o' + i, s); });
      tl.to('#gSpm', { x: 100, duration: .8 }, 's2');
      tl.to('#gSp,#gOv,#gFe', { opacity: 0, duration: .4 }, 's3');
      tl.addLabel('s4', '+=.2');
    },
    final() { setAttrs('#gZi', { opacity: 1 }); setAttrs('#o0', { opacity: 0 }); setAttrs('#o3', { opacity: 1 }); },
  });
}

/* ---------- Fecundația pas cu pas ---------- */
{
  // pozițiile celulei pe drum: ovar -> trompă -> uter
  const P = [[70, 110, 'ovul', '#ff8f84'], [150, 70, 'celula-ou', '#3ddc84'], [230, 80, 'embrion de câteva celule', '#3ddc84'], [270, 150, 'embrion fixat', '#3ddc84']];
  const T = [
    '<b>Ovulația.</b> Cam o dată pe lună, un ovar eliberează un ovul, prins de trompa uterină.',
    '<b>Fecundația.</b> Dacă întâlnește un spermatozoid în trompă, se formează celula-ou.',
    '<b>Drumul.</b> În câteva zile, celula-ou coboară spre uter și se divide de mai multe ori.',
    '<b>Fixarea.</b> Embrionul se fixează în peretele uterului; de aici se formează și placenta.',
  ];
  const draw = () => {
    const k = +$('#fPas [aria-pressed=true]').dataset.v, [x, y, n, c] = P[k];
    $('#fLab').innerHTML = `<path d="M230 120 C230 180 250 200 270 200 C290 200 310 180 310 120 C310 100 230 100 230 120z" fill="#f4b6a0"/>
      <path d="M234 110 C200 60 140 50 100 90" stroke="#f4b6a0" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M306 110 C340 60 360 60 370 90" stroke="#f4b6a0" stroke-width="12" fill="none" stroke-linecap="round"/>
      <ellipse cx="70" cy="110" rx="22" ry="14" fill="#e9c46a"/><ellipse cx="370" cy="110" rx="22" ry="14" fill="#e9c46a"/>
      <text x="70" y="146" text-anchor="middle" font-size="12" fill="#a9b4c9">ovar</text><text x="150" y="40" text-anchor="middle" font-size="12" fill="#a9b4c9">trompa uterină</text><text x="270" y="216" text-anchor="middle" font-size="12" fill="#a9b4c9">uter</text>
      <circle cx="${x}" cy="${y}" r="${k > 1 ? 10 : 8}" fill="${c}" stroke="#0b1020" stroke-width="2"/>${k === 1 ? `<path d="M${x + 12} ${y + 10} q10 6 20 0" stroke="#5ad1ff" stroke-width="2" fill="none"/>` : ''}
      <text x="${k === 3 ? 340 : x}" y="${k === 3 ? 190 : y - 16}" text-anchor="middle" font-size="12" font-weight="700" fill="${c}">${n}</text>`;
    $('#fTxt').innerHTML = T[k];
  };
  seg('fPas', draw); draw();
}

quest();
