import { $, cap, swap, setAttrs, mountSteps, lesson, seg, reduce } from './kit.js';
const quest = lesson('articulatiile');

/* ---------- Antet: părțile articulației mobile ---------- */
{
  const L = [
    ['aCar', 'cartilajul articular', '#5ad1ff', `<path d="M150 128 Q200 108 250 128" stroke="#5ad1ff" stroke-width="8" fill="none"/><path d="M150 160 Q200 178 250 160" stroke="#5ad1ff" stroke-width="8" fill="none"/>`],
    ['aCap', 'capsula articulară', '#eef1f8', `<path d="M140 100 C120 140 120 150 140 190 M260 100 C280 140 280 150 260 190" stroke="#eef1f8" stroke-width="4" fill="none"/>`],
    ['aSin', 'lichidul sinovial', '#ffd23f', `<path d="M150 136 Q200 118 250 136 L250 152 Q200 170 150 152z" fill="#ffd23f" opacity=".55"/>`],
    ['aLig', 'ligamentele', '#3ddc84', `<path d="M128 96 L128 196 M272 96 L272 196" stroke="#3ddc84" stroke-width="7" stroke-linecap="round"/>`],
  ];
  $('#heroAr').innerHTML = `<path d="M160 20 H240 V100 C260 110 260 124 250 128 Q200 108 150 128 C140 124 140 110 160 100z" fill="#e9e4da"/>
    <path d="M150 160 Q200 178 250 160 C260 164 260 180 240 190 V280 H160 V190 C140 180 140 164 150 160z" fill="#e9e4da"/>
    ${L.map(([id, , , g]) => `<g id="${id}" opacity="0">${g}</g>`).join('')}` + L.map(([, t, c], i) => cap('o' + i, t, c, i ? 0 : 1, 200, 34)).join('');
  mountSteps($('#heroAr').parentElement, {
    steps: [
      ['Cartilajul', 'Capetele oaselor sunt îmbrăcate în cartilaj articular, neted și elastic.'],
      ['Capsula', 'Capsula articulară închide articulația ca un manșon.'],
      ['Lichidul', 'Membrana sinovială din capsulă produce lichidul sinovial, care unge cartilajele.'],
      ['Ligamentele', 'Ligamentele, benzi rezistente, țin oasele împreună și opresc mișcările greșite.'],
    ],
    build(tl) {
      L.forEach(([id], i) => { const s = 's' + i; tl.addLabel(s).to('#' + id, { opacity: 1, duration: .5 }, s); if (i) swap(tl, '#o' + (i - 1), '#o' + i, s); });
      tl.addLabel('s4', '+=.2');
    },
    final() { setAttrs(L.map(([id]) => '#' + id).join(','), { opacity: 1 }); setAttrs('#o0', { opacity: 0 }); setAttrs('#o3', { opacity: 1 }); },
  });
}

/* ---------- Laborator: tipurile de articulații mobile ---------- */
{
  const T = {
    sfera: ['Sferică', 'Un cap rotund într-o cupă: mișcare în toate direcțiile și rotație. Exemple: umărul, șoldul.', '<circle cx="160" cy="100" r="20" fill="#5ad1ff"/>',
      g => g.to('#arMove', { rotation: 70, duration: 1 }).to('#arMove', { rotation: -70, duration: 2 }).to('#arMove', { scaleX: -1, duration: 1 }).to('#arMove', { rotation: 0, scaleX: 1, duration: 1 })],
    balama: ['Balama', 'Ca o ușă în țâțâni: îndoire și întindere într-un singur plan, și doar într-o parte. Exemple: cotul, genunchiul, articulațiile degetelor.', '<rect x="144" y="90" width="32" height="20" rx="10" fill="#5ad1ff"/>',
      g => g.to('#arMove', { rotation: -120, duration: 1.5 }).to('#arMove', { rotation: 0, duration: 1.5 })],
    pivot: ['Pivot', 'Un os se rotește în jurul axei lui, ca o cheie în broască. Exemple: între primele două vertebre (atlas și axis, când spui „nu” din cap) și între radius și ulnă (când întorci palma).', '<ellipse cx="160" cy="100" rx="14" ry="20" fill="#5ad1ff"/>',
      g => g.to('#arMove', { scaleX: -1, duration: 1.2 }).to('#arMove', { scaleX: 1, duration: 1.2 })],
    sa: ['În șa', 'Suprafețe ca o șa de cal: mișcare în două planuri, fără rotație completă. Exemplu: la baza policelui; de aceea degetul mare se poate opune celorlalte.', '<path d="M140 100 Q160 84 180 100 Q160 116 140 100z" fill="#5ad1ff"/>',
      g => g.to('#arMove', { rotation: 35, duration: 1 }).to('#arMove', { rotation: -35, duration: 2 }).to('#arMove', { rotation: 0, scaleY: .8, duration: 1 }).to('#arMove', { scaleY: 1, duration: 1 })],
  };
  let tl = null, gsap = null;
  import('gsap').then(m => { gsap = m.gsap; draw(); }).catch(() => {});
  function draw() {
    const k = $('#arType [aria-pressed=true]').dataset.v, [name, txt, joint, anim] = T[k];
    $('#arLab').innerHTML = `<rect x="148" y="10" width="24" height="80" rx="10" fill="#e9e4da"/>${joint}
      <g id="arMove"><rect x="148" y="110" width="24" height="100" rx="10" fill="#e9e4da"/><circle cx="160" cy="218" r="9" fill="#ffd23f"/></g>
      <text x="250" y="120" text-anchor="middle" font-size="15" font-weight="800" fill="#5ad1ff">${name}</text>`;
    $('#arTxt').innerHTML = `<b>${name}.</b> ${txt}`;
    tl?.kill();
    if (gsap && !reduce) { gsap.set('#arMove', { svgOrigin: '160 100' }); tl = gsap.timeline({ repeat: -1, repeatDelay: .4 }); anim(tl); }
  }
  seg('arType', draw); draw();
}

quest();
