import { $, lesson, heroRows, mountCards, mountDialog, mountLab, mountOrder, mountSort, mountWrite } from './kit.js';
const quest = lesson('talking-about-feelings');
heroRows([
  ["I'm bored.", 'a boring film', '#5ad1ff', 'plictisit / plictisitor', 'bored', 'Tu simți: -ed. Filmul provoacă: -ing.'],
  ["I'm excited.", 'an exciting match', '#ffd23f', 'entuziasmat / palpitant', 'excited', "I'm excited: abia aștept. An exciting match: un meci palpitant."],
  ["I'm tired.", 'a tiring day', '#ff6b5e', 'obosit / obositor', 'tired', 'Ziua e obositoare, tu ești obosit.'],
  ["I'm surprised.", 'surprising news', '#4ade80', 'surprins / surprinzător', 'surprised', 'Aceeași regulă la orice pereche.'],
]);
mountCards($('#carti'), [
  ['excited', 'entuziasmat', '*excited about the trip*'], ['nervous', 'emoționat, cu emoții', 'Nu „nervos”: acela e *angry*.'], ['proud', 'mândru', '*proud of you*'], ['disappointed', 'dezamăgit', '/ˌdɪsəˈpɔɪntɪd/'], ['bored', 'plictisit', '*boring* = plictisitor'],
  ['relieved', 'ușurat', 'Când a trecut grija.'], ['upset', 'supărat, trist', '*Why are you upset?*'], ['scared', 'speriat', '*scared of dogs*'], ['confused', 'nedumerit', 'Când nu înțelegi.'], ['jealous', 'gelos, invidios', '/ˈdʒeləs/'],
]);
const A = [['tir', 'The race', 'Cursa', 'obositoare', 'obosit'], ['excit', 'The race', 'Cursa', 'palpitantă', 'entuziasmat'], ['bor', 'The speech', 'Discursul', 'plictisitor', 'plictisit'], ['confus', 'The map', 'Harta', 'greu de înțeles', 'nedumerit']];
mountLab($('#lab'), [['Adjectivul', A.map(a => `*${a[0]}-*`)], ['Despre cine', ['Ce simt eu', 'Cum e lucrul']]], (a, w) => { const [r, s, sr, l, om] = A[a]; return w ? { t: `${s} was ${r}ing.`, x: `${s} was ${r}ed.`, ro: `${sr} a fost ${l === 'greu de înțeles' ? 'greu de înțeles' : l}.`, e: 'Lucrul provoacă emoția: *-ing*.' } : { t: `I was ${r}ed.`, x: `I was ${r}ing.`, ro: `Eram ${om}.`, e: 'Tu simți: *-ed*.' }; });
mountSort($('#sort'), {
  bins: [['ed', '-ed'], ['ing', '-ing']],
  items: [['I was bor… in the queue.', 'ed', 'bored: eu simt.'], ['What an excit… final!', 'ing', 'exciting: finala provoacă.'], ['Mum was surpris… by the flowers.', 'ed', 'surprised: mama simte.'], ['Running is very tir….', 'ing', 'tiring: alergatul obosește.'], ["We're interest… in history.", 'ed', 'interested: noi simțim.'], ['It is an interest… book.', 'ing', 'interesting: cartea.'], ['The fans were disappoint….', 'ed', 'disappointed: suporterii simt.']],
});
mountDialog($('#chat'), [
  { who: 'You see Leo sitting alone.', says: '…', opts: [["Hi, Leo. What's the matter?", true, '*What\'s the matter?* = Ce s-a întâmplat?'], ["Hi, Leo. What's your problem?", false, 'Sună agresiv, ca o ceartă.'], ["Hi, Leo. You're boring.", false, 'Înseamnă „ești plictisitor”!']] },
  { who: 'Leo', says: 'We lost the final. And I missed a penalty.', opts: [["I'm sorry to hear that. You must feel disappointed.", true, 'Arăți că îl înțelegi.'], ["I'm sorry. It was my fault.", false, 'Nu tu ai ratat. *Sorry to hear that* arată compasiune.'], ['Great! How exciting!', false, 'E o veste proastă pentru el.']] },
  { who: 'Leo', says: 'Yes. Everyone is angry with me.', opts: [["I'm sure they aren't. How do you feel about the next match?", true, 'Îl liniștești și întrebi mai departe.'], ['Yes, I am angrying too.', false, '*angry* nu are formă cu -ing, iar replica nu ajută.'], ['How do you feeling?', false, 'Corect: *How do you feel?*']] },
  { who: 'Leo', says: 'A bit nervous. But I want to play.', opts: [["That's the spirit! I'm proud of you.", true, '*proud of* + persoana.'], ["I'm proud with you.", false, 'Prepoziția e *of*.'], ["You're very nervous. Calm down!", false, 'Aici *nervous* înseamnă „cu emoții”. Nu trebuie certat.']] },
  { who: 'Leo', says: 'Thanks. I feel better now.' },
]);
mountOrder($('#ordine'), [
  { ro: 'Cum te simți în legătură cu meciul?', w: ['How', 'do', 'you', 'feel', 'about', 'the match'], x: ['feeling'], e: 'După *do*, verbul e simplu.' },
  { ro: 'Sunt mândră de echipa mea.', w: ["I'm", 'proud', 'of', 'my team'], x: ['with'], e: '*proud of*.' },
  { ro: 'Eram plictisiți, pentru că filmul era plictisitor.', w: ['We', 'were', 'bored', 'because', 'the film', 'was', 'boring'], x: ['bore'], e: 'Noi: *-ed*. Filmul: *-ing*.' },
]);
mountWrite($('#scrieQ'), [
  ['*excited* sau *exciting*? *It was the most … match of the year.*', ['exciting'], 'Meciul provoacă emoția.'],
  ['Completează cu un cuvânt: *What\'s the …? You look sad.*', ['matter', "What's the matter?", 'problem'], '„Ce s-a întâmplat?”'],
  ['Completează cu un cuvânt: *I\'m scared … spiders.*', ['of', "I'm scared of spiders"], 'Aceeași prepoziție ca la *proud*.'],
]);
quest();
