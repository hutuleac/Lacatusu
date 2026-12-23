// Reguli de gramatică franceză, calculate: eliziunea, articolul partitiv și contractat, prezentul, numerele, viitorul, trecutul.
export { words, checkText } from '../text.js';
export const maj = s => s[0].toUpperCase() + s.slice(1);
// h aspirat: fără eliziune și fără legătură (le hamster, la harpe)
const H_ASP = /^(hamster|haricot|harpe|hérisson|héros(?!ïne)|hibou|hockey|homard|huit|hors|haut|hanche|handball|hamburger|hasard|honte)/i;
export const elide = w => /^[aeiouyàâéèêëîïôûœæh]/i.test(w) && !/^(y(aourt|oga|acht)|onze|oui)/i.test(w) && !H_ASP.test(w);
// g: 'm', 'f' sau 'p' (plural)
export const le = (w, g) => g === 'p' ? `les ${w}` : elide(w) ? `l'${w}` : `${g === 'f' ? 'la' : 'le'} ${w}`;
export const un = (w, g) => `${{ m: 'un', f: 'une', p: 'des' }[g]} ${w}`;
export const de = w => elide(w) ? `d'${w}` : `de ${w}`;
export const partitif = (w, g) => g === 'p' ? `des ${w}` : elide(w) ? `de l'${w}` : `${g === 'f' ? 'de la' : 'du'} ${w}`;
// à / de + articol hotărât
export const contract = (prep, w, g) => g === 'p' ? `${prep === 'à' ? 'aux' : 'des'} ${w}` : elide(w) || g === 'f' ? `${prep} ${le(w, g)}` : `${prep === 'à' ? 'au' : 'du'} ${w}`;

export const PRON = ['je', 'tu', 'il', 'nous', 'vous', 'ils'];
const NEREG = {
  être: 'suis es est sommes êtes sont', avoir: 'ai as a avons avez ont', aller: 'vais vas va allons allez vont', faire: 'fais fais fait faisons faites font',
  devoir: 'dois dois doit devons devez doivent', boire: 'bois bois boit buvons buvez boivent', vouloir: 'veux veux veut voulons voulez veulent', pouvoir: 'peux peux peut pouvons pouvez peuvent',
  mettre: 'mets mets met mettons mettez mettent', savoir: 'sais sais sait savons savez savent', dire: 'dis dis dit disons dites disent', voir: 'vois vois voit voyons voyez voient',
  prendre: 'prends prends prend prenons prenez prennent',
};
const ER = ['e', 'es', 'e', 'ons', 'ez', 'ent'];
// se lever → lève, s'appeler → appelle: tulpina se schimbă unde terminația e mută
const MUT = { lever: 'lèv', promener: 'promèn', acheter: 'achèt', appeler: 'appell', préférer: 'préfèr' };
export function present(v, i) {
  if (NEREG[v]) return NEREG[v].split(' ')[i];
  const st = v.slice(0, -2);
  if (v.endsWith('ir')) return st + ['is', 'is', 'it', 'issons', 'issez', 'issent'][i];
  if (i === 3 && st.endsWith('g')) return st + 'eons';
  if (i === 3 && st.endsWith('c')) return st.slice(0, -1) + 'çons';
  if (![3, 4].includes(i)) { if (MUT[v]) return MUT[v] + ER[i]; if (/[ou]y$/.test(st)) return st.slice(0, -1) + 'i' + ER[i]; }
  return st + ER[i];
}
const je = (i, f) => i === 0 && elide(f) ? `j'${f}` : `${PRON[i]} ${f}`;
export const conj = (v, i) => je(i, present(v, i));
// verb pronominal: v fără se; neg = negația cu ne … pas
export const pronominal = (v, i, neg) => {
  const f = present(v, i), p = ['me', 'te', 'se', 'nous', 'vous', 'se'][i], r = i !== 3 && i !== 4 && elide(f) ? `${p[0]}'${f}` : `${p} ${f}`;
  return neg ? `${PRON[i]} ne ${r} pas` : `${PRON[i]} ${r}`;
};
const FUT = { être: 'ser', avoir: 'aur', aller: 'ir', faire: 'fer', pouvoir: 'pourr', vouloir: 'voudr', devoir: 'devr', voir: 'verr', savoir: 'saur', venir: 'viendr' };
const FMUT = { lever: 'lèver', acheter: 'achèter', appeler: 'appeller', promener: 'promèner' };
export const futur = (v, i) => je(i, (FUT[v] || FMUT[v] || v.replace(/re$/, 'r')) + ['ai', 'as', 'a', 'ons', 'ez', 'ont'][i]);
const PART = { être: 'été', avoir: 'eu', faire: 'fait', mettre: 'mis', prendre: 'pris', dire: 'dit', voir: 'vu', boire: 'bu', pouvoir: 'pu', vouloir: 'voulu', devoir: 'dû', savoir: 'su', lire: 'lu', écrire: 'écrit' };
export const participe = v => PART[v] || (v.endsWith('er') ? v.slice(0, -2) + 'é' : v.endsWith('ir') ? v.slice(0, -1) : v.slice(0, -2) + 'u');
// passé composé cu avoir
export const passe = (v, i, neg) => { const a = present('avoir', i), p = participe(v); return neg ? `${PRON[i]} n'${a} pas ${p}` : `${je(i, a)} ${p}`; };

const U = 'zéro un deux trois quatre cinq six sept huit neuf dix onze douze treize quatorze quinze seize dix-sept dix-huit dix-neuf'.split(' ');
const Z = { 2: 'vingt', 3: 'trente', 4: 'quarante', 5: 'cinquante', 6: 'soixante' };
// 0–100, ortografia clasică (soixante et onze)
export function nombre(n) {
  if (n < 20) return U[n]; if (n === 100) return 'cent';
  if (n < 70) { const z = Z[Math.floor(n / 10)], u = n % 10; return u === 0 ? z : u === 1 ? `${z} et un` : `${z}-${U[u]}`; }
  if (n < 80) return n === 71 ? 'soixante et onze' : `soixante-${U[n - 60]}`;
  return n === 80 ? 'quatre-vingts' : `quatre-vingt-${U[n - 80]}`;
}
// femininul adjectivului și pluralul substantivului
const FEM = { beau: 'belle', nouveau: 'nouvelle', vieux: 'vieille', blanc: 'blanche', long: 'longue', gentil: 'gentille', gros: 'grosse', bas: 'basse', frais: 'fraîche', sec: 'sèche', doux: 'douce', roux: 'rousse', marron: 'marron', orange: 'orange', chic: 'chic', cher: 'chère' };
export const feminin = a => FEM[a] || (a.endsWith('e') ? a : /(on|en|el)$/.test(a) ? a + a.at(-1) + 'e' : a.endsWith('eux') ? a.slice(0, -1) + 'se' : a.endsWith('f') ? a.slice(0, -1) + 've' : a.endsWith('er') ? a.slice(0, -2) + 'ère' : a + 'e');
const PLU = { œil: 'yeux', travail: 'travaux', pneu: 'pneus', bijou: 'bijoux', genou: 'genoux', chou: 'choux', caillou: 'cailloux', hibou: 'hiboux', festival: 'festivals', bal: 'bals', carnaval: 'carnavals' };
export const pluriel = n => PLU[n] || (/[sxz]$/.test(n) ? n : /(au|eu)$/.test(n) ? n + 'x' : n.endsWith('al') ? n.slice(0, -2) + 'aux' : n + 's');
// ora pe douăsprezece ore: heure(7, 45) → huit heures moins le quart; 12 e midi
export function heure(h, m) {
  const H = m > 30 ? h % 12 + 1 : h, o = H === 12 ? 'midi' : H === 1 ? 'une heure' : `${nombre(H)} heures`;
  const r = m > 30 ? 60 - m : m;
  return o + (r === 0 ? '' : r === 30 ? (H === 12 ? ' et demi' : ' et demie') : m > 30 ? (r === 15 ? ' moins le quart' : ` moins ${nombre(r)}`) : r === 15 ? ' et quart' : ` ${nombre(r)}`);
}
