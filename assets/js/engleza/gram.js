// Reguli de gramatică și ore, calculate: a/an, pluralul, persoana a III-a, ora în cuvinte, verificarea emailului.
// a/an ține de sunet, nu de literă
const VOC = /^(hour|honest|honour|heir|[aeio]|u(?!ni(?!m|n)|s[eu]|k))/i;
export const an = w => (VOC.test(w) && !/^(one|once|eu)/i.test(w) ? 'an ' : 'a ') + w;
export const NEREG = { man: 'men', woman: 'women', foot: 'feet', tooth: 'teeth', goose: 'geese', mouse: 'mice', child: 'children', person: 'people', sheep: 'sheep', deer: 'deer', fish: 'fish', leaf: 'leaves', knife: 'knives', wolf: 'wolves', shelf: 'shelves', life: 'lives', wife: 'wives', half: 'halves' };
const es = w => /(s|x|z|ch|sh)$/.test(w) ? w + 'es' : /[^aeiou]y$/.test(w) ? w.slice(0, -1) + 'ies' : w + 's';
export const plural = w => NEREG[w] || (/^(potato|tomato|hero)$/.test(w) ? w + 'es' : es(w));
export const third = v => ({ be: 'is', have: 'has', go: 'goes', do: 'does' })[v] || es(v);
const N = ['twelve', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven'];
const M = { 5: 'five', 10: 'ten', 15: 'a quarter', 20: 'twenty', 25: 'twenty-five', 30: 'half' };
// ora citită ca în engleza britanică; m e multiplu de 5
export const clock = (h, m) => m === 0 ? `${N[h % 12]} o'clock` : m <= 30 ? `${M[m]} past ${N[h % 12]}` : `${M[60 - m]} to ${N[(h + 1) % 12]}`;
// perioada dintre luna de început și acum
export const span = n => n === 1 ? 'for a month' : `for ${N[n]} months`;
export const words = t => (t.match(/[\p{L}\p{N}]+(?:['’-][\p{L}\p{N}]+)*/gu) || []).length;
// ce are și ce nu are încă un email către un prieten: [cerință, îndeplinită?]
export const checkEmail = t => [
  ['Salutul: *Hi …* / *Hello …* / *Dear …*', /^\s*(hi|hello|hey|dear)\b/i.test(t)],
  ['O întrebare pentru prietenul tău', t.includes('?')],
  ['Rutina: *every day*, *usually*, *at eight o\'clock*, *on Mondays*…', /\b(every|usually|always|often|sometimes|never|at \w+|on \w+days?)\b/i.test(t)],
  ['Încheierea: *Write soon* / *Best wishes* / *Take care*', /(write (back )?soon|best wishes|take care|see you|love,|bye|all the best)/i.test(t)],
  [`Între 60 și 100 de cuvinte (acum: ${words(t)})`, words(t) >= 60 && words(t) <= 100],
];
// câți din grup: k din n
export const quant = (k, n) => (k === 0 ? 'none' : k === n ? 'all' : 'some') + ' of them';
// pronumele nehotărât: every, some, no, any + one, thing, where
export const indef = (a, b) => a === 'no' && b === 'one' ? 'no one' : a + b;
// verb frazal + obiect: ordinile corecte. sep: se poate despărți; pron: obiectul e pronume
export const phrasal = (v, p, o, sep, pron) => !sep ? [`${v} ${p} ${o}`] : pron ? [`${v} ${o} ${p}`] : [`${v} ${p} ${o}`, `${v} ${o} ${p}`];
// anul (negativ = î.Hr.) pus pe un ceas de 24 de ore care începe la a0 și se termină la a1; anul 0 nu există
export const dayTime = (a, a0, a1) => {
  const y = x => x < 0 ? x + 1 : x, m = Math.min(Math.floor((y(a) - y(a0)) / (y(a1) - y(a0)) * 1440), 1440);
  return `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
};
// ce are și ce nu are încă o pagină cu sfaturi
export const checkAdvice = t => {
  const L = t.split('\n').map(x => x.trim()).filter(Boolean), n = words(t);
  return [
    ['Un titlu scurt, pe primul rând', L.length > 1 && words(L[0]) <= 10],
    ['Patru puncte, fiecare pe rândul lui, cu semnul exclamării: *Be polite!*', L.slice(1).filter(x => /!$/.test(x) && words(x) <= 8).length >= 4],
    ['Ce să nu faci: *Don\'t …* sau *Never …*', /\b(don['’]t|do not|never)\b/i.test(t)],
    ['Un sfat cu *Make sure you …*, *You should …* sau *You had better …*', /\b(make sure|should|had better|you['’]d better|ought to)\b/i.test(t)],
    ['Un adverb: *always*, *carefully*, *politely*…', /\b(always|carefully|politely|quickly|slowly|clearly|calmly|quietly)\b/i.test(t)],
    [`Între 80 și 120 de cuvinte (acum: ${n})`, n >= 80 && n <= 120],
  ];
};
// listă generică pentru textele scrise: R = [[cerință, regex], ...], plus numărul de cuvinte
export const checkText = (t, R, lo, hi) => [...R.map(([c, r]) => [c, r.test(t)]), [`Între ${lo} și ${hi} de cuvinte (acum: ${words(t)})`, words(t) >= lo && words(t) <= hi]];
// have to: s = subiectul, f = 0 afirmativ, 1 negativ, 2 întrebare
export const haveTo = (s, f, rest) => {
  const he = /^(he|she|it|my \w+[^s])$/i.test(s), S = s[0].toUpperCase() + s.slice(1), low = s === 'I' ? s : s[0].toLowerCase() + s.slice(1);
  return f === 0 ? `${S} ${he ? 'has' : 'have'} to ${rest}.` : f === 1 ? `${S} ${he ? "doesn't" : "don't"} have to ${rest}.` : `${he ? 'Does' : 'Do'} ${low} have to ${rest}?`;
};
