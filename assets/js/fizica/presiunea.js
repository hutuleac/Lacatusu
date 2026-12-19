import { $, fmt, seg, val, arrow, cap, swap, setAttrs, mountSteps, lesson } from './kit.js';
import { pressure, hydro, G } from './fluids.js';
const quest = lesson('presiunea');

/* ---------- Hero: de unde vine p = ρ · g · h ---------- */
{
  const h = 0.2, p = hydro(1000, h), Y0 = 100, Y1 = 280;
  $('#heroPr').innerHTML = `<rect id="wat" x="70" y="${Y0}" width="260" height="${Y1 - Y0}" fill="#5ad1ff" opacity=".2"/>
    <path id="ves" d="M66 70 V284 H334 V70" fill="none" stroke="#cfe8ff" stroke-width="4"/>
    <line x1="50" y1="${Y0}" x2="50" y2="${Y1}" stroke="#ffd23f" stroke-width="2"/><text x="44" y="${(Y0 + Y1) / 2 + 5}" text-anchor="end" font-size="15" font-weight="800" fill="#ffd23f">h</text>
    <rect id="col" x="175" y="${Y0}" width="50" height="${Y1 - Y0}" fill="#5ad1ff" opacity="0" stroke="#5ad1ff" stroke-width="2" stroke-dasharray="6 4"/>
    <text id="lS" x="200" y="${Y1 + 18}" text-anchor="middle" font-size="15" font-weight="800" fill="#5ad1ff" opacity="0">S</text>
    <g id="aG" opacity="0">${arrow(200, Y0 + 40, 200, Y1 - 6, '#ff6b5e', 6)}<text x="214" y="${Y0 + 70}" font-size="15" font-weight="800" fill="#ff6b5e">G = ρ · S · h · g</text></g>` +
    cap('o0', 'apă până la 20 cm', '#eef1f8', 1) + cap('o1', 'coloana de deasupra ariei S', '#5ad1ff') + cap('o2', 'coloana are greutatea G', '#ff6b5e') +
    cap('o3', `p = G / S = ρgh = ${fmt(p)} Pa`, '#ffd23f') + cap('o4', `vas îngust: tot ${fmt(p)} Pa`, '#4ade9b');
  mountSteps($('#heroPr').parentElement, {
    steps: [
      ['Vasul', 'Un vas cu apă până la h = 20 cm. Ce presiune e pe fund?'],
      ['Coloana', 'Te uiți la coloana de apă de deasupra unei arii S de pe fund. Volumul ei: V = S · h.'],
      ['Greutatea', 'Masa coloanei e m = ρ · S · h, iar greutatea G = ρ · S · h · g. Ea apasă pe aria S.'],
      ['p = ρgh', `p = G / S = ρ · g · h. Aria S se simplifică! Aici: 1 000 · 10 · 0,2 = ${fmt(p)} Pa.`],
      ['Paradoxul', 'Faci vasul îngust. Coloana de deasupra lui S e aceeași, deci presiunea pe fund e aceeași. Forma vasului nu contează.'],
    ],
    build(tl) {
      tl.addLabel('s0').to({}, { duration: .8 });
      tl.addLabel('s1').to(['#col', '#lS'], { opacity: 1, duration: .5 }, 's1').to('#col', { attr: { 'fill-opacity': .5 }, duration: .4 }, 's1'); swap(tl, '#o0', '#o1', 's1');
      tl.addLabel('s2', '+=.5').to('#aG', { opacity: 1, duration: .5 }, 's2'); swap(tl, '#o1', '#o2', 's2');
      tl.addLabel('s3', '+=.5').to('#aG', { opacity: .25, duration: .4 }, 's3'); swap(tl, '#o2', '#o3', 's3');
      tl.addLabel('s4', '+=.5').to('#wat', { attr: { x: 160, width: 80 }, duration: 1.2, ease: 'power2.inOut' }, 's4')
        .to('#ves', { attr: { d: 'M156 70 V284 H244 V70' }, duration: 1.2, ease: 'power2.inOut' }, 's4').to('#aG', { opacity: 0, duration: .3 }, 's4'); swap(tl, '#o3', '#o4', 's4');
      tl.addLabel('s5', '+=.6');
    },
    final() {
      setAttrs('#col,#lS,#o4', { opacity: 1 }); setAttrs('#aG', { opacity: 0 }); setAttrs('#o0', { opacity: 0 });
      setAttrs('#wat', { x: 160, width: 80 }); setAttrs('#ves', { d: 'M156 70 V284 H244 V70' });
    },
  });
}

/* ---------- Zăpada ---------- */
{
  const NAME = { 0.03: 'bocanci', 0.12: 'rachete de zăpadă', 0.3: 'schiuri' };
  let m = 72;
  function draw() {
    const S = val('sFoot'), F = m * G, p = pressure(F, S), sink = Math.min(70, p / 400), w = { 0.03: 46, 0.12: 110, 0.3: 230 }[S];
    const top = 150 + sink;
    $('#snow').innerHTML = `<rect x="0" y="150" width="320" height="90" fill="#eef4ff" opacity=".9"/>
      <rect x="${160 - w / 2}" y="150" width="${w}" height="${sink}" fill="#a9b4c9" opacity=".5"/>
      <rect x="${160 - w / 2}" y="${top - 6}" width="${w}" height="6" rx="3" fill="${S === 0.3 ? '#ff6b5e' : S === 0.12 ? '#ff9f43' : '#5c4033'}"/>
      <g transform="translate(160 ${top - 6})"><line x1="-8" y1="0" x2="-4" y2="-46" stroke="#ffd23f" stroke-width="7" stroke-linecap="round"/><line x1="8" y1="0" x2="4" y2="-46" stroke="#ffd23f" stroke-width="7" stroke-linecap="round"/>
        <rect x="-15" y="-96" width="30" height="54" rx="12" fill="#5ad1ff"/><circle cx="0" cy="-112" r="14" fill="#ffd23f"/></g>`;
    $('#sM').textContent = `${m} kg`;
    $('#sRead').textContent = `p = ${fmt(F)} N / ${fmt(S, 2)} m² = ${fmt(p, 0)} Pa`;
    $('#sTxt').textContent = `Cu ${NAME[S]}, greutatea se împarte pe ${fmt(S, 2)} m². ` + (S === 0.03 ? 'Arie mică: presiune mare, te afunzi.' : `Arie de ${fmt(S / 0.03)} ori mai mare decât la bocanci: presiune de ${fmt(S / 0.03)} ori mai mică.`);
  }
  seg('sFoot', draw);
  $('#sMinus').onclick = () => { m = Math.max(20, m - 10); draw(); };
  $('#sPlus').onclick = () => { m = Math.min(120, m + 10); draw(); };
  draw();
}

/* ---------- Capsula manometrică ---------- */
{
  let d = 0.1, rot = 0;
  const NAME = { 1000: 'apă', 1200: 'apă sărată', 800: 'alcool' }, COL = { 1000: '#5ad1ff', 1200: '#4ade9b', 800: '#c9b6ff' };
  function draw() {
    const rho = val('cLiq'), p = hydro(rho, d), du = p / (1000 * G) * 300, cy = 50 + d * 500;
    $('#caps').innerHTML = `<rect x="34" y="50" width="152" height="214" fill="${COL[rho]}" opacity=".2"/><path d="M30 30 V268 H190 V30" fill="none" stroke="#cfe8ff" stroke-width="4"/>
      ${[1, 2, 3, 4].map(i => `<text x="42" y="${50 + i * 50 + 4}" font-size="12" fill="#eef1f8">${i * 10} cm</text><line x1="30" y1="${50 + i * 50}" x2="38" y2="${50 + i * 50}" stroke="#a9b4c9"/>`).join('')}
      <path d="M110 ${cy} V20 H270 V150" fill="none" stroke="#a9b4c9" stroke-width="4" stroke-linejoin="round"/>
      <g transform="rotate(${rot} 110 ${cy})"><rect x="94" y="${cy - 12}" width="32" height="24" rx="5" fill="#a9b4c9"/><line x1="94" y1="${cy + 12}" x2="126" y2="${cy + 12}" stroke="#ff6b5e" stroke-width="4"/></g>
      <path d="M262 100 V240 a18 18 0 0 0 36 0 V100" fill="none" stroke="#cfe8ff" stroke-width="3"/>
      <rect x="264" y="${170 + du / 2}" width="10" height="${76 - du / 2}" fill="#ff9f43"/><rect x="286" y="${170 - du / 2}" width="10" height="${76 + du / 2}" fill="#ff9f43"/>
      <path d="M264 246 a16 16 0 0 0 32 0" fill="none" stroke="#ff9f43" stroke-width="10"/>
      <line x1="300" y1="${170 - du / 2}" x2="318" y2="${170 - du / 2}" stroke="#ffd23f" stroke-width="2"/><line x1="300" y1="${170 + du / 2}" x2="318" y2="${170 + du / 2}" stroke="#ffd23f" stroke-width="2"/>`;
    $('#cRead').textContent = `h = ${fmt(d * 100)} cm  ·  p = ${fmt(p)} Pa`;
    $('#cTxt').textContent = `În ${NAME[rho]}, la ${fmt(d * 100)} cm: p = ${fmt(rho)} · 10 · ${fmt(d, 2)} = ${fmt(p)} Pa. Denivelarea din tub: ${fmt(du / 3, 1)} cm.` + (rot ? ' Ai rotit capsula: denivelarea e aceeași.' : '');
  }
  seg('cLiq', draw);
  $('#cUp').onclick = () => { d = Math.max(0.05, +(d - 0.05).toFixed(2)); draw(); };
  $('#cDown').onclick = () => { d = Math.min(0.4, +(d + 0.05).toFixed(2)); draw(); };
  $('#cRot').onclick = () => { rot = (rot + 90) % 360; draw(); };
  draw();
}

$('#vidP').textContent = `${fmt(hydro(1000, 100))} Pa (1 MPa)`;
quest();
