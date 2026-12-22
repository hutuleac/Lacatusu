// Răspunsuri scrise în limbi străine și marcajul *text* din întrebări.
// Contracțiile fără dubiu se desfac singure. 's (is, has sau posesiv) și 'd (had sau would) nu: pe acestea le treci în lista de răspunsuri.
const DESFACE = [[/\bcan't\b|\bcannot\b/g, 'can not'], [/\bwon't\b/g, 'will not'], [/\bshan't\b/g, 'shall not'], [/n't\b/g, ' not'], [/'ve\b/g, ' have'], [/'re\b/g, ' are'], [/'ll\b/g, ' will'], [/\bi'm\b/g, 'i am']];
export function normText(s) {
  let t = String(s).normalize('NFC').toLowerCase().replace(/[’‘`´′]/g, "'").replace(/[.,!?;:…"“”„]/g, ' ');
  for (const [r, v] of DESFACE) t = t.replace(r, v);
  return t.replace(/\s+/g, ' ').trim();
}
export const sameText = (s, accept) => [].concat(accept).some(a => normText(a) === normText(s));
export const isBlank = s => !normText(s);
export const NOT_TEXT = 'Scrie întâi răspunsul în căsuță.';
export const WRITE_ATTRS = 'type="text" lang="en" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="Răspuns în engleză"';
// punct la sfârșit doar dacă răspunsul nu are deja punctuație
export const dot = s => /[.?!]$/.test(s) ? '' : '.';
// *text* → text în engleză; se aplică după esc()
export const mark = s => String(s).replace(/\*([^*]+)\*/g, '<span lang="en" class="en">$1</span>');
