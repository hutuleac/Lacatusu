import { initPage, mountQuest, pickQuestions, $, $$ } from '../common.js';
import { BANK } from '../../data/fizica/bank.js';
import { fmt as fmt0 } from '../fmt.js';
// ca în manual: 1 000, nu 1.000
const fmt = (x, d) => fmt0(x, d).replace(/\./g, '\u202f');
import { mountSteps } from '../steps.js';
import { G, RHO, buoyancy, apparent, floatFraction, crownVolume } from './fluids.js';
initPage();
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const seg = (id, on) => $$(`#${id} button`).forEach(b => b.onclick = () => {
  $$(`#${id} button`).forEach(x => x.setAttribute('aria-pressed', x === b)); on?.(b);
});
const val = id => +$(`#${id} [aria-pressed=true]`).dataset.v;
const arrow = (x1, y1, x2, y2, c, w = 5) => {
  const a = Math.atan2(y2 - y1, x2 - x1), h = 11;
  const p = (t) => `${x2 - h * Math.cos(a + t)},${y2 - h * Math.sin(a + t)}`;
  return `<line x1="${x1}" y1="${y1}" x2="${x2 - 6 * Math.cos(a)}" y2="${y2 - 6 * Math.sin(a)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/><polygon points="${x2},${y2} ${p(.45)} ${p(-.45)}" fill="${c}"/>`;
};

/* ---------- Hero: de unde vine forța arhimedică, în pași ---------- */
{
  // cub de 10 cm, fața de sus la 10 cm adâncime, cea de jos la 20 cm; 8 px = 1 cm
  const S = 0.1, A = S * S, h1 = 0.1, h2 = 0.2, K = 3; // K = px pe newton
  const Fsus = RHO.apa * G * h1 * A, Fjos = RHO.apa * G * h2 * A, Flat = RHO.apa * G * (h1 + h2) / 2 * A;
  const FA = Fjos - Fsus, Fw = buoyancy(RHO.apa, S ** 3);
  const W = 60, X = 160, Y = W + h1 * 800, L = 80; // suprafața apei, colțul cubului, latura în px
  const lbl = (id, x, y, t, c, anchor = 'middle') => `<text id="${id}" x="${x}" y="${y}" text-anchor="${anchor}" font-size="16" font-weight="800" fill="${c}" opacity="0">${t}</text>`;
  const T = (id, t, c, o = 0) => `<text id="${id}" x="200" y="34" text-anchor="middle" font-size="19" font-weight="800" fill="${c}" opacity="${o}">${t}</text>`;
  $('#heroArh').innerHTML = `<rect x="20" y="${W}" width="360" height="${300 - W}" fill="#5ad1ff" opacity=".16"/>
    <line x1="20" y1="${W}" x2="380" y2="${W}" stroke="#5ad1ff" stroke-width="3"/>
    <rect id="hc" x="${X}" y="${Y}" width="${L}" height="${L}" rx="4" fill="#a9b4c9"/>
    <g id="aLat" opacity="0">${arrow(X - 4 - Flat * K, Y + L / 2, X - 4, Y + L / 2, '#eef1f8')}${arrow(X + L + 4 + Flat * K, Y + L / 2, X + L + 4, Y + L / 2, '#eef1f8')}</g>
    <g id="aSus" opacity="0">${arrow(X + L / 2, Y - 4 - Fsus * K, X + L / 2, Y - 4, '#ff6b5e')}</g>
    <g id="aJos" opacity="0">${arrow(X + L / 2, Y + L + 4 + Fjos * K, X + L / 2, Y + L + 4, '#ff6b5e')}</g>
    <g id="aFA" opacity="0">${arrow(X + L / 2, Y + L / 2, X + L / 2, Y + L / 2 - FA * K - 20, '#5ad1ff', 7)}</g>
    <rect id="ghost" x="290" y="${Y}" width="${L}" height="${L}" rx="4" fill="#5ad1ff" opacity="0" stroke="#5ad1ff" stroke-dasharray="6 5" stroke-width="2"/>` +
    lbl('lLat', X - 10, Y + L / 2 - 14, `${fmt(Flat)} N`, '#eef1f8', 'end') +
    lbl('lSus', X + L / 2 + 14, Y - 14, `${fmt(Fsus)} N`, '#ff6b5e', 'start') +
    lbl('lJos', X + L / 2 + 14, Y + L + 40, `${fmt(Fjos)} N`, '#ff6b5e', 'start') +
    lbl('lFA', X + L / 2 + 12, Y - 20, `F<tspan baseline-shift="sub" font-size="11">A</tspan> = ${fmt(FA)} N`, '#5ad1ff', 'end') +
    lbl('lGh', 330, Y + L + 22, `1 L apă: ${fmt(Fw)} N`, '#5ad1ff') +
    T('o0', 'un cub în apă', '#eef1f8', 1) + T('o1', 'apa apasă din toate părțile', '#eef1f8') + T('o2', 'jos e mai adânc: apasă mai tare', '#ff6b5e') +
    T('o3', 'rămâne o forță în sus', '#5ad1ff') + T('o4', 'cât greutatea apei dezlocuite', '#ffd23f');
  const sw = (out, inn, at) => tl => tl.to(out, { opacity: 0, duration: .3 }, at).to(inn, { opacity: 1, duration: .3 }, at + '+=.2');
  mountSteps($('#heroArh').parentElement, {
    steps: [
      ['Cubul', `Un cub cu latura de 10 cm stă sub apă. Fața lui de sus e la ${fmt(h1 * 100)} cm adâncime, cea de jos la ${fmt(h2 * 100)} cm.`],
      ['Din lateral', `Apa apasă pe fețele laterale cu forțe egale (${fmt(Flat)} N fiecare), în sensuri opuse. Se anulează.`],
      ['Sus și jos', `Presiunea crește cu adâncimea. Pe fața de sus apa apasă cu ${fmt(Fsus)} N, pe cea de jos cu ${fmt(Fjos)} N.`],
      ['Forța arhimedică', `Rămâne o forță în sus: ${fmt(Fjos)} − ${fmt(Fsus)} = ${fmt(FA)} N. Aceasta e forța arhimedică.`],
      ['Legea', `Cubul ocupă locul a 1 litru de apă, care cântărește ${fmt(Fw)} N. Exact cât forța arhimedică: legea lui Arhimede.`],
    ],
    build(tl) {
      tl.addLabel('s0').to({}, { duration: .8 })
        .addLabel('s1').to(['#aLat', '#lLat'], { opacity: 1, duration: .6 }, 's1'); sw('#o0', '#o1', 's1')(tl);
      tl.addLabel('s2', '+=.6').to(['#aLat', '#lLat'], { opacity: .15, duration: .4 }, 's2')
        .to(['#aSus', '#lSus'], { opacity: 1, duration: .6 }, 's2').to(['#aJos', '#lJos'], { opacity: 1, duration: .6 }, 's2+=.4'); sw('#o1', '#o2', 's2')(tl);
      tl.addLabel('s3', '+=.6').to(['#aLat', '#lLat', '#aSus', '#lSus', '#aJos', '#lJos'], { opacity: 0, duration: .4 }, 's3')
        .to(['#aFA', '#lFA'], { opacity: 1, duration: .6 }, 's3+=.2').to('#hc', { y: -6, duration: .5, yoyo: true, repeat: 1 }, 's3+=.3'); sw('#o2', '#o3', 's3')(tl);
      tl.addLabel('s4', '+=.6').to('#ghost', { opacity: .35, duration: .6 }, 's4').to('#lGh', { opacity: 1, duration: .5 }, 's4+=.2'); sw('#o3', '#o4', 's4')(tl);
      tl.addLabel('s5', '+=.6');
    },
    final() {
      ['#aLat', '#lLat', '#aSus', '#lSus', '#aJos', '#lJos'].forEach(s => $(s).setAttribute('opacity', 0));
      ['#aFA', '#lFA', '#lGh', '#o4'].forEach(s => $(s).setAttribute('opacity', 1));
      $('#ghost').setAttribute('opacity', .35); $('#o0').setAttribute('opacity', 0);
    },
  });
}

/* ---------- Dinamometrul și paharul ---------- */
const LIQ_COLOR = { 1000: '#5ad1ff', 1200: '#4ade9b', 800: '#c9b6ff' };
const NAMES = { 7800: 'fierul', 2700: 'aluminiul', 2500: 'piatra' };
function dynDraw() {
  const rc = val('dBody'), rf = val('dLiq'), s = +$('#dDepth').value / 100, V = 0.001;
  const Gw = rc * V * G, FA = buoyancy(rf, V * s), Ga = apparent(rc, rf, V, s);
  // pahar: interior 160 px lat; cubul are 60 px, deci nivelul urcă cu s · 60 · 60 / 160
  const y0 = 250, yS = y0 - s * 22.5, bot = s ? yS + 60 * s : y0 - 4, top = bot - 60;
  const Lsp = 18 + Ga, hookY = top - 8, spTop = hookY - Lsp;
  const zig = Array.from({ length: 9 }, (_, i) => `${i % 2 ? 150 : 170},${spTop + (i + .5) * Lsp / 9}`).join(' ');
  const c = LIQ_COLOR[rf];
  $('#dyn').innerHTML = `<rect x="138" y="${spTop - 64}" width="44" height="64" rx="8" fill="#1a2238" stroke="#a9b4c9" stroke-width="2"/>
    <text x="160" y="${spTop - 26}" text-anchor="middle" font-size="15" font-weight="800" fill="#ffd23f">${fmt(Ga, 1)} N</text>
    <line x1="160" y1="${spTop - 80}" x2="160" y2="${spTop - 64}" stroke="#a9b4c9" stroke-width="3"/>
    <polyline points="160,${spTop} ${zig} 160,${hookY}" fill="none" stroke="#ffd23f" stroke-width="3"/>
    <line x1="160" y1="${hookY}" x2="160" y2="${top}" stroke="#a9b4c9" stroke-width="2"/>
    <rect x="80" y="${yS}" width="160" height="${330 - yS}" fill="${c}" opacity=".22"/>
    <line x1="80" y1="${yS}" x2="240" y2="${yS}" stroke="${c}" stroke-width="2"/>
    <rect x="130" y="${top}" width="60" height="60" rx="4" fill="#a9b4c9"/>
    <path d="M76 190 v142 h168 v-142" fill="none" stroke="#cfe8ff" stroke-width="4"/>
    ${s ? arrow(205, top + 30, 205, top + 30 - FA * 1.4 - 10, '#5ad1ff', 4) : ''}`;
  $('#dDepthV').textContent = `${Math.round(s * 100)}%`;
  $('#dG').textContent = `${fmt(Gw, 1)} N`; $('#dFA').textContent = `${fmt(FA, 1)} N`; $('#dGa').textContent = `${fmt(Ga, 1)} N`;
  $('#dTxt').textContent = s === 0 ? `În aer, dinamometrul arată toată greutatea: ${fmt(Gw, 1)} N. Coboară corpul.`
    : `${NAMES[rc][0].toUpperCase() + NAMES[rc].slice(1)} e scufundat ${Math.round(s * 100)}%. Lichidul îl împinge în sus cu ${fmt(FA, 1)} N, deci dinamometrul arată ${fmt(Gw, 1)} − ${fmt(FA, 1)} = ${fmt(Ga, 1)} N.` +
      (s === 1 ? ' Mai jos de atât forța nu mai crește: volumul scufundat nu se mai schimbă.' : '');
}
seg('dBody', dynDraw); seg('dLiq', dynDraw);
$('#dDepth').addEventListener('input', dynDraw); dynDraw();

/* ---------- Plutire: aisbergul ---------- */
{ const f = floatFraction(RHO.gheata, RHO.mare); $('#iceF').textContent = `${fmt(f, 2)}, aproape ${Math.round(f * 100)}%`; }

/* ---------- Bazinul: Matter.js, cu plutire calculată ---------- */
{
  const BODIES = {
    pluta: ['plută', 250, '#e8c07d'], lemn: ['lemn', 800, '#c08a52'], gheata: ['gheață', 917, '#dff4ff'],
    sticla: ['sticlă plină', 1000, '#7fd6c8'], alu: ['aluminiu', 2700, '#c9ced8'], fier: ['fier', 7800, '#6f7787'],
  };
  const LIQ = { 1000: 'apă', 1200: 'apă foarte sărată', 800: 'alcool' };
  const cv = $('#pool'), ctx = cv.getContext('2d'), Wd = 640, Ht = 480, WATER = 170, FLOOR = 460, S = 60;
  let rhoF = 1000, last = null;
  const items = []; // { k, x, y } în modul fără fizică; { k, b } cu Matter
  let M = null, engine = null;

  const say = k => {
    const [n, rc] = BODIES[k], f = floatFraction(rc, rhoF), FA = buoyancy(rhoF, 0.001), Gw = rc * 0.001 * G;
    $('#pTxt').innerHTML = `<b>${n}</b>, ρ = ${fmt(rc)} kg/m³, în ${LIQ[rhoF]} (ρ = ${fmt(rhoF)} kg/m³). Scufundat complet: G = ${fmt(Gw, 1)} N, F<sub>A</sub> = ${fmt(FA, 1)} N. ` +
      (rc < rhoF ? `Urcă și plutește cu ${fmt(f * 100, 0)}% scufundat (${fmt(rc)} / ${fmt(rhoF)}).`
        : rc === rhoF ? 'Forțele sunt egale: plutește între două ape, oriunde îl lași.' : 'Greutatea e mai mare: se scufundă.');
  };
  // poziția de echilibru, pentru modul fără fizică
  const restY = (k, x) => {
    const f = floatFraction(BODIES[k][1], rhoF);
    if (f < 1) return WATER - S / 2 + f * S;
    if (BODIES[k][1] === rhoF) return WATER + 80 + (x % 120);
    return FLOOR - S / 2;
  };

  function draw() {
    ctx.clearRect(0, 0, Wd, Ht);
    ctx.fillStyle = { 1000: 'rgba(90,209,255,.22)', 1200: 'rgba(74,222,155,.22)', 800: 'rgba(201,182,255,.22)' }[rhoF];
    ctx.fillRect(20, WATER, Wd - 40, FLOOR - WATER);
    ctx.strokeStyle = '#cfe8ff'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(20, 60); ctx.lineTo(20, FLOOR); ctx.lineTo(Wd - 20, FLOOR); ctx.lineTo(Wd - 20, 60); ctx.stroke();
    ctx.font = '800 15px system-ui, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    for (const it of items) {
      const x = it.b ? it.b.position.x : it.x, y = it.b ? it.b.position.y : it.y, [n, , c] = BODIES[it.k];
      ctx.fillStyle = c; ctx.beginPath(); ctx.roundRect(x - S / 2, y - S / 2, S, S, 6); ctx.fill();
      ctx.fillStyle = '#0b1020'; ctx.fillText(n.split(' ')[0], x, y);
    }
    // suprafața apei peste corpuri: se vede cât e sub apă
    ctx.strokeStyle = { 1000: '#5ad1ff', 1200: '#4ade9b', 800: '#c9b6ff' }[rhoF]; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(20, WATER); ctx.lineTo(Wd - 20, WATER); ctx.stroke();
  }

  function add(k) {
    if (items.length >= 10) { const old = items.shift(); if (old.b) M.Composite.remove(engine.world, old.b); }
    const x = 90 + Math.random() * (Wd - 180);
    if (M) {
      const b = M.Bodies.rectangle(x, 40, S, S, { inertia: Infinity, friction: .1, restitution: 0, chamfer: { radius: 6 } });
      b.plugin.k = k; M.Composite.add(engine.world, b); items.push({ k, b });
    } else items.push({ k, x, y: restY(k, x) });
    last = k; say(k); if (!M) draw();
  }

  seg('pLiq', b => {
    rhoF = +b.dataset.v;
    if (!M) items.forEach(it => it.y = restY(it.k, it.x));
    last ? say(last) : null; if (!M) draw();
  });
  $$('#pBodies button').forEach(b => b.onclick = () => add(b.dataset.k));
  $('#pClear').onclick = () => {
    items.splice(0).forEach(it => it.b && M.Composite.remove(engine.world, it.b));
    last = null; $('#pTxt').textContent = 'Bazinul e gol. Aruncă un corp.'; if (!M) draw();
  };
  draw();

  // cu mișcare redusă, corpurile apar direct în poziția de echilibru
  if (!reduce) import('matter-js').then(mod => {
    M = mod.default || mod;
    const { Engine, Bodies, Composite, Body, Events, Mouse, MouseConstraint, Runner } = M;
    engine = Engine.create(); engine.gravity.y = 1;
    const wall = { isStatic: true };
    Composite.add(engine.world, [Bodies.rectangle(Wd / 2, FLOOR + 30, Wd, 60, wall), Bodies.rectangle(-10, Ht / 2, 60, Ht * 2, wall), Bodies.rectangle(Wd + 10, Ht / 2, 60, Ht * 2, wall)]);
    // plutirea: forța arhimedică pe partea scufundată, F = (ρf / ρc) · m · g · f, plus frânarea apei
    Events.on(engine, 'beforeUpdate', () => {
      const gs = engine.gravity.y * engine.gravity.scale;
      for (const it of items) {
        const b = it.b, rc = BODIES[it.k][1];
        const sub = Math.min(1, Math.max(0, (b.position.y + S / 2 - WATER) / S));
        Body.applyForce(b, b.position, { x: 0, y: -b.mass * gs * (rhoF / rc) * sub });
        b.frictionAir = .01 + .12 * sub;
      }
    });
    const mouse = Mouse.create(cv);
    // Matter blochează derularea paginii cu rotița: scoatem ascultătorii ei
    ['mousewheel', 'DOMMouseScroll', 'wheel'].forEach(e => cv.removeEventListener(e, mouse.mousewheel));
    const fit = () => Mouse.setScale(mouse, { x: Wd / cv.clientWidth, y: Ht / cv.clientHeight });
    fit(); addEventListener('resize', fit);
    Composite.add(engine.world, MouseConstraint.create(engine, { mouse, constraint: { stiffness: .2, render: { visible: false } } }));
    Events.on(engine, 'afterUpdate', draw);
    Runner.run(Runner.create(), engine);
  }).catch(err => { console.warn('Bazinul rulează fără Matter.js:', err); M = null; });
}

/* ---------- Coroana lui Hieron ---------- */
function crown() {
  const p = +$('#cAg').value / 100, V = crownVolume(1, p), V0 = crownVolume(1, 0), dF = buoyancy(RHO.apa, V - V0);
  $('#cAgV').textContent = `${Math.round(p * 100)}%`;
  $('#cV').textContent = `${fmt(V * 1e6, 1)} cm³`; $('#cV0').textContent = `${fmt(V0 * 1e6, 1)} cm³`;
  $('#cTxt').textContent = p === 0 ? 'Aur pur: volum egal cu al lingoului. Sub apă, balanța lui Galilei rămâne în echilibru.'
    : `Coroana are cu ${fmt((V - V0) * 1e6, 1)} cm³ mai mult. Sub apă primește cu ${fmt(dF, 2)} N mai multă forță arhimedică, așa că balanța se înclină spre lingoul de aur. Aurarul e prins!`;
}
$('#cAg').addEventListener('input', crown); crown();

mountQuest($('#quest'), 'legea-arhimede', () => pickQuestions(BANK['legea-arhimede'], 7));
