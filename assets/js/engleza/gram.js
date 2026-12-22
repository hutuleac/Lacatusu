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
