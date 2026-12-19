import { $, fmt, seg, val, arrow, cap, swap, setAttrs, mountSteps, lesson, reduce } from './kit.js';
import { friction } from './mech.js';
const quest = lesson('frecarea');
const SURF = [['gheață', .05, '#cfe8ff'], ['lemn', .3, '#c98b4f'], ['asfalt', .7, '#6b7280']];

// lada la x, tracțiune F și frecare Ff (px = N · s)
function box(x, F, Ff, s, col, y = 150) {
  return `<rect x="0" y="${y + 40}" width="400" height="14" fill="${col}" opacity=".7"/><rect x="${x}" y="${y}" width="60" height="40" rx="4" fill="#ffd23f"/>
    <text x="${x + 30}" y="${y + 25}" text-anchor="middle" font-size="12" font-weight="800" fill="#0b1020">20 kg</text>
    ${F ? arrow(x + 60, y + 20, x + 60 + F * s, y + 20, '#5ad1ff', 5) : ''}${Ff ? arrow(x + 4, y + 38, x + 4 - Ff * s, y + 38, '#ff6b5e', 5) : ''}`;
}

/* ---------- Hero ---------- */
{
  const st = { F: 0, x: 140 }, max = friction(.3, 20);
  const draw = () => $('#frScene').innerHTML = box(st.x, st.F, Math.min(st.F, max), 1.3, '#c98b4f', 170) +
    `<text x="200" y="290" text-anchor="middle" font-size="16" font-weight="800" fill="#eef1f8">tragi ${fmt(Math.round(st.F))} N · frecarea ${fmt(Math.round(Math.min(st.F, max)))} N</text>`;
  $('#heroFr').innerHTML = '<g id="frScene"></g>' + cap('o0', 'lada de 20 kg, pe lemn', '#eef1f8', 1) + cap('o1', 'tragi 30 N: frecarea 30 N, stă', '#5ad1ff') +
    cap('o2', 'maximul: μ · N = 0,3 · 200 = 60 N', '#ff6b5e') + cap('o3', 'peste 60 N, lada pornește', '#4ade9b');
  draw();
  mountSteps($('#heroFr').parentElement, {
    steps: [
      ['Lada', 'O ladă de 20 kg stă pe o podea de lemn. Apasă pe podea cu N = 200 N.'],
      ['Tragi ușor', 'Tragi cu 30 N. Lada nu se mișcă: frecarea statică e tot 30 N, în sens opus.'],
      ['Limita', 'Tragi tot mai tare. Frecarea crește cu tine, dar doar până la μ · N = 0,3 · 200 = 60 N.'],
      ['Pornește', 'Treci de 60 N și lada alunecă. Frecarea rămâne 60 N; restul forței o accelerează.'],
    ],
    build(tl) {
      tl.addLabel('s0').to({}, { duration: .6 });
      tl.addLabel('s1').to(st, { F: 30, duration: 1, onUpdate: draw }, 's1'); swap(tl, '#o0', '#o1', 's1');
      tl.addLabel('s2', '+=.4').to(st, { F: 60, duration: 1, onUpdate: draw }, 's2'); swap(tl, '#o1', '#o2', 's2');
      tl.addLabel('s3', '+=.5').to(st, { F: 75, duration: .4, onUpdate: draw }, 's3').to(st, { x: 230, duration: 1.4, ease: 'power2.in', onUpdate: draw }, 's3+=.3'); swap(tl, '#o2', '#o3', 's3');
      tl.addLabel('s4', '+=.4');
    },
    final() { Object.assign(st, { F: 75, x: 230 }); draw(); setAttrs('#o0', { opacity: 0 }); setAttrs('#o3', { opacity: 1 }); },
  });
}

/* ---------- Laborator ---------- */
{
  let F = 0, x = 40, raf = 0;
  function draw() {
    const [name, mu, col] = SURF[val('frS')], max = friction(mu, 20), moves = F > max, Ff = Math.min(F, max);
    $('#frLab').innerHTML = box(x, F, Ff, .4, col, 120);
    $('#frF').textContent = `${F} N`;
    $('#frRead').textContent = `Ff max = ${fmt(mu, 2)} · 200 = ${fmt(max)} N`;
    $('#frTxt').textContent = !F ? `Pe ${name}, lada stă. Trage de ea.` : !moves ? `Tragi cu ${F} N, frecarea statică e tot ${F} N: lada stă pe loc.`
      : `Ai trecut de ${fmt(max)} N: lada alunecă pe ${name}. Frecarea rămâne ${fmt(max)} N, iar ${fmt(F - max)} N o accelerează.`;
    cancelAnimationFrame(raf);
    if (moves && !reduce) raf = requestAnimationFrame(() => { x = x > 180 ? 10 : x + 1 + (F - max) / 40; draw(); });
  }
  const set = v => { F = Math.max(0, Math.min(200, v)); x = 40; draw(); };
  $('#frM').onclick = () => set(F - 10); $('#frP').onclick = () => set(F + 10);
  seg('frS', () => set(F)); draw();
}
quest();
