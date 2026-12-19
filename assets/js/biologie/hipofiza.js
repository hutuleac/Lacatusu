import { $, cap, swap, setAttrs, mountSteps, lesson, seg } from './kit.js';
import { mountSort } from '../sort.js';
import { om, rigla } from './om.js';
const quest = lesson('hipofiza');

/* ---------- Antet: hipotalamus -> hipofiză -> sânge -> organe-țintă ---------- */
{
  const dots = [0, 1, 2, 3, 4].map(i => `<circle class="hDot" cx="${168 + i * 34}" cy="${196 + (i % 2) * 6}" r="5" fill="#ffd23f"/>`).join('');
  const S = [
    ['hHt', 'hipotalamusul comandă', '#5ad1ff', '<ellipse cx="150" cy="128" rx="22" ry="13" fill="#5ad1ff"/>'],
    ['hHf', 'hipofiza, cât o mazăre', '#ff6b5e', '<line x1="150" y1="140" x2="150" y2="166" stroke="#ff6b5e" stroke-width="5"/><circle cx="150" cy="174" r="10" fill="#ff6b5e"/>'],
    ['hSg', 'hormoni în sânge', '#ffd23f', `<path d="M150 186 C170 200 300 192 340 200" stroke="#ff6b5e" stroke-width="10" fill="none" opacity=".35"/>${dots}`],
    ['hTt', 'organele-țintă', '#3ddc84', '<g fill="#3ddc84"><rect x="300" y="222" width="22" height="34" rx="8"/><rect x="330" y="222" width="22" height="34" rx="8"/><rect x="360" y="222" width="22" height="34" rx="8"/></g><text x="392" y="276" text-anchor="end" font-size="12" fill="#a9b4c9">tiroidă, suprarenale, oase</text>'],
  ];
  $('#heroHi').innerHTML = `<path d="M70 200 C40 120 90 50 170 50 C250 50 290 110 270 170 C262 196 240 206 216 206 L120 206 C96 206 80 214 70 200z" fill="#1b2747" stroke="#a9b4c9" stroke-width="2"/>
    <text x="190" y="96" text-anchor="middle" font-size="13" fill="#6f7a95">creierul</text>` +
    S.map(([id, , , g]) => `<g id="${id}" opacity="0">${g}</g>`).join('') + S.map(([, t, c], i) => cap('o' + i, t, c, i ? 0 : 1, 200, 30)).join('');
  mountSteps($('#heroHi').parentElement, {
    steps: [
      ['Hipotalamusul', 'O parte a creierului care simte ce-i lipsește corpului și dă comenzi hipofizei.'],
      ['Hipofiza', 'Atârnă de hipotalamus printr-o tijă, la baza creierului. E mică, dar conduce alte glande.'],
      ['Prin sânge', 'Hormonii n-au canal: intră direct în sânge și ajung peste tot în corp.'],
      ['Organele-țintă', 'Doar celulele cu receptor pentru hormonul respectiv răspund: tiroida, suprarenalele, oasele care cresc.'],
    ],
    build(tl) {
      S.forEach(([id], i) => { const s = 's' + i; tl.addLabel(s).to('#' + id, { opacity: 1, duration: .5 }, s); if (i) swap(tl, '#o' + (i - 1), '#o' + i, s); });
      tl.fromTo('.hDot', { x: -40 }, { x: 0, duration: .9, stagger: .08 }, 's2');
      tl.addLabel('s4', '+=.2');
    },
    final() { setAttrs(S.map(([id]) => '#' + id).join(','), { opacity: 1 }); setAttrs('#o0', { opacity: 0 }); setAttrs('#o3', { opacity: 1 }); },
  });
}

mountSort($('#sortGl'), {
  bins: [['x', 'Exocrină'], ['e', 'Endocrină'], ['m', 'Mixtă']],
  items: [['glanda sudoripară', 'x', 'Varsă transpirația pe piele, printr-un canal.'], ['glanda salivară', 'x', 'Saliva ajunge în gură printr-un canal.'], ['glanda lacrimală', 'x', 'Lacrimile curg pe ochi.'],
    ['hipofiza', 'e', 'Hormonii ei intră direct în sânge.'], ['tiroida', 'e', 'Hormonii tiroidieni, direct în sânge.'], ['suprarenala', 'e', 'Adrenalina și cortizolul, în sânge.'],
    ['pancreasul', 'm', 'Suc digestiv prin canal și insulină în sânge.'], ['glanda sexuală', 'm', 'Celule sexuale și hormoni.']],
});

/* ---------- Laborator: hormonul de creștere ---------- */
{
  // [înălțimea în m, opțiuni pentru desen, ce se întâmplă]
  const R = {
    copil: {
      putin: [1.2, {}, '<b>Nanism hipofizar.</b> Crește puțin, dar rămâne proporționat; inteligența e normală.'],
      normal: [1.72, {}, '<b>Creștere normală.</b> Oasele lungi cresc din cartilajele de creștere până pe la sfârșitul adolescenței.'],
      mult: [2.3, {}, '<b>Gigantism.</b> Oasele lungi cresc mult, iar omul poate trece de 2 m.'],
    },
    adult: {
      putin: [1.72, {}, '<b>Înălțimea nu se mai schimbă</b>: cartilajele de creștere s-au închis. Adultul poate avea mușchi mai slabi și mai multă grăsime.'],
      normal: [1.72, {}, '<b>Adult sănătos.</b> Hormonul de creștere mai lucrează, dar doar la refacerea țesuturilor.'],
      mult: [1.72, { hands: 1.8, jaw: 1.9 }, '<b>Acromegalie.</b> Înălțimea rămâne aceeași, dar cresc mâinile, picioarele, nasul, buzele, mandibula și unele organe.'],
    },
  };
  const draw = () => {
    const v = $('#gVar [aria-pressed=true]').dataset.v, c = $('#gCant [aria-pressed=true]').dataset.v, [H, o, t] = R[v][c];
    $('#gLab').innerHTML = rigla() + `<g opacity=".35" stroke-dasharray="3 4">${om(130, 1.72, '#6f7a95')}</g>` + om(260, H, '#ff6b5e', o) +
      `<text x="260" y="${270 - H * 100}" text-anchor="middle" font-size="14" font-weight="700" fill="#ff6b5e">${String(H).replace('.', ',')} m</text>`;
    $('#gTxt').innerHTML = t;
  };
  seg('gVar', draw); seg('gCant', draw); draw();
}

quest();
