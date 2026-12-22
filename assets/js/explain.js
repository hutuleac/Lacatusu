// Explicații la cerere: termenii-cheie din text, particulele din desene și orice [data-tip]
// arată o definiție scurtă la hover (calculator) sau la atingere (telefon).
import { TIPS } from '../data/tips.js';
// Tot aici: textul din desenele SVG nu coboară sub 12 px pe ecrane mici.

const CHIM = [
  ['electroni de valență|electronii de valență', 'Electronii de pe ultimul strat. Ei decid cum se leagă atomul de alții.'],
  ['număr(?:ul)? atomic', 'Z = numărul de protoni din nucleu. El spune ce element e.'],
  ['număr(?:ul)? de masă', 'A = protoni + neutroni. Aproape toată masa atomului.'],
  ['mas[aă] molar[aă]', 'Masa unui mol de substanță, în g/mol. Aduni masele atomice din formulă.'],
  ['mas[aă] atomic[aă](?: relativ[aă])?', 'De câte ori e mai greu un atom decât 1/12 din atomul de carbon-12.'],
  ['compu(?:s|șii|și|sul) ionic(?:i|ul)?', 'Substanță din ioni pozitivi și negativi care se atrag, ca sarea NaCl.'],
  ['gaz(?:ele|e)? nobil(?:e)?', 'Grupa 18 (He, Ne, Ar): ultimul strat e complet, deci aproape nu reacționează.'],
  ['tabelul periodic', 'Harta elementelor, așezate după Z. Rândul = perioada, coloana = grupa.'],
  ['protoni|protonul|protonii|proton', 'Particulă din nucleu cu sarcina +1. Câți protoni are, ce element e.'],
  ['neutronii|neutronul|neutroni|neutron', 'Particulă din nucleu, fără sarcină. Cântărește cam cât un proton.'],
  ['electronii|electronul|electroni|electron', 'Particulă foarte ușoară, cu sarcina −1, care se mișcă în jurul nucleului.'],
  ['nucleul|nucleu', 'Centrul atomului: protoni și neutroni strânși laolaltă. Acolo e aproape toată masa.'],
  ['izotopii|izotopi|izotop', 'Atomi ai aceluiași element (același Z), cu număr diferit de neutroni.'],
  ['straturile|straturi|stratul', 'Nivelurile din jurul nucleului pe care stau electronii: K, L, M, N.'],
  ['ionii|ionul|ioni', 'Atom care a cedat sau a primit electroni, deci are sarcină electrică.'],
  ['moleculele|molecula|moleculă|molecule', 'Grup de atomi legați prin perechi de electroni puse în comun.'],
  ['valența|valență|valențele|valenței', 'Câte legături poate face un atom, adică câte „mâini” are.'],
  ['octet', 'Opt electroni pe ultimul strat: forma stabilă spre care tind atomii.'],
  ['electronegativ[eă]?|electronegative', 'Atrage electroni și formează ioni negativi. Așa sunt nemetalele.'],
  ['electropozitiv[eă]?|electropozitive', 'Cedează ușor electroni și formează ioni pozitivi. Așa sunt metalele.'],
  ['perioada|perioadă|perioade', 'Rândul din tabelul periodic. Numărul perioadei = numărul de straturi.'],
  ['grupa|grupă|grupe', 'Coloana din tabelul periodic. Elementele din aceeași grupă se poartă asemănător.'],
  ['indicii|indici|indicele', 'Cifra mică de jos din formulă: câți atomi de acel fel sunt.'],
  ['radioactiv[ie]?|radioactivă', 'Nucleu instabil care se transformă singur și emite radiații.'],
  ['electroliți|electrolit', 'Substanță care, dizolvată sau topită, conduce curentul prin ioni.'],
  ['molul|moli|mol', 'Cantitatea care conține 6,022 · 10²³ particule.'],
];
const FIZ = [
  ['forț(?:a|ei) arhimedic[aăe]|forță arhimedică', 'Forța cu care un fluid împinge în sus un corp scufundat: FA = ρ · V · g.'],
  ['greutate(?:a)? aparent[aă]', 'Ce arată dinamometrul când corpul e în lichid: Ga = G − FA.'],
  ['densitate(?:a)? medie', 'Masa totală împărțită la volumul total, cu tot cu aerul dinăuntru.'],
  ['densitatea|densitate|densități(?:le)?', 'Câtă masă încape într-un metru cub: ρ = m / V, în kg/m³.'],
  ['fluid(?:ul|ele|e)?', 'Lichid sau gaz: curge și ia forma vasului.'],
  ['dinamometrul|dinamometru', 'Instrument cu resort care măsoară forțe, în newtoni.'],
  ['presiunea hidrostatică|presiune hidrostatică', 'Presiunea dată de greutatea lichidului: p = ρ · g · h. Crește cu adâncimea.'],
  ['metacentrul|metacentru', 'Punct care trebuie să fie deasupra centrului de greutate, ca nava să revină după ce se înclină.'],
  ['densimetrul|densimetru', 'Tub care plutește în lichid; cât se scufundă îți arată densitatea lichidului.'],
];
// „perioada” sau „grupa” au alt sens la istorie ori la engleză: fiecare materie cu glosarul ei
const CHIMIE = location.pathname.includes('/chimie-');
const GLOSSAR = CHIMIE || location.pathname.includes('/biologie-') ? CHIM : location.pathname.includes('/fizica-') ? FIZ : [];
const RX = new RegExp(`(?<![\\p{L}\\p{N}])(${GLOSSAR.map(g => g[0]).join('|')})(?![\\p{L}\\p{N}])`, 'giu');
const tipFor = w => GLOSSAR.find(([p]) => new RegExp(`^(?:${p})$`, 'iu').test(w))?.[1];
const SKIP = 'button,a,h1,h2,h3,svg,label,input,select,code,.formula,.zread,.quest,#tests,.opts,[aria-live],.top,.next,footer,.term,.flip,.tbl th';

function markTerms() {
  if (!GLOSSAR.length) return;
  document.querySelectorAll('section, .hero').forEach(sec => {
    const used = new Set();
    const walker = document.createTreeWalker(sec, NodeFilter.SHOW_TEXT, { acceptNode: n =>
      n.parentElement.closest(SKIP) || !n.parentElement.closest('p,li,td,.case span,.def,.ask') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT });
    const nodes = []; while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(n => {
      RX.lastIndex = 0; let m, out = null, last = 0; const t = n.data;
      while ((m = RX.exec(t))) {
        const tip = tipFor(m[1]); const key = tip;
        if (!tip || used.has(key)) continue; used.add(key);
        out ??= document.createDocumentFragment();
        out.append(t.slice(last, m.index));
        const s = document.createElement('span'); s.className = 'term'; s.tabIndex = 0; s.dataset.tip = tip; s.textContent = m[1];
        out.append(s); last = m.index + m[1].length;
      }
      if (out) { out.append(t.slice(last)); n.replaceWith(out); }
    });
  });
}

// Particulele din desene, după culoare
const PART = { '#ff6b5e': 'Proton (p⁺): sarcină +1, stă în nucleu.', '#a9b4c9': 'Neutron (n⁰): fără sarcină, stă în nucleu.', '#ffd23f': 'Electron (e⁻): sarcină −1, se mișcă pe straturi în jurul nucleului.' };
const partTip = el => CHIMIE && el.tagName === 'circle' && el.closest('svg') && PART[(el.getAttribute('fill') || '').toLowerCase()];

/* ---------- balonul cu explicația ---------- */
let tip, cur = null, y0 = 0;
function show(target, text, x, y) {
  tip ??= Object.assign(document.createElement('div'), { className: 'tip', role: 'tooltip' });
  if (!tip.isConnected) document.body.append(tip);
  tip.textContent = text; tip.classList.add('on'); cur = target; y0 = scrollY;
  const r = target.getBoundingClientRect(), w = Math.min(300, innerWidth - 24);
  tip.style.maxWidth = w + 'px';
  const tw = tip.offsetWidth, th = tip.offsetHeight;
  const cx = x ?? r.left + r.width / 2, top = (y ?? r.top) - th - 12;
  tip.style.left = Math.max(12, Math.min(innerWidth - tw - 12, cx - tw / 2)) + 'px';
  tip.style.top = (top < 60 ? (y ?? r.bottom) + 14 : top) + 'px';
}
function hide() { tip?.classList.remove('on'); cur = null; }
const textOf = el => partTip(el) || el.closest?.('[data-tip]')?.dataset.tip;

// Explicațiile desenelor din tips.js, plus <title> din SVG transformat în explicație
const PAGE = TIPS[location.pathname.split('/').pop().replace('.html', '')] || {};
function applyTips() {
  Object.entries(PAGE).forEach(([sel, t]) => document.querySelectorAll(sel).forEach(el => { if (el.dataset.tip !== t) el.dataset.tip = t; }));
  document.querySelectorAll('svg title').forEach(t => { const p = t.parentElement; p.dataset.tip = t.textContent; p.setAttribute('aria-label', t.textContent); t.remove(); });
}
const holder = el => el.closest?.('[data-tip]') || el;

/* ---------- text SVG lizibil pe telefon ---------- */
export function fitSvgText(root = document) {
  root.querySelectorAll('svg[viewBox]').forEach(svg => {
    const vb = svg.viewBox.baseVal, w = svg.getBoundingClientRect().width;
    if (!vb?.width || !w) return;
    const k = w / vb.width;
    svg.querySelectorAll('text').forEach(t => {
      const base = t.dataset.fs ??= parseFloat(t.getAttribute('font-size') || getComputedStyle(t).fontSize) || 16;
      const need = 12 / k; // 12 px pe ecran
      t.style.fontSize = base * k < 12 ? need + 'px' : '';
    });
  });
}

export function initExplain() {
  markTerms();
  const fine = matchMedia('(hover: hover)').matches;
  if (fine) {
    document.addEventListener('pointerover', e => { const t = textOf(e.target); if (t) show(holder(e.target), t, e.target.tagName === 'circle' ? e.clientX : null, e.target.tagName === 'circle' ? e.clientY - 6 : null); });
    document.addEventListener('pointerout', e => { if (cur && !cur.contains(e.relatedTarget)) hide(); });
  }
  // Telefon: atingerea arată explicația; altă atingere sau derularea o ascunde
  document.addEventListener('click', e => {
    const t = textOf(e.target);
    if (t && (!fine || e.target.closest('.term'))) { const h = holder(e.target); show(h, t, e.target.tagName === 'circle' ? e.clientX : null, e.target.tagName === 'circle' ? e.clientY - 6 : null); }
    else if (!fine) hide();
  });
  document.addEventListener('focusin', e => { const t = e.target.matches?.('.term,[data-tip]') && textOf(e.target); if (t) show(e.target, t); });
  document.addEventListener('focusout', hide);
  addEventListener('scroll', () => { if (cur && Math.abs(scrollY - y0) > 60) hide(); }, { passive: true });
  addEventListener('keydown', e => e.key === 'Escape' && hide());

  applyTips(); fitSvgText(); let rt; addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(fitSvgText, 150); });
  new MutationObserver(ms => { const s = new Set(); ms.forEach(m => { const v = m.target.closest?.('svg') || m.target.querySelector?.('svg') && m.target; v && s.add(v); });
    s.forEach(v => fitSvgText(v.tagName === 'svg' ? v.parentElement : v)); if (s.size) applyTips(); }).observe(document.body, { subtree: true, childList: true });
}
