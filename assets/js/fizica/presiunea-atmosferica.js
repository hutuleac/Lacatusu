import { $, fmt, seg, val, arrow, cap, swap, setAttrs, mountSteps, lesson } from './kit.js';
import { P0, atmosphere, column, hydro } from './fluids.js';
const quest = lesson('presiunea-atmosferica');

// tubul barometric în cuvă: L = lungimea tubului (m), h = coloana pe verticală (m), th = înclinarea (grade)
function tube({ x = 200, base = 250, L = 1, h, th = 0, s = 220, col = '#a9b4c9', air = 0, label = true }) {
  const len = Math.min(L, h / Math.cos(th * Math.PI / 180)), TL = L * s, hp = h * s;
  return `<rect x="${x - 110}" y="${base - 10}" width="220" height="44" rx="6" fill="${col}" opacity=".85"/>
    <path d="M${x - 114} ${base - 18} V${base + 38} H${x + 114} V${base - 18}" fill="none" stroke="#cfe8ff" stroke-width="3"/>
    <g transform="rotate(${th} ${x} ${base + 10})">
      <rect x="${x - 9}" y="${base + 10 - len * s}" width="18" height="${len * s}" fill="${col}"/>
      <rect x="${x - 11}" y="${base + 10 - TL}" width="22" height="${TL}" rx="9" fill="none" stroke="#cfe8ff" stroke-width="3"/>
      ${len < L ? `<text x="${x + 18}" y="${base + 10 - TL + 22}" font-size="13" font-weight="800" fill="#a9b4c9">vid</text>` : ''}
    </g>
    ${label ? `<line x1="${x - 40}" y1="${base - 10}" x2="${x - 40}" y2="${base + 10 - hp}" stroke="#ffd23f" stroke-width="2"/>
      <line x1="${x - 48}" y1="${base + 10 - hp}" x2="${x + 60}" y2="${base + 10 - hp}" stroke="#ffd23f" stroke-width="1.5" stroke-dasharray="4 4"/>` : ''}
    <g opacity="${air}">${[-80, -50, 50, 80].map(dx => arrow(x + dx, base - 60, x + dx, base - 16, '#5ad1ff', 4)).join('')}</g>`;
}

/* ---------- Hero: Torricelli, în pași ---------- */
{
  const h = 0.76, st = { h: 1, th: 0, air: 0 };
  const draw = () => $('#taScene').innerHTML = tube({ h: st.h, th: st.th, air: st.air, label: st.h < 1 });
  $('#heroAt').innerHTML = '<g id="taScene"></g>' + cap('o0', 'tub plin cu mercur, răsturnat', '#eef1f8', 1) + cap('o1', 'mercurul coboară... până la 76 cm', '#a9b4c9') +
    cap('o2', 'aerul apasă pe mercurul din cuvă', '#5ad1ff') + cap('o3', `p₀ = ρgh ≈ ${fmt(hydro(13595, .76, 9.81), 0)} Pa`, '#ffd23f') + cap('o4', 'tub înclinat: tot 76 cm pe verticală', '#4ade9b');
  draw();
  mountSteps($('#heroAt').parentElement, {
    steps: [
      ['Tubul plin', 'Un tub de 1 m, plin cu mercur, e răsturnat într-o cuvă cu mercur. Gura lui e astupată cu degetul.'],
      ['Coboară', 'Iei degetul. Mercurul coboară, dar se oprește la 76 cm deasupra cuvei. Deasupra rămâne vid.'],
      ['Aerul', 'De ce nu curge tot? Aerul apasă pe mercurul din cuvă și îl împinge în tub.'],
      ['p₀ = ρgh', `Coloana de 76 cm apasă exact cât aerul: p₀ = 13 595 · 9,81 · 0,76 ≈ ${fmt(hydro(13595, .76, 9.81), 0)} Pa.`],
      ['Înclinat', 'Înclini tubul: urcă mai mult mercur în tub, dar înălțimea pe verticală rămâne 76 cm.'],
    ],
    build(tl) {
      tl.addLabel('s0').to({}, { duration: .8 });
      tl.addLabel('s1').to(st, { h, duration: 1.4, ease: 'bounce.out', onUpdate: draw }, 's1'); swap(tl, '#o0', '#o1', 's1');
      tl.addLabel('s2', '+=.4').to(st, { air: 1, duration: .6, onUpdate: draw }, 's2'); swap(tl, '#o1', '#o2', 's2');
      tl.addLabel('s3', '+=.4'); swap(tl, '#o2', '#o3', 's3');
      tl.addLabel('s4', '+=.6').to(st, { th: 35, duration: 1.4, ease: 'power2.inOut', onUpdate: draw }, 's4'); swap(tl, '#o3', '#o4', 's4');
      tl.addLabel('s5', '+=.6');
    },
    final() { Object.assign(st, { h, th: 35, air: 1 }); draw(); setAttrs('#o0', { opacity: 0 }); setAttrs('#o4', { opacity: 1 }); },
  });
}

/* ---------- Laborator: tubul pe munte ---------- */
{
  let th = 0;
  const NAME = { 0: 'la malul mării', 1465: 'pe Puy de Dôme (1 465 m)', 2504: 'pe Vârful Omu (2 504 m)', 8849: 'pe Everest (8 849 m)' };
  function draw() {
    const alt = val('tPlace'), rho = val('tLiq'), p = atmosphere(alt), h = column(p, rho), L = rho > 5000 ? 1 : 12;
    $('#tor').innerHTML = tube({ x: 160, base: 250, L, h, th, s: 220 / L, col: rho > 5000 ? '#a9b4c9' : '#5ad1ff', air: 1 });
    $('#tRead').textContent = `p = ${fmt(p / 1000, 1)} kPa  ·  h = ${rho > 5000 ? fmt(h * 1000, 0) + ' mm' : fmt(h, 2) + ' m'}`;
    $('#tTxt').textContent = `${NAME[alt][0].toUpperCase() + NAME[alt].slice(1)}, aerul apasă cu ${fmt(p / 1000, 1)} kPa, adică ${fmt(p / P0 * 100, 0)}% din presiunea normală. ` +
      (rho > 5000 ? `Coloana de mercur are ${fmt(h * 1000, 0)} mm.` : `Cu apă, coloana ar avea ${fmt(h, 2)} m! Tubul e desenat la altă scară.`) + (th ? ' Tubul e înclinat, dar înălțimea pe verticală e aceeași.' : '');
  }
  seg('tPlace', draw); seg('tLiq', draw);
  $('#tTilt').onclick = () => { th = th ? 0 : 35; $('#tTilt').textContent = th ? '↑ îndreaptă tubul' : '↗ înclină tubul'; draw(); };
  draw();
}

$('#p0').textContent = `${fmt(hydro(13595, .76, 9.81), 0)} Pa ≈ 101 kPa`;
{ const p = atmosphere(2504); $('#omuP').textContent = `${fmt(p / 1000, 0)} kPa`; $('#omuH').textContent = `${fmt(Math.round(column(p, 13600) * 100) * 10, 0)} mm`; }
$('#magF').textContent = `${fmt(Math.round(P0 * Math.PI * 0.25 ** 2 / 100) * 100)} N`;
quest();
