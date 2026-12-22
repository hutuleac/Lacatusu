// Constructorii de întrebări, comuni băncilor de engleză
export const mcq = (id, q, o, a, e) => ({ id, t: 'mcq', q, o, a, e });
export const men = (id, q, o, a, e) => mcq(id, q, o.map(x => `*${x}*`), a, e); // variante în engleză
export const tf = (id, q, a, e) => ({ id, t: 'tf', q, a, e });
export const wr = (id, q, a, e) => ({ id, t: 'write', q, a: [].concat(a), e }); // a: toate răspunsurile acceptate
export const mt = (id, q, pairs, e, en = 'l') => ({ id, t: 'match', q, pairs, e, en });
