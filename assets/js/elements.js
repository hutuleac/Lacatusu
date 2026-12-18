// Date și reguli pure pentru atom (fără DOM), ca să poată fi testate.
export const ELEMENTS = [
  null,
  ['H','hidrogen',0],['He','heliu',2],['Li','litiu',4],['Be','beriliu',5],['B','bor',6],
  ['C','carbon',6],['N','azot',7],['O','oxigen',8],['F','fluor',10],['Ne','neon',10],
  ['Na','sodiu',12],['Mg','magneziu',12],['Al','aluminiu',14],['Si','siliciu',14],['P','fosfor',16],
  ['S','sulf',16],['Cl','clor',18],['Ar','argon',22],['K','potasiu',20],['Ca','calciu',20],
];
export const MAX_Z = 20;

export const element = z => {
  const e = ELEMENTS[z];
  return e ? { z, sym: e[0], name: e[1], n: e[2] } : null;
};

// Straturile K, L, M, N umplute 2, 8, 8, 2 (modelul din manual pentru Z ≤ 20).
export function shells(electrons) {
  const cap = [2, 8, 8, 2], out = [];
  let left = Math.max(0, electrons);
  for (const c of cap) { if (!left) break; const k = Math.min(c, left); out.push(k); left -= k; }
  return out;
}

export function describe(p, n, e) {
  const el = element(p);
  const charge = p - e;
  return {
    el,
    A: p + n,
    charge,
    kind: !p ? 'nimic' : charge === 0 ? 'atom' : charge > 0 ? 'ion pozitiv' : 'ion negativ',
    chargeLabel: charge === 0 ? '' : (Math.abs(charge) > 1 ? Math.abs(charge) : '') + (charge > 0 ? '+' : '−'),
  };
}
