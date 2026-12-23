"""Generează testele cu notă (assets/data/franceza/teste-u1.js). Rulare: python3 tools/teste/teste_fr_u1.py"""
from ist_common import scrie
fr = lambda *o: [f"*{x}*" for x in o]
L = {"au-marche": "La piață", "exprimer-quantite": "Cantitatea", "les-commerces": "Magazinele", "les-aliments": "Alimentele", "article-partitif": "Articolul partitiv", "adverbes-quantite": "Mult, puțin, prea mult", "verbe-devoir": "Devoir", "lire-les-courses": "Citim: lista uitată", "gouts-de-france": "Gusturi din Franța", "une-specialite": "Povestea unei specialități"}
A = [
 ("article-partitif", "Completează: *Je prends … confiture.*", fr("du", "de la", "de l'", "de"), 1, "Feminin."),
 ("article-partitif", "Completează: *Il ne mange pas … viande.*", fr("de la", "de", "la", "du"), 1, "Negație: *de*."),
 ("exprimer-quantite", "Completează: *un litre … lait*", fr("du", "des", "de", "le"), 2, "Cantitate + *de*"),
 ("adverbes-quantite", "Completează: *Il y a trop … bruit.*", fr("du", "de", "des", "le"), 1, "*trop de*"),
 ("verbe-devoir", "Completează: *Vous … payer.*", fr("doivez", "devez", "doivent", "dois"), 1, "*dev-* + *ez*"),
 ("les-commerces", "Completează: *Je vais … la pharmacie.*", fr("à", "au", "chez", "de le"), 0, "Magazin: *à la*."),
 ("les-aliments", "*La pastèque* este:", ["pasta de dinți", "pepenele verde", "piersica", "varza"], 1, "Pepenele galben: *le melon*."),
 ("au-marche", "La piață, *C'est tout ?* înseamnă:", ["Asta e tot?", "E scump?", "Sunteți bine?", "E proaspăt?"], 0, "*tout* = tot."),
 ("article-partitif", "Care e corectă?", fr("J'aime du lait.", "J'aime le lait.", "J'aime de lait.", "J'aime lait."), 1, "*aimer* + *le*"),
 ("les-commerces", "Unde cumperi carne?", fr("à la librairie", "à la crémerie", "à la boucherie", "à la pâtisserie"), 2, "Măcelăria."),
 ("verbe-devoir", "*On ne doit pas courir* înseamnă:", ["Nu e voie să alergi.", "Nu poți alerga repede.", "Trebuie să alergi.", "Nu-ți place să alergi."], 0, "Interdicție."),
 ("adverbes-quantite", "Care e corectă?", fr("beaucoup des amis", "beaucoup d'amis", "beaucoup amis", "beaucoup de les amis"), 1, "Vocală: *d'*."),
]
B = [
 ("article-partitif", "*Je bois de l'eau* este corect.", True, "*eau* începe cu vocală."),
 ("exprimer-quantite", "*Un kilo des pommes* este corect.", False, "*un kilo de pommes*"),
 ("les-commerces", "*La librairie* este biblioteca.", False, "Este librăria."),
 ("les-aliments", "*Le miel* este mierea.", True, "Masculin în franceză."),
 ("verbe-devoir", "După *devoir* vine infinitivul, fără *de*.", True, "*Je dois partir.*"),
 ("adverbes-quantite", "*Trop* înseamnă „destul”.", False, "Înseamnă „prea”."),
 ("gouts-de-france", "Bagheta conține făină, apă, sare și drojdie.", True, "Patru ingrediente."),
 ("au-marche", "Un client întreabă de obicei *Et avec ceci ?*", False, "Vânzătorul întreabă."),
 ("les-aliments", "*Les petits pois* sunt boabele de mazăre.", True, "Mereu la plural în rețete."),
 ("exprimer-quantite", "*Une tranche* este o felie.", True, "*une tranche de jambon*"),
]
C = [
 ("article-partitif", "Au dîner, je mange ___ salade et je bois ___ eau, mais je ne prends pas ___ dessert.", ["de la", "de l'", "de"], ["de la", "de l'", "de", "du", "des"], "Feminin, vocală, negație."),
 ("exprimer-quantite", "Je voudrais une ___ d'eau, une ___ de jambon et une ___ d'œufs.", ["bouteille", "tranche", "douzaine"], ["bouteille", "tranche", "douzaine", "pot", "litre"], "Fiecare are ambalajul lui."),
 ("verbe-devoir", "Je ___ partir, mais mes sœurs ___ rester. Et vous, vous ___ rentrer ?", ["dois", "doivent", "devez"], ["dois", "doivent", "devez", "doit", "devons"], "*je, elles, vous*"),
 ("les-commerces", "Le ___ vend du pain, le ___ vend de la viande et à la ___, on trouve du poisson.", ["boulanger", "boucher", "poissonnerie"], ["boulanger", "boucher", "poissonnerie", "librairie", "boulangerie"], "Omul în *-er*, magazinul în *-erie*."),
 ("au-marche", "Je ___ un kilo de pêches. Ça ___ combien ? Trois euros ? ___ cinq euros.", ["voudrais", "fait", "Voilà"], ["voudrais", "fait", "Voilà", "font", "voudrait"], "Ceri, întrebi prețul, plătești."),
]
D = [
 ("les-aliments", "Potrivește alimentul cu traducerea.", ["la fraise", "le poireau", "le beurre"], ["căpșuna", "prazul", "untul"], ["prazul", "untul", "căpșuna", "peștele"], "În franceză", "În română", "Peștele: *le poisson*.", "l"),
 ("les-commerces", "Potrivește magazinul cu ce vinde.", ["la boulangerie", "la poissonnerie", "la crémerie"], ["une baguette", "du saumon", "du fromage"], ["du saumon", "du fromage", "une baguette", "du bœuf"], "Magazinul", "Produsul", "*du bœuf*: la *la boucherie*.", "lr"),
 ("adverbes-quantite", "Potrivește adverbul cu sensul.", ["assez", "trop", "peu"], ["destul", "prea mult", "puțin"], ["prea mult", "puțin", "destul", "niciodată"], "În franceză", "În română", "Niciodată: *jamais*.", "l"),
 ("verbe-devoir", "Potrivește persoana cu forma.", ["tu", "nous", "ils"], ["dois", "devons", "doivent"], ["devons", "doivent", "dois", "doit"], "Persoana", "Forma", "*il doit*", "lr"),
 ("exprimer-quantite", "Potrivește cuvântul cu traducerea.", ["un pot", "un morceau", "une bouteille"], ["un borcan", "o bucată", "o sticlă"], ["o bucată", "o sticlă", "un borcan", "o felie"], "În franceză", "În română", "O felie: *une tranche*.", "l"),
]
E_ = [
 ("w", "article-partitif", "*Tu manges … poisson ?*", ["du", "Tu manges du poisson"], "Masculin."),
 ("w", "article-partitif", "Pune la negativ: *Je bois du café.*", ["Je ne bois pas de café"], "*du* devine *de*."),
 ("w", "verbe-devoir", "*Nous … (devoir) attendre.*", ["devons", "Nous devons attendre"], "*dev-* + *ons*"),
 ("w", "exprimer-quantite", "Completează: *un paquet … biscuits*", ["de", "un paquet de biscuits"], "Doar *de*."),
 ("w", "les-commerces", "Completează cu un cuvânt: *Papa va … le boucher.*", ["chez", "Papa va chez le boucher"], "Persoană."),
 ("w", "les-aliments", "Scrie în franceză, cu articolul *le*: „untul”.", ["le beurre"], "Masculin."),
 ("w", "adverbes-quantite", "Completează cu un cuvânt: *Merci … !* („mult”)", ["beaucoup", "Merci beaucoup"], "Lângă un verb sau *merci*, fără *de*."),
 ("w", "verbe-devoir", "*Les élèves … (devoir) écouter.*", ["doivent", "Les élèves doivent écouter"], "*ils doivent*"),
]
scrie(1, "On fait les courses !", L, A, B, C, D, E_, materie="franceza", pre="fr")
