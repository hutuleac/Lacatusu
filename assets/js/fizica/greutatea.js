import { $, fmt, seg, val, cap, swap, setAttrs, mountSteps, lesson } from './kit.js';
const quest = lesson('greutatea');
// g la suprafață (NASA Planetary Fact Sheet)
const PL = [['Pământ', 9.8], ['Luna', 1.62], ['Marte', 3.71], ['Jupiter', 24.79]];

// dinamometru: scala până la max N, corp atârnat; k = cât de jos coboară (0…1)
function dyn(x, G, max, { label = true, mass = '' } = {}) {
  const k = Math.min(1, G / max), y = 60 + k * 120;
  const ticks = Array.from({ length: 6 }, (_, i) => `<line x1="${x + 14}" y1="${60 + i * 24}" x2="${x + 24}" y2="${60 + i * 24}" stroke="#a9b4c9"/><text x="${x + 28}" y="${64 + i * 24}" font-size="11" fill="#a9b4c9">${fmt(max * i / 5)}</text>`).join('');
  return `<rect x="${x - 16}" y="30" width="32" height="170" rx="8" fill="#1a2238" stroke="#cfe8ff" stroke-width="2"/>${ticks}
    <path d="M${x} 36 ${Array.from({ length: 8 }, (_, i) => `L${x + (i % 2 ? 8 : -8)} ${36 + (y - 36) * (i + 1) / 9}`).join(' ')} L${x} ${y}" fill="none" stroke="#a9b4c9" stroke-width="2"/>
    <line x1="${x - 12}" y1="${y}" x2="${x + 12}" y2="${y}" stroke="#ff6b5e" stroke-width="3"/><line x1="${x}" y1="${y}" x2="${x}" y2="${y + 50}" stroke="#a9b4c9" stroke-width="2"/>
    <rect x="${x - 22}" y="${y + 50}" width="44" height="34" rx="6" fill="#ffd23f"/><text x="${x}" y="${y + 72}" text-anchor="middle" font-size="13" font-weight="800" fill="#0b1020">${mass}</text>
    ${label ? `<text x="${x}" y="${y + 106}" text-anchor="middle" font-size="16" font-weight="800" fill="#ff6b5e">${fmt(G, 1)} N</text>` : ''}`;
}

/* ---------- Hero ---------- */
{
  const st = { g: 9.8 };
  const draw = () => $('#grScene').innerHTML = dyn(200, st.g, 10, { mass: '1 kg' });
  $('#heroGr').innerHTML = '<g id="grScene"></g>' + cap('o0', 'pe Pământ: 1 kg trage cu 9,8 N', '#eef1f8', 1, 200, 20) + cap('o1', 'pe Lună: tot 1 kg, dar doar 1,6 N', '#a9b4c9', 0, 200, 20) +
    cap('o2', 'pe Jupiter: 24,8 N, scala nu ajunge', '#ffd23f', 0, 200, 20);
  draw();
  mountSteps($('#heroGr').parentElement, {
    steps: [
      ['Pământ', 'Un corp de 1 kg atârnă de dinamometru. Pământul îl trage cu G = 1 · 9,8 = 9,8 N.'],
      ['Luna', 'Același corp, pe Lună: masa e tot 1 kg, dar g e doar 1,62 N/kg. Resortul se strânge la 1,6 N.'],
      ['Jupiter', 'Pe Jupiter, g ≈ 24,8 N/kg: corpul trage cu 24,8 N și scala de 10 N e depășită.'],
    ],
    build(tl) {
      tl.addLabel('s0').to({}, { duration: .6 });
      tl.addLabel('s1').to(st, { g: 1.62, duration: 1.2, ease: 'elastic.out(1,.5)', onUpdate: draw }, 's1'); swap(tl, '#o0', '#o1', 's1');
      tl.addLabel('s2', '+=.6').to(st, { g: 24.79, duration: 1.2, ease: 'elastic.out(1,.5)', onUpdate: draw }, 's2'); swap(tl, '#o1', '#o2', 's2');
      tl.addLabel('s3', '+=.6');
    },
    final() { st.g = 24.79; draw(); setAttrs('#o0', { opacity: 0 }); setAttrs('#o2', { opacity: 1 }); },
  });
}

/* ---------- Laborator ---------- */
{
  function draw() {
    const m = val('grM'), [name, g] = PL[val('grP')], G = m * g, max = m === 1 ? 25 : m === 5 ? 125 : 1000;
    $('#grLab').innerHTML = dyn(130, G, max, { mass: `${m} kg` });
    $('#grRead').textContent = `G = ${m} · ${fmt(g, 2)} = ${fmt(G, 1)} N`;
    $('#grTxt').textContent = `Pe ${name}, masa e tot ${m} kg. Greutatea e ${fmt(G, 1)} N` + (name === 'Pământ' ? '.' : `, adică ${fmt(g / 9.8 * 100, 0)}% din cea de pe Pământ.`) +
      (m === 40 ? ` Un cântar de baie adus de acasă ar arăta ${fmt(G / 9.8, 1)} kg.` : '');
  }
  seg('grM', draw); seg('grP', draw); draw();
}
quest();
