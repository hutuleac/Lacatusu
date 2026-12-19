import { $, fmt, cap, swap, setAttrs, mountSteps, lesson, reduce } from './kit.js';
import { SOUND } from './waves.js';
const quest = lesson('sunetul');

/* ---------- Hero: clopoțelul sub clopot ---------- */
{
  const st = { ring: 0, air: 1 };
  const draw = () => {
    const waves = [0, 1, 2].map(i => { const r = 30 + ((st.ring * 60 + i * 40) % 120); return `<circle cx="200" cy="170" r="${r}" fill="none" stroke="#5ad1ff" stroke-width="3" opacity="${st.air * (1 - (r - 30) / 120) * Math.min(1, st.ring * 3)}"/>`; }).join('');
    const dots = Array.from({ length: 40 }, (_, i) => `<circle cx="${120 + (i * 37) % 160}" cy="${100 + (i * 53) % 140}" r="2" fill="#a9b4c9" opacity="${st.air > i / 40 ? .6 : 0}"/>`).join('');
    $('#suScene').innerHTML = `<path d="M100 250 V120 a100 80 0 0 1 200 0 V250" fill="#5ad1ff" fill-opacity=".05" stroke="#cfe8ff" stroke-width="3"/>
      <line x1="80" y1="252" x2="320" y2="252" stroke="#eef1f8" stroke-width="4"/>${dots}${waves}
      <path d="M186 160 q14 -24 28 0 v12 h-28z" fill="#ffd23f"/><circle cx="200" cy="178" r="4" fill="#ffd23f"/>
      <line x1="300" y1="230" x2="360" y2="230" stroke="#a9b4c9" stroke-width="6"/><text x="350" y="220" text-anchor="middle" font-size="12" fill="#a9b4c9">pompă</text>
      <text x="200" y="295" text-anchor="middle" font-size="15" font-weight="800" fill="#eef1f8">aer: ${fmt(st.air * 100, 0)}%</text>`;
  };
  $('#heroSu').innerHTML = '<g id="suScene"></g>' + cap('o0', 'clopoțelul sună: se aude', '#eef1f8', 1) + cap('o1', 'pompa scoate aerul', '#a9b4c9') +
    cap('o2', 'fără aer: vibrează, dar nu se aude', '#ff6b5e');
  draw();
  mountSteps($('#heroSu').parentElement, {
    steps: [
      ['Sună', 'Un clopoțel sună sub un clopot de sticlă. Aerul de înăuntru transmite undele până la sticlă și mai departe, la noi.'],
      ['Pompa', 'O pompă scoate aerul de sub clopot. Undele sunt tot mai slabe.'],
      ['Vid', 'Aproape fără aer, clopoțelul se vede vibrând, dar sunetul aproape că nu se mai aude.'],
    ],
    build(tl) {
      tl.addLabel('s0').to(st, { ring: 2, duration: 2, ease: 'none', onUpdate: draw }, 's0');
      tl.addLabel('s1').to(st, { ring: 4, air: .4, duration: 2, ease: 'none', onUpdate: draw }, 's1'); swap(tl, '#o0', '#o1', 's1');
      tl.addLabel('s2').to(st, { ring: 6, air: 0, duration: 2, ease: 'none', onUpdate: draw }, 's2'); swap(tl, '#o1', '#o2', 's2');
      tl.addLabel('s3', '+=.2');
    },
    final() { Object.assign(st, { ring: 6, air: 0 }); draw(); setAttrs('#o0', { opacity: 0 }); setAttrs('#o2', { opacity: 1 }); },
  });
}

/* ---------- Laborator: fulgerul ---------- */
{
  let t = 3, raf = 0;
  const v = SOUND.aer, W = 280;
  function draw(k = 1) {
    const d = v * t, sc = W / (v * 10), x = 20 + d * sc;
    $('#suLab').innerHTML = `<line x1="10" y1="150" x2="310" y2="150" stroke="#a9b4c9"/>
      <circle cx="20" cy="138" r="8" fill="#ff6b5e"/><rect x="15" y="146" width="10" height="4" fill="#ff6b5e"/><text x="20" y="172" text-anchor="middle" font-size="12" fill="#ff6b5e">tu</text>
      <path d="M${x} 40 l-10 34 h10 l-8 34 l24 -44 h-12 l8 -24z" fill="#ffd23f"/>
      <path d="M${x - (x - 20) * k} 106 q -16 22 0 44" fill="none" stroke="#5ad1ff" stroke-width="3" opacity="${k < 1 ? 1 : 0}"/><path d="M${x - (x - 20) * k + 8} 100 q -20 28 0 56" fill="none" stroke="#5ad1ff" stroke-width="2" opacity="${k < 1 ? .5 : 0}"/>
      <text x="${(x + 20) / 2}" y="190" text-anchor="middle" font-size="13" font-weight="800" fill="#eef1f8">${fmt(d)} m</text>`;
    $('#suT').textContent = `${t} s`;
    $('#suRead').textContent = `d = 340 · ${t} = ${fmt(d)} m`;
    $('#suTxt').textContent = k < 1 ? 'Tunetul e pe drum...' : `Fulgerul e la ${fmt(d / 1000, 2)} km. ` + (t <= 3 ? 'Sub un kilometru: furtuna e aproape, intră în casă.' : 'Dacă intervalul scade de la un fulger la altul, furtuna se apropie.');
  }
  $('#suGo').onclick = () => {
    cancelAnimationFrame(raf);
    if (reduce) { draw(); return; }
    const t0 = performance.now(), T = t * 1000 / 3; // timp scurtat de 3 ori
    const step = n => { const k = Math.min(1, (n - t0) / T); draw(k); if (k < 1) raf = requestAnimationFrame(step); };
    raf = requestAnimationFrame(step);
  };
  const set = n => { cancelAnimationFrame(raf); t = Math.max(1, Math.min(10, n)); draw(); };
  $('#suM').onclick = () => set(t - 1); $('#suP').onclick = () => set(t + 1);
  draw();
}
quest();
