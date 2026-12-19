import { initPage, mountQuest, pickQuestions, $, $$ } from './common.js';
import { BANK } from '../data/bank.js';
import { mountSteps } from './steps.js';
initPage();

const ANIM = `<style>.drip{animation:drip 1s ease-in infinite}@keyframes drip{from{transform:translateY(0);opacity:1}to{transform:translateY(60px);opacity:0}}
  .rise{animation:rise2 2s ease-in infinite}@keyframes rise2{to{transform:translateY(-60px);opacity:0}}
  .grow{transform-box:fill-box;transform-origin:center;animation:grow2 3s ease-out both}@keyframes grow2{from{transform:scale(0)}}
  .shrink{transform-box:fill-box;transform-origin:bottom;animation:shr 3s ease-in both}@keyframes shr{to{transform:scaleY(.08)}}
  .pull{animation:pull 2s ease-in-out both}@keyframes pull{to{transform:translate(0,-120px)}}</style>`;
const flame = (x, y) => `<path d="M${x} ${y} c10 12 9 24 0 30 c-9 -6 -10 -18 0 -30z" fill="#5ad1ff"/><path d="M${x} ${y + 12} c5 6 5 12 0 18 c-5 -6 -5 -12 0 -18z" fill="#c6ff3d"/>`;
const crystals = (x, y, n) => Array.from({ length: n }, (_, i) => `<rect class="grow" style="animation-delay:${1 + i * .15}s" x="${x + (i % 6) * 14}" y="${y - Math.floor(i / 6) * 10}" width="9" height="9" fill="#eef1f8" transform="rotate(${i * 23} ${x + (i % 6) * 14 + 4} ${y - Math.floor(i / 6) * 10 + 4})"/>`).join('');

/* ---------- Hero: cristalizarea, în pași ---------- */
{
  const SALT = 35; // g de săruri dintr-un kg de apă de mare, ca în exercițiul de la #sare
  // particule de sare dizolvate, împrăștiate în apă (pseudoaleator, dar fix)
  const ions = Array.from({ length: 14 }, (_, i) => `<circle class="ion" cx="${170 + (i * 37) % 140}" cy="${163 + (i * 7) % 14}" r="3" fill="#eef1f8"/>`).join('');
  const crys = Array.from({ length: 12 }, (_, i) => { const x = 200 + (i % 6) * 14, y = 176 - Math.floor(i / 6) * 10;
    return `<rect class="cr" x="${x}" y="${y}" width="9" height="9" fill="#eef1f8" opacity="0" transform="rotate(${i * 23} ${x + 4} ${y + 4})"/>`; }).join('');
  const steam = [0, 1, 2].map(i => `<circle class="st" cx="${210 + i * 30}" cy="140" r="8" fill="#cfe8ff" opacity="0"/>`).join('');
  const T = (id, t, c, o = 0) => `<text id="${id}" x="240" y="40" text-anchor="middle" fill="${c}" font-weight="800" font-size="20" opacity="${o}">${t}</text>`;
  $('#heroSep').innerHTML = `<path d="M140 150 q100 70 200 0" fill="#1a2440" stroke="#cfe8ff" stroke-width="3"/>
    <path id="sw" d="M150 156 q90 56 180 0z" fill="#5ad1ff" opacity=".6"/>${ions}${crys}${steam}
    <path d="M190 200 l-20 70 M290 200 l20 70 M180 230 h120" stroke="#7d88a6" stroke-width="5"/><g id="fl" opacity="0">${flame(240, 236)}</g>` +
    T('h0', 'apă de mare: apă + sare dizolvată', '#eef1f8', 1) + T('h1', 'apa se evaporă', '#5ad1ff') + T('h2', 'apa pleacă, sarea rămâne', '#ffd23f') + T('h3', `1 kg de apă de mare → cam ${SALT} g de săruri`, '#4ade9b');
  mountSteps($('#heroSep').parentElement, {
    steps: [
      ['Apa de mare', 'În capsulă e apă de mare. Sarea e dizolvată: particulele ei sunt printre cele de apă și nu le vezi.'],
      ['Încălzim', 'Aprindem becul de gaz. Apa începe să se evapore. Sarea nu se evaporă: rămâne în capsulă.'],
      ['Apa pleacă', 'Apa scade. Particulele de sare rămân tot mai înghesuite în tot mai puțină apă.'],
      ['Cristalele', 'Când nu mai e destulă apă, sarea se depune sub formă de cristale. Metoda se numește cristalizare.'],
      ['Cât iese', `Dintr-un kilogram de apă de mare rămân cam ${SALT} g de săruri. În saline, căldura o dă soarele, nu becul de gaz.`],
    ],
    build(tl) {
      tl.addLabel('s0').to({}, { duration: .8 })
        .addLabel('s1').to('#fl', { opacity: 1, duration: .4 }, 's1')
        .to('#heroSep .st', { opacity: .6, y: -60, stagger: .3, duration: 1, ease: 'power1.in' }, 's1+=.3').to('#heroSep .st', { opacity: 0, duration: .3 }, '>-.3')
        .to('#h0', { opacity: 0, duration: .3 }, 's1').to('#h1', { opacity: 1, duration: .3 }, 's1+=.2')
        .addLabel('s2', '+=.2').to('#sw', { scaleY: .25, transformOrigin: '50% 100%', duration: 1.6, ease: 'power1.inOut' }, 's2')
        .to('#heroSep .ion', { y: (i, el) => 184 - +el.getAttribute('cy') - 4, duration: 1.6, ease: 'power1.inOut' }, 's2')
        .addLabel('s3', '+=.3').to('#sw, #heroSep .ion', { opacity: 0, duration: .5 }, 's3')
        .to('#heroSep .cr', { opacity: 1, scale: 1, startAt: { scale: 0 }, transformOrigin: '50% 50%', stagger: .08, duration: .4 }, 's3+=.2')
        .to('#fl', { opacity: 0, duration: .4 }, 's3+=.6').to('#h1', { opacity: 0, duration: .3 }, 's3').to('#h2', { opacity: 1, duration: .3 }, 's3+=.2')
        .addLabel('s4', '+=.5').to('#h2', { opacity: 0, duration: .3 }, 's4').to('#h3', { opacity: 1, duration: .3 }, 's4+=.2')
        .addLabel('s5', '+=.6');
    },
    final() { $('#sw').setAttribute('opacity', 0); $$('#heroSep .ion').forEach(c => c.setAttribute('opacity', 0)); $$('#heroSep .cr').forEach(c => c.setAttribute('opacity', 1));
      $('#h0').setAttribute('opacity', 0); $('#h3').setAttribute('opacity', 1); },
  });
}

/* ---------- Stația de separare ---------- */
const MET = { decantare: 'Decantare', filtrare: 'Filtrare', magnet: 'Magnet', palnie: 'Pâlnie de separare', cristalizare: 'Cristalizare', distilare: 'Distilare' };
const MIX = [
  ['apă + nisip', ['decantare', 'filtrare'], 'Nisipul nu se dizolvă și e mai greu decât apa.'],
  ['apă + sare', ['cristalizare', 'distilare'], 'Sarea e dizolvată: trece prin filtru. Evaporezi apa (păstrezi sarea) sau o distilezi (păstrezi apa).'],
  ['pilitură de fier + sulf', ['magnet'], 'Fierul e atras de magnet, sulful nu.'],
  ['apă + ulei', ['palnie'], 'Nu se amestecă: uleiul plutește. Robinetul pâlniei lasă să curgă apa de jos.'],
  ['apă + alcool', ['distilare'], 'Se amestecă perfect, dar alcoolul fierbe la 78 °C, înaintea apei.'],
  ['apă + cretă', ['decantare', 'filtrare'], 'Creta nu se dizolvă: rămâne pe filtru sau se depune.'],
];
const WHY = { decantare: 'Decantarea merge doar dacă un solid nedizolvat se depune.', filtrare: 'Filtrarea oprește doar particule nedizolvate.', magnet: 'Magnetul atrage doar fierul (și câteva metale).',
  palnie: 'Pâlnia de separare e pentru lichide care nu se amestecă.', cristalizare: 'Cristalizarea scoate un solid dizolvat, prin evaporarea lichidului.', distilare: 'Distilarea desparte lichidele după temperatura de fierbere.' };
const SCENE = {
  decantare: () => `<path d="M60 120 h120 l-8 160 h-104z" fill="rgb(90 209 255 / .05)" stroke="#cfe8ff" stroke-width="3"/><path d="M66 150 h108 l-6 100 h-96z" fill="#5ad1ff" opacity=".45"/><path class="grow" d="M70 250 h100 l-2 26 h-96z" fill="#d9a066"/>
    <path d="M200 160 h110 l-8 120 h-94z" fill="rgb(90 209 255 / .05)" stroke="#cfe8ff" stroke-width="3"/>
    <path class="drip" d="M178 140 q20 0 40 40" stroke="#5ad1ff" stroke-width="5" fill="none"/><path class="grow" style="animation-delay:1s" d="M206 230 h98 l-3 48 h-92z" fill="#5ad1ff" opacity=".45"/>`,
  filtrare: () => `<path d="M110 60 h140 l-56 70 v50 h-28 v-50z" fill="rgb(90 209 255 / .05)" stroke="#cfe8ff" stroke-width="3"/><path d="M124 70 h112 l-48 56 h-16z" fill="#f4f1e6"/>
    <path class="grow" d="M150 104 h60 l-16 18 h-28z" fill="#d9a066"/>${[0, 1, 2].map(i => `<circle class="drip" style="animation-delay:${i * .33}s" cx="180" cy="190" r="5" fill="#5ad1ff"/>`).join('')}
    <path d="M120 230 h120 l-8 70 h-104z" fill="rgb(90 209 255 / .05)" stroke="#cfe8ff" stroke-width="3"/><path class="grow" style="animation-delay:.6s" d="M126 260 h108 l-4 38 h-100z" fill="#5ad1ff" opacity=".5"/><text x="180" y="30" text-anchor="middle" fill="#a7b1c9">nisipul rămâne pe hârtia de filtru</text>`,
  magnet: () => `<rect x="80" y="250" width="200" height="30" rx="6" fill="#1a2440"/>${Array.from({ length: 30 }, (_, i) => `<circle cx="${90 + (i * 37) % 180}" cy="${256 + (i * 13) % 18}" r="4" fill="${i % 2 ? '#7d88a6' : '#ffe08a'}" class="${i % 2 ? 'pull' : ''}" style="animation-delay:.5s"/>`).join('')}
    <path d="M140 60 v60 a40 40 0 0 0 80 0 v-60 h-22 v60 a18 18 0 0 1 -36 0 v-60z" fill="#ff3d9a"/><rect x="140" y="60" width="22" height="20" fill="#eef1f8"/><rect x="198" y="60" width="22" height="20" fill="#eef1f8"/><text x="180" y="30" text-anchor="middle" fill="#a7b1c9">fierul sare pe magnet, sulful rămâne</text>`,
  palnie: () => `<path d="M130 40 h100 l-36 150 v20 h-28 v-20z" fill="rgb(90 209 255 / .05)" stroke="#cfe8ff" stroke-width="3"/><path d="M137 60 h86 l-10 40 h-66z" fill="#ffcf40" opacity=".75"/><path class="shrink" d="M148 100 h64 l-20 86 h-24z" fill="#5ad1ff" opacity=".55"/>
    <rect x="160" y="200" width="40" height="10" fill="#ff3d9a"/>${[0, 1].map(i => `<circle class="drip" style="animation-delay:${i * .5}s" cx="180" cy="222" r="5" fill="#5ad1ff"/>`).join('')}<path d="M130 270 h100 l-6 40 h-88z" fill="#5ad1ff" opacity=".4" stroke="#cfe8ff" stroke-width="3"/><text x="270" y="80" fill="#ffcf40" font-weight="700">ulei</text><text x="240" y="150" fill="#5ad1ff" font-weight="700">apă</text>`,
  cristalizare: () => `<path d="M90 150 q90 70 180 0" fill="#1a2440" stroke="#cfe8ff" stroke-width="3"/><path class="shrink" d="M100 156 q80 56 160 0z" fill="#5ad1ff" opacity=".55"/>${crystals(140, 176, 12)}
    ${[0, 1, 2].map(i => `<circle class="rise" style="animation-delay:${i * .6}s" cx="${150 + i * 30}" cy="140" r="8" fill="#cfe8ff" opacity=".5"/>`).join('')}<path d="M130 200 l-20 70 M230 200 l20 70" stroke="#7d88a6" stroke-width="5"/>${flame(180, 236)}`,
  distilare: () => `<circle cx="90" cy="200" r="50" fill="rgb(90 209 255 / .05)" stroke="#cfe8ff" stroke-width="3"/><path class="shrink" d="M44 210 a50 50 0 0 0 92 0z" fill="#5ad1ff" opacity=".5"/><path d="M90 150 v-40 l170 60" stroke="#cfe8ff" stroke-width="10" fill="none"/>
    <path d="M140 130 l110 40" stroke="#5ad1ff" stroke-width="22" opacity=".25"/>${[0, 1, 2].map(i => `<circle class="drip" style="animation-delay:${i * .33}s" cx="262" cy="180" r="5" fill="#5ad1ff"/>`).join('')}
    <path d="M232 230 h60 l-5 70 h-50z" fill="rgb(90 209 255 / .05)" stroke="#cfe8ff" stroke-width="3"/><path class="grow" d="M236 270 h52 l-3 28 h-46z" fill="#5ad1ff" opacity=".5"/>${flame(90, 262)}`,
};
let cur = 0; const solved = new Set();
MIX.forEach(([n], i) => { const b = document.createElement('button'); b.textContent = n; b.onclick = () => { cur = i; $$('#stMix button').forEach(x => x.setAttribute('aria-pressed', x === b)); idle(); }; $('#stMix').append(b); if (!i) b.setAttribute('aria-pressed', true); });
Object.entries(MET).forEach(([k, n]) => { const b = document.createElement('button'); b.className = 'chip'; b.textContent = n; b.onclick = () => pick(k, b); $('#stMet').append(b); });
function idle() {
  const n = MIX[cur][0];
  $('#stSvg').innerHTML = `<path d="M110 100 h140 l-10 190 h-120z" fill="rgb(90 209 255 / .05)" stroke="#cfe8ff" stroke-width="3"/><path d="M116 150 h128 l-7 136 h-114z" fill="#5ad1ff" opacity=".3"/><text x="180" y="60" text-anchor="middle" fill="#eef1f8" font-weight="800" font-size="20">${n}</text>`;
  $('#stTxt').textContent = 'Ce metodă alegi?';
}
function pick(k, b) {
  const [n, ok, why] = MIX[cur];
  if (ok.includes(k)) {
    solved.add(cur); $('#stSvg').innerHTML = ANIM + SCENE[k]();
    $('#stTxt').innerHTML = `<b>${MET[k]}</b> pentru ${n}: corect. ${why}${ok.length > 1 ? ` Merge și ${ok.filter(x => x !== k).map(x => MET[x].toLowerCase()).join(', ')}.` : ''}`;
    $('#stScore').textContent = solved.size === MIX.length ? '✓ Ai separat toate cele 6 amestecuri.' : `Amestecuri separate: ${solved.size} din ${MIX.length}.`;
  } else {
    b.classList.add('shake'); setTimeout(() => b.classList.remove('shake'), 400);
    $('#stTxt').innerHTML = `<b>${MET[k]}</b> nu merge pentru ${n}. ${WHY[k]}`;
  }
}
idle();

/* ---------- Instalația de distilare, pe părți ---------- */
const PARTS = [
  ['balon', 'Balonul de distilare: aici fierbe amestecul. Sărurile rămân în el.'], ['termometru', 'Termometrul arată temperatura vaporilor. La apă: 100 °C.'],
  ['refrigerent', 'Refrigerentul: un tub înconjurat de apă rece care curge mereu. Răcește vaporii până se fac lichid.'], ['colector', 'Vasul colector: aici picură distilatul, adică apa curată.'], ['sursa', 'Sursa de căldură: becul de gaz sau o plită.'],
];
$('#dist').innerHTML = ANIM + `
  <g data-part="0"><circle cx="110" cy="200" r="60" fill="rgb(90 209 255 / .06)" stroke="#cfe8ff" stroke-width="3"/><path d="M54 214 a60 60 0 0 0 112 0z" fill="#5ad1ff" opacity=".45"/>${[0, 1, 2].map(i => `<circle class="rise" style="animation-delay:${i * .5}s" cx="${96 + i * 14}" cy="210" r="5" fill="#eef1f8"/>`).join('')}<path d="M100 140 v-50 h20 v50" fill="none" stroke="#cfe8ff" stroke-width="3"/></g>
  <g data-part="1"><rect x="106" y="30" width="8" height="80" rx="4" fill="#eef1f8"/><circle cx="110" cy="112" r="7" fill="#ff3d9a"/><text x="124" y="44" fill="#eef1f8" font-size="14">100 °C</text></g>
  <g data-part="2"><path d="M120 100 L420 210" stroke="#5ad1ff" stroke-width="36" opacity=".2" stroke-linecap="round"/><path d="M120 100 L420 210" stroke="#cfe8ff" stroke-width="10"/><text x="270" y="130" text-anchor="middle" fill="#5ad1ff" font-size="14" transform="rotate(20 270 130)">apă rece →</text></g>
  ${[0, 1, 2].map(i => `<circle class="drip" style="animation-delay:${i * .33}s" cx="424" cy="220" r="5" fill="#5ad1ff"/>`).join('')}
  <g data-part="3"><path d="M390 260 h70 l-6 70 h-58z" fill="rgb(90 209 255 / .06)" stroke="#cfe8ff" stroke-width="3"/><path class="grow" d="M394 300 h62 l-3 28 h-56z" fill="#5ad1ff" opacity=".5"/></g>
  <g data-part="4">${flame(110, 280)}<rect x="96" y="310" width="28" height="20" fill="#7d88a6"/></g>`;
$$('#dist [data-part]').forEach(g => { g.style.cursor = 'pointer'; g.setAttribute('tabindex', '0'); g.setAttribute('role', 'button');
  const go = () => { $('#distTxt').innerHTML = `<b>${PARTS[+g.dataset.part][0][0].toUpperCase() + PARTS[+g.dataset.part][0].slice(1)}.</b> ${PARTS[+g.dataset.part][1]}`; $$('#dist [data-part]').forEach(x => x.style.opacity = x === g ? 1 : .5); };
  g.onclick = go; g.onkeydown = e => { if (e.key === 'Enter') go(); }; });

mountQuest($('#quest'), 'separare', () => pickQuestions(BANK.separare, 7));
