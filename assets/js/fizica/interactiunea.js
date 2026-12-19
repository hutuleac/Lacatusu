import { $, seg, val, arrow, cap, swap, setAttrs, mountSteps, lesson } from './kit.js';
const quest = lesson('interactiunea');

const skater = (x, c, r = 18) => `<circle cx="${x}" cy="150" r="${r * .7}" fill="${c}"/><rect x="${x - r * .6}" y="${162}" width="${r * 1.2}" height="${r * 2.4}" rx="${r * .4}" fill="${c}"/><line x1="${x - r}" y1="${170 + r * 2.4}" x2="${x + r}" y2="${170 + r * 2.4}" stroke="#eef1f8" stroke-width="3"/>`;

/* ---------- Hero: patinatorii ---------- */
{
  // mai ușorul (stânga, 40 kg) pornește de 2 ori mai repede decât cel de 80 kg
  const st = { f: 0, t: 0 };
  const draw = () => {
    const a = 170 - st.t * 120, b = 230 + st.t * 60;
    $('#inScene').innerHTML = `<line x1="0" y1="${222}" x2="400" y2="222" stroke="#5ad1ff" stroke-opacity=".3" stroke-width="2"/>${skater(a, '#ff6b5e', 15)}${skater(b, '#5ad1ff', 21)}
      <g opacity="${st.f}">${arrow(a + 2, 175, a - 60, 175, '#ffd23f', 5)}${arrow(b - 2, 175, b + 60, 175, '#ffd23f', 5)}
      <text x="${a - 30}" y="${168 - 8}" text-anchor="middle" font-size="14" font-weight="800" fill="#ffd23f">100 N</text><text x="${b + 30}" y="${160}" text-anchor="middle" font-size="14" font-weight="800" fill="#ffd23f">100 N</text></g>
      <text x="${a}" y="268" text-anchor="middle" font-size="13" fill="#a9b4c9">40 kg</text><text x="${b}" y="268" text-anchor="middle" font-size="13" fill="#a9b4c9">80 kg</text>`;
  };
  $('#heroIn').innerHTML = '<g id="inScene"></g>' + cap('o0', 'doi patinatori, palmă în palmă', '#eef1f8', 1) + cap('o1', 'se împing: 100 N pe fiecare', '#ffd23f') +
    cap('o2', 'pornesc amândoi, în sensuri opuse', '#5ad1ff') + cap('o3', 'cel ușor pleacă mai repede', '#4ade9b');
  draw();
  mountSteps($('#heroIn').parentElement, {
    steps: [
      ['Pe gheață', 'Un copil de 40 kg și un adult de 80 kg stau pe gheață, palmă în palmă.'],
      ['Se împing', 'Copilul împinge adultul cu 100 N. În același timp, adultul împinge copilul cu 100 N, în sens opus.'],
      ['Pornesc', 'Forțele stau pe corpuri diferite, așa că nu se anulează: amândoi pornesc.'],
      ['Efecte diferite', 'Forțele sunt egale, dar copilul are masa de două ori mai mică: pleacă de două ori mai repede.'],
    ],
    build(tl) {
      tl.addLabel('s0').to({}, { duration: .6 });
      tl.addLabel('s1').to(st, { f: 1, duration: .5, onUpdate: draw }, 's1'); swap(tl, '#o0', '#o1', 's1');
      tl.addLabel('s2', '+=.5').to(st, { t: .5, duration: 1, ease: 'none', onUpdate: draw }, 's2'); swap(tl, '#o1', '#o2', 's2');
      tl.addLabel('s3', '+=.1').to(st, { t: 1, f: 0, duration: 1, ease: 'none', onUpdate: draw }, 's3'); swap(tl, '#o2', '#o3', 's3');
      tl.addLabel('s4', '+=.4');
    },
    final() { Object.assign(st, { f: 0, t: 1 }); draw(); setAttrs('#o0', { opacity: 0 }); setAttrs('#o3', { opacity: 1 }); },
  });
}

/* ---------- Laborator: perechi de forțe ---------- */
{
  const S = [
    [`<path d="M160 40 l22 40 v90 h-44 v-90z" fill="#a9b4c9"/><path d="M144 172 q16 50 32 0" fill="#ffd23f" opacity=".7"/>`,
      arrow(160, 200, 160, 250, '#ff6b5e', 5), arrow(160, 120, 160, 50, '#5ad1ff', 5),
      'Racheta împinge gazele în jos (roșu, pe gaze). Gazele împing racheta în sus (albastru, pe rachetă). Așa zboară și în vid.'],
    [`<rect x="0" y="150" width="320" height="110" fill="#5ad1ff" opacity=".18"/><ellipse cx="170" cy="140" rx="70" ry="14" fill="#ff6b5e"/><circle cx="250" cy="136" r="12" fill="#ff6b5e"/>`,
      arrow(120, 160, 50, 160, '#ff6b5e', 5), arrow(200, 120, 290, 120, '#5ad1ff', 5),
      'Înotătorul împinge apa spre spate (roșu, pe apă). Apa îl împinge pe el înainte (albastru, pe înotător).'],
    [`<circle cx="160" cy="70" r="20" fill="#ff6b5e"/><path d="M0 230 q160 -40 320 0 v40 h-320z" fill="#4ade9b" opacity=".5"/>`,
      arrow(160, 92, 160, 150, '#ff6b5e', 5), arrow(160, 222, 160, 190, '#5ad1ff', 5),
      'Pământul trage mărul în jos (roșu, pe măr). Mărul trage Pământul în sus cu aceeași forță (albastru, pe Pământ). Pământul are masa uriașă, deci nu se clintește vizibil.'],
    [`<rect x="40" y="170" width="240" height="14" fill="#a9b4c9"/><rect x="40" y="184" width="12" height="70" fill="#a9b4c9"/><rect x="268" y="184" width="12" height="70" fill="#a9b4c9"/><rect x="120" y="144" width="80" height="26" rx="3" fill="#ffd23f"/>`,
      arrow(150, 160, 150, 215, '#ff6b5e', 5), arrow(170, 165, 170, 110, '#5ad1ff', 5),
      'Cartea apasă masa în jos (roșu, pe masă). Masa împinge cartea în sus (albastru, pe carte). Atenție: greutatea cărții și reacțiunea mesei NU sunt o pereche; perechea greutății e forța cu care cartea trage Pământul.'],
  ];
  const draw = () => { const [bg, a, r, t] = S[val('inS')]; $('#inLab').innerHTML = bg + a + r; $('#inTxt').textContent = t; };
  seg('inS', draw); draw();
}
quest();
