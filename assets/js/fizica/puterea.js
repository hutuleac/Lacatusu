import { $, fmt, seg, val, cap, swap, setAttrs, mountSteps, lesson } from './kit.js';
import { work, power, G } from './mech.js';
const quest = lesson('puterea');
const CP = 735.5;

const stairs = (x0, y0, n, w, h, c = '#a9b4c9') => `<path d="M${x0} ${y0} ${Array.from({ length: n }, (_, i) => `h${w} v${-h}`).join(' ')} h${w}" fill="none" stroke="${c}" stroke-width="3"/>`;
const kid = (x, y, c) => `<circle cx="${x}" cy="${y - 30}" r="7" fill="${c}"/><rect x="${x - 5}" y="${y - 22}" width="10" height="22" rx="4" fill="${c}"/>`;

/* ---------- Hero ---------- */
{
  const st = { t: 0, bars: 0 }, L = work(400, 6);
  const pos = (k, x0) => { const k2 = Math.min(1, k); return [x0 + 10 + k2 * 6 * 20, 230 - k2 * 6 * 20]; };
  const draw = () => {
    const a = pos(st.t / 15, 20), b = pos(st.t / 5, 210);
    const bar = (x, p, c, lbl) => `<rect x="${x}" y="${300 - p / 1000 * 80 * st.bars}" width="30" height="${p / 1000 * 80 * st.bars}" fill="${c}"/><text x="${x + 15}" y="${296 - p / 1000 * 80 * st.bars}" text-anchor="middle" font-size="12" font-weight="800" fill="${c}" opacity="${st.bars}">${lbl}</text>`;
    $('#puScene').innerHTML = stairs(20, 230, 6, 20, 20) + stairs(210, 230, 6, 20, 20) + kid(...a, '#5ad1ff') + kid(...b, '#ff6b5e') +
      `<text x="85" y="255" text-anchor="middle" font-size="13" fill="#5ad1ff">${fmt(Math.min(st.t, 15), 0)} s / 15 s</text><text x="275" y="255" text-anchor="middle" font-size="13" fill="#ff6b5e">${fmt(Math.min(st.t, 5), 0)} s / 5 s</text>` +
      bar(150, power(L, 15), '#5ad1ff', `${fmt(power(L, 15))} W`) + bar(340, power(L, 5), '#ff6b5e', `${fmt(power(L, 5))} W`);
  };
  $('#heroPu').innerHTML = '<g id="puScene"></g>' + cap('o0', 'doi copii de 40 kg, 6 m de urcat', '#eef1f8', 1, 200, 24) + cap('o1', 'unul merge, altul fuge', '#a9b4c9', 0, 200, 24) +
    cap('o2', `același L = 400 · 6 = ${fmt(L)} J`, '#ffd23f', 0, 200, 24) + cap('o3', 'puterea: 160 W față de 480 W', '#4ade9b', 0, 200, 24);
  draw();
  mountSteps($('#heroPu').parentElement, {
    steps: [
      ['Startul', 'Doi copii de câte 40 kg urcă două etaje, 6 m.'],
      ['Urcă', 'Cel albastru urcă liniștit în 15 s, cel roșu fuge și ajunge în 5 s.'],
      ['Lucrul', `Amândoi au ridicat 400 N la 6 m: L = ${fmt(L)} J fiecare.`],
      ['Puterea', `Albastrul: ${fmt(L)} / 15 = ${fmt(power(L, 15))} W. Roșul: ${fmt(L)} / 5 = ${fmt(power(L, 5))} W, de trei ori mai mult.`],
    ],
    build(tl) {
      tl.addLabel('s0').to({}, { duration: .6 });
      tl.addLabel('s1').to(st, { t: 15, duration: 3, ease: 'none', onUpdate: draw }, 's1'); swap(tl, '#o0', '#o1', 's1');
      tl.addLabel('s2', '+=.3'); swap(tl, '#o1', '#o2', 's2');
      tl.addLabel('s3', '+=.6').to(st, { bars: 1, duration: .8, onUpdate: draw }, 's3'); swap(tl, '#o2', '#o3', 's3');
      tl.addLabel('s4', '+=.4');
    },
    final() { Object.assign(st, { t: 15, bars: 1 }); draw(); setAttrs('#o0', { opacity: 0 }); setAttrs('#o3', { opacity: 1 }); },
  });
}

/* ---------- Laborator ---------- */
{
  let t = 10;
  function draw() {
    const m = val('puM'), h = val('puE') * 3, L = work(m * G, h), P = power(L, t), max = 2400, w = 200;
    const tick = (p, lbl) => `<line x1="${60 + p / max * w}" y1="160" x2="${60 + p / max * w}" y2="210" stroke="#a9b4c9" stroke-dasharray="3 3"/><text x="${60 + p / max * w}" y="226" text-anchor="middle" font-size="11" fill="#a9b4c9">${lbl}</text>`;
    $('#puLab').innerHTML = stairs(20, 140, 5, 24, 22) + kid(20 + 6 * 24 - 6, 30, '#ff6b5e') +
      `<text x="250" y="60" font-size="14" font-weight="800" fill="#eef1f8">${h} m</text>
      <rect x="60" y="170" width="${Math.min(w, P / max * w)}" height="30" rx="4" fill="#ffd23f"/><rect x="60" y="170" width="${w}" height="30" rx="4" fill="none" stroke="#a9b4c9"/>` +
      tick(100, 'bec 100 W') + tick(CP, '1 CP') + tick(2000, 'uscător');
    $('#puT').textContent = `${t} s`;
    $('#puRead').textContent = `P = ${fmt(L)} J / ${t} s = ${fmt(P, 0)} W`;
    $('#puTxt').textContent = P > CP ? `Mai mult de un cal-putere (${fmt(P / CP, 1)} CP)! Un om poate ține așa ceva doar câteva secunde.`
      : `Ai ridicat ${fmt(m * G)} N la ${h} m. Puterea ta ar aprinde ${fmt(Math.floor(P / 100))} ${Math.floor(P / 100) === 1 ? 'bec' : 'becuri'} de 100 W.`;
  }
  const set = v => { t = Math.max(2, Math.min(40, v)); draw(); };
  $('#puTm').onclick = () => set(t - 2); $('#puTp').onclick = () => set(t + 2);
  seg('puM', draw); seg('puE', draw); draw();
}

$('#pCP').textContent = fmt(30000 / CP, 0);
quest();
