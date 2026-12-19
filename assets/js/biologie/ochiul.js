import { $, $$, cap, swap, setAttrs, mountSteps, lesson, seg } from './kit.js';
import { focus } from './optic.js';
const quest = lesson('ochiul');

/* ---------- Antet: drumul luminii până în lobul occipital ---------- */
{
  // copacul în stânga; razele de la vârf și de la bază se încrucișează în cristalin (x = 176)
  const ray = (id, y0, y1) => `<path id="${id}" d="M60 ${y0} L176 175 L286 ${y1}" fill="none" stroke="#ffd23f" stroke-width="2.5" stroke-dasharray="260" stroke-dashoffset="260"/>`;
  $('#heroOc').innerHTML = `
    <g id="tree"><rect x="56" y="200" width="8" height="40" fill="#a9b4c9"/><path d="M60 120 l-26 50 h52z M60 150 l-30 52 h60z" fill="#3ddc84"/></g>
    <circle cx="230" cy="175" r="62" fill="#1b2747" stroke="#eef1f8" stroke-width="3"/>
    <path id="cornee" d="M172 150 a32 40 0 0 0 0 50" fill="none" stroke="#5ad1ff" stroke-width="4" opacity=".4"/>
    <ellipse id="crist" cx="182" cy="175" rx="8" ry="20" fill="#ffd23f" opacity=".35"/>
    <path id="retina" d="M262 122 a62 62 0 0 1 0 106" fill="none" stroke="#ff6b5e" stroke-width="4" opacity=".4"/>
    ${ray('r1', 122, 205)}${ray('r2', 238, 142)}
    <g id="img" opacity="0"><rect x="278" y="142" width="3" height="18" fill="#a9b4c9"/><path d="M279.5 205 l-7 -22 h14z M279.5 190 l-8 -30 h16z" fill="#3ddc84"/></g>
    <path id="nerv" d="M290 190 C320 200 330 240 360 250" fill="none" stroke="#ffd23f" stroke-width="5" stroke-dasharray="120" stroke-dashoffset="120"/>
    <text id="occ" x="335" y="282" text-anchor="middle" font-size="14" font-weight="700" fill="#ffd23f" opacity="0">lobul occipital</text>` +
    cap('o0', 'lumina pleacă de la copac', '#eef1f8', 1) + cap('o1', 'corneea și pupila o lasă să intre', '#5ad1ff') +
    cap('o2', 'cristalinul strânge razele', '#ffd23f') + cap('o3', 'pe retină: imagine mică, răsturnată', '#ff6b5e') + cap('o4', 'nervul optic o duce la creier', '#ffd23f');
  mountSteps($('#heroOc').parentElement, {
    steps: [
      ['Lumina', 'Lumina reflectată de copac pornește spre ochi.'],
      ['Corneea', 'Corneea, transparentă, refractă lumina. Prin pupilă, ea ajunge la cristalin.'],
      ['Cristalinul', 'Cristalinul e o lentilă convergentă: razele de sus și de jos se încrucișează.'],
      ['Retina', 'Pe retină se formează o imagine reală, mai mică și răsturnată.'],
      ['Creierul', 'Conurile și bastonașele trimit impulsuri prin nervul optic. În lobul occipital, creierul formează imaginea și o „întoarce”.'],
    ],
    build(tl) {
      tl.addLabel('s0').to(['#r1', '#r2'], { strokeDashoffset: 170, duration: 1 }, 's0');
      tl.addLabel('s1').to('#cornee', { opacity: 1, duration: .5 }, 's1'); swap(tl, '#o0', '#o1', 's1');
      tl.addLabel('s2').to('#crist', { opacity: 1, duration: .5 }, 's2').to(['#r1', '#r2'], { strokeDashoffset: 0, duration: 1 }, 's2'); swap(tl, '#o1', '#o2', 's2');
      tl.addLabel('s3').to('#retina', { opacity: 1, duration: .4 }, 's3').to('#img', { opacity: 1, duration: .6 }, 's3'); swap(tl, '#o2', '#o3', 's3');
      tl.addLabel('s4').to('#nerv', { strokeDashoffset: 0, duration: 1 }, 's4').to('#occ', { opacity: 1, duration: .4 }, 's4+=.8'); swap(tl, '#o3', '#o4', 's4');
      tl.addLabel('s5', '+=.2');
    },
    final() {
      setAttrs('#r1,#r2,#nerv', { 'stroke-dashoffset': 0 }); setAttrs('#cornee,#crist,#retina,#img,#occ', { opacity: 1 });
      setAttrs('#o0', { opacity: 0 }); setAttrs('#o4', { opacity: 1 });
    },
  });
}

/* ---------- Globul ocular 3D ---------- */
const PARTS = {
  sclerotica: { name: 'Sclerotica', color: 0xe9e4da, info: 'Tunica externă, albă și rezistentă. Dă forma ochiului și îl apără; pe ea se prind mușchii care mișcă globul ocular.' },
  cornee: { name: 'Corneea', color: 0x9fdcff, opacity: .35, info: 'Partea din față a tunicii externe, transparentă și fără vase de sânge. Refractă lumina cel mai mult.' },
  coroida: { name: 'Coroida', color: 0x8a3b45, info: 'Tunica mijlocie, plină de vase de sânge: hrănește retina. Pigmentul ei închis oprește reflexia luminii în ochi.' },
  coroida2: { name: 'Coroida', color: 0x8a3b45 },
  iris: { name: 'Irisul', color: 0x6b8fd6, info: 'Partea colorată a tunicii mijlocii. Mușchii lui strâng pupila la lumină multă și o lărgesc la întuneric.' },
  ligament: { name: 'Ligamentul suspensor', color: 0xa9b4c9, info: 'Fibrele care țin cristalinul prins de corpul ciliar. Când mușchiul ciliar se contractă, fibrele se relaxează și cristalinul se bombează.' },
  cristalin: { name: 'Cristalinul', color: 0xffd23f, opacity: .85, info: 'Lentilă biconvexă, transparentă și elastică. Își schimbă bombarea ca imaginea să cadă pe retină: acomodarea.' },
  'umoare-apoasa': { name: 'Umoarea apoasă', color: 0x5ad1ff, opacity: .25, info: 'Lichid limpede în camera anterioară, între cornee și cristalin. Hrănește corneea și cristalinul.' },
  'corp-vitros': { name: 'Corpul vitros', color: 0x5ad1ff, opacity: .12, info: 'Gel transparent care umple ochiul în spatele cristalinului și îi păstrează forma.' },
};
{
  const names = [...new Set(Object.values(PARTS).map(p => p.name))];
  const show = p => { $('#eyeTxt').innerHTML = `<b>${p.name}</b>: ${p.info ?? PARTS.coroida.info}`; $$('#eyeParts .chip').forEach(c => c.setAttribute('aria-pressed', c.textContent === p.name)); };
  $('#eyeParts').innerHTML = names.map(n => `<button class="chip">${n}</button>`).join('');
  let organ = null;
  $$('#eyeParts .chip').forEach(c => c.onclick = () => {
    const p = Object.values(PARTS).find(x => x.name === c.textContent);
    if (organ) organ.pick(p.name); else show(p);
  });
  import('./organ3d.js').then(({ mountOrgan }) => {
    organ = mountOrgan($('#eye3d'), { model: 'ochi', parts: PARTS, view: [2.2, .6, 2.4], onPick: show });
    seg('eyeCut', b => organ.cut(b.dataset.v === '1'));
    organ.ready.catch(() => { organ = null; $('#eye3d').innerHTML = '<p class="def" style="margin:20px">Modelul 3D nu s-a putut încărca. Lista de părți merge în continuare.</p>'; });
  }).catch(() => { $('#eye3d').innerHTML = '<p class="def" style="margin:20px">Modelul 3D nu s-a putut încărca. Lista de părți merge în continuare.</p>'; });
}

/* ---------- Laborator: unde cade imaginea ---------- */
{
  const S = 9000; // px pe metru: retina normală, la 1/60 m, e la 150 px de cristalin
  const X0 = 110, Y = 110;
  const text = {
    normal: ['Ochiul normal: imaginea cade pe retină.', 'Ochiul normal se acomodează: cristalinul se bombează și imaginea cade pe retină.'],
    miop: ['Miopul vede neclar departe: globul e prea lung și razele se strâng înaintea retinei.', 'Miopul vede bine aproape.'],
    hipermetrop: ['Hipermetropul vede clar departe, cu un efort de acomodare.', 'Hipermetropul vede neclar aproape: razele s-ar strânge după retină.'],
  };
  function draw() {
    const eye = $('#acEye [aria-pressed=true]').dataset.v, u = +$('#acDist [aria-pressed=true]').dataset.v || Infinity, lens = +$('#acLens [aria-pressed=true]').dataset.v;
    const f = focus(eye, u, lens), xr = X0 + f.d * S, xf = X0 + f.v * S;
    const h = 46, spread = u === Infinity ? 0 : 1;   // razele vin paralele de departe, divergente de aproape
    const rays = [-1, 1].map(s => {
      const y0 = Y + s * h, start = spread ? `M10 ${Y} L${X0} ${y0}` : `M10 ${y0} L${X0} ${y0}`;
      // după focar, raza merge mai departe până la retină sau se oprește la ea
      const xe = Math.min(xr, xf), ye = Y + s * h * (1 - (xe - X0) / (xf - X0));
      const tail = xf < xr ? ` L${xr} ${Y - s * h * (xr - xf) / (xf - X0)}` : '';
      return `<path d="${start} L${xe} ${ye}${tail}" fill="none" stroke="#ffd23f" stroke-width="2.5"/>`;
    }).join('');
    const glass = lens ? `<path d="${lens > 0 ? 'M60 50 q12 60 0 120 q-12 -60 0 -120' : 'M54 50 h12 q-8 60 0 120 h-12 q8 -60 0 -120'}" fill="#5ad1ff" opacity=".5"/>` : '';
    const bulge = 6 + (f.cryst - 60) * 2.5;
    const cx = (X0 - 24 + xr) / 2, rx = (xr - X0 + 24) / 2, ry = 92, a = Math.PI / 3;
    const ex = cx + rx * Math.cos(a), ey = ry * Math.sin(a);
    $('#acLab').innerHTML = `<ellipse cx="${cx}" cy="${Y}" rx="${rx}" ry="${ry}" fill="#1b2747" stroke="#eef1f8" stroke-width="2"/>
      <path d="M${ex} ${Y - ey} A${rx} ${ry} 0 0 1 ${ex} ${Y + ey}" fill="none" stroke="#ff6b5e" stroke-width="5"/>
      <text x="${ex + 8}" y="${Y - ey}" font-size="13" fill="#ff6b5e">retina</text>${glass}
      <ellipse cx="${X0}" cy="${Y}" rx="${bulge}" ry="44" fill="#ffd23f" opacity=".45"/>${rays}
      ${f.sharp ? '' : `<circle cx="${xf}" cy="${Y}" r="5" fill="#ff6b5e"/>`}
      <text x="10" y="210" font-size="13" fill="#a9b4c9">cristalin: ${f.cryst} dioptrii${lens ? `, ochelari ${lens > 0 ? '+' : '−'}${Math.abs(lens)}` : ''}</text>`;
    const base = text[eye][u === Infinity ? 0 : 1];
    $('#acTxt').innerHTML = f.sharp
      ? `<b style="color:var(--ok)">Clar.</b> ${lens && eye !== 'normal' ? 'Lentila a mutat imaginea pe retină.' : base}`
      : `<b style="color:var(--p)">Neclar:</b> razele se strâng ${f.where} retină. ${lens ? 'Lentila nu e cea potrivită.' : base}`;
  }
  ['acEye', 'acDist', 'acLens'].forEach(id => seg(id, draw));
  draw();
}

quest();
