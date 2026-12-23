// Constructorii de întrebări, comuni băncilor de limbi străine
// Răspunsul corect se mută pe un loc dat de numărul din id, ca să nu stea mereu pe B; șirurile de numere rămân în ordine
export const mcq = (id, q, o, a, e) => {
  if (o.every(x => /^\W*\d/.test(x))) return { id, t: 'mcq', q, o, a, e };
  const ult = x => /^(amândouă|ambele|niciuna|toate se aud)$/.test(x), alte = o.filter((_, i) => i !== a);
  const rest = [...alte.filter(x => !ult(x)), ...alte.filter(ult)]; // „amândouă” și „niciuna” rămân la coadă
  const k = [...id].reduce((s, c) => s + c.charCodeAt(0), 0) % (o.length - alte.filter(ult).length);
  return { id, t: 'mcq', q, o: [...rest.slice(0, k), o[a], ...rest.slice(k)], a: k, e };
};
export const men = (id, q, o, a, e) => mcq(id, q, o.map(x => `*${x}*`), a, e); // variante în engleză
export const tf = (id, q, a, e) => ({ id, t: 'tf', q, a, e });
export const wr = (id, q, a, e) => ({ id, t: 'write', q, a: [].concat(a), e }); // a: toate răspunsurile acceptate
export const mt = (id, q, pairs, e, en = 'l') => ({ id, t: 'match', q, pairs, e, en });
