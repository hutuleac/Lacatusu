// Glandele din trunchi în 3D (BodyParts3D), folosite la suprarenale și la pancreas.
import { $, $$ } from './kit.js';

const PARTS = {
  'suprarenala-d': { name: 'Glandele suprarenale', color: 0xffd23f, info: 'Două glande triunghiulare, câte una deasupra fiecărui rinichi. Partea din afară (corticala) face cortizol; partea din mijloc (medulara) face adrenalină.' },
  'rinichi-d': { name: 'Rinichii', color: 0xff8f84, info: 'Nu sunt glande endocrine: filtrează sângele și fac urina. Îi arătăm ca să vezi unde stau suprarenalele.' },
  pancreas: { name: 'Pancreasul', color: 0x3ddc84, info: 'Glandă mixtă, în spatele stomacului. Cea mai mare parte face suc digestiv; insulele lui Langerhans fac insulină și glucagon.' },
  'timus-d': { name: 'Timusul', color: 0x5ad1ff, info: 'În piept, deasupra inimii. E mare la copii și se micșorează la adult; ajută la formarea unor celule de apărare (limfocite T).' },
  trahee: { name: 'Traheea', color: 0xa9b4c9, info: 'Nu e glandă. Pe fața ei din față, sub mărul lui Adam, stă tiroida, care lipsește din acest model.' },
  stomac: { name: 'Stomacul', color: 0x9fdcff, opacity: .28, info: 'Nu e glandă endocrină. E desenat transparent, ca să vezi pancreasul din spatele lui.' },
};
PARTS['suprarenala-s'] = PARTS['suprarenala-d']; PARTS['rinichi-s'] = PARTS['rinichi-d']; PARTS['timus-s'] = PARTS['timus-d'];

// host, picker și text: id-uri; first: numele părții alese la început
export function mountGlande(host, picker, txt, first) {
  const list = [...new Set(Object.values(PARTS))];
  const show = p => { $('#' + txt).innerHTML = `<b>${p.name}</b>: ${p.info}`; $$(`#${picker} .chip`).forEach(c => c.setAttribute('aria-pressed', c.textContent === p.name)); };
  $('#' + picker).innerHTML = list.map(p => `<button class="chip">${p.name}</button>`).join('');
  let organ = null;
  $$(`#${picker} .chip`).forEach(c => c.onclick = () => organ ? organ.pick(c.textContent) : show(list.find(p => p.name === c.textContent)));
  show(list.find(p => p.name === first));
  const fail = () => { organ = null; $('#' + host).innerHTML = '<p class="def" style="margin:20px">Modelul 3D nu s-a putut încărca. Lista merge în continuare.</p>'; };
  import('./organ3d.js').then(({ mountOrgan }) => {
    organ = mountOrgan($('#' + host), { model: 'glande', parts: PARTS, view: [0, .2, 3], onPick: show });
    organ.ready.then(() => organ.pick(first)).catch(fail);
  }).catch(fail);
}
