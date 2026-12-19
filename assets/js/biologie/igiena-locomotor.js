import { $, fmt, cap, swap, setAttrs, mountSteps, lesson, seg } from './kit.js';
const quest = lesson('igiena-locomotor');

/* ---------- Antet: coloana normală și deformările ---------- */
{
  // coloana din profil: puncte pe verticală, cu deplasări pe x (curburi); din spate pentru scolioză
  const N = 24, col = dx => Array.from({ length: N }, (_, i) => { const y = 60 + i * 9; return `<rect x="${200 + dx(i / (N - 1)) - 9}" y="${y}" width="18" height="7" rx="3" fill="#e9e4da"/>`; }).join('');
  const S = Math.sin, P = Math.PI;
  const shapes = [
    ['normală, din profil', '#3ddc84', t => 12 * S(t * 2 * P * 1.5)],
    ['cifoză: curbura toracală prea mare', '#ff6b5e', t => 12 * S(t * 2 * P * 1.5) + (t > .2 && t < .6 ? -30 * S((t - .2) / .4 * P) : 0)],
    ['lordoză: curbura lombară prea mare', '#ffd23f', t => 12 * S(t * 2 * P * 1.5) + (t > .55 && t < .9 ? 28 * S((t - .55) / .35 * P) : 0)],
    ['scolioză: curbură laterală, din spate', '#5ad1ff', t => 26 * S(t * 2 * P)],
  ];
  $('#heroIg').innerHTML = shapes.map(([, , f], i) => `<g id="c${i}" opacity="${i ? 0 : 1}">${col(f)}</g>`).join('') +
    `<text x="80" y="90" font-size="12" fill="#a9b4c9">gât</text><text x="80" y="290" font-size="12" fill="#a9b4c9">bazin</text>` +
    shapes.map(([t, c], i) => cap('o' + i, t, c, i ? 0 : 1, 200, 34)).join('');
  mountSteps($('#heroIg').parentElement, {
    steps: [
      ['Normală', 'Din profil, coloana are patru curburi care alternează. Ele amortizează pașii.'],
      ['Cifoză', 'Curbura din dreptul pieptului se accentuează: spatele se cocoșează. Apare des la cine stă aplecat peste bancă sau telefon.'],
      ['Lordoză', 'Curbura din zona lombară se accentuează: bazinul se înclină în față.'],
      ['Scolioză', 'Privită din spate, coloana ar trebui să fie dreaptă. În scolioză se curbează lateral.'],
    ],
    build(tl) {
      tl.addLabel('s0');
      [1, 2, 3].forEach(i => { const s = 's' + i; tl.addLabel(s).to('#c' + (i - 1), { opacity: 0, duration: .4 }, s).to('#c' + i, { opacity: 1, duration: .4 }, s); swap(tl, '#o' + (i - 1), '#o' + i, s); });
      tl.addLabel('s4', '+=.2');
    },
    final() { setAttrs('#c0,#c1,#c2', { opacity: 0 }); setAttrs('#c3', { opacity: 1 }); setAttrs('#o0', { opacity: 0 }); setAttrs('#o3', { opacity: 1 }); },
  });
}

/* ---------- Laborator: ghiozdanul ---------- */
{
  function draw() {
    const kid = +$('#igKid [aria-pressed=true]').dataset.v, bag = +$('#igBag [aria-pressed=true]').dataset.v;
    const p = bag / kid * 100, ok = p <= 10, edge = p <= 15;
    const c = ok ? '#3ddc84' : edge ? '#ffd23f' : '#ff6b5e', W = 280, x = v => 20 + W * Math.min(v, 25) / 25;
    $('#igLab').innerHTML = `<rect x="20" y="80" width="${W}" height="30" rx="8" fill="#1b2747"/>
      <rect x="20" y="80" width="${x(p) - 20}" height="30" rx="8" fill="${c}"/>
      <line x1="${x(10)}" y1="66" x2="${x(10)}" y2="124" stroke="#eef1f8" stroke-width="2"/><text x="${x(10)}" y="60" text-anchor="middle" font-size="12" fill="#eef1f8">10%</text>
      <line x1="${x(15)}" y1="66" x2="${x(15)}" y2="124" stroke="#a9b4c9" stroke-width="2" stroke-dasharray="4 3"/><text x="${x(15)}" y="140" text-anchor="middle" font-size="12" fill="#a9b4c9">15%</text>
      <text x="160" y="180" text-anchor="middle" font-size="15" font-weight="800" fill="${c}">${fmt(p, 1)}% din greutatea ta</text>`;
    $('#igRead').textContent = `${bag} kg / ${kid} kg · 100 = ${fmt(p, 1)}%`;
    $('#igTxt').textContent = ok ? 'E în regulă. Poartă-l pe ambii umeri.' : edge ? `La limită. Ideal ar fi sub ${fmt(kid / 10, 1)} kg: lasă acasă ce nu-ți trebuie azi.` : `Prea greu. Pentru tine, cel mult circa ${fmt(kid / 10, 1)} kg.`;
  }
  seg('igKid', draw); seg('igBag', draw); draw();
}

quest();
