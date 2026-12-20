import { $, cap, swap, setAttrs, mountSteps, lesson } from './kit.js';
import { mountSort } from '../sort.js';
const quest = lesson('reale-recap', 10, ['reale-recap', 'radacina-patrata', 'radicali', 'numere-reale', 'modul-ordonare', 'operatii-reale', 'medii']);

/* ---------- Hero: √48 prin toată unitatea ---------- */
{
  const line = (cls, y, t, c) => `<text class="${cls}" x="200" y="${y}" text-anchor="middle" font-size="19" font-weight="800" fill="${c}" opacity="0">${t}</text>`;
  $('#heroU1').innerHTML = `<text x="200" y="100" text-anchor="middle" font-size="40" font-weight="800" fill="#e8edf7">√48</text>` +
    line('v0', 150, '= √(16 · 3) = 4√3', '#5ad1ff') + line('v1', 190, '36 < 48 < 49, deci 6 < √48 < 7', '#ffd23f') +
    line('v2', 230, 'irațional: 48 nu e pătrat perfect', '#ff6b5e') + line('v3', 270, 'media geometrică a lui 4 și 12', '#4ade9b') +
    cap('c0', 'Factori sub radical', '#5ad1ff', 0, 200, 40) + cap('c1', 'Estimarea', '#ffd23f', 0, 200, 40) +
    cap('c2', 'Mulțimea', '#ff6b5e', 0, 200, 40) + cap('c3', 'Medii', '#4ade9b', 0, 200, 40);
  mountSteps($('#heroU1').parentElement, {
    steps: [
      ['Simplifică', '48 = 16 · 3, iar 16 e pătrat perfect: √48 = 4√3.'],
      ['Estimează', '48 e între pătratele perfecte 36 și 49, deci √48 e între 6 și 7, foarte aproape de 7.'],
      ['Clasifică', '48 nu e pătrat perfect, deci √48 e irațional: aparține lui ℝ \\ ℚ.'],
      ['Medie', '4 · 12 = 48, deci √48 e media geometrică a lui 4 și 12. Media lor aritmetică, 8, e mai mare.'],
    ],
    build(tl) {
      tl.addLabel('s0').to('.v0,#c0', { opacity: 1, duration: .6 }, 's0').to({}, { duration: .5 });
      tl.addLabel('s1'); tl.to('.v1', { opacity: 1, duration: .6 }, 's1'); swap(tl, '#c0', '#c1', 's1');
      tl.addLabel('s2', '+=.5'); tl.to('.v2', { opacity: 1, duration: .6 }, 's2'); swap(tl, '#c1', '#c2', 's2');
      tl.addLabel('s3', '+=.5'); tl.to('.v3', { opacity: 1, duration: .6 }, 's3'); swap(tl, '#c2', '#c3', 's3');
      tl.addLabel('s4', '+=.6');
    },
    final() { setAttrs('.v0,.v1,.v2,.v3,#c3', { opacity: 1 }); },
  });
}

mountSort($('#sortU1'), {
  bins: [['2', '2'], ['r', '2√3'], ['s', '√2'], ['q', '3√2']],
  items: [['√4', '2', '2² = 4.'], ['|−2|', '2', 'Modulul lui −2 e distanța până la 0.'], ['√2 · √2', '2', '(√2)² = 2.'],
    ['√12', 'r', '12 = 4 · 3.'], ['6/√3', 'r', '6√3 : 3 = 2√3.'], ['media geometrică a lui 2 și 6', 'r', '√12 = 2√3.'],
    ['2/√2', 's', '2√2 : 2 = √2.'], ['√8 − √2', 's', '2√2 − √2 = √2.'],
    ['√18', 'q', '18 = 9 · 2.'], ['√2 + √8', 'q', '√2 + 2√2 = 3√2.']],
});

quest();
