import { $, fmt, cap, swap, setAttrs, mountSteps, lesson } from './kit.js';
import { dropDistance, reactionTime } from './reaction.js';
const quest = lesson('integrarea');

/* ---------- Antet: arcul reflex ---------- */
{
  const P = [
    ['rec', 'receptorul din piele simte căldura', '#ff6b5e'],
    ['aff', 'calea aferentă duce impulsul', '#ffd23f'],
    ['cen', 'centrul: măduva spinării', '#5ad1ff'],
    ['eff', 'calea eferentă duce comanda', '#3ddc84'],
    ['mus', 'efectorul: mușchiul retrage mâna', '#3ddc84'],
  ];
  $('#heroIn').innerHTML = `
    <rect x="300" y="60" width="50" height="200" rx="24" fill="#1b2747" stroke="#5ad1ff" stroke-width="2"/><text x="325" y="280" text-anchor="middle" font-size="12" fill="#a9b4c9">măduva</text>
    <path d="M40 210 h70 v20 h-70z" fill="#a9b4c9"/><text x="75" y="250" text-anchor="middle" font-size="12" fill="#a9b4c9">oala</text>
    <g id="hand"><path d="M70 200 C70 180 90 170 120 170 L220 160 L224 186 L130 200z" fill="#e9c9a8"/><path d="M150 176 C180 150 200 150 230 160" stroke="#ff8f84" stroke-width="12" fill="none" stroke-linecap="round"/></g>
    <circle id="rec" cx="84" cy="196" r="7" fill="#ff6b5e" opacity="0"/>
    <path id="aff" d="M84 196 C120 230 240 240 318 170" stroke="#ffd23f" stroke-width="4" fill="none" stroke-dasharray="300" stroke-dashoffset="300"/>
    <circle id="cen" cx="325" cy="160" r="10" fill="#5ad1ff" opacity="0"/>
    <path id="eff" d="M325 150 C300 100 240 110 200 156" stroke="#3ddc84" stroke-width="4" fill="none" stroke-dasharray="200" stroke-dashoffset="200"/>
    <text id="mus" x="190" y="140" text-anchor="middle" font-size="12" font-weight="700" fill="#3ddc84" opacity="0">mușchi</text>` +
    P.map(([, t, c], i) => cap('o' + i, t, c, i ? 0 : 1, 200, 34)).join('');
  mountSteps($('#heroIn').parentElement, {
    steps: [
      ['Receptorul', 'Degetul atinge oala. Receptorii de durere și căldură din piele trimit un impuls.'],
      ['Aferent', 'Impulsul merge pe un neuron senzitiv, spre măduva spinării.'],
      ['Centrul', 'În măduvă, impulsul trece direct la un neuron motor. Creierul nu e întrebat.'],
      ['Eferent', 'Comanda pleacă pe neuronul motor spre mușchii brațului.'],
      ['Efectorul', 'Mușchiul se contractă și mâna se retrage. Abia după, ajunge la creier senzația de durere.'],
    ],
    build(tl) {
      tl.addLabel('s0').to('#rec', { opacity: 1, duration: .4 }, 's0');
      tl.addLabel('s1').to('#aff', { strokeDashoffset: 0, duration: .8 }, 's1'); swap(tl, '#o0', '#o1', 's1');
      tl.addLabel('s2').to('#cen', { opacity: 1, duration: .4 }, 's2'); swap(tl, '#o1', '#o2', 's2');
      tl.addLabel('s3').to('#eff', { strokeDashoffset: 0, duration: .8 }, 's3'); swap(tl, '#o2', '#o3', 's3');
      tl.addLabel('s4').to('#mus', { opacity: 1, duration: .3 }, 's4').to(['#hand', '#rec'], { x: 40, y: -50, duration: .5 }, 's4'); swap(tl, '#o3', '#o4', 's4');
      tl.addLabel('s5', '+=.2');
    },
    final() { setAttrs('#rec,#cen,#mus', { opacity: 1 }); setAttrs('#aff,#eff', { 'stroke-dashoffset': 0 }); ['#hand', '#rec'].forEach(s => $(s).setAttribute('transform', 'translate(40 -50)')); setAttrs('#o0', { opacity: 0 }); setAttrs('#o4', { opacity: 1 }); },
  });
}

/* ---------- Laborator: testul riglei, cu timp măsurat ---------- */
{
  const PX = 9, TOP = 20, LEN = .3;                     // 9 px pe cm; rigla de 30 cm
  const ruler = y => `<g transform="translate(0 ${y})"><rect x="80" y="${TOP}" width="40" height="${LEN * 100 * PX}" fill="#ffd23f"/>
    ${Array.from({ length: 31 }, (_, i) => `<line x1="80" y1="${TOP + i * PX}" x2="${i % 5 ? 88 : 96}" y2="${TOP + i * PX}" stroke="#1b2747" stroke-width="1.5"/>${i % 5 ? '' : `<text x="100" y="${TOP + i * PX + 4}" font-size="10" fill="#1b2747">${i}</text>`}`).join('')}</g>`;
  const fingers = `<path d="M40 ${TOP + 4} h36 M124 ${TOP + 4} h36" stroke="#e9c9a8" stroke-width="12" stroke-linecap="round"/>`;
  let state = 'idle', t0 = 0, timer = 0, raf = 0;
  const draw = d => { $('#inLab').innerHTML = ruler(d * 100 * PX) + fingers; };
  draw(0);
  function fall() {
    const t = (performance.now() - t0) / 1000, d = dropDistance(t);
    if (d >= LEN) { state = 'idle'; draw(LEN); $('#inRead').textContent = ''; $('#inTxt').textContent = 'Rigla a căzut de tot! Mai încearcă.'; return; }
    draw(d); raf = requestAnimationFrame(fall);
  }
  $('#inGo').onclick = () => {
    cancelAnimationFrame(raf); clearTimeout(timer); draw(0); state = 'wait';
    $('#inRead').textContent = ''; $('#inTxt').textContent = 'Fii atent…';
    timer = setTimeout(() => { state = 'fall'; t0 = performance.now(); fall(); }, 1200 + Math.random() * 2500);
  };
  $('#inCatch').onclick = () => {
    if (state === 'wait') { clearTimeout(timer); state = 'idle'; $('#inTxt').textContent = 'Prea devreme! Rigla încă nu căzuse. Apasă din nou „Pregătit”.'; return; }
    if (state !== 'fall') { $('#inTxt').textContent = 'Întâi apasă „Pregătit”.'; return; }
    cancelAnimationFrame(raf); state = 'idle';
    const t = (performance.now() - t0) / 1000, d = dropDistance(t);
    draw(d);
    $('#inRead').textContent = `d = ${fmt(d * 100, 1)} cm → t = √(2d / g) = ${fmt(reactionTime(d), 3)} s`;
    $('#inTxt').textContent = t < .15 ? 'Foarte rapid! Sau ai ghicit momentul?' : t < .3 ? 'Un timp obișnuit pentru o reacție la ceva văzut.' : 'Destul de lent. Mai încearcă: odihna și atenția contează.';
  };
}

quest();
