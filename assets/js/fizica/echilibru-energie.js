import { $, fmt, seg, val, cap, swap, setAttrs, mountSteps, lesson, reduce } from './kit.js';
import { potential } from './mech.js';
const quest = lesson('echilibru-energie');

/* ---------- Hero: pendulul jos și sus ---------- */
{
  const m = 1, L = 0.5, Ltop = potential(m, 2 * L), PX = 90, P = [150, 160], st = { th: 0 };
  const bar = (h, c) => `<rect x="300" y="${260 - h}" width="40" height="${h}" rx="4" fill="${c}"/>`;
  const draw = () => {
    const a = st.th * Math.PI / 180, b = [P[0] + PX * Math.sin(a), P[1] + PX * Math.cos(a)];
    const Ep = potential(m, L * (1 - Math.cos(a))), h = 180 * Ep / Ltop;
    $('#eeScene').innerHTML = `<circle cx="${P[0]}" cy="${P[1]}" r="${PX}" fill="none" stroke="#a9b4c9" stroke-opacity=".15" stroke-dasharray="4 6"/>
      <line x1="${P[0]}" y1="${P[1]}" x2="${b[0]}" y2="${b[1]}" stroke="#a9b4c9" stroke-width="5" stroke-linecap="round"/>
      <circle cx="${P[0]}" cy="${P[1]}" r="6" fill="#eef1f8"/><circle cx="${b[0]}" cy="${b[1]}" r="18" fill="#ffd23f"/>
      <rect x="300" y="80" width="40" height="180" rx="4" fill="none" stroke="#a9b4c9" stroke-opacity=".4"/>${bar(h, '#c9b6ff')}
      <text x="320" y="285" text-anchor="middle" font-size="16" font-weight="800" fill="#c9b6ff">E<tspan baseline-shift="sub" font-size="11">p</tspan> = ${fmt(Ep, 1)} J</text>`;
  };
  $('#heroEe').innerHTML = '<g id="eeScene"></g>' + cap('o0', 'pendulul jos', '#eef1f8', 1, 150) + cap('o1', 'împins: revine (stabil)', '#4ade9b', 0, 150) +
    cap('o2', 'pus drept în sus', '#eef1f8', 0, 150) + cap('o3', 'împins: cade (instabil)', '#ff6b5e', 0, 150) + cap('o4', 'se oprește jos: Ep minimă', '#c9b6ff', 0, 150);
  draw();
  mountSteps($('#heroEe').parentElement, {
    steps: [
      ['Jos', 'Pendulul atârnă drept în jos. Bila e în cel mai jos punct: energia potențială e zero.'],
      ['Împins', 'Îl împingi puțin. Urcă, energia lui crește, apoi revine spre jos și se oprește acolo: echilibru stabil.'],
      ['Sus', `Îl pui drept în sus. Și așa e în echilibru, dar bila e cu 1 m mai sus: E_p = ${fmt(Ltop)} J, maximă.`],
      ['Împins sus', 'Cea mai mică atingere îl face să cadă. Nu mai revine sus: echilibru instabil.'],
      ['Concluzia', 'Pendulul ajunge singur jos, unde energia potențială e minimă. Toate corpurile fac la fel.'],
    ],
    build(tl) {
      const sw = (th, d = .5, ease = 'sine.inOut') => tl.to(st, { th, duration: d, ease, onUpdate: draw });
      tl.addLabel('s0').to({}, { duration: .8 });
      tl.addLabel('s1'); swap(tl, '#o0', '#o1', 's1'); [28, -20, 13, -7, 3, 0].forEach(t => sw(t));
      tl.addLabel('s2', '+=.3'); swap(tl, '#o1', '#o2', 's2'); sw(180, 1.2, 'power2.inOut');
      tl.addLabel('s3', '+=.3'); swap(tl, '#o2', '#o3', 's3'); sw(170, .5, 'power1.in'); sw(0, .9, 'power2.in'); [-90, 55, -30, 14, -5, 0].forEach(t => sw(t, .6));
      tl.addLabel('s4', '+=.3'); swap(tl, '#o3', '#o4', 's4');
      tl.addLabel('s5', '+=.6');
    },
    final() { st.th = 0; draw(); setAttrs('#o0', { opacity: 0 }); setAttrs('#o4', { opacity: 1 }); },
  });
}

/* ---------- Laborator: bila în vale, pe deal, pe masă ---------- */
{
  const K = .0045, X0 = 150, R = 14;
  // înălțimea suprafeței (y în SVG crește în jos): vale = fundul la mijloc, deal = vârful la mijloc
  const surf = s => X => s === 1 ? 220 - K * X * X : s === -1 ? 120 + K * X * X : 200;
  let x = 0, v = 0, raf = 0, pushed = false;
  function draw() {
    const y = surf(val('bSurf')), pts = [];
    for (let X = -X0; X <= X0; X += 6) pts.push(`${150 + X},${y(X)}`);
    const low = Math.max(y(-X0), y(0)), h = Math.min(200, (low - y(x)) * 1.6);
    $('#ball').innerHTML = `<polyline points="${pts.join(' ')}" fill="none" stroke="#a9b4c9" stroke-width="5" stroke-linecap="round"/>
      <circle cx="${150 + x}" cy="${y(x) - R}" r="${R}" fill="#ffd23f"/>
      <rect x="310" y="20" width="22" height="200" rx="4" fill="none" stroke="#a9b4c9" stroke-opacity=".4"/>
      <rect x="310" y="${220 - h}" width="22" height="${h}" rx="4" fill="#c9b6ff"/>
      <text x="321" y="236" text-anchor="middle" font-size="13" font-weight="800" fill="#c9b6ff">Ep</text>`;
  }
  const say = () => {
    const s = val('bSurf');
    $('#bTxt').textContent = !pushed ? { 1: 'Bila stă în fundul văii, cel mai jos posibil.', '-1': 'Bila stă exact pe vârful dealului. Stă... deocamdată.', 0: 'Bila stă pe masă. Oriunde ai pune-o, rămâne pe loc.' }[s]
      : s === 1 ? 'A urcat puțin, apoi s-a întors în fundul văii: echilibru stabil. Energia potențială e minimă jos.'
      : s === -1 ? 'S-a rostogolit la vale și nu se mai întoarce: echilibru instabil. Pe vârf, energia potențială era maximă.'
      : 'S-a oprit în alt loc, la aceeași înălțime: echilibru indiferent. Energia potențială nu s-a schimbat.';
  };
  function run() {
    cancelAnimationFrame(raf);
    const s = val('bSurf'), y = surf(s);
    if (reduce) { x = s === 1 ? 0 : s === -1 ? X0 : Math.min(X0, x + 50); v = 0; draw(); return; }
    let last = performance.now();
    const step = t => {
      const dt = Math.min(.05, (t - last) / 1000) * 3; last = t;
      // accelerația spre unde suprafața coboară (y mai mare), cu frecare
      v += ((y(x + .5) - y(x - .5)) * 380 - v * (s === 0 ? 1.6 : .55)) * dt; x += v * dt;
      if (Math.abs(x) >= X0) { x = Math.sign(x) * X0; v = 0; }
      draw();
      if (Math.abs(v) > 1 || (s === 1 && Math.abs(x) > .5)) raf = requestAnimationFrame(step);
      else { if (s === 1) x = 0; draw(); }
    };
    raf = requestAnimationFrame(step);
  }
  $('#bPush').onclick = () => { pushed = true; const s = val('bSurf'); v = s === -1 ? 4 : s === 0 ? 90 : 60; if (s === -1) x += 1; run(); say(); };
  $('#bReset').onclick = () => { cancelAnimationFrame(raf); x = 0; v = 0; pushed = false; draw(); say(); };
  seg('bSurf', () => $('#bReset').onclick());
  draw(); say();
}

quest();
