import { $, fmt, seg, val, cap, swap, setAttrs, mountSteps, lesson } from './kit.js';
import { centroid, tipAngle, centerOfMass } from './mech.js';
const quest = lesson('centrul-greutate');
const deg = r => r * 180 / Math.PI;

/* ---------- Hero: firul cu plumb, din două găuri ---------- */
{
  const P = [[0, 20], [70, 0], [150, 30], [170, 100], [110, 150], [60, 120], [10, 90]];
  const C = centroid(P), A = [20, 32], B = [150, 42];
  // unghiul care aduce C exact sub gaura H (atunci firul trece prin C)
  const hang = H => 90 - deg(Math.atan2(C[1] - H[1], C[0] - H[0]));
  const line = (H, id, c) => { const d = [C[0] - H[0], C[1] - H[1]], L = Math.hypot(...d), u = d.map(v => v / L);
    return `<line id="${id}" x1="${H[0] - u[0] * 10}" y1="${H[1] - u[1] * 10}" x2="${H[0] + u[0] * 200}" y2="${H[1] + u[1] * 200}" stroke="${c}" stroke-width="3" stroke-dasharray="6 5" opacity="0"/>`; };
  const st = { tx: 200, ty: 185, r: 0, px: C[0], py: C[1], plumb: 0 };
  $('#heroCg').innerHTML = `<defs><clipPath id="cgClip"><polygon points="${P.join(' ')}"/></clipPath></defs>
    <line id="pin" x1="200" y1="0" x2="200" y2="62" stroke="#a9b4c9" stroke-width="3" opacity="0"/>
    <g id="card"><polygon points="${P.join(' ')}" fill="#c08a52" stroke="#e8c07d" stroke-width="2"/>
      <g clip-path="url(#cgClip)">${line(A, 'lA', '#5ad1ff')}${line(B, 'lB', '#ff6b5e')}</g>
      <circle cx="${A[0]}" cy="${A[1]}" r="5" fill="#0b1020"/><circle cx="${B[0]}" cy="${B[1]}" r="5" fill="#0b1020"/>
      <circle id="cDot" cx="${C[0]}" cy="${C[1]}" r="8" fill="#ffd23f" opacity="0"/></g>
    <line id="plumb" x1="200" y1="62" x2="200" y2="300" stroke="#eef1f8" stroke-width="2" opacity="0"/>
    <polygon id="pencil" points="200,${185 + 6} 190,300 210,300" fill="#ffd23f" opacity="0"/>` +
    cap('o0', 'o formă oarecare', '#eef1f8', 1) + cap('o1', 'atârnată din gaura A', '#5ad1ff') + cap('o2', 'atârnată din gaura B', '#ff6b5e') +
    cap('o3', 'liniile se întâlnesc în C', '#ffd23f') + cap('o4', 'sprijinită în C: echilibru', '#4ade9b');
  const draw = () => $('#card').setAttribute('transform', `translate(${st.tx} ${st.ty}) rotate(${st.r}) translate(${-st.px} ${-st.py})`);
  draw();
  const to = (tl, H, at) => tl.to(st, { tx: 200, ty: 62, r: hang(H), px: H[0], py: H[1], duration: 1.4, ease: 'power2.inOut', onUpdate: draw }, at);
  mountSteps($('#heroCg').parentElement, {
    steps: [
      ['Cartonul', 'Un carton tăiat neregulat, cu două găuri, A și B, lângă margini.'],
      ['Din A', 'Îl atârni de ac prin gaura A. Se rotește până când C ajunge exact sub ac. Tragi linia firului cu plumb.'],
      ['Din B', 'Îl atârni prin gaura B și tragi din nou linia firului.'],
      ['C', 'Cele două linii se întâlnesc într-un singur punct: centrul de greutate C.'],
      ['Pe creion', 'Sprijinit în C, cartonul stă orizontal, în echilibru, pe vârful creionului.'],
    ],
    build(tl) {
      tl.addLabel('s0').to({}, { duration: .8 });
      tl.addLabel('s1').to('#pin', { opacity: 1, duration: .3 }, 's1'); to(tl, A, 's1'); tl.to(['#plumb', '#lA'], { opacity: 1, duration: .4 }, 's1+=1.4'); swap(tl, '#o0', '#o1', 's1');
      tl.addLabel('s2', '+=.4').to('#plumb', { opacity: 0, duration: .2 }, 's2'); to(tl, B, 's2+=.1'); tl.to(['#plumb', '#lB'], { opacity: 1, duration: .4 }, 's2+=1.5'); swap(tl, '#o1', '#o2', 's2');
      tl.addLabel('s3', '+=.4').to(['#plumb', '#pin'], { opacity: 0, duration: .3 }, 's3').to('#cDot', { opacity: 1, duration: .4 }, 's3+=.2'); swap(tl, '#o2', '#o3', 's3');
      tl.addLabel('s4', '+=.4').to(st, { tx: 200, ty: 185, r: 0, px: C[0], py: C[1], duration: 1.2, ease: 'power2.inOut', onUpdate: draw }, 's4')
        .to('#pencil', { opacity: 1, duration: .4 }, 's4+=.9'); swap(tl, '#o3', '#o4', 's4');
      tl.addLabel('s5', '+=.6');
    },
    final() { setAttrs('#lA,#lB,#cDot,#pencil,#o4', { opacity: 1 }); setAttrs('#o0', { opacity: 0 }); },
  });
}

/* ---------- Unde e C: forme ---------- */
{
  const tri = [[10, 70], [90, 70], [30, 10]], [tx, ty] = centroid(tri);
  const dot = (x, y) => `<circle cx="${x}" cy="${y}" r="5" fill="#ffd23f"/>`;
  const S = [
    ['Disc, sferă', 'centrul', `<circle cx="50" cy="40" r="30" fill="#a9b4c9"/>${dot(50, 40)}`],
    ['Dreptunghi', 'intersecția diagonalelor', `<rect x="14" y="16" width="72" height="48" fill="#a9b4c9"/><path d="M14 16L86 64M86 16L14 64" stroke="#0b1020" stroke-width="2"/>${dot(50, 40)}`],
    ['Cilindru', 'mijlocul axei', `<rect x="30" y="8" width="40" height="64" fill="#a9b4c9"/><line x1="50" y1="8" x2="50" y2="72" stroke="#0b1020" stroke-width="2" stroke-dasharray="4 3"/>${dot(50, 40)}`],
    ['Placă triunghiulară', 'intersecția medianelor', `<polygon points="${tri.join(' ')}" fill="#a9b4c9"/>${tri.map((p, i) => { const q = tri[(i + 1) % 3], r = tri[(i + 2) % 3];
      return `<line x1="${p[0]}" y1="${p[1]}" x2="${(q[0] + r[0]) / 2}" y2="${(q[1] + r[1]) / 2}" stroke="#0b1020" stroke-width="1.5"/>`; }).join('')}${dot(tx, ty)}`],
    ['Inel', 'centrul, în afara metalului', `<circle cx="50" cy="40" r="28" fill="none" stroke="#a9b4c9" stroke-width="8"/>${dot(50, 40)}`],
  ];
  $('#shapes').innerHTML = S.map(([t, d, s]) => `<div class="case"><svg viewBox="0 0 100 80" aria-hidden="true">${s}</svg><b>${t}</b><span>${d}</span></div>`).join('');
}

/* ---------- Laborator: panta ---------- */
{
  const BODIES = [[120, 50, 'cutia lată'], [70, 70, 'cubul'], [44, 140, 'dulapul înalt']];
  const O = [30, 268], SPOT = 140;
  function draw() {
    const [w, h, n] = BODIES[val('tBody')], a = +$('#tAng').value, crit = tipAngle(w, h), fall = a > crit + 1e-9;
    const rad = a * Math.PI / 180, rot = ([x, y]) => [O[0] + x * Math.cos(rad) + y * Math.sin(rad), O[1] - x * Math.sin(rad) + y * Math.cos(rad)];
    const C = rot([SPOT, -h / 2]), foot = O[1] - (C[0] - O[0]) * Math.tan(rad);
    const body = `<g transform="rotate(${fall ? -55 : 0} ${SPOT - w / 2} 0)"><rect x="${SPOT - w / 2}" y="${-h}" width="${w}" height="${h}" rx="3" fill="#a9b4c9"/>
      <circle cx="${SPOT}" cy="${-h / 2}" r="6" fill="#ffd23f"/></g>`;
    $('#tilt').innerHTML = `<line x1="0" y1="${O[1] + 2}" x2="340" y2="${O[1] + 2}" stroke="#a9b4c9" stroke-opacity=".3" stroke-width="2"/>
      <g transform="translate(${O[0]} ${O[1]}) rotate(${-a})"><rect x="0" y="0" width="250" height="10" rx="3" fill="#c08a52"/>
        <rect x="${SPOT - w / 2}" y="-2" width="${w}" height="6" fill="#4ade9b"/>${body}</g>` +
      (fall ? '' : `<line x1="${C[0]}" y1="${C[1]}" x2="${C[0]}" y2="${foot}" stroke="#ffd23f" stroke-width="2.5" stroke-dasharray="5 4"/>`);
    $('#tAngV').textContent = `${a}°`;
    $('#tRead').textContent = `unghiul de răsturnare: ${fmt(crit, 1)}°`;
    $('#tTxt').textContent = fall ? `S-a răsturnat! Verticala prin C a ieșit din baza de sprijin (verde) la peste ${fmt(crit, 1)}°.`
      : `Stă. Verticala prin C cade în baza de sprijin. ${n[0].toUpperCase() + n.slice(1)} se răstoarnă la ${fmt(crit, 1)}°: tg α = lățime / înălțime.`;
  }
  seg('tBody', draw); $('#tAng').addEventListener('input', draw); draw();
}

$('#sysX').textContent = `${fmt(centerOfMass([[1, 6], [2, 15]]))} cm`;
quest();
