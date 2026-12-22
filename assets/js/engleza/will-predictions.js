import { $, lesson, heroRows, mountLab, mountOrder, mountSort, mountWrite } from './kit.js';
const quest = lesson('will-predictions');
heroRows([
  ['I think', "it'll be sunny.", '#5ad1ff', 'O părere: will', 'will', 'Crezi, dar nu vezi încă nimic.'], ['Look, clouds!', "It's going to rain.", '#ffd23f', 'Se văd semnele: going to', 'going to', 'Norii sunt deja acolo.'],
  ["It won't", 'hurt.', '#4ade80', "will not = won't", "won't", 'Negația: won\'t + verb simplu.'], ['probably', "It'll probably snow.", '#c084fc', 'probabil', 'probably', 'După will, dar înainte de won\'t.'],
]);
const P = [['be a cold winter', 'O să fie o iarnă rece', 'n-o să fie o iarnă rece', 'It'], ['win the match', 'O să câștige meciul', 'n-o să câștige meciul', 'They'], ['be famous one day', 'O să fie celebră într-o zi', 'n-o să fie celebră vreodată', 'Eva']];
mountLab($('#lab'), [['Predicția', ['iarna', 'meciul', 'Eva']], ['Cât de sigur', ['Sigur da', 'Probabil da', 'Poate', 'Probabil nu']]], (p, c) => {
  const [v, da, nu, s] = P[p], low = da[0].toLowerCase() + da.slice(1), neg = p === 2 ? 'be famous' : v;
  return [{ t: `I'm sure ${s === 'Eva' ? s : s.toLowerCase()} will ${v}.`, ro: `Sunt sigur: ${low}.`, e: "*I'm sure* + *will*." }, { t: `${s} will probably ${v}.`, ro: `Probabil ${low}.`, e: '*probably* stă după *will*.' }, { t: `Maybe ${s === 'Eva' ? s : s.toLowerCase()} will ${v}.`, ro: `Poate ${low}.`, e: '*Maybe* stă la început.' }, { t: `${s} probably won't ${neg}.`, x: `${s} won't probably ${neg}.`, ro: `Probabil ${nu}.`, e: "*probably* stă înainte de *won't*." }][c];
});
mountSort($('#sort'), {
  bins: [['w', 'will'], ['g', 'going to']],
  items: [['I think robots … do our homework one day.', 'w', 'I think: o părere.'], ["Maybe she … like it.", 'w', 'Maybe: o părere.'], ["I'm sure you … pass the test.", 'w', "I'm sure: o părere."], ['Look at that tree! It … fall!', 'g', 'Se vede acum.'], ['Watch out! You … hit that wall!', 'g', 'Se vede acum.'], ["He's very red. He … sneeze.", 'g', 'Semnele se văd.']],
});
mountOrder($('#ordine'), [
  { ro: 'Probabil n-o să ningă.', w: ['It', 'probably', "won't", 'snow'], x: ['snows'], e: '*probably* înainte de *won\'t*.' },
  { ro: 'Cred că o să-ți placă.', w: ['I', 'think', "you'll", 'like', 'it'], x: ['likes'], e: '*will* + verb simplu.' },
  { ro: 'Uite! Copilul o să cadă!', w: ['Look', 'the child', 'is', 'going to', 'fall'], x: ['will'], e: 'Se văd semnele: *is going to*.' },
]);
mountWrite($('#scrieQ'), [
  ['Fă propoziția negativă, cu forma scurtă: *It will hurt.*', ["It won't hurt.", 'It will not hurt.'], '*will not* = *won\'t*.'],
  ['Completează cu două cuvinte (sau forma scurtă + unul): *Look at the sky! It … to rain.*', ['is going', "'s going", "It's going to rain", 'It is going to rain'], 'Se văd norii.'],
  ['Corectează: *She will helps you.* Scrie propoziția corectă.', ['She will help you.', "She'll help you."], 'Fără -s după *will*.'],
]);
quest();
