import { $, cap, swap, setAttrs, mountSteps, lesson, seg, val, fmt } from './kit.js';
import { mountHarta } from './harta.js';
import { zile } from './timp.js';
const quest = lesson('al-doilea-razboi');
const R = '#ff6b5e', B = '#5ad1ff', Y = '#ffd23f';

$('#durata').textContent = `${fmt(zile('1939-09-01', '1945-09-02'))} de zile (${fmt(zile('1939-09-01', '1945-05-08'))} în Europa)`;

/* ---------- Antet ---------- */
{
  const X = [60, 153, 246, 340];
  const pt = (i, an, t, c) => `<circle cx="${X[i]}" cy="160" r="26" fill="${c}"/><text x="${X[i]}" y="166" text-anchor="middle" font-size="14" font-weight="800" fill="#0b1020">${an}</text><text x="${X[i]}" y="212" text-anchor="middle" font-size="12" fill="#a9b4c9">${t}</text>`;
  const S = [
    ['w0', '1939: Polonia', R, pt(0, '1939', 'Polonia', R)],
    ['w1', '1941: războiul mondial', R, pt(1, '1941', 'URSS, SUA', R)],
    ['w2', '1943: cotitura', B, pt(2, '1943', 'Stalingrad', B)],
    ['w3', '1945: victoria Aliaților', B, pt(3, '1945', 'Berlin', B)],
  ];
  $('#heroDr').innerHTML = '<line x1="40" y1="160" x2="370" y2="160" stroke="#2a3557" stroke-width="6"/>' + S.map(([id, , , g]) => `<g id="${id}" opacity="0">${g}</g>`).join('') + S.map(([, t, c], i) => cap('o' + i, t, c, i ? 0 : 1, 200, 70)).join('');
  mountSteps($('#heroDr').parentElement, {
    steps: [
      ['1939', 'Germania atacă Polonia; Marea Britanie și Franța îi declară război.'],
      ['1941', 'Germania atacă URSS (iunie), Japonia atacă SUA (decembrie): războiul cuprinde lumea.'],
      ['1943', 'Armata germană capitulează la Stalingrad: de acum, Germania se retrage.'],
      ['1945', 'Berlinul cade; Germania capitulează pe 8 mai, Japonia pe 2 septembrie.'],
    ],
    build(tl) {
      S.forEach(([id], i) => { const s = 's' + i; tl.addLabel(s).to('#' + id, { opacity: 1, duration: .5 }, s); if (i) swap(tl, '#o' + (i - 1), '#o' + i, s); });
      tl.addLabel('s4', '+=.2');
    },
    final() { setAttrs(S.map(([id]) => '#' + id).join(','), { opacity: 1 }); setAttrs('#o0', { opacity: 0 }); setAttrs('#o3', { opacity: 1 }); },
  });
}

/* ---------- Fronturile ---------- */
{
  const P = {
    1939: [[52.23, 21.01, 'Varșovia', '1 septembrie: Germania atacă Polonia; pe 17 septembrie atacă și URSS. Polonia e împărțită.', R]],
    1940: [[48.86, 2.35, 'Paris', 'Iunie: Franța e cucerită în șase săptămâni.', R], [51.03, 2.38, 'Dunkerque', 'Mai–iunie: peste 300 000 de soldați aliați sunt evacuați pe mare în Anglia.', B], [51.51, -0.13, 'Londra', 'Vara–toamna: Bătălia Angliei; aviația britanică rezistă bombardamentelor.', B]],
    1941: [[55.75, 37.62, 'Moscova', '22 iunie: Germania atacă URSS; în decembrie, armata germană e oprită la porțile Moscovei.', B], [21.36, -157.95, 'Pearl Harbor', '7 decembrie: Japonia atacă flota americană; SUA intră în război.', R]],
    1942: [[28.21, -177.38, 'Midway', 'Iunie: flota americană învinge flota japoneză; cotitura din Pacific.', B], [30.83, 28.95, 'El Alamein', 'Octombrie–noiembrie: britanicii opresc armatele germano-italiene în Egipt.', B], [48.71, 44.51, 'Stalingrad', 'Din august: lupte de stradă pentru oraș.', Y]],
    1943: [[48.71, 44.51, 'Stalingrad', 'Februarie: armata germană capitulează. Începe retragerea Germaniei.', B], [51.73, 36.19, 'Kursk', 'Iulie: cea mai mare bătălie de tancuri; victorie sovietică.', B], [37.60, 14.02, 'Sicilia', 'Iulie: Aliații debarcă în Italia; Mussolini e înlăturat.', B]],
    1944: [[49.34, -0.60, 'Normandia', '6 iunie, „Ziua Z”: cea mai mare debarcare din istorie. Se deschide frontul de vest.', B], [48.86, 2.35, 'Paris', 'August: Parisul e eliberat.', B]],
    1945: [[52.52, 13.40, 'Berlin', 'Aprilie–mai: Berlinul cade; 8 mai: Germania capitulează.', B], [44.61, 33.52, 'Ialta', 'Februarie: Roosevelt, Churchill și Stalin hotărăsc soarta Europei.', Y], [34.39, 132.45, 'Hiroshima', '6 august: prima bombă atomică folosită împotriva unui oraș.', R], [32.75, 129.88, 'Nagasaki', '9 august: a doua bombă atomică. Japonia capitulează pe 2 septembrie.', R]],
  };
  const txt = $('#wTxt');
  mountHarta($('#wMap'), { lume: true, center: [40, 20], zoom: 2, onPick: (n, t) => txt.innerHTML = `<b>${n}.</b> ${t}` }).then(h => {
    const draw = () => { h.show(P[val('wAn')]); txt.innerHTML = 'Atinge un punct de pe hartă.'; };
    seg('wAn', draw); draw();
  });
}

quest();
