"""Generează testele cu notă (assets/data/franceza/teste-u5.js). Rulare: python3 tools/teste/teste_fr_u5.py"""
from ist_common import scrie
fr = lambda *o: [f"*{x}*" for x in o]
L = {"accro-portable": "Accro la telefon", "exprimer-intention": "Intenții și planuri", "ordinateur-internet": "Calculatorul", "portable-textos": "Mesaje și prescurtări", "feminin-noms": "Femininul substantivelor", "pluriel-noms": "Pluralul substantivelor", "futur-simple": "Viitorul simplu", "verbe-pouvoir": "Pouvoir", "lire-le-numerique": "Citim: telefonul făcut acasă", "youtubeurs": "Youtuberii preferați", "mon-appli-video": "Aplicația mea"}
A = [
 ("futur-simple", "Completează: *Nous … (aller) au cinéma samedi prochain.*", fr("allerons", "irons", "iront", "allons-y"), 1, "*ir-* + *ons*"),
 ("verbe-pouvoir", "Completează: *Tu … fermer la fenêtre ?*", fr("peut", "peux", "peuvent", "pouvez"), 1, "*tu* → *-x*"),
 ("pluriel-noms", "Pluralul lui *un animal*:", fr("des animals", "des animaux", "des animales", "des animeaux"), 1, "*-al → -aux*"),
 ("feminin-noms", "Femininul lui *un acteur*:", fr("une acteuse", "une acteure", "une actrice", "une action"), 2, "*-teur → -trice*"),
 ("exprimer-intention", "Completează: *J'ai l'intention … rester ici.*", fr("à", "de", "pour", "du"), 1, "*avoir l'intention de*"),
 ("ordinateur-internet", "*Une imprimante* este:", ["o imprimantă", "o tastatură", "o amprentă", "un ecran"], 0, "De la *imprimer*."),
 ("portable-textos", "*A+* înseamnă:", ["nota maximă", "pe mai târziu", "ajutor", "adaugă"], 1, "*à plus tard*"),
 ("accro-portable", "Completează: *Je passe deux heures … mon portable.*", fr("sur", "à", "en", "chez"), 0, "*passer du temps sur*"),
 ("futur-simple", "Care verb e la viitor?", fr("il fait", "il a fait", "il fera", "il faisait"), 2, "*fer-* + *a*"),
 ("pluriel-noms", "Care plural e greșit?", fr("des souris", "des gâteaux", "des chevals", "des écrans"), 2, "Corect: *des chevaux*."),
 ("mon-appli-video", "Completează: *Elle est facile … utiliser.*", fr("de", "à", "pour", "en"), 1, "*facile à* + infinitiv"),
 ("exprimer-intention", "Care e politicoasă?", fr("Je veux de l'eau !", "Je voudrais de l'eau.", "De l'eau !", "Je prends ton eau."), 1, "*je voudrais*"),
]
B = [
 ("futur-simple", "*Je serai* înseamnă „voi fi”.", True, "Viitorul lui *être*."),
 ("verbe-pouvoir", "*Ils pouvent* este corect.", False, "*ils peuvent*"),
 ("feminin-noms", "Femininul lui *un vendeur* este *une vendeuse*.", True, "*vendre → -euse*"),
 ("pluriel-noms", "*Un œil, des yeux* este corect.", True, "Neregulat."),
 ("ordinateur-internet", "*Le clavier* este mouse-ul.", False, "Tastatura."),
 ("exprimer-intention", "*Je vais partir* arată un plan apropiat.", True, "*aller* + infinitiv"),
 ("youtubeurs", "O informație populară e mereu adevărată.", False, "Se verifică la a doua sursă."),
 ("portable-textos", "*Un appel* este un mesaj scris.", False, "Un apel. Mesajul: *un texto*."),
 ("lire-le-numerique", "*Environ* înseamnă „aproximativ”.", True, "*environ trente euros*"),
 ("accro-portable", "*Allumer* și *éteindre* sunt opuse.", True, "a porni / a stinge"),
]
C = [
 ("futur-simple", "Demain, je ___ à la mer, nous ___ une glace et tu ___ content.", ["serai", "mangerons", "seras"], ["serai", "mangerons", "seras", "mangeront", "sera"], "Terminațiile *-ai, -ons, -as*."),
 ("verbe-pouvoir", "Je ___ venir, mais mes parents ne ___ pas. Vous ___ m'attendre ?", ["peux", "peuvent", "pouvez"], ["peux", "peuvent", "pouvez", "peut", "pouvons"], "*je, ils, vous*"),
 ("pluriel-noms", "Le chat chasse les ___. Paul joue à deux ___ vidéo et regarde trois ___ en même temps.", ["souris", "jeux", "écrans"], ["souris", "jeux", "écrans", "sourises", "jeus"], "La fel, + *x*, + *s*."),
 ("ordinateur-internet", "J'___ l'ordinateur, je ___ mon mot de passe et je ___ sur l'image.", ["allume", "tape", "clique"], ["allume", "tape", "clique", "éteint", "imprimante"], "Pornești, scrii, dai clic."),
 ("exprimer-intention", "J'___ apprendre le chinois. J'ai ___ de visiter Pékin. Demain, je ___ acheter un guide.", ["espère", "l'intention", "vais"], ["espère", "l'intention", "vais", "besoins", "aller"], "Speranță, intenție, plan apropiat."),
]
D = [
 ("feminin-noms", "Potrivește masculinul cu femininul.", ["un coiffeur", "un directeur", "un boulanger"], ["une coiffeuse", "une directrice", "une boulangère"], ["une directrice", "une boulangère", "une coiffeuse", "une coiffrice"], "Masculin", "Feminin", "*-euse, -trice, -ère*", "lr"),
 ("futur-simple", "Potrivește verbul cu viitorul lui.", ["être", "avoir", "aller"], ["je serai", "j'aurai", "j'irai"], ["j'aurai", "j'irai", "je serai", "je ferai"], "Infinitiv", "Viitor", "*faire → je ferai*", "lr"),
 ("ordinateur-internet", "Potrivește cuvântul cu traducerea.", ["un écran", "un mot de passe", "un fichier"], ["un ecran", "o parolă", "un fișier"], ["o parolă", "un fișier", "un ecran", "o tastă"], "În franceză", "În română", "O tastă: *une touche*.", "l"),
 ("portable-textos", "Potrivește prescurtarea cu sensul.", ["stp", "mdr", "2m1"], ["te rog", "mor de râs", "mâine"], ["mor de râs", "mâine", "te rog", "salut"], "Pe ecran", "Sensul", "Salut: *slt*.", "l"),
 ("exprimer-intention", "Potrivește expresia cu traducerea.", ["j'espère", "j'ai envie de", "je rêve de"], ["sper", "am chef să", "visez să"], ["am chef să", "visez să", "sper", "refuz să"], "În franceză", "În română", "Toate cer infinitivul.", "l"),
]
E_ = [
 ("w", "futur-simple", "La viitor: *Tu … (parler) français l'année prochaine.*", ["parleras", "Tu parleras français l'année prochaine"], "Infinitiv + *as*."),
 ("w", "verbe-pouvoir", "Pune la negativ: *Il peut venir.*", ["Il ne peut pas venir", "Il ne peut venir"], "*ne … pas* în jurul lui *peut*."),
 ("w", "pluriel-noms", "Pune la plural: *un cadeau → des …*", ["cadeaux", "des cadeaux"], "*-eau* + *x*"),
 ("w", "feminin-noms", "Pune la feminin: *un ami → une …*", ["amie", "une amie"], "+ *e*"),
 ("w", "ordinateur-internet", "Scrie în franceză, cu articol: „un calculator”.", ["un ordinateur"], "Masculin."),
 ("w", "exprimer-intention", "Completează cu un cuvânt: *J'ai envie … dormir.*", ["de", "J'ai envie de dormir"], "*avoir envie de*"),
 ("w", "portable-textos", "Scrie întreg: *bcp*", ["beaucoup"], "„Mult”."),
 ("w", "futur-simple", "*Ils … (avoir) un chat.* (viitor)", ["auront", "Ils auront un chat"], "*aur-* + *ont*"),
]
scrie(5, "Accro à mon portable", L, A, B, C, D, E_, materie="franceza", pre="fr")
