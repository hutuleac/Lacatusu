// Pronunția: atingi un text marcat și îl auzi cu vocea dispozitivului (Web Speech API), fără server.
// Fără voce în limba cerută, body nu primește clasa „has-voice” și textul rămâne doar de citit.
const synth = window.speechSynthesis;
let voice = null, LG = 'en';
const TARA = { en: /^en[-_]gb/i, fr: /^fr[-_]fr/i }, GLUME = /^(eddy|flo|grandma|grandpa|reed|rocko|sandy|shelley)\b/i; // accentul preferat; vocile de joacă din macOS
const pick = () => {
  const all = synth.getVoices().filter(x => x.lang.toLowerCase().startsWith(LG)), bune = all.filter(x => !GLUME.test(x.name)), v = bune.length ? bune : all, tara = x => TARA[LG].test(x.lang);
  return v.find(x => tara(x) && /google|natural|premium|enhanced/i.test(x.name)) || v.find(tara) || v[0] || null;
};
export const hasVoice = () => !!voice;
export function say(t) {
  if (!voice) return;
  synth.cancel();
  const u = new SpeechSynthesisUtterance(t.replace(/\s+/g, ' ').trim());
  u.voice = voice; u.lang = voice.lang.replace('_', '-'); u.rate = .9;
  synth.speak(u);
}
export function initSay(lang = 'en') {
  LG = lang;
  if (!synth || !window.SpeechSynthesisUtterance) return;
  const ready = () => {
    if (voice || !(voice = pick())) return;
    document.body.classList.add('has-voice');
    const lead = document.querySelector('.hero .lead');
    lead?.insertAdjacentHTML('afterend', '<p class="mute sayhint">Atinge textul subliniat punctat ca să-l auzi.</p>');
  };
  // vocile se încarcă târziu, iar unele browsere nu anunță când sunt gata
  ready(); synth.addEventListener?.('voiceschanged', ready); [300, 1000, 2500].forEach(ms => setTimeout(ready, ms));
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-say]'); if (b) { say(b.dataset.say); return; }
    const s = e.target.closest('.en'); if (s && !s.closest('button')) say(s.textContent);
  });
  addEventListener('pagehide', () => synth.cancel());
}
