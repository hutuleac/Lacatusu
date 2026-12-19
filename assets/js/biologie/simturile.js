import { $, cap, swap, setAttrs, mountSteps, lesson } from './kit.js';
import { mountSort } from '../sort.js';
const quest = lesson('simturile', 10, ['ochiul', 'urechea', 'nasul', 'gustul', 'pielea', 'vertebrate']);

/* ---------- Antet: centrii simțurilor pe creier ---------- */
{
  // creierul din profil, cu fața spre stânga; lobii aproximativi
  const L = [
    ['lPar', 'M200 60 C240 50 290 60 310 100 L250 130 L190 120z', '#3ddc84', 'parietal: tact, gust', 250, 98],
    ['lOcc', 'M310 100 C340 130 340 180 310 200 L260 170 L250 130z', '#5ad1ff', 'occipital: văz', 300, 160],
    ['lTem', 'M120 170 C150 150 230 140 260 170 L300 200 C260 230 160 230 120 200z', '#ffd23f', 'temporal: auz, miros', 210, 196],
  ];
  $('#heroRec').innerHTML = `<path d="M80 150 C60 80 140 40 200 60 C260 40 340 80 330 160 C330 220 260 240 200 230 C140 236 90 210 80 150z" fill="#1b2747" stroke="#a9b4c9" stroke-width="2"/>
    <path d="M100 160 C110 110 160 80 200 60 L190 120 L120 170z" fill="#ff8f84" opacity=".25"/><text x="140" y="130" font-size="12" fill="#a9b4c9">frontal</text>
    ${L.map(([id, d, c, t, x, y]) => `<g id="${id}" opacity=".15"><path d="${d}" fill="${c}" opacity=".5" stroke="${c}" stroke-width="2"/><text x="${x}" y="${y}" text-anchor="middle" font-size="12" font-weight="700" fill="#eef1f8">${t}</text></g>`).join('')}
    <path d="M250 232 C270 240 300 236 312 214 C300 250 260 260 250 232z" fill="#a9b4c9" opacity=".5"/><text x="300" y="270" font-size="12" fill="#a9b4c9">cerebel</text>` +
    cap('o0', 'centrul văzului', '#5ad1ff', 1, 200, 28) + cap('o1', 'centrii auzului și mirosului', '#ffd23f', 0, 200, 28) + cap('o2', 'centrii tactului și gustului', '#3ddc84', 0, 200, 28);
  mountSteps($('#heroRec').parentElement, {
    steps: [
      ['Occipital', 'La ceafă, lobul occipital: aici ajung impulsurile de pe nervii optici.'],
      ['Temporal', 'Deasupra urechii, lobul temporal: auzul și mirosul.'],
      ['Parietal', 'Sus, în spatele frunții, lobul parietal: simțurile pielii și gustul.'],
    ],
    build(tl) {
      tl.addLabel('s0').to('#lOcc', { opacity: 1, duration: .5 }, 's0');
      tl.addLabel('s1').to('#lTem', { opacity: 1, duration: .5 }, 's1'); swap(tl, '#o0', '#o1', 's1');
      tl.addLabel('s2').to('#lPar', { opacity: 1, duration: .5 }, 's2'); swap(tl, '#o1', '#o2', 's2');
      tl.addLabel('s3', '+=.2');
    },
    final() { setAttrs('#lOcc,#lTem,#lPar', { opacity: 1 }); setAttrs('#o0', { opacity: 0 }); setAttrs('#o2', { opacity: 1 }); },
  });
}

mountSort($('#sortRec'), {
  bins: [['o', 'Ochiul'], ['u', 'Urechea'], ['n', 'Nasul, limba'], ['p', 'Pielea']],
  items: [['cristalinul', 'o', 'Lentila ochiului.'], ['pata galbenă', 'o', 'Locul din retină unde vezi cel mai clar.'], ['irisul', 'o', 'Tunica mijlocie, cu pupila.'],
    ['scărița', 'u', 'Oscior din urechea medie.'], ['organul lui Corti', 'u', 'În melc: receptorii auzului.'], ['canalele semicirculare', 'u', 'Echilibrul: simt rotația.'],
    ['mugurii gustativi', 'n', 'Pe limbă, în papile.'], ['mucoasa olfactivă', 'n', 'Sus, în fosele nazale.'],
    ['corpusculii Pacini', 'p', 'Presiunea și vibrațiile.'], ['hipoderma', 'p', 'Stratul cu grăsime.']],
});

quest();
