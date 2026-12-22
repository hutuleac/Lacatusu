"""Generează testele cu notă (assets/data/engleza/teste-u4.js). Rulare: python3 tools/teste/teste_eng_u4.py"""
from ist_common import scrie
L = {"tinkering-school": "A school with real tools", "for-since": "for și since", "school-subjects": "School subjects", "asking-permission": "Asking permission", "brain-change": "Learning is brain change", "verbs-thinking": "Verbs about thinking", "articles": "a, an, the", "irregular-plurals": "Irregular plurals", "subject-verb": "Subject–verb agreement", "day-in-the-life": "A day in the life", "school-email": "Emailul despre școală"}
en = lambda *o: [f"*{x}*" for x in o]
A = [
 ("for-since", "Completează: *I have had this watch … my birthday.*", en("for", "since", "during", "ago"), 1, "Ziua de naștere e momentul de început."),
 ("articles", "Completează: *It takes … hour to get to school.*", en("a", "an", "some", "two"), 1, "*h* din *hour* nu se aude."),
 ("irregular-plurals", "Pluralul lui *goose* este:", en("gooses", "geese", "geeses", "goosen"), 1, "Ca *tooth, teeth*."),
 ("subject-verb", "Completează: *My uncle … in a bank.*", en("work", "works", "working", "workes"), 1, "*My uncle* = *he*."),
 ("asking-permission", "Cum ceri voie politicos?", en("Give me your ruler!", "I want your ruler.", "Could I borrow your ruler?", "Could I lend your ruler?"), 2, "*Could I* + *borrow* (iei cu împrumut)."),
 ("verbs-thinking", "*I wonder what he is doing* înseamnă:", ["„Știu ce face.”", "„Mă întreb ce face.”", "„Îmi amintesc ce face.”", "„Mă mir că face ceva.”"], 1, "*wonder* = a se întreba."),
 ("school-subjects", "La care materie înveți despre plante și animale?", en("Biology", "Geography", "Physics", "Drama"), 0, "Biologia e știința vieții."),
 ("day-in-the-life", "Completează: *We have Maths … Tuesdays.*", en("at", "in", "on", "by"), 2, "*on* + zi."),
 ("for-since", "Care propoziție spune că sunt profesor și acum?", en("I was a teacher for ten years.", "I have been a teacher for ten years.", "I was a teacher ten years ago.", "I had been a teacher."), 1, "Present perfect: a început în trecut și continuă."),
 ("school-email", "Care formulă încheie un email către un prieten?", en("Yours faithfully,", "Dear Sir,", "Take care,", "To whom it may concern,"), 2, "Celelalte sunt oficiale."),
 ("articles", "Care cuvânt este nenumărabil (uncountable)?", en("homework", "pencil", "lesson", "teacher"), 0, "*a lot of homework*, fără plural."),
 ("brain-change", "*Use it or lose it* este un sfat:", ["să exersezi regulat", "să nu împrumuți lucruri", "să cumperi mai puțin", "să arunci ce nu folosești"], 0, "Ce nu exersezi slăbește."),
]
B = [
 ("for-since", "După *since* pui momentul de început.", True, "*since Monday, since 2020*"),
 ("for-since", "*She has lived here since five years* este corect.", False, "Cinci ani e o durată: *for five years*."),
 ("articles", "*I like the music* e forma potrivită pentru „îmi place muzica, în general”.", False, "În general: *I like music.*"),
 ("irregular-plurals", "Pluralul lui *deer* este tot *deer*.", True, "Ca *sheep*."),
 ("subject-verb", "*Does she speak French?* este corect.", True, "-s e la *does*, iar verbul rămâne simplu."),
 ("school-subjects", "*I'm good at Art* înseamnă „sunt bun la desen”.", True, "*good at* + materia."),
 ("asking-permission", "*I'm afraid not* înseamnă „nu mi-e frică”.", False, "E un refuz politicos: „din păcate, nu”."),
 ("day-in-the-life", "*A quarter past ten* este 9:45.", False, "Este 10:15."),
 ("tinkering-school", "Dacă textul nu spune nimic despre o afirmație, răspunsul e *Doesn't say*.", True, "*False* e doar când textul spune contrariul."),
 ("verbs-thinking", "*To guess* înseamnă a răspunde fără să știi sigur.", True, "A ghici."),
]
C = [
 ("for-since", "I have known Alex ___ 2021. We have been in the same class ___ three years. ___ long have you known him?", ["since", "for", "How"], ["since", "for", "How", "When", "ago"], "Început, durată, apoi întrebarea *How long*."),
 ("articles", "I have ___ old bike and a new one. ___ new one is red. I love ___.", ["an", "The", "bikes"], ["an", "a", "The", "bikes", "the bikes are"], "*an* înaintea vocalei, *The* pentru că știm care, pluralul pentru „în general”."),
 ("subject-verb", "My brother ___ his homework at five. My parents ___ at six. Everybody ___ hungry then.", ["does", "come home", "is"], ["does", "do", "come home", "comes home", "is", "are"], "*he does, they come, everybody is*."),
 ("asking-permission", "– Can I ___ your phone? – Sorry, I ___ it now. – OK, no ___.", ["borrow", "need", "problem"], ["borrow", "lend", "need", "problem", "welcome"], "*borrow* = iei; motivul refuzului; „nicio problemă”."),
 ("school-email", "Hi Kate, Thanks ___ your email. ___ are 24 pupils in my class. What ___ you? Write soon, Dan", ["for", "There", "about"], ["for", "of", "There", "In", "about"], "*Thanks for*, *There are*, *What about you?*"),
]
D = [
 ("irregular-plurals", "Potrivește singularul cu pluralul.", ["knife", "woman", "child"], ["knives", "women", "children"], ["women", "children", "knives", "childs"], "Singular", "Plural", "Trei familii de plural.", "lr"),
 ("verbs-thinking", "Potrivește verbul cu sensul.", ["realise", "concentrate", "suppose"], ["a-și da seama", "a se concentra", "a presupune"], ["a presupune", "a realiza un proiect", "a-și da seama", "a se concentra"], "În engleză", "În română", "*realise* nu înseamnă „a realiza un proiect”.", "l"),
 ("asking-permission", "Potrivește replica cu ce face vorbitorul.", ["May I go out?", "Go ahead.", "I'm afraid not."], ["cere voie", "dă voie", "refuză"], ["refuză", "cere voie", "dă voie", "mulțumește"], "Replica", "Ce face", "Întrebare, acord, refuz.", "l"),
 ("day-in-the-life", "Potrivește ora.", ["half past four", "a quarter to four", "a quarter past four"], ["4:30", "3:45", "4:15"], ["4:15", "4:30", "4:45", "3:45"], "În cuvinte", "În cifre", "*past* = după, *to* = până la.", "l"),
 ("school-subjects", "Potrivește materia cu numele românesc.", ["PE", "History", "Chemistry"], ["educație fizică", "istorie", "chimie"], ["chimie", "educație fizică", "fizică", "istorie"], "În engleză", "În română", "*Physics* e fizica, *PE* e educația fizică.", "l"),
]
E_ = [
 ("w", "for-since", "Scrie în engleză: „Locuiesc aici de doi ani.” Începe cu *I*.", ["I have lived here for two years.", "I have lived here for 2 years.", "I have been living here for two years.", "I have been living here for 2 years."], "*have lived* + *for* + durată."),
 ("w", "irregular-plurals", "Scrie în engleză: „trei șoareci”.", ["three mice", "3 mice"], "Pluralul lui *mouse* e *mice*."),
 ("w", "subject-verb", "Pune verbul *study* la forma potrivită: *Maria … English every day.*", ["studies", "Maria studies English every day."], "Consoană + *y* devine *-ies*."),
 ("w", "asking-permission", "Completează cu un singur cuvânt: *Can I … your pen? I'll give it back tomorrow.* (iei cu împrumut)", ["borrow", "Can I borrow your pen?"], "*borrow* = a lua cu împrumut."),
 ("w", "articles", "Scrie articolul potrivit: *Mum bought … umbrella yesterday.*", ["an", "Mum bought an umbrella yesterday."], "Începe cu un sunet de vocală."),
 ("w", "for-since", "Scrie participiul verbului *see*: *I haven't … Tom since Monday.*", ["seen", "I haven't seen Tom since Monday."], "*see, saw, seen*"),
 ("w", "school-subjects", "Completează cu un cuvânt: *Are you interested … Music?*", ["in", "Are you interested in Music?"], "*interested in*"),
 ("w", "irregular-plurals", "Corectează cuvântul greșit: *The peoples are happy.* Scrie doar cuvântul corect.", ["people", "The people are happy."], "*people* e deja la plural."),
]
scrie(4, "The ways we learn", L, A, B, C, D, E_, materie="engleza", pre="en")
