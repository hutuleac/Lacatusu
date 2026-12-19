import { $, fmt, seg, val, arrow, cap, swap, setAttrs, mountSteps, lesson, reduce } from './kit.js';
import { wavelength } from './waves.js';
const quest = lesson('undele');

// coardă transversală: deplasarea y(x, t) = A sin(2π (t/T − x/λ)), doar unde a ajuns unda (front)
function rope(x0, y0, w, lam, phase, A, front = w, mark = null) {
  const pts = [];
  for (let x = 0; x <= w; x += 4) pts.push(`${x0 + x},${y0 - (x <= front ? A * Math.sin(2 * Math.PI * (phase - x / lam)) : 0)}`);
  const m = mark !== null ? `<circle cx="${x0 + mark}" cy="${y0 - (mark <= front ? A * Math.sin(2 * Math.PI * (phase - mark / lam)) : 0)}" r="7" fill="#ff6b5e"/>` : '';
  return `<polyline points="${pts.join(' ')}" fill="none" stroke="#5ad1ff" stroke-width="4" stroke-linecap="round"/>${m}`;
}
// resort longitudinal: spirele se deplasează pe orizontală
function slinky(x0, y0, w, lam, phase, A, mark) {
  let s = '';
  for (let i = 0; i <= 40; i++) { const x = i * w / 40, dx = A * Math.sin(2 * Math.PI * (phase - x / lam)); s += `<line x1="${x0 + x + dx}" y1="${y0 - 24}" x2="${x0 + x + dx}" y2="${y0 + 24}" stroke="${i === mark ? '#ff6b5e' : '#5ad1ff'}" stroke-width="${i === mark ? 4 : 2.5}"/>`; }
  return s;
}

/* ---------- Hero ---------- */
{
  const st = { p: 0, front: 0, lam: 0 };
  const draw = () => $('#unScene').innerHTML = rope(20, 170, 360, 120, st.p, 40, st.front, 180) +
    `<line x1="200" y1="110" x2="200" y2="230" stroke="#ff6b5e" stroke-opacity=".35" stroke-dasharray="4 4"/>` +
    `<g opacity="${st.lam}">${arrow(140, 255, 260, 255, '#ffd23f', 3)}${arrow(260, 255, 140, 255, '#ffd23f', 3)}<text x="200" y="285" text-anchor="middle" font-size="16" font-weight="800" fill="#ffd23f">λ</text></g>`;
  $('#heroUn').innerHTML = '<g id="unScene"></g>' + cap('o0', 'scuturi capătul corzii', '#eef1f8', 1) + cap('o1', 'unda fuge spre dreapta', '#5ad1ff') +
    cap('o2', 'punctul roșu doar urcă și coboară', '#ff6b5e') + cap('o3', 'λ: drumul undei într-o perioadă', '#ffd23f');
  draw();
  mountSteps($('#heroUn').parentElement, {
    steps: [
      ['Coarda', 'O coardă întinsă, în repaus. Punctul roșu e o bucățică din ea.'],
      ['Pornește', 'Scuturi capătul din stânga în sus și în jos. Fiecare bucată de coardă o trage după ea pe vecina.'],
      ['Pe loc', 'Unda ajunge la punctul roșu și trece mai departe. El doar oscilează pe verticală: materia nu călătorește.'],
      ['λ', 'Distanța dintre două creste vecine e lungimea de undă: cât înaintează unda într-o perioadă.'],
    ],
    build(tl) {
      tl.addLabel('s0').to({}, { duration: .6 });
      tl.addLabel('s1').to(st, { p: 1.5, front: 180, duration: 1.5, ease: 'none', onUpdate: draw }, 's1'); swap(tl, '#o0', '#o1', 's1');
      tl.addLabel('s2').to(st, { p: 3, front: 360, duration: 1.5, ease: 'none', onUpdate: draw }, 's2'); swap(tl, '#o1', '#o2', 's2');
      tl.addLabel('s3').to(st, { p: 3.25, lam: 1, duration: .5, ease: 'none', onUpdate: draw }, 's3'); swap(tl, '#o2', '#o3', 's3');
      tl.addLabel('s4', '+=.4');
    },
    final() { Object.assign(st, { p: 3.25, front: 360, lam: 1 }); draw(); setAttrs('#o0', { opacity: 0 }); setAttrs('#o3', { opacity: 1 }); },
  });
}

/* ---------- Laborator ---------- */
{
  const V = 2, PX = 50; let raf = 0;
  function frame(t = 0) {
    const f = val('unF'), tr = !val('unT'), lam = wavelength(V, f), ph = reduce ? .25 : t / 1000 * f;
    $('#unLab').innerHTML = (tr ? rope(10, 100, 300, lam * PX, ph, 36, 300, 150) : slinky(10, 100, 300, lam * PX, ph, 10, 20)) +
      `${arrow(10, 175, 10 + lam * PX, 175, '#ffd23f', 3)}<text x="${10 + lam * PX / 2}" y="200" text-anchor="middle" font-size="13" font-weight="800" fill="#ffd23f">λ = ${fmt(lam, 2)} m</text>`;
    if (!reduce) raf = requestAnimationFrame(frame);
  }
  function info() {
    const f = val('unF'), tr = !val('unT'), lam = wavelength(V, f);
    $('#unRead').textContent = `λ = v / ν = 2 / ${fmt(f, 1)} = ${fmt(lam, 2)} m`;
    $('#unTxt').textContent = (tr ? 'Transversală: punctul roșu urcă și coboară, perpendicular pe drumul undei. ' : 'Longitudinală: spira roșie merge înainte și înapoi, pe direcția undei; se văd comprimări și rarefieri. ') +
      `La ${fmt(f, 1)} Hz, o perioadă durează ${fmt(1 / f, 1)} s.`;
  }
  const go = () => { cancelAnimationFrame(raf); info(); raf = requestAnimationFrame(frame); };
  seg('unF', go); seg('unT', go); go();
}
quest();
