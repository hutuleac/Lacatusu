"""Generează testele cu notă (assets/data/engleza/teste-u9.js). Rulare: python3 tools/teste/teste_eng_u9.py"""
from ist_common import scrie
en = lambda *o: [f"*{x}*" for x in o]
L = {"world-today": "The world today", "future-forms": "Patru feluri de viitor", "question-tags": "Question tags", "so-neither": "So do I, Neither do I", "future-time": "Future time expressions", "arranging-a-party": "Arranging a party", "checking-information": "Checking information", "life-in-the-future": "Life in the future", "invitation": "Invitația"}
A = [
 ("future-forms", "Biletele sunt cumpărate. Completează: *We … to Spain on Monday.*", en("fly every", "are flying", "flew", "flying"), 1, "Plan fixat."),
 ("question-tags", "Completează: *You're Leo's sister, …?*", en("don't you", "aren't you", "are you", "isn't it"), 1, "*are* → *aren't*."),
 ("so-neither", "*I don't like rain.* Nici tu. Ce spui?", en("So do I.", "Neither do I.", "Neither am I.", "Me too."), 1, "Negativ, cu *do*."),
 ("future-time", "Completează: *The bus comes … five minutes.*", en("after", "in", "by the", "on"), 1, "*in* + durata."),
 ("world-today", "Cum se spune 4 000 000?", en("four millions", "four million", "four thousand", "four billion"), 1, "Fără -s."),
 ("arranging-a-party", "Completează: *… I make some sandwiches?*", en("Will to", "Shall", "Do", "Am"), 1, "Te oferi și întrebi."),
 ("checking-information", "Cum scrii 15?", en("fiveteen", "fifteen", "fifty", "fiftheen"), 1, "*fif-*, nu *five-*."),
 ("life-in-the-future", "Completează: *In 2080, cars will … fly.*", en("can", "be able to", "able", "to can"), 1, "După *will*: *be able to*."),
 ("invitation", "Completează: *Would you like … to my party?*", en("come", "to come", "coming", "came"), 1, "*would like to* + verb."),
 ("future-forms", "Sună cineva la ușă. Ce spui?", en("I'll go!", "I go every day!", "I'm going on Monday!", "I went!"), 0, "Hotărâre pe loc."),
 ("question-tags", "Completează: *Mara doesn't drive, …?*", en("doesn't she", "does she", "is she", "does Mara"), 1, "Negativ → afirmativ, cu pronume."),
 ("so-neither", "*I'm nervous.* Și tu. Ce spui?", en("So do I.", "So am I.", "Neither am I.", "So I nervous."), 1, "Copiezi *am*."),
]
B = [
 ("future-forms", "Pentru orarul unui tren se folosește des present simple.", True, "*The train leaves at six.*"),
 ("question-tags", "*You live here, isn't it?* este corect.", False, "*You live here, don't you?*"),
 ("so-neither", "*So I am* și *So am I* înseamnă la fel.", False, "„Și eu” e *So am I*."),
 ("future-time", "*By Tuesday* înseamnă „cel târziu marți”.", True, "Un termen."),
 ("world-today", "*Eight billion* înseamnă opt miliarde.", True, "Nu „opt bilioane”."),
 ("arranging-a-party", "Se spune *make a party*.", False, "*have a party*"),
 ("checking-information", "*Forty* se scrie fără *u*.", True, "Deși *four* are *u*."),
 ("life-in-the-future", "Watkins a ghicit că vom avea telefoane fără fir.", True, "A scris-o în 1900."),
 ("invitation", "*I'd love to, but I can't* e un refuz politicos.", True, "„Mi-ar plăcea, dar nu pot.”"),
 ("life-in-the-future", "*People will can live on Mars* este corect.", False, "*will be able to live*"),
]
C = [
 ("future-forms", "Our plane ___ at nine. We're ___ my uncle at the airport. Oh, your bag looks heavy. I'll ___ it!", ["lands", "meeting", "carry"], ["lands", "meeting", "carry", "land", "carrying"], "Orar, plan fixat, ofertă."),
 ("question-tags", "You're Ion, ___ you? You can't swim, ___ you? And you live near the pool, ___ you?", ["aren't", "can", "don't"], ["aren't", "can", "don't", "can't", "isn't"], "*are, can't, live*: semnul se schimbă."),
 ("so-neither", "– I've got a dog. – So ___ I. – I don't like cats. – ___ do I. – I'm allergic to them. – So ___ I!", ["have", "Neither", "am"], ["have", "Neither", "am", "do got", "So"], "Copiezi verbul."),
 ("arranging-a-party", "We're ___ a party for Ema. ___ you make a cake? I'll ___ the balloons.", ["having", "Could", "buy"], ["having", "Could", "buy", "making", "Shall"], "*have a party, Could you, I'll*."),
 ("future-time", "I'm busy today, but I'm free ___ tomorrow. Let's meet the ___ after tomorrow ___ six o'clock!", ["from", "day", "at"], ["from", "day", "at", "on", "next"], "*from tomorrow, the day after tomorrow, at six*."),
]
D = [
 ("question-tags", "Potrivește propoziția cu întrebarea.", ["She's nice,", "They came,", "You can't ski,"], ["isn't she?", "didn't they?", "can you?"], ["didn't they?", "can you?", "isn't she?", "isn't it?"], "Propoziția", "Întrebarea", "Verbul, semnul, pronumele.", "lr"),
 ("so-neither", "Potrivește propoziția cu acordul.", ["I like it.", "I'm not tired.", "I went home."], ["So do I.", "Neither am I.", "So did I."], ["Neither am I.", "So did I.", "So do I.", "Neither did I."], "Prietenul", "Tu", "Copiezi auxiliarul.", "lr"),
 ("future-time", "Potrivește expresia cu sensul ei.", ["in a month", "tonight", "next year"], ["peste o lună", "diseară", "anul viitor"], ["diseară", "anul viitor", "acum o lună", "peste o lună"], "Expresia", "Sensul", "Acum o lună: *a month ago*.", "l"),
 ("world-today", "Potrivește cuvântul cu sensul lui.", ["a mayor", "a bench", "a guess"], ["un primar", "o bancă în parc", "o presupunere"], ["o bancă în parc", "o presupunere", "un major", "un primar"], "În engleză", "În română", "*a mayor* conduce orașul.", "l"),
 ("future-forms", "Potrivește propoziția cu sensul ei.", ["I'm meeting Ana at six.", "I'm going to learn chess.", "I'll open the window."], ["plan fixat", "intenție", "hotărâre pe loc"], ["intenție", "hotărâre pe loc", "plan fixat", "orar"], "Propoziția", "Ce arată", "Orar: *The film starts at six.*", "l"),
]
E_ = [
 ("w", "question-tags", "Scrie întrebarea de confirmare: *It was fun, …?*", ["wasn't it", "It was fun, wasn't it?"], "*was* → *wasn't*."),
 ("w", "so-neither", "Ești de acord: *I can't sleep. – Neither …*", ["can I", "Neither can I."], "*can't* → *can*."),
 ("w", "future-forms", "Orar: *The shop … (close) at ten tonight.*", ["closes", "The shop closes at ten tonight."], "Present simple, cu -s."),
 ("w", "future-time", "Scrie în engleză: „peste două zile”.", ["in two days", "in 2 days"], "*in* + durata."),
 ("w", "checking-information", "Scrie în litere: 14.", ["fourteen"], "Cu *u*, spre deosebire de *forty*."),
 ("w", "invitation", "Completează cu un cuvânt: *Let me know … Friday, please.* (cel târziu)", ["by", "Let me know by Friday, please."], "Termen."),
 ("w", "life-in-the-future", "Completează cu un cuvânt: *They lived there ten years ….* (acum zece ani)", ["ago", "They lived there ten years ago."], "La trecut."),
 ("w", "arranging-a-party", "Oferă-te cu *I'll*: aduci muzica. *… the music.*", ["I'll bring", "I will bring", "I'll bring the music.", "I will bring the music."], "*bring* = a aduce."),
]
scrie(9, "News from the future", L, A, B, C, D, E_, materie="engleza", pre="en")
