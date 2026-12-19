import { $, cap, swap, setAttrs, mountSteps, lesson, seg, val } from './kit.js';
import { mountSort } from '../sort.js';
const quest = lesson('comunism-nazism');
const R = '#ff6b5e';

/* ---------- Antet: drumul lui Hitler la putere ---------- */
{
  const X = [60, 153, 246, 340];
  const pt = (i, an, t) => `<circle cx="${X[i]}" cy="160" r="26" fill="${R}"/><text x="${X[i]}" y="166" text-anchor="middle" font-size="14" font-weight="800" fill="#0b1020">${an}</text><text x="${X[i]}" y="212" text-anchor="middle" font-size="12" fill="#a9b4c9">${t}</text>`;
  const S = [
    ['n0', '1929: criza', '#a9b4c9', pt(0, '1929', 'criza')],
    ['n1', 'iulie 1932: primul partid', R, pt(1, '1932', 'alegeri')],
    ['n2', 'ianuarie 1933: cancelar', R, pt(2, '1933', 'cancelar')],
    ['n3', '1934: dictator', R, pt(3, '1934', 'Führer')],
  ];
  $('#heroCn').innerHTML = '<line x1="40" y1="160" x2="370" y2="160" stroke="#2a3557" stroke-width="6"/>' + S.map(([id, , , g]) => `<g id="${id}" opacity="0">${g}</g>`).join('') + S.map(([, t, c], i) => cap('o' + i, t, c, i ? 0 : 1, 200, 70)).join('');
  mountSteps($('#heroCn').parentElement, {
    steps: [
      ['Criza', 'Milioane de șomeri; mulți nu mai au încredere în democrație.'],
      ['Alegerile', 'În iulie 1932, naziștii devin cel mai mare partid din parlament, fără majoritate.'],
      ['Cancelar', 'Pe 30 ianuarie 1933, președintele Hindenburg îl numește pe Hitler cancelar.'],
      ['Dictatura', 'Partidele sunt interzise; după moartea lui Hindenburg (august 1934), Hitler devine Führer.'],
    ],
    build(tl) {
      S.forEach(([id], i) => { const s = 's' + i; tl.addLabel(s).to('#' + id, { opacity: 1, duration: .5 }, s); if (i) swap(tl, '#o' + (i - 1), '#o' + i, s); });
      tl.addLabel('s4', '+=.2');
    },
    final() { setAttrs(S.map(([id]) => '#' + id).join(','), { opacity: 1 }); setAttrs('#o0', { opacity: 0 }); setAttrs('#o3', { opacity: 1 }); },
  });
}

/* ---------- Comparația ---------- */
{
  // [criteriu: [URSS, Germania]]
  const C = [
    ['Stalin, conducător absolut de la sfârșitul anilor 1920 până la moartea lui, în 1953.', 'Hitler, Führer din 1934 până la sfârșitul războiului, în 1945.'],
    ['Comunismul: o societate fără clase sociale, fără proprietate privată, condusă de partid „în numele muncitorilor”.', 'Nazismul: rasism, antisemitism, „spațiu vital” cucerit pentru germani, ura față de democrație.'],
    ['Poliția politică (NKVD), Gulagul, Marea Teroare; dușmani „de clasă”.', 'Gestapo, lagărele de concentrare; persecutarea evreilor, romilor, opozanților.'],
    ['Portretele lui Stalin peste tot, istoria rescrisă, fotografiile retușate.', 'Mitinguri uriașe, filme, radio ieftin pentru toți, cărți arse în public.'],
    ['Totul aparține statului: fabrici, pământ; planuri pe cinci ani.', 'Fabricile rămân private, dar lucrează după ordinele statului, mai ales pentru înarmare.'],
  ];
  const draw = () => { const [u, g] = C[val('cCrit')]; $('#cCmp').innerHTML = `<div class="case"><b>URSS</b><span>${u}</span></div><div class="case"><b>Germania nazistă</b><span>${g}</span></div>`; };
  seg('cCrit', draw); draw();
}

mountSort($('#sortCn'), {
  bins: [['u', 'URSS'], ['g', 'Germania nazistă']],
  items: [['Gulagul', 'u', 'Lagărele de muncă forțată.'], ['colectivizarea', 'u', 'Pământul luat de la țărani.'], ['NKVD', 'u', 'Poliția politică sovietică.'],
    ['Gestapo', 'g', 'Poliția secretă nazistă.'], ['legile de la Nürnberg', 'g', '1935, împotriva evreilor.'], ['Tineretul Hitlerist', 'g', 'Organizația copiilor și tinerilor.']],
});

quest();
