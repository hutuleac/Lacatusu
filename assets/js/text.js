// Răspunsuri scrise în limbi străine și marcajul *text* din întrebări. Limba paginii: engleza, dacă nu se cere alta cu setLang().
let L = 'en';
const attrs = () => `type="text" lang="${L}" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="Răspuns în ${{ en: 'engleză', fr: 'franceză' }[L]}"`;
export const lang = () => L;
export let WRITE_ATTRS = attrs();
export function setLang(l) { L = l; WRITE_ATTRS = attrs(); }
// Contracțiile fără dubiu se desfac singure. 's (is, has sau posesiv) și 'd (had sau would) nu: pe acestea le treci în lista de răspunsuri.
const DESFACE = [[/\bcan't\b|\bcannot\b/g, 'can not'], [/\bwon't\b/g, 'will not'], [/\bshan't\b/g, 'shall not'], [/n't\b/g, ' not'], [/'ve\b/g, ' have'], [/'re\b/g, ' are'], [/'ll\b/g, ' will'], [/\bi'm\b/g, 'i am']];
export function normText(s) {
  let t = String(s).normalize('NFC').toLowerCase().replace(/[’‘`´′]/g, "'").replace(/[.,!?;:…"“”„«»]/g, ' ').replace(/œ/g, 'oe').replace(/æ/g, 'ae');
  if (L === 'en') for (const [r, v] of DESFACE) t = t.replace(r, v);
  return t.replace(/\s+/g, ' ').trim();
}
export const sameText = (s, accept) => [].concat(accept).some(a => normText(a) === normText(s));
// aceleași litere, dar cu accente lipsă sau greșite
const bare = s => normText(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '');
export const accentOnly = (s, accept) => !sameText(s, accept) && [].concat(accept).some(a => bare(a) === bare(s));
export const ACCENT_MSG = 'Aproape! Literele sunt bune, dar verifică accentele.';
// taste pentru literele care lipsesc de pe tastatura românească; stau imediat după rândul cu căsuța
export const accentKeys = () => L !== 'fr' ? '' : `<div class="acc" role="group" aria-label="Litere cu accent">${[...'éèêàâçùûîïôœ'].map(c => `<button type="button" data-acc="${c}" lang="fr">${c}</button>`).join('')}</div>`;
globalThis.document?.addEventListener('click', e => {
  const b = e.target.closest?.('[data-acc]'), inp = b?.parentElement.previousElementSibling?.querySelector('input'); if (!inp || inp.disabled) return;
  inp.setRangeText(b.dataset.acc, inp.selectionStart, inp.selectionEnd, 'end'); inp.focus({ preventScroll: true });
});
export const isBlank = s => !normText(s);
export const NOT_TEXT = 'Scrie întâi răspunsul în căsuță.';
// punct la sfârșit doar dacă răspunsul nu are deja punctuație
export const dot = s => /[.?!]$/.test(s) ? '' : '.';
// *text* → text în limba străină; se aplică după esc()
export const mark = s => String(s).replace(/\*([^*]+)\*/g, `<span lang="${L}" class="en">$1</span>`);
export const words = t => (t.match(/[\p{L}\p{N}]+(?:['’-][\p{L}\p{N}]+)*/gu) || []).length;
// listă generică pentru textele scrise: R = [[cerință, regex], ...], plus numărul de cuvinte
export const checkText = (t, R, lo, hi) => [...R.map(([c, r]) => [c, r.test(t)]), [`Între ${lo} și ${hi} de cuvinte (acum: ${words(t)})`, words(t) >= lo && words(t) <= hi]];
