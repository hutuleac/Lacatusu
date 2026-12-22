import { $, $$, lesson, layers, lay, box, tx, seg, val, say, mountSort, mountWrite } from './kit.js';
import { third } from './gram.js';
const quest = lesson('subject-verb');
const Y = '#ffd23f', B = '#5ad1ff';
const S = (x, y, c) => `<circle cx="${x}" cy="${y}" r="17" fill="${c}"/>` + tx(x, y + 6, 's', '#0b1020', 20);

layers('hero',
  lay(0, box(110, 110, 120, 'Carrots', B, 42, 18) + box(270, 110, 150, 'taste good.', '#a9b4c9', 42, 18)) + lay(1, S(166, 84, Y)) +
  lay(2, box(110, 210, 120, 'Sugar', B, 42, 18) + box(270, 210, 150, 'tastes good.', '#a9b4c9', 42, 18)) + lay(3, S(248, 184, Y) + tx(200, 280, 'un singur s', '#e8edf7', 18)),
  [['Plural: they'], ['s la substantiv', Y], ['Singular: it'], ['s la verb', Y]],
  [['Carrots', 'Morcovii sunt mai mulți: they.'], ['-s la subiect', 'La plural, -s stă la substantiv, iar verbul rămâne simplu: taste.'], ['Sugar', 'Zahărul e unul singur: it.'], ['-s la verb', 'La he, she, it, -s trece la verb: tastes.']]);
{
  const V = [['play', 'football'], ['watch', 'films'], ['study', 'English'], ['go', 'home early'], ['have', 'a bike'], ['do', 'homework in the evening'], ['need', 'more sleep']];
  const SUB = ['I', 'Ana', 'My friends', 'Everybody'];
  let k = 0;
  const why = (v, s) => !s ? 'Fără -s: subiectul e *I* sau plural.' : v === 'have' ? '*have* devine *has*.' : /^(go|do)$/.test(v) ? 'La *go* și *do* adaugi *-es*.' : /(ch|sh|s|x)$/.test(v) ? 'După *ch, sh, s, x* adaugi *-es*.' : /[^aeiou]y$/.test(v) ? 'Consoană + *y*: devine *-ies*.' : /y$/.test(v) ? 'Vocală + *y*: doar *-s*.' : 'Regula obișnuită: *-s*.';
  const draw = spoken => {
    const i = val('subj'), s = i === 1 || i === 3, [v, r] = V[k], t = `${SUB[i]} ${s ? third(v) : v} ${r}.`;
    $('#verb').innerHTML = V.map(([x], j) => `<button class="chip" lang="en" data-j="${j}" aria-pressed="${j === k}">${x}</button>`).join('');
    $$('#verb .chip').forEach(b => b.onclick = () => { k = +b.dataset.j; draw(true); $(`#verb [data-j="${k}"]`).focus({ preventScroll: true }); });
    $('#svTxt').innerHTML = `<b lang="en" class="en">${t}</b><br>${why(v, s).replace(/\*([^*]+)\*/g, '<span lang="en" class="en">$1</span>')}${i === 3 ? ' *Everybody* înseamnă „toată lumea”: singular, ca în română.'.replace(/\*([^*]+)\*/, '<span lang="en" class="en">$1</span>') : ''}`;
    if (spoken) say(t);
  };
  seg('subj', () => draw(true)); draw();
}
mountSort($('#sort'), {
  bins: [['is', '… is'], ['are', '… are']],
  items: [['The news', 'is', 'news e la singular în engleză.'], ['Maths', 'is', 'Materiile sunt la singular.'], ['Everybody', 'is', 'Ca „toată lumea” în română.'], ['The milk', 'is', 'Nenumărabil: it.'], ['My homework', 'is', 'Nenumărabil: it.'],
    ['People', 'are', 'people e plural: they.'], ['The children', 'are', 'Pluralul lui child.'], ['My brother and I', 'are', 'Noi: we are.'], ['The mice', 'are', 'Pluralul lui mouse.'], ['My jeans', 'are', 'Blugii sunt la plural și în engleză.']],
});
mountWrite($('#scrieQ'), [
  ['*Water … at 100 °C.* (*boil*, la nivelul mării)', ['boils', 'Water boils at 100 °C'], '*Water* = *it*.'], ['*My parents … in a hospital.* (*work*)', ['work', 'My parents work in a hospital'], '*Parents* = *they*, fără -s la verb.'],
  ['*She … her teeth every morning.* (*brush*)', ['brushes', 'She brushes her teeth every morning'], 'După *sh* adaugi *-es*.'], ['*He … not like fish.* (*do*)', ['does', 'He does not like fish', "He doesn't like fish"], '*-s* trece la *do*.'],
]);
quest();
