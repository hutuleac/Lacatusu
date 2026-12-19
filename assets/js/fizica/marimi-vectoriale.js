import { $, fmt, arrow, cap, swap, setAttrs, mountSteps, lesson } from './kit.js';
import { mountSort } from '../sort.js';
const quest = lesson('marimi-vectoriale');

/* ---------- Hero: turul cvartalului ---------- */
{
  // colțurile cvartalului: 100 m pe latură, 1 m = 1,2 px
  const P = [[120, 230], [240, 230], [240, 110], [120, 110], [120, 230]], st = { k: 0 };
  const at = k => { const i = Math.min(3, Math.floor(k)), f = k - i, [a, b] = [P[i], P[i + 1]]; return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f]; };
  const draw = () => {
    const [x, y] = at(st.k), done = P.slice(0, Math.floor(st.k) + 1).concat([[x, y]]);
    $('#mvScene').innerHTML = `<rect x="140" y="130" width="80" height="80" rx="6" fill="#1a2238" stroke="#a9b4c9" stroke-opacity=".4"/>
      <text x="180" y="176" text-anchor="middle" font-size="13" fill="#a9b4c9">cvartal</text>
      <polyline points="${done.map(p => p.join(',')).join(' ')}" fill="none" stroke="#a9b4c9" stroke-width="4" stroke-dasharray="6 6"/>
      <path d="M108 244 h24 v-16 l-12 -10 l-12 10z" fill="#5ad1ff"/>
      ${arrow(120, 230, x, y, '#ffd23f', 5)}
      <circle cx="${x}" cy="${y}" r="9" fill="#ff6b5e"/>
      <text x="200" y="290" text-anchor="middle" font-size="16" font-weight="800" fill="#eef1f8">distanța: ${fmt(Math.round(st.k * 100))} m · deplasarea: ${fmt(Math.round(Math.hypot(x - 120, y - 230) / 1.2))} m</text>`;
  };
  $('#heroMv').innerHTML = '<g id="mvScene"></g>' + cap('o0', 'pleci de acasă', '#eef1f8', 1) + cap('o1', 'drumul crește, săgeata se rotește', '#a9b4c9') +
    cap('o2', 'la colțul opus: 200 m drum, 141 m deplasare', '#ffd23f') + cap('o3', 'acasă: 400 m drum, deplasare zero', '#4ade9b');
  draw();
  mountSteps($('#heroMv').parentElement, {
    steps: [
      ['Start', 'Pleci de acasă să ocolești cvartalul. Fiecare latură are 100 m.'],
      ['Prima latură', 'După 100 m, drumul și deplasarea sunt egale: ai mers în linie dreaptă.'],
      ['Colțul opus', 'După 200 m de drum, săgeata de la casă până la tine are doar ≈ 141 m: o diagonală.'],
      ['Acasă', 'După 400 m de drum ești înapoi. Deplasarea e zero: săgeata de la start la final nu are lungime.'],
    ],
    build(tl) {
      tl.addLabel('s0').to({}, { duration: .6 });
      tl.addLabel('s1').to(st, { k: 1, duration: 1.2, ease: 'none', onUpdate: draw }, 's1'); swap(tl, '#o0', '#o1', 's1');
      tl.addLabel('s2', '+=.4').to(st, { k: 2, duration: 1.2, ease: 'none', onUpdate: draw }, 's2'); swap(tl, '#o1', '#o2', 's2');
      tl.addLabel('s3', '+=.6').to(st, { k: 4, duration: 2.2, ease: 'none', onUpdate: draw }, 's3'); swap(tl, '#o2', '#o3', 's3');
      tl.addLabel('s4', '+=.4');
    },
    final() { st.k = 4; draw(); setAttrs('#o0', { opacity: 0 }); setAttrs('#o3', { opacity: 1 }); },
  });
}

/* ---------- Laborator: pași pe hartă ---------- */
{
  let path = [[0, 0]];
  const S = 30, C = 150;
  function draw() {
    const [x, y] = path[path.length - 1], d = Math.hypot(x, y), dist = (path.length - 1) * 100;
    const grid = Array.from({ length: 11 }, (_, i) => `<line x1="${i * S}" y1="0" x2="${i * S}" y2="300" stroke="#a9b4c9" stroke-opacity=".12"/><line x1="0" y1="${i * S}" x2="300" y2="${i * S}" stroke="#a9b4c9" stroke-opacity=".12"/>`).join('');
    $('#walk').innerHTML = grid + `<polyline points="${path.map(([a, b]) => `${C + a * S},${C - b * S}`).join(' ')}" fill="none" stroke="#a9b4c9" stroke-width="3" stroke-dasharray="5 5"/>
      <circle cx="${C}" cy="${C}" r="7" fill="#5ad1ff"/>${arrow(C, C, C + x * S, C - y * S, '#ffd23f', 4)}<circle cx="${C + x * S}" cy="${C - y * S}" r="7" fill="#ff6b5e"/>
      <text x="292" y="20" text-anchor="end" font-size="13" font-weight="800" fill="#a9b4c9">N ↑</text>`;
    $('#wRead').textContent = `distanța ${fmt(dist)} m · deplasarea ${fmt(d * 100, 0)} m`;
    $('#wTxt').textContent = !dist ? 'Ești acasă. Fă un pas.'
      : d === 0 ? 'Ești înapoi la start: deplasarea e zero, oricât ai mers.'
      : Math.abs(d * 100 - dist) < 1 ? 'Ai mers doar în linie dreaptă: distanța și deplasarea sunt egale.'
      : `Deplasarea e mai mică decât drumul: ${fmt(d * 100, 0)} m față de ${fmt(dist)} m.`;
  }
  const step = (dx, dy) => { const [x, y] = path[path.length - 1]; if (Math.abs(x + dx) > 4 || Math.abs(y + dy) > 4) { $('#wTxt').textContent = 'Ai ajuns la marginea hărții. Ia-o în altă parte.'; return; } path.push([x + dx, y + dy]); draw(); };
  $('#wN').onclick = () => step(0, 1); $('#wS').onclick = () => step(0, -1); $('#wE').onclick = () => step(1, 0); $('#wV').onclick = () => step(-1, 0);
  $('#wR').onclick = () => { path = [[0, 0]]; draw(); };
  draw();
}

mountSort($('#sortMv'), {
  bins: [['s', 'Scalară'], ['v', 'Vectorială']],
  items: [['masa', 's', 'Doar un număr: 3 kg.'], ['timpul', 's', '5 s, fără direcție.'], ['temperatura', 's', '20 °C, fără direcție.'], ['energia', 's', 'Joulii nu au direcție.'],
    ['forța', 'v', 'Contează încotro împingi.'], ['viteza', 'v', '50 km/h spre nord.'], ['greutatea', 'v', 'O forță, verticală, în jos.'], ['deplasarea', 'v', 'Săgeata de la start la final.']],
});
quest();
