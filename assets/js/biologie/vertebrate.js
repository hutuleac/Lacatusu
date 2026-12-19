import { $, fmt, cap, swap, setAttrs, mountSteps, lesson, seg } from './kit.js';
import { mountSort } from '../sort.js';
const quest = lesson('vertebrate');

const bat = (x, y) => `<path d="M${x} ${y} c-10 -14 -30 -16 -40 -6 c8 2 12 8 12 14 c6 -6 14 -6 20 0 c4 -4 6 -6 8 -8z M${x} ${y} c10 -14 30 -16 40 -6 c-8 2 -12 8 -12 14 c-6 -6 -14 -6 -20 0 c-4 -4 -6 -6 -8 -8z" fill="#a9b4c9"/><circle cx="${x}" cy="${y - 2}" r="6" fill="#a9b4c9"/>`;
const moth = (x, y) => `<g fill="#ffd23f"><ellipse cx="${x - 7}" cy="${y}" rx="8" ry="5"/><ellipse cx="${x + 7}" cy="${y}" rx="8" ry="5"/><rect x="${x - 1.5}" y="${y - 6}" width="3" height="12"/></g>`;
const arcs = (cls, x, dir, col) => [0, 1, 2].map(i => `<path class="${cls}" d="M${x} 100 q${dir * 10} -24 0 -48" transform="translate(0 24)" fill="none" stroke="${col}" stroke-width="3" opacity="0"/>`).join('');

/* ---------- Antet: liliacul ---------- */
{
  $('#heroVe').innerHTML = `<g transform="translate(70 120)">${bat(0, 0)}</g><g id="vMoth" transform="translate(320 120)">${moth(0, 0)}</g>
    ${arcs('vOut', 110, 1, '#5ad1ff')}${arcs('vBack', 300, -1, '#ffd23f')}
    <text id="vD" x="200" y="200" text-anchor="middle" font-size="15" font-weight="800" fill="#3ddc84" opacity="0">ecoul vine după 10 ms: insecta e la ${fmt(340 * .01 / 2, 1)} m</text>` +
    cap('o0', 'liliacul strigă în ultrasunete', '#5ad1ff', 1, 200, 40) + cap('o1', 'unda lovește insecta', '#eef1f8', 0, 200, 40) +
    cap('o2', 'ecoul se întoarce', '#ffd23f', 0, 200, 40) + cap('o3', 'creierul calculează distanța', '#3ddc84', 0, 200, 40);
  mountSteps($('#heroVe').parentElement, {
    steps: [
      ['Strigătul', 'Liliacul scoate sunete foarte înalte, ultrasunete, pe care omul nu le aude.'],
      ['Insecta', 'Unda sonoră ajunge la insectă și se reflectă.'],
      ['Ecoul', 'Urechile mari ale liliacului prind ecoul.'],
      ['Distanța', 'Din timpul până la ecou, creierul liliacului află cât de departe e prada. Cu cât ecoul vine mai repede, cu atât e mai aproape.'],
    ],
    build(tl) {
      tl.addLabel('s0').fromTo('.vOut', { x: 0, opacity: 1 }, { x: 100, opacity: .2, duration: 1.2, stagger: .2 }, 's0');
      tl.addLabel('s1').to('.vOut', { x: 180, opacity: 0, duration: .6 }, 's1').to('#vMoth', { scale: 1.2, transformOrigin: '50% 50%', yoyo: true, repeat: 1, duration: .2 }, 's1'); swap(tl, '#o0', '#o1', 's1');
      tl.addLabel('s2').fromTo('.vBack', { x: 0, opacity: 1 }, { x: -170, opacity: .2, duration: 1.2, stagger: .2 }, 's2'); swap(tl, '#o1', '#o2', 's2');
      tl.addLabel('s3').to('.vBack', { opacity: 0, duration: .3 }, 's3').to('#vD', { opacity: 1, duration: .4 }, 's3'); swap(tl, '#o2', '#o3', 's3');
      tl.addLabel('s4', '+=.2');
    },
    final() { setAttrs('.vOut,.vBack', { opacity: 0 }); setAttrs('#vD', { opacity: 1 }); setAttrs('#o0', { opacity: 0 }); setAttrs('#o3', { opacity: 1 }); },
  });
}

/* ---------- Laborator: ecolocația ---------- */
{
  const V = 340;
  function draw() {
    const t = +$('#veT [aria-pressed=true]').dataset.v, d = V * t / 2;
    const x = 60 + Math.min(240, d * 30); // 30 px pe metru
    $('#veLab').innerHTML = `<g transform="translate(40 80)">${bat(0, 0)}</g><g transform="translate(${x} 80)">${moth(0, 0)}</g>
      <line x1="40" y1="120" x2="${x}" y2="120" stroke="#3ddc84" stroke-width="2"/><text x="${(40 + x) / 2}" y="140" text-anchor="middle" font-size="13" fill="#3ddc84">${fmt(d, 2)} m</text>`;
    $('#veRead').textContent = `d = 340 · ${fmt(t, 3)} / 2 = ${fmt(d, 2)} m`;
    $('#veTxt').textContent = t <= .005 ? 'Foarte aproape: liliacul strigă tot mai des pe măsură ce se apropie de pradă.' : 'Sunetul face drumul de două ori: dus și întors.';
  }
  seg('veT', draw); draw();
}

mountSort($('#sortVe'), {
  bins: [['v', 'Văzul'], ['a', 'Auzul, ecolocația'], ['m', 'Mirosul'], ['x', 'Alt simț']],
  items: [['vulturul caută prada de sus', 'v', 'Păsările răpitoare văd foarte ascuțit, de la distanță.'], ['bufnița vânează la amurg', 'v', 'Ochi mari, mulți bastonași; și auzul o ajută mult.'],
    ['liliacul prinde molii noaptea', 'a', 'Ecolocație cu ultrasunete.'], ['delfinul găsește pești în apă tulbure', 'a', 'Și delfinii folosesc ecolocația.'],
    ['câinele urmărește o urmă', 'm', 'Are mult mai multe celule olfactive decât omul.'], ['șarpele scoate limba', 'm', 'Duce molecule la organul lui Jacobson, un organ olfactiv.'],
    ['peștele ocolește pietrele în apă tulbure', 'x', 'Linia laterală simte mișcarea apei.'], ['șarpele cu clopoței găsește un șoarece în întuneric', 'x', 'Gropițele simt căldura corpului, în infraroșu.']],
});

quest();
