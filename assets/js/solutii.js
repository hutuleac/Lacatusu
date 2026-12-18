import { initPage, mountQuest, pickQuestions, $, $$ } from './common.js';
import { BANK } from '../data/bank.js';
import { fmt } from './fmt.js';
initPage();
const glass = '<path d="M60 60 h200 l-14 230 h-172z" fill="rgb(207 232 255 / .05)" stroke="#cfe8ff" stroke-width="4"/>';

/* ---------- Hero: cubul se desface ---------- */
$('#heroSol').innerHTML = `<style>.sp{animation:sp 4s ease-out infinite}@keyframes sp{0%{transform:translate(0,0);opacity:1}100%{transform:translate(var(--x),var(--y));opacity:.15}}
  .cube{transform-box:fill-box;transform-origin:center bottom;animation:cube 4s ease-in infinite}@keyframes cube{to{transform:scale(.3)}}</style>
  <path d="M100 60 h200 l-14 240 h-172z" fill="#5ad1ff" opacity=".18" stroke="#cfe8ff" stroke-width="4"/>
  <rect class="cube" x="170" y="230" width="60" height="60" rx="6" fill="#f4f1e6"/>
  ${Array.from({ length: 30 }, (_, i) => `<circle class="sp" style="--x:${Math.cos(i) * (40 + i * 3)}px;--y:${-Math.abs(Math.sin(i * 1.7)) * (40 + i * 5)}px;animation-delay:${i * .12}s" cx="200" cy="258" r="4" fill="#f4f1e6"/>`).join('')}`;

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
