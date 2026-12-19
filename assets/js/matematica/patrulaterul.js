import { $, cap, swap, setAttrs, mountSteps, lesson } from './kit.js';
import { mountSort } from '../sort.js';
const quest = lesson('patrulaterul', 10, ['patrulaterul', 'patrulaterul-convex', 'paralelogramul', 'linia-mijlocie', 'dreptunghiul', 'rombul', 'patratul', 'trapezul', 'perimetre-arii']);

/* ---------- Hero: arborele familiei ---------- */
{
  // nod: [id, text, x, y, culoare, părinți, condiția de pe săgeată]
  const N = [['n0', 'patrulater convex', 200, 66, '#e8edf7', []], ['n1', 'trapez', 90, 140, '#ff9f43', ['n0']], ['n2', 'paralelogram', 300, 140, '#5ad1ff', ['n0']],
    ['n3', 'dreptunghi', 220, 214, '#ffd23f', ['n2']], ['n4', 'romb', 350, 214, '#ff6b5e', ['n2']], ['n5', 'pătrat', 285, 286, '#4ade9b', ['n3', 'n4']]];
  const at = Object.fromEntries(N.map(n => [n[0], n]));
  const box = ([id, t, x, y, c]) => { const w = t.length * 9.2 + 22; return `<g class="${id}" opacity="0"><rect x="${x - w / 2}" y="${y - 17}" width="${w}" height="34" rx="17" fill="#1a2440" stroke="${c}" stroke-width="2.5"/><text x="${x}" y="${y + 6}" text-anchor="middle" font-size="16" font-weight="800" fill="${c}">${t}</text></g>`; };
  const edge = ([id, , x, y, c, ps]) => ps.map(p => `<line class="${id}" x1="${at[p][2]}" y1="${at[p][3] + 17}" x2="${x}" y2="${y - 17}" stroke="${c}" stroke-width="2.5" opacity="0"/>`).join('');
  $('#heroFam').innerHTML = N.map(edge).join('') + N.map(box).join('') +
    cap('f0', 'Rădăcina: suma unghiurilor 360°', '#e8edf7', 1, 200, 26) + cap('f1', 'O pereche sau două de paralele', '#5ad1ff', 0, 200, 26) +
    cap('f2', '+ unghi drept sau + laturi egale', '#ffd23f', 0, 200, 26) + cap('f3', 'Pătratul le moștenește pe toate', '#4ade9b', 0, 200, 26);
  const show = ids => ids.map(i => '.' + i).join(',');
  mountSteps($('#heroFam').parentElement, {
    steps: [
      ['Convex', 'Toate patrulaterele din unitate sunt convexe: unghiurile lor fac 360°.'],
      ['Paralele', 'Exact o pereche de laturi paralele: trapez. Două perechi: paralelogram.'],
      ['Cazuri', 'Paralelogram cu un unghi drept: dreptunghi. Cu două laturi alăturate egale: romb.'],
      ['Pătratul', 'Pătratul e și dreptunghi, și romb, deci are toate proprietățile de deasupra lui.'],
    ],
    build(tl) {
      tl.addLabel('s0').to(show(['n0']), { opacity: 1, duration: .5 }, 's0').to({}, { duration: .6 });
      tl.addLabel('s1'); tl.to(show(['n1', 'n2']), { opacity: 1, duration: .6, stagger: .2 }, 's1'); swap(tl, '#f0', '#f1', 's1');
      tl.addLabel('s2', '+=.5'); tl.to(show(['n3', 'n4']), { opacity: 1, duration: .6, stagger: .2 }, 's2'); swap(tl, '#f1', '#f2', 's2');
      tl.addLabel('s3', '+=.5'); tl.to(show(['n5']), { opacity: 1, duration: .6 }, 's3'); swap(tl, '#f2', '#f3', 's3');
      tl.addLabel('s4', '+=.6');
    },
    final() { setAttrs(show(N.map(n => n[0])), { opacity: 1 }); setAttrs('#f0', { opacity: 0 }); setAttrs('#f3', { opacity: 1 }); },
  });
}

mountSort($('#sortRec'), {
  bins: [['p', 'Orice paralelogram'], ['d', 'Dreptunghiul'], ['r', 'Rombul'], ['t', 'Trapezul isoscel']],
  items: [['diagonalele se înjumătățesc', 'p', 'Proprietatea paralelogramului, deci o au toate patru figurile din familia lui.'],
    ['unghiurile opuse sunt egale', 'p', 'O are orice paralelogram.'], ['laturile opuse sunt egale', 'p', 'O are orice paralelogram.'],
    ['toate unghiurile sunt drepte', 'd', 'Definiția, extinsă la toate unghiurile.'], ['diagonalele egale se înjumătățesc', 'd', 'Diagonale egale și același mijloc: dreptunghi.'],
    ['diagonalele sunt perpendiculare', 'r', 'Specific rombului (și pătratului).'], ['diagonala e bisectoare', 'r', 'Specific rombului (și pătratului).'], ['toate laturile sunt egale', 'r', 'Rombul.'],
    ['unghiurile de la bază sunt egale', 't', 'Trapezul isoscel.'], ['laturile neparalele sunt egale', 't', 'Definiția trapezului isoscel.']],
});

quest();
