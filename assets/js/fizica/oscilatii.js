import { $, fmt, seg, val, arrow, cap, swap, setAttrs, mountSteps, lesson, reduce } from './kit.js';
import { pendulum, frequency } from './waves.js';
const quest = lesson('oscilatii');
const rad = d => d * Math.PI / 180;

function pend(px, py, L, deg, r = 14, { ghost = false } = {}) {
  const x = px + L * Math.sin(rad(deg)), y = py + L * Math.cos(rad(deg));
  return `<line x1="${px - 40}" y1="${py}" x2="${px + 40}" y2="${py}" stroke="#eef1f8" stroke-width="4"/>
    ${ghost ? `<line x1="${px}" y1="${py}" x2="${px}" y2="${py + L + r + 8}" stroke="#a9b4c9" stroke-dasharray="4 4"/>` : ''}
    <line x1="${px}" y1="${py}" x2="${x}" y2="${y}" stroke="#a9b4c9" stroke-width="2"/><circle cx="${x}" cy="${y}" r="${r}" fill="#ffd23f"/>`;
}

/* ---------- Hero ---------- */
{
  const st = { a: 30, marks: 0, amp: 0 }, P = [200, 50], L = 190;
  const draw = () => {
    const ex = d => [P[0] + L * Math.sin(rad(d)), P[1] + L * Math.cos(rad(d))];
    const [lx, ly] = ex(-30), [rx, ry] = ex(30);
    $('#osScene').innerHTML = pend(...P, L, st.a, 14, { ghost: true }) +
      `<g opacity="${st.marks}"><circle cx="${lx}" cy="${ly}" r="14" fill="none" stroke="#a9b4c9" stroke-dasharray="3 3"/><circle cx="${rx}" cy="${ry}" r="14" fill="none" stroke="#a9b4c9" stroke-dasharray="3 3"/>
      <text x="200" y="${P[1] + L + 40}" text-anchor="middle" font-size="13" fill="#a9b4c9">echilibru</text></g>
      <g opacity="${st.amp}">${arrow(200, ry + 26, rx, ry + 26, '#ff6b5e', 3)}<text x="${(200 + rx) / 2}" y="${ry + 46}" text-anchor="middle" font-size="15" font-weight="800" fill="#ff6b5e">A</text></g>`;
  };
  $('#heroOs').innerHTML = '<g id="osScene"></g>' + cap('o0', 'pendulul, scos din echilibru', '#eef1f8', 1, 200, 26) + cap('o1', 'trece prin echilibru și urcă de cealaltă parte', '#a9b4c9', 0, 200, 26) +
    cap('o2', 'amplitudinea A: până la margine', '#ff6b5e', 0, 200, 26) + cap('o3', 'dus-întors = o perioadă T', '#4ade9b', 0, 200, 26);
  draw();
  mountSteps($('#heroOs').parentElement, {
    steps: [
      ['Scos din echilibru', 'Tragi bila într-o parte și o lași liberă.'],
      ['Trece de echilibru', 'Greutatea o trage spre poziția de echilibru; acolo are viteza cea mai mare și trece mai departe.'],
      ['Amplitudinea', 'Se oprește o clipă în cealaltă margine. Depărtarea maximă față de echilibru e amplitudinea.'],
      ['Perioada', 'Când revine de unde a plecat, a făcut o oscilație completă. Durata ei e perioada T.'],
    ],
    build(tl) {
      tl.addLabel('s0').to({}, { duration: .6 });
      tl.addLabel('s1').to(st, { a: -30, marks: 1, duration: 1, ease: 'sine.inOut', onUpdate: draw }, 's1'); swap(tl, '#o0', '#o1', 's1');
      tl.addLabel('s2', '+=.2').to(st, { amp: 1, duration: .5, onUpdate: draw }, 's2'); swap(tl, '#o1', '#o2', 's2');
      tl.addLabel('s3', '+=.4').to(st, { a: 30, duration: 1, ease: 'sine.inOut', onUpdate: draw }, 's3'); swap(tl, '#o2', '#o3', 's3');
      tl.addLabel('s4', '+=.4');
    },
    final() { Object.assign(st, { a: 30, marks: 1, amp: 1 }); draw(); setAttrs('#o0', { opacity: 0 }); setAttrs('#o3', { opacity: 1 }); },
  });
}

/* ---------- Laborator ---------- */
{
  let raf = 0, t0 = 0, run = false;
  function frame(t = 0) {
    const l = val('osL'), m = val('osM'), T = pendulum(l), el = run ? (t - t0) / 1000 : 0, n = Math.floor(el / T);
    const a = 20 * Math.cos(2 * Math.PI * el / T), Lpx = 70 + l * 70;
    $('#osLab').innerHTML = pend(150, 20, Lpx, a, m > .5 ? 16 : 10, { ghost: true }) +
      `<text x="20" y="285" font-size="14" font-weight="800" fill="#eef1f8">t = ${fmt(el, 1)} s</text><text x="280" y="285" text-anchor="end" font-size="14" font-weight="800" fill="#4ade9b">${n} oscilații</text>`;
    $('#osRead').textContent = `T ≈ ${fmt(T, 2)} s · ν ≈ ${fmt(frequency(T), 2)} Hz`;
    $('#osTxt').textContent = !run ? 'Apasă „pornește” și urmărește cronometrul.' : n < 1 ? 'Numără o oscilație când bila revine în marginea dreaptă.'
      : `${n} oscilații în ${fmt(n * T, 1)} s: T = t / n ≈ ${fmt(T, 2)} s. ` + (l === 2.25 ? 'Firul de 9 ori mai lung decât cel de 25 cm dă perioada de 3 ori mai mare.' : 'Schimbă bila: perioada rămâne aceeași.');
    if (run && !reduce && n < 10) raf = requestAnimationFrame(frame);
  }
  const stop = () => { cancelAnimationFrame(raf); run = false; frame(); };
  $('#osGo').onclick = () => { cancelAnimationFrame(raf); if (reduce) { run = false; frame(); $('#osTxt').textContent = `T ≈ ${fmt(pendulum(val('osL')), 2)} s, oricare ar fi bila.`; return; } run = true; t0 = performance.now(); raf = requestAnimationFrame(frame); };
  seg('osL', stop); seg('osM', stop); frame();
}
quest();
