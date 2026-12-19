import { $, cap, swap, setAttrs, mountSteps, lesson, seg, val } from './kit.js';
const quest = lesson('reconstructia');

/* ---------- Antet: din ruine, casă cu casă ---------- */
{
  const house = (x, h, c) => `<rect x="${x}" y="${220 - h}" width="56" height="${h}" rx="4" fill="${c}"/>`;
  const S = [
    ['r0', '1945: ruine', '#a9b4c9', '<path d="M40 220 l20 -40 l14 20 l12 -34 l18 54z M250 220 l16 -30 l20 16 l10 -26 l20 40z" fill="#2a3658"/>'],
    ['r1', '1948: Planul Marshall', '#5ad1ff', house(40, 50, '#5ad1ff') + house(110, 70, '#5ad1ff')],
    ['r2', '1955: miracolul economic', '#3ddc84', house(180, 100, '#3ddc84') + house(250, 120, '#3ddc84')],
    ['r3', '1965: societatea de consum', '#ffd23f', house(320, 150, '#ffd23f') + '<rect x="330" y="90" width="20" height="14" rx="3" fill="#0b1020"/><rect x="356" y="90" width="12" height="14" rx="3" fill="#0b1020"/>'],
  ];
  $('#heroRe').innerHTML = '<line x1="30" y1="222" x2="380" y2="222" stroke="#2a3557" stroke-width="4"/>' + S.map(([id, , , g]) => `<g id="${id}" opacity="0">${g}</g>`).join('') + S.map(([, t, c], i) => cap('o' + i, t, c, i ? 0 : 1, 200, 40)).join('');
  mountSteps($('#heroRe').parentElement, {
    steps: [
      ['1945', 'Orașe distruse, milioane de refugiați, mâncare pe cartelă.'],
      ['1948', 'Ajutorul american începe să sosească în Europa de Vest.'],
      ['1955', 'Fabricile merg din nou; Germania de Vest crește cel mai repede.'],
      ['1965', 'Mașina, frigiderul și televizorul ajung în multe case din Vest.'],
    ],
    build(tl) {
      S.forEach(([id], i) => { const s = 's' + i; tl.addLabel(s).to('#' + id, { opacity: 1, duration: .5 }, s); if (i) swap(tl, '#o' + (i - 1), '#o' + i, s); });
      tl.to('#r0', { opacity: .25, duration: .3 }, 's2');
      tl.addLabel('s4', '+=.2');
    },
    final() { setAttrs('#r1,#r2,#r3', { opacity: 1 }); setAttrs('#r0', { opacity: .25 }); setAttrs('#o0', { opacity: 0 }); setAttrs('#o3', { opacity: 1 }); },
  });
}

/* ---------- Două modele ---------- */
{
  const C = [
    ['Fabricile și magazinele sunt ale unor persoane sau firme private.', 'Aproape totul e al statului; pământul țăranilor e colectivizat.'],
    ['Prețurile se formează pe piață, după cerere și ofertă.', 'Prețurile și producția le stabilește statul, prin planuri pe cinci ani.'],
    ['Multe produse, concurență între firme, reclame.', 'Industrie grea, dar cozi la alimente și la bunurile de consum.'],
    ['Partide libere, sindicate libere, grevă permisă.', 'Partid unic; sindicatele ascultă de partid.'],
  ];
  const draw = () => { const [v, e] = C[val('mCrit')]; $('#mCmp').innerHTML = `<div class="case"><b>Vestul: economie de piață</b><span>${v}</span></div><div class="case"><b>Estul: economie planificată</b><span>${e}</span></div>`; };
  seg('mCrit', draw); draw();
}

quest();
