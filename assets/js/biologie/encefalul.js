import { $, $$, cap, swap, setAttrs, mountSteps, lesson } from './kit.js';
const quest = lesson('encefalul');

/* ---------- Antet: patru etaje ---------- */
{
  const S = [
    ['eTr', 'trunchiul cerebral', '#ffd23f', '<path d="M196 176 C190 210 192 240 200 270 L214 270 C220 240 222 210 216 176z" fill="#ffd23f"/>'],
    ['eCb', 'cerebelul', '#3ddc84', '<ellipse cx="262" cy="196" rx="44" ry="28" fill="#3ddc84"/>'],
    ['eDi', 'diencefalul', '#5ad1ff', '<ellipse cx="200" cy="160" rx="26" ry="16" fill="#5ad1ff"/>'],
    ['eEm', 'emisferele cerebrale', '#ff8f84', '<path d="M80 150 C70 70 150 40 220 50 C300 60 330 110 316 170 C300 160 280 160 262 168 L226 160 C200 148 170 150 150 170 C120 176 90 172 80 150z" fill="#ff8f84" opacity=".9"/>'],
  ];
  $('#heroEn').innerHTML = S.map(([id, , , g]) => `<g id="${id}" opacity="0">${g}</g>`).join('') + S.map(([, t, c], i) => cap('o' + i, t, c, i ? 0 : 1, 200, 30)).join('');
  mountSteps($('#heroEn').parentElement, {
    steps: [
      ['Trunchiul', 'Continuă măduva: bulbul, puntea, mezencefalul. Respirația, inima, înghițitul.'],
      ['Cerebelul', 'În spate, sub emisfere: echilibrul și coordonarea.'],
      ['Diencefalul', 'Deasupra trunchiului: talamusul și hipotalamusul, legat de hipofiză.'],
      ['Emisferele', 'Cele mai mari: scoarța lor gândește, ține minte, vorbește și comandă mișcările voluntare.'],
    ],
    build(tl) {
      S.forEach(([id], i) => { const s = 's' + i; tl.addLabel(s).to('#' + id, { opacity: 1, duration: .5 }, s); if (i) swap(tl, '#o' + (i - 1), '#o' + i, s); });
      tl.addLabel('s4', '+=.2');
    },
    final() { setAttrs(S.map(([id]) => '#' + id).join(','), { opacity: 1 }); setAttrs('#o0', { opacity: 0 }); setAttrs('#o3', { opacity: 1 }); },
  });
}

/* ---------- Encefalul 3D ---------- */
const P = {
  fr: { name: 'Lobul frontal', color: 0xff8f84, info: 'În față. Mișcările voluntare, planificarea, deciziile și vorbirea.' },
  pa: { name: 'Lobul parietal', color: 0xffd23f, info: 'Sus, la mijloc. Sensibilitatea pielii: atingere, presiune, cald, rece, durere.' },
  te: { name: 'Lobul temporal', color: 0x5ad1ff, info: 'Pe lateral, deasupra urechii. Auzul și o parte din memorie.' },
  oc: { name: 'Lobul occipital', color: 0xb68cff, info: 'La ceafă. Văzul: aici ajunge imaginea de la ochi.' },
  cb: { name: 'Cerebelul', color: 0x3ddc84, info: 'Sub emisfere, în spate. Echilibrul, tonusul mușchilor și coordonarea mișcărilor.' },
  tr: { name: 'Trunchiul cerebral', color: 0xe9c46a, info: 'Bulbul, puntea și mezencefalul. Centrii respirației și ai inimii, reflexele de tuse, strănut, înghițire, clipit.' },
  di: { name: 'Diencefalul', color: 0x9fdcff, info: 'În centru. Talamusul trimite senzațiile spre scoarță; hipotalamusul reglează temperatura, foamea, setea și hipofiza.' },
  md: { name: 'Măduva spinării', color: 0xe9e4da, info: 'Continuă trunchiul cerebral în canalul vertebral.' },
  hf: { name: 'Hipofiza', color: 0xff6b5e, info: 'Glanda endocrină de sub hipotalamus.' },
};
const PARTS = { 'lob-frontal': P.fr, 'lob-parietal': P.pa, 'lob-temporal': P.te, 'lob-occipital': P.oc, cerebel: P.cb, bulb: P.tr, punte: P.tr, mezencefal: P.tr, diencefal: P.di, maduva: P.md, hipofiza: P.hf };
let organ = null;
const show = p => { $('#crTxt').innerHTML = `<b>${p.name}</b>: ${p.info}`; $$('#crParts .chip').forEach(c => c.setAttribute('aria-pressed', c.textContent === p.name)); };
const pick = name => organ ? organ.pick(name) : show(Object.values(P).find(p => p.name === name));
{
  $('#crParts').innerHTML = Object.values(P).map(p => `<button class="chip">${p.name}</button>`).join('');
  $$('#crParts .chip').forEach(c => c.onclick = () => pick(c.textContent));
  const fail = () => { organ = null; $('#cr3d').innerHTML = '<p class="def" style="margin:20px">Modelul 3D nu s-a putut încărca. Lista merge în continuare.</p>'; };
  import('./organ3d.js').then(({ mountOrgan }) => {
    organ = mountOrgan($('#cr3d'), { model: 'creier', parts: PARTS, view: [-2.6, .5, 1.4], onPick: show });
    organ.ready.catch(fail);
  }).catch(fail);
}

/* ---------- Laborator: ce parte lucrează ---------- */
{
  const A = [
    ['Mergi pe bicicletă fără să cazi', 'Cerebelul', 'Cerebelul ține echilibrul și potrivește forța fiecărui mușchi.'],
    ['Respiri în somn', 'Trunchiul cerebral', 'Centrul respirației e în bulb; lucrează fără să te gândești.'],
    ['Citești un text', 'Lobul occipital', 'Imaginea literelor ajunge în lobul occipital; înțelesul cuvintelor îl dau și alte zone ale scoarței.'],
    ['Asculți o melodie', 'Lobul temporal', 'Centrul auzului e în lobul temporal.'],
    ['Simți apa rece pe mână', 'Lobul parietal', 'Sensibilitatea pielii ajunge în lobul parietal.'],
    ['Ridici mâna ca să răspunzi', 'Lobul frontal', 'Mișcarea voluntară pornește din lobul frontal.'],
    ['Ți-e sete după alergat', 'Diencefalul', 'Hipotalamusul, din diencefal, simte că sângele are prea puțină apă.'],
    ['Strănuți', 'Trunchiul cerebral', 'Strănutul e un reflex cu centrul în bulb.'],
  ];
  $('#eAct').innerHTML = A.map(([t], i) => `<button class="opt" data-i="${i}">${t}</button>`).join('');
  $$('#eAct .opt').forEach(b => b.onclick = () => {
    const [t, part, why] = A[+b.dataset.i];
    $$('#eAct .opt').forEach(x => x.setAttribute('aria-pressed', x === b));
    pick(part);
    $('#eTxt').innerHTML = `<b>${part}</b>. ${why}`;
  });
  $('#eTxt').textContent = 'Alege o activitate.';
}

quest();
