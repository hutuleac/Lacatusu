import { $, fmt, seg, val, cap, swap, setAttrs, mountSteps, lesson } from './kit.js';
import { audible } from './waves.js';
const quest = lesson('caracteristicile-sunetului');
// unda cu armonice: 1, 1/2, 1/3, 1/4 (ca un dinte de fierăstrău, ușor rotunjit)
const HARM = [1, .5, .33, .25];
const sample = (x, cycles, A, rich) => A * (rich ? HARM.reduce((s, a, i) => s + a * Math.sin(2 * Math.PI * cycles * x * (i + 1)), 0) / 1.4 : Math.sin(2 * Math.PI * cycles * x));
function wave(x0, y0, w, cycles, A, rich, c) {
  const pts = []; for (let i = 0; i <= 200; i++) pts.push(`${x0 + i * w / 200},${y0 - sample(i / 200, cycles, A, rich)}`);
  return `<line x1="${x0}" y1="${y0}" x2="${x0 + w}" y2="${y0}" stroke="#a9b4c9" stroke-opacity=".3"/><polyline points="${pts.join(' ')}" fill="none" stroke="${c}" stroke-width="3"/>`;
}

/* ---------- Hero ---------- */
{
  const st = { f: 2, A: 25, r: 0 };
  const draw = () => $('#csScene').innerHTML = wave(30, 170, 340, st.f, st.A, st.r > .5, '#5ad1ff');
  $('#heroCs').innerHTML = '<g id="csScene"></g>' + cap('o0', 'un sunet: oscilații ale aerului', '#eef1f8', 1) + cap('o1', 'mai multe pe secundă: mai înalt', '#ffd23f') +
    cap('o2', 'amplitudine mai mare: mai tare', '#ff6b5e') + cap('o3', 'armonice: alt timbru', '#4ade9b');
  draw();
  mountSteps($('#heroCs').parentElement, {
    steps: [
      ['Sunetul', 'Desenul arată cum variază presiunea aerului în timp, lângă ureche.'],
      ['Înălțimea', 'Mai multe oscilații în același timp înseamnă frecvență mai mare: sunetul e mai înalt.'],
      ['Intensitatea', 'Oscilații mai largi, amplitudine mai mare: sunetul e mai tare.'],
      ['Timbrul', 'Aceeași frecvență de bază, cu armonice adăugate: forma se schimbă, nota rămâne. Așa diferă pianul de vioară.'],
    ],
    build(tl) {
      tl.addLabel('s0').to({}, { duration: .6 });
      tl.addLabel('s1').to(st, { f: 5, duration: 1.2, onUpdate: draw }, 's1'); swap(tl, '#o0', '#o1', 's1');
      tl.addLabel('s2', '+=.4').to(st, { A: 70, duration: 1, onUpdate: draw }, 's2'); swap(tl, '#o1', '#o2', 's2');
      tl.addLabel('s3', '+=.4').to(st, { r: 1, duration: .4, onUpdate: draw }, 's3'); swap(tl, '#o2', '#o3', 's3');
      tl.addLabel('s4', '+=.6');
    },
    final() { Object.assign(st, { f: 5, A: 70, r: 1 }); draw(); setAttrs('#o0', { opacity: 0 }); setAttrs('#o3', { opacity: 1 }); },
  });
}

/* ---------- Laborator: Web Audio ---------- */
{
  let ctx = null;
  function draw() {
    const f = val('csF'), a = val('csA'), rich = !!val('csW');
    // pe ecran: 5 ms din sunet
    $('#csLab').innerHTML = wave(10, 100, 300, f * .005, a / .12 * 70, rich, rich ? '#4ade9b' : '#5ad1ff') + `<text x="310" y="192" text-anchor="end" font-size="11" fill="#a9b4c9">5 milisecunde</text>`;
    $('#csTxt').textContent = `${fmt(f)} Hz: ${f < 300 ? 'sunet grav, gros' : f < 1000 ? 'nota La, după care se acordă orchestra' : 'sunet înalt, subțire'}. ` +
      `În 5 ms membrana difuzorului face ${fmt(f * .005, 1)} oscilații.` + (rich ? ' Cu armonice, forma nu mai e o sinusoidă: alt timbru, aceeași notă.' : '');
  }
  $('#csGo').onclick = () => {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) { $('#csTxt').textContent = 'Browserul tău nu poate genera sunete. Desenul arată totuși forma undei.'; return; }
    ctx ||= new AC();
    const f = val('csF'), a = val('csA'), rich = !!val('csW'), t = ctx.currentTime, g = ctx.createGain();
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(a, t + .03); g.gain.setValueAtTime(a, t + .9); g.gain.linearRampToValueAtTime(0, t + 1);
    g.connect(ctx.destination);
    (rich ? HARM : [1]).forEach((h, i) => { if (!audible(f * (i + 1))) return; const o = ctx.createOscillator(), gg = ctx.createGain(); o.frequency.value = f * (i + 1); gg.gain.value = h / (rich ? 2.1 : 1); o.connect(gg).connect(g); o.start(t); o.stop(t + 1.02); });
  };
  seg('csF', draw); seg('csA', draw); seg('csW', draw); draw();
}

/* ---------- Domenii de auz (scară logaritmică, 1 Hz … 200 000 Hz) ---------- */
{
  const R = [['elefant', 16, 12000], ['om', 20, 20000], ['câine', 67, 45000], ['liliac', 2000, 110000]], lx = f => 80 + Math.log10(f) / Math.log10(200000) * 300;
  $('#ranges').innerHTML = `<div class="panel figure"><svg viewBox="0 0 400 ${R.length * 34 + 50}" role="img" aria-label="Domeniile de auz ale elefantului, omului, câinelui și liliacului">` +
    R.map(([n, a, b], i) => `<text x="72" y="${34 + i * 34}" text-anchor="end" font-size="14" font-weight="800" fill="#eef1f8">${n}</text><rect x="${lx(a)}" y="${20 + i * 34}" width="${lx(b) - lx(a)}" height="20" rx="6" fill="${n === 'om' ? '#ffd23f' : '#5ad1ff'}" opacity="${n === 'om' ? 1 : .6}"/>`).join('') +
    [20, 20000].map(f => `<line x1="${lx(f)}" y1="10" x2="${lx(f)}" y2="${R.length * 34 + 22}" stroke="#ff6b5e" stroke-dasharray="4 4"/><text x="${lx(f)}" y="${R.length * 34 + 40}" text-anchor="middle" font-size="12" fill="#ff6b5e">${fmt(f)} Hz</text>`).join('') + '</svg></div>';
}
quest();
