import { $, cap, swap, setAttrs, mountSteps, lesson, seg } from './kit.js';
import { mountSort } from '../sort.js';
const quest = lesson('gustul');

const C = { dulce: '#ff6b5e', sarat: '#eef1f8', acru: '#3ddc84', amar: '#5ad1ff', umami: '#ffd23f' };

/* ---------- Antet: de la limbă la creier ---------- */
{
  $('#heroGu').innerHTML = `
    <g id="g0"><path d="M120 60 C120 40 280 40 280 60 L280 170 C280 250 120 250 120 170z" fill="#ff8f84" opacity=".5"/>
      ${Array.from({ length: 24 }, (_, i) => `<circle cx="${140 + (i % 6) * 24}" cy="${80 + Math.floor(i / 6) * 34}" r="${i % 5 ? 3 : 6}" fill="#ff6b5e"/>`).join('')}
      <circle id="gZoom" cx="236" cy="148" r="14" fill="none" stroke="#ffd23f" stroke-width="3"/></g>
    <g id="g1" opacity="0"><path d="M60 250 L60 210 C60 130 160 130 160 210 L160 250" fill="#ff8f84" opacity=".5"/><path d="M60 250 L340 250" stroke="#a9b4c9" stroke-width="2"/>
      <ellipse id="gBud" cx="110" cy="200" rx="18" ry="26" fill="#ffd23f" opacity=".8"/><text x="200" y="190" font-size="14" fill="#eef1f8">papilă fungiformă,</text><text x="200" y="208" font-size="14" fill="#eef1f8">cu muguri gustativi</text></g>
    <g id="g2" opacity="0"><ellipse cx="160" cy="170" rx="60" ry="80" fill="#ffd23f" opacity=".2" stroke="#ffd23f" stroke-width="2"/>
      ${[-36, -12, 12, 36].map(dx => `<path d="M${160 + dx} 110 C${150 + dx} 160 ${150 + dx} 200 ${160 + dx} 240" stroke="#ffd23f" stroke-width="10" fill="none" stroke-linecap="round"/>`).join('')}
      <path d="M150 90 h20" stroke="#eef1f8" stroke-width="3"/><text x="180" y="96" font-size="13" fill="#eef1f8">porul gustativ</text>
      ${[0, 1, 2, 3, 4].map(i => `<circle class="gm" cx="${120 + i * 20}" cy="${40 + (i % 2) * 12}" r="5" fill="${Object.values(C)[i]}"/>`).join('')}
      <path id="gNer" d="M160 250 C200 270 280 270 330 200 L340 110" stroke="#ffd23f" stroke-width="5" fill="none" stroke-dasharray="260" stroke-dashoffset="260"/>
      <text id="gPar" x="340" y="96" text-anchor="middle" font-size="13" font-weight="700" fill="#ff6b5e" opacity="0">lobul parietal</text></g>` +
    cap('o0', 'limba, văzută de aproape', '#eef1f8', 1, 200, 26) + cap('o1', 'o papilă, în secțiune', '#ffd23f', 0, 200, 26) +
    cap('o2', 'moleculele, dizolvate, intră în mugur', '#eef1f8', 0, 200, 26) + cap('o3', 'nervii duc impulsul la creier', '#ff6b5e', 0, 200, 26);
  mountSteps($('#heroGu').parentElement, {
    steps: [
      ['Limba', 'Pe fața de sus a limbii sunt papilele: cele mici, filiforme, și altele mai mari, cu muguri gustativi.'],
      ['Papila', 'Mărim o papilă fungiformă. Mugurii gustativi stau în pereții ei.'],
      ['Mugurele', 'Un mugure gustativ are zeci de celule. Moleculele dizolvate în salivă intră prin porul gustativ și le ating.'],
      ['Creierul', 'Celulele trimit semnale pe nervii capului spre centrul gustului din lobul parietal.'],
    ],
    build(tl) {
      tl.addLabel('s0').to('#gZoom', { attr: { r: 22 }, duration: .6, yoyo: true, repeat: 1 }, 's0');
      tl.addLabel('s1').to('#g0', { opacity: 0, duration: .4 }, 's1').to('#g1', { opacity: 1, duration: .4 }, 's1+=.3'); swap(tl, '#o0', '#o1', 's1');
      tl.addLabel('s2').to('#g1', { opacity: 0, duration: .4 }, 's2').to('#g2', { opacity: 1, duration: .4 }, 's2+=.3')
        .fromTo('.gm', { y: 0 }, { y: 50, x: (i) => (2 - i) * 18, opacity: 0, duration: 1.2, stagger: .1 }, 's2+=.6'); swap(tl, '#o1', '#o2', 's2');
      tl.addLabel('s3').to('#gNer', { strokeDashoffset: 0, duration: 1 }, 's3').to('#gPar', { opacity: 1, duration: .4 }, 's3+=.8'); swap(tl, '#o2', '#o3', 's3');
      tl.addLabel('s4', '+=.2');
    },
    final() { setAttrs('#g0,#g1', { opacity: 0 }); setAttrs('#g2,#gPar', { opacity: 1 }); setAttrs('#gNer', { 'stroke-dashoffset': 0 }); setAttrs('.gm', { opacity: 0 }); setAttrs('#o0', { opacity: 0 }); setAttrs('#o3', { opacity: 1 }); },
  });
}

/* ---------- Limba 3D ---------- */
{
  const fail = () => { $('#tongue3d').innerHTML = '<p class="def" style="margin:20px">Modelul 3D nu s-a putut încărca.</p>'; };
  import('./organ3d.js').then(({ mountOrgan }) => {
    mountOrgan($('#tongue3d'), { model: 'limba', parts: { limba: { name: 'Limba', color: 0xff8f84 } }, view: [1.8, 1.4, 2] }).ready.catch(fail);
  }).catch(fail);
}

/* ---------- Laborator: harta limbii ---------- */
{
  const tongue = 'M80 30 C80 10 240 10 240 30 L240 150 C240 250 80 250 80 150z';
  // harta veche: dulce în vârf, sărat pe margini în față, acru pe margini în spate, amar la bază
  const old = `<path d="M80 30 C80 10 240 10 240 30 L240 70 L80 70z" fill="${C.amar}" opacity=".7"/>
    <path d="M80 70 h40 v60 h-40z M200 70 h40 v60 h-40z" fill="${C.acru}" opacity=".7"/>
    <path d="M80 130 h40 v50 h-38 C80 170 80 160 80 150z M200 130 h40 v20 C240 160 240 170 238 180 h-38z" fill="${C.sarat}" opacity=".6"/>
    <path d="M90 190 h140 C224 230 96 230 90 190z" fill="${C.dulce}" opacity=".8"/>`;
  const dots = Array.from({ length: 40 }, (_, i) => {
    // grilă de 5 × 8 muguri, cu cele cinci gusturi amestecate în fiecare zonă
    const x = 102 + (i % 5) * 29 + (Math.floor(i / 5) % 2) * 10, y = 42 + Math.floor(i / 5) * 24;
    return `<circle cx="${x}" cy="${y}" r="5" fill="${Object.values(C)[(i + Math.floor(i / 5) * 2) % 5]}"/>`;
  }).join('');
  const legend = Object.entries(C).map(([k, c], i) => `<circle cx="${262}" cy="${40 + i * 22}" r="6" fill="${c}"/><text x="${272}" y="${45 + i * 22}" font-size="12" fill="#eef1f8">${k === 'sarat' ? 'sărat' : k}</text>`).join('');
  function draw(b) {
    const mit = (b?.dataset.v ?? 'mit') === 'mit';
    $('#guLab').innerHTML = `<defs><clipPath id="guClip"><path d="${tongue}"/></clipPath></defs><path d="${tongue}" fill="#ff8f84" opacity=".35"/>
      <g clip-path="url(#guClip)">${mit ? old : dots}</g><path d="${tongue}" fill="none" stroke="#ff8f84" stroke-width="3"/>${mit ? legend.replace(/umami/, 'umami (lipsă)') : legend}
      ${mit ? '<text x="160" y="252" text-anchor="middle" font-size="13" font-weight="700" fill="#ff6b5e">greșit</text>' : '<text x="160" y="252" text-anchor="middle" font-size="13" font-weight="700" fill="#3ddc84">corect</text>'}`;
    $('#guTxt').innerHTML = mit
      ? '<b>Harta veche.</b> În 1901, D. P. Hänig a arătat că sensibilitatea variază puțin de la o zonă la alta. În 1942, E. G. Boring i-a redesenat datele ca și cum fiecare zonă ar simți un singur gust. Desenul a ajuns în manuale, deși e greșit.'
      : '<b>Ce știm azi.</b> Mugurii gustativi de pe vârf, margini și baza limbii au receptori pentru toate cele cinci gusturi. Doar mijlocul limbii, cu papile filiforme, simte mai slab.';
  }
  seg('guMap', draw); draw();
}

mountSort($('#sortGu'), {
  bins: [['d', 'Dulce'], ['s', 'Sărat'], ['a', 'Acru'], ['m', 'Amar'], ['u', 'Umami']],
  items: [['miere', 'd', 'Zaharurile dau gustul dulce.'], ['zahăr', 'd', 'Zaharoza e etalonul dulcelui.'], ['chipsuri', 's', 'Sarea, clorura de sodiu, dă gustul sărat.'], ['măsline', 's', 'Sunt păstrate în saramură.'],
    ['lămâie', 'a', 'Acizii dau gustul acru.'], ['oțet', 'a', 'Acidul acetic e acru.'], ['grepfrut', 'm', 'Are substanțe amare.'], ['cafea', 'm', 'Cofeina e amară.'], ['supă de carne', 'u', 'Glutamatul dă gustul umami.'], ['parmezan', 'u', 'Brânzeturile maturate au mult glutamat.']],
});

quest();
