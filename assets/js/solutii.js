import { initPage, mountQuest, pickQuestions, $, $$ } from './common.js';
import { BANK } from '../data/bank.js';
import { fmt } from './fmt.js';
import { mountSteps } from './steps.js';
initPage();
const glass = '<path d="M60 60 h200 l-14 230 h-172z" fill="rgb(207 232 255 / .05)" stroke="#cfe8ff" stroke-width="4"/>';

/* ---------- Hero: cum se dizolvă zahărul, în pași ---------- */
{
  const NS = 24, NW = 14, CX = 200, CY = 260; // particule de zahăr, molecule de apă, centrul cubului
  const sug = Array.from({ length: NS }, (_, i) => [176 + (i % 6) * 10 - 1, 236 + Math.floor(i / 6) * 12]); // în cub
  const sugEnd = Array.from({ length: NS }, (_, i) => [125 + (i * 53) % 150, 110 + (i * 37) % 170]); // în toată apa
  const wat = Array.from({ length: NW }, (_, i) => [125 + (i * 71) % 150, 110 + (i * 43) % 120]);
  const watCube = Array.from({ length: NW }, (_, i) => { const a = Math.PI - Math.PI * i / (NW - 1); return [CX + 44 * Math.cos(a), CY - 44 * Math.sin(a)]; });
  const watEnd = Array.from({ length: NW }, (_, i) => [130 + (i * 61) % 140, 120 + (i * 29) % 160]);
  const T = (id, t, c, o = 0) => `<text id="${id}" x="200" y="34" text-anchor="middle" font-size="19" font-weight="800" fill="${c}" opacity="${o}">${t}</text>`;
  $('#heroSol').innerHTML = `<path id="swat" d="M106 100 h188 l-11 196 h-166z" fill="#5ad1ff" opacity=".18"/>
    <path d="M100 60 h200 l-14 240 h-172z" fill="none" stroke="#cfe8ff" stroke-width="4"/>
    <rect id="cube" x="170" y="230" width="60" height="60" rx="6" fill="#f4f1e6" opacity=".35"/>` +
    sug.map(([x, y]) => `<circle class="su" cx="${x}" cy="${y}" r="4.5" fill="#f4f1e6"/>`).join('') +
    wat.map(([x, y]) => `<circle class="wa" cx="${x}" cy="${y}" r="5" fill="#5ad1ff"/>`).join('') +
    T('o0', 'zahăr în apă', '#eef1f8', 1) + T('o1', 'apa înconjoară cubul', '#5ad1ff') + T('o2', 'particulele se desprind', '#ffd23f') + T('o3', 'soluție: apă + zahăr', '#4ade9b') + T('o4', 'la cald, mai repede', '#ff9f43');
  const at = pts => ({ cx: i => pts[i][0], cy: i => pts[i][1] });
  mountSteps($('#heroSol').parentElement, {
    steps: [
      ['Cubul', 'Un cub de zahăr e făcut din foarte multe particule de zahăr, lipite între ele. În jur sunt particulele de apă (albastre).'],
      ['Apa îl înconjoară', 'Particulele de apă se mișcă tot timpul. Ajung la cub și se lipesc de marginea lui.'],
      ['Se desprind', 'Apa trage particulele de zahăr una câte una din cub. Cubul se micșorează.'],
      ['Soluția', 'Particulele de zahăr se împrăștie printre cele de apă, până peste tot. Nu le mai vezi: ai o soluție. Apa e solventul, zahărul e solutul.'],
      ['La cald', 'În ceaiul fierbinte, particulele de apă se mișcă mai repede. Lovesc cubul mai des, așa că zahărul se dizolvă mai repede.'],
    ],
    build(tl) {
      tl.addLabel('s0').to({}, { duration: .8 })
        .addLabel('s1').to('#heroSol .wa', { attr: at(watCube), duration: 1.2, stagger: .04, ease: 'power2.inOut' }, 's1')
        .to('#o0', { opacity: 0, duration: .3 }, 's1').to('#o1', { opacity: 1, duration: .3 }, 's1+=.2')
        .addLabel('s2', '+=.3').to('#heroSol .su', { attr: at(sugEnd), duration: 1.4, stagger: .05, ease: 'power2.out' }, 's2')
        .to('#cube', { scale: 0, transformOrigin: '50% 100%', duration: 1.6 }, 's2')
        .to('#heroSol .wa', { attr: at(watEnd), duration: 1.4, stagger: .03 }, 's2+=.4')
        .to('#o1', { opacity: 0, duration: .3 }, 's2').to('#o2', { opacity: 1, duration: .3 }, 's2+=.2')
        .addLabel('s3', '+=.3').to('#o2', { opacity: 0, duration: .3 }, 's3').to('#o3', { opacity: 1, duration: .3 }, 's3+=.2')
        .addLabel('s4', '+=.6').to('#swat', { attr: { fill: '#ff9f43' }, duration: .8 }, 's4')
        .to('#o3', { opacity: 0, duration: .3 }, 's4').to('#o4', { opacity: 1, duration: .3 }, 's4+=.2')
        .addLabel('s5', '+=.6');
    },
    final() {
      $$('#heroSol .su').forEach((c, i) => { c.setAttribute('cx', sugEnd[i][0]); c.setAttribute('cy', sugEnd[i][1]); });
      $$('#heroSol .wa').forEach((c, i) => { c.setAttribute('cx', watEnd[i][0]); c.setAttribute('cy', watEnd[i][1]); });
      $('#cube').setAttribute('opacity', 0); $('#o0').setAttribute('opacity', 0); $('#o3').setAttribute('opacity', 1);
    },
  });
}

/* ---------- Factorii dizolvării ---------- */
const val = id => +$(`#${id} [aria-pressed=true]`).dataset.v;
$$('#fT button,#fS button,#fG button').forEach(b => b.onclick = () => { $$('button', b.parentElement).forEach(x => x.setAttribute('aria-pressed', x === b)); });
const runs = [];
function idleDis() { $('#dis').innerHTML = glass + '<path d="M66 110 h188 l-12 176 h-164z" fill="#5ad1ff" opacity=".22"/><rect x="130" y="230" width="60" height="56" rx="6" fill="#f4f1e6"/>'; }
idleDis();
$('#disGo').onclick = () => {
  const T = val('fT'), S = val('fS'), G = val('fG'), sec = Math.round(240 * T * S * G), dur = Math.max(1, sec / 30);
  const temp = $('#fT [aria-pressed=true]').textContent, warm = T < 1;
  const solid = G === 1 ? '<rect class="melt" x="130" y="230" width="60" height="56" rx="6" fill="#f4f1e6"/>' : Array.from({ length: G < .2 ? 40 : 14 }, (_, i) => `<rect class="melt" x="${110 + (i * 17) % 100}" y="${272 - (i % 3) * 6}" width="${G < .2 ? 4 : 9}" height="${G < .2 ? 4 : 9}" fill="#f4f1e6"/>`).join('');
  $('#dis').innerHTML = `<style>.melt{transform-box:fill-box;transform-origin:center bottom;animation:melt ${dur}s linear forwards}@keyframes melt{to{transform:scale(0)}}
    .sp2{animation:sp2 ${dur}s ease-out infinite}@keyframes sp2{to{transform:translate(var(--x),var(--y));opacity:0}}${S < 1 ? '.spoon{transform-origin:160px 60px;animation:stir .6s ease-in-out infinite alternate}@keyframes stir{to{transform:rotate(14deg)}}' : ''}</style>
    ${glass}<path d="M66 110 h188 l-12 176 h-164z" fill="${warm ? '#ff9f43' : '#5ad1ff'}" opacity="${warm ? .14 + (1 - T) * .2 : .22}"/>${solid}
    ${Array.from({ length: 24 }, (_, i) => `<circle class="sp2" style="--x:${Math.cos(i * 2.1) * 90}px;--y:${-60 - (i % 6) * 20}px;animation-delay:${i * dur / 24}s" cx="160" cy="270" r="3" fill="#f4f1e6"/>`).join('')}
    ${S < 1 ? '<g class="spoon"><rect x="156" y="20" width="8" height="200" rx="4" fill="#a7b1c9"/></g>' : ''}`;
  $('#disT').textContent = sec < 60 ? `≈ ${sec} s` : `≈ ${fmt(sec / 60, 1)} min`;
  runs.push(sec); const best = Math.min(...runs);
  $('#disTxt').innerHTML = `Apă ${temp}, ${S < 1 ? 'amestecată' : 'neamestecată'}, zahăr ${$('#fG [aria-pressed=true]').textContent}: cam <b>${sec < 60 ? sec + ' secunde' : fmt(sec / 60, 1) + ' minute'}</b>. ${sec === best && runs.length > 1 ? 'Cel mai rapid de până acum!' : ''}
    ${T < 1 ? 'Căldura face particulele de apă să se miște mai repede și să lovească zahărul mai des. ' : ''}${S < 1 ? 'Amestecarea aduce mereu apă „proaspătă” lângă zahăr. ' : ''}${G < 1 ? 'Bucățile mici au mai multă suprafață în contact cu apa.' : ''}`;
};

/* ---------- Saturarea ---------- */
let salt = 0, hot = false;
const SOLY = { false: 36, true: 39.8 }; // g NaCl în 100 g apă, la 20 °C și 100 °C
function sat() {
  const max = SOLY[hot], dis = Math.min(salt, max), extra = Math.max(0, salt - max);
  $('#satSvg').innerHTML = glass + `<path d="M66 110 h188 l-12 176 h-164z" fill="${hot ? '#ff9f43' : '#5ad1ff'}" opacity="${.18 + dis / max * .25}"/>` +
    Array.from({ length: Math.round(dis * 1.5) }, (_, i) => `<circle cx="${80 + (i * 47) % 160}" cy="${120 + (i * 31) % 160}" r="2.5" fill="#eef1f8" opacity=".8"/>`).join('') +
    (extra ? `<path d="M${130 - extra * 3} 286 q${30 + extra * 3} -${8 + extra * 1.5} ${60 + extra * 6} 0z" fill="#eef1f8" style="animation:popin .4s both"/>` : '') +
    `<rect x="276" y="${290 - dis / 40 * 200}" width="20" height="${dis / 40 * 200}" fill="#ffd23f" rx="4"/><line x1="270" x2="302" y1="${290 - max / 40 * 200}" y2="${290 - max / 40 * 200}" stroke="#ff3d9a" stroke-width="3"/><text x="300" y="${284 - max / 40 * 200}" text-anchor="end" fill="#ff3d9a" font-size="12">max ${fmt(max, 1)} g</text>`;
  $('#satG').textContent = `${salt} g`; $('#satT').textContent = hot ? 'la 100 °C' : 'la 20 °C';
  const t = $('#satTxt');
  if (salt <= max) { t.className = 'def'; t.innerHTML = salt === max ? '' : `Soluție <b>nesaturată</b>: mai poate dizolva ${fmt(max - salt, 1)} g de sare.`; }
  else { t.className = 'def mission done'; t.innerHTML = `Soluție <b>saturată</b>! S-au dizolvat ${fmt(max, 1)} g; ${fmt(extra, 1)} g rămân pe fund. ${hot ? 'Chiar și la 100 °C, sarea de bucătărie se dizolvă doar puțin mai bine.' : 'Încearcă să încălzești.'}`; }
}
$('#satAdd').onclick = () => { salt += 5; sat(); }; $('#satHeat').onclick = () => { hot = !hot; $('#satHeat').textContent = hot ? 'Răcește la 20 °C' : 'Încălzește la 100 °C'; sat(); };
$('#satReset').onclick = () => { salt = 0; hot = false; $('#satHeat').textContent = 'Încălzește la 100 °C'; sat(); }; sat();

/* ---------- Curbele de solubilitate ---------- */
const KNO3 = [[0, 13.3], [20, 31.6], [40, 63.9], [60, 110], [80, 169], [100, 246]], NACL = [[0, 35.7], [20, 36], [40, 36.6], [60, 37.3], [80, 38.4], [100, 39.8]];
const lerp = (D, t) => { for (let i = 1; i < D.length; i++) if (t <= D[i][0]) { const [a, b] = [D[i - 1], D[i]]; return a[1] + (b[1] - a[1]) * (t - a[0]) / (b[0] - a[0]); } return D.at(-1)[1]; };
const X = t => 70 + t * 5.4, Y = g => 320 - g * 1.2;
const path = D => { let d = ''; for (let t = 0; t <= 100; t += 2) d += `${t ? 'L' : 'M'}${X(t)} ${Y(lerp(D, t))}`; return d; };
function solDraw() {
  const t = +$('#solT').value, k = lerp(KNO3, t), n = lerp(NACL, t);
  $('#sol').innerHTML = [0, 50, 100, 150, 200, 250].map(g => `<line x1="70" x2="610" y1="${Y(g)}" y2="${Y(g)}" stroke="#2a3658"/><text x="62" y="${Y(g) + 5}" text-anchor="end" fill="#a7b1c9" font-size="13">${g}</text>`).join('') +
    [0, 20, 40, 60, 80, 100].map(x => `<text x="${X(x)}" y="342" text-anchor="middle" fill="#a7b1c9" font-size="13">${x} °C</text>`).join('') +
    `<text x="70" y="22" fill="#a7b1c9" font-size="13">g dizolvate în 100 g apă</text>
    <path d="${path(KNO3)}" fill="none" stroke="#ff3d9a" stroke-width="5" data-tip="KNO₃: solubilitatea crește foarte mult cu temperatura."/><path d="${path(NACL)}" fill="none" stroke="#5ad1ff" stroke-width="5" data-tip="NaCl: solubilitatea aproape nu se schimbă cu temperatura."/>
    <line x1="${X(t)}" x2="${X(t)}" y1="30" y2="320" stroke="#ffd23f" stroke-dasharray="4 5"/><circle cx="${X(t)}" cy="${Y(k)}" r="8" fill="#ff3d9a" stroke="#0b1020" stroke-width="3"/><circle cx="${X(t)}" cy="${Y(n)}" r="8" fill="#5ad1ff" stroke="#0b1020" stroke-width="3"/>
    <text x="${X(100) - 6}" y="${Y(246) + 24}" text-anchor="end" fill="#ff3d9a" font-weight="800">KNO₃</text><text x="${X(100) - 6}" y="${Y(39.8) - 10}" text-anchor="end" fill="#5ad1ff" font-weight="800">NaCl</text>`;
  $('#solTv').textContent = `${t} °C`; $('#sK').textContent = `${fmt(k, 1)} g`; $('#sN').textContent = `${fmt(n, 1)} g`;
}
$('#solT').addEventListener('input', solDraw); solDraw();

mountQuest($('#quest'), 'solutii', () => pickQuestions(BANK.solutii, 7));
