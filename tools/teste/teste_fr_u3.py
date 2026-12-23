"""Generează testele cu notă (assets/data/franceza/teste-u3.js). Rulare: python3 tools/teste/teste_fr_u3.py"""
from ist_common import scrie
fr = lambda *o: [f"*{x}*" for x in o]
L = {"une-fete-surprise": "O petrecere-surpriză", "decrire-un-evenement": "Descrie un eveniment", "fetes-de-famille": "Sărbătorile în familie", "plats-traditionnels": "Mâncăruri de sărbătoare", "nombres-60-100": "Numerele 60–100", "verbe-vouloir": "Vouloir", "pronom-cod": "Pronumele complement direct", "lire-la-fete": "Citim: trei mesaje", "repas-de-noel": "Masa de Crăciun", "livret-de-cuisine": "Caietul de rețete"}
A = [
 ("pronom-cod", "Înlocuiește: *Je cherche Paul. → Je … cherche.*", fr("lui", "le", "la", "il"), 1, "Masculin singular."),
 ("pronom-cod", "Înlocuiește: *Elle achète les fleurs. → Elle … achète.*", fr("les", "la", "elles", "l'"), 0, "Plural."),
 ("nombres-60-100", "*Soixante-seize* este:", ["66", "76", "86", "96"], 1, "60 + 16"),
 ("nombres-60-100", "Cum scrii 90?", fr("quatre-vingts-dix", "quatre-vingt-dix", "neuf-dix", "soixante-trente"), 1, "80 + 10, fără *-s*"),
 ("verbe-vouloir", "Completează: *Vous … du gâteau ?*", fr("veulez", "voulez", "veulent", "voulons"), 1, "*voul-* + *ez*"),
 ("verbe-vouloir", "Completează: *Elle … venir.*", fr("veux", "veulent", "veut", "voulons"), 2, "*-t*"),
 ("decrire-un-evenement", "Completează: *La course a … au parc.*", fr("lieu", "place", "fait", "loin"), 0, "*avoir lieu*"),
 ("fetes-de-famille", "Ce urezi de ziua cuiva?", fr("Bonne année !", "Joyeux anniversaire !", "Bon appétit !", "Bonne nuit !"), 1, "Ziua de naștere."),
 ("une-fete-surprise", "Completează: *On … la musique ?*", fr("choisissons", "choisit", "choisissent", "choisis"), 1, "*on* = ca *il*"),
 ("plats-traditionnels", "*Les marrons* sunt:", ["stridiile", "castanele", "morcovii", "ciupercile"], 1, "Cu ele se umple curcanul."),
 ("livret-de-cuisine", "*Versez le lait* înseamnă:", ["Turnați laptele.", "Beți laptele.", "Fierbeți laptele.", "Cumpărați laptele."], 0, "*verser* = a turna"),
 ("repas-de-noel", "*La bûche de Noël* de azi este:", ["un brad", "un desert", "o supă", "un cadou"], 1, "Un gâteau roulé."),
]
B = [
 ("pronom-cod", "*Je ne la connais pas* este corect.", True, "*ne* + pronume + verb + *pas*"),
 ("nombres-60-100", "*Quatre-vingts* se scrie cu *-s* când e exact 80.", True, "80 rotund."),
 ("verbe-vouloir", "*Je veut* este corect.", False, "*je veux*"),
 ("une-fete-surprise", "După *on*, verbul stă ca la *nous*.", False, "Ca la *il*."),
 ("decrire-un-evenement", "*Quand ?* întreabă locul.", False, "Întreabă momentul. Locul: *Où ?*"),
 ("fetes-de-famille", "*Félicitations !* înseamnă „Felicitări!”", True, "Pentru o reușită."),
 ("plats-traditionnels", "*Les crêpes* se fac tradițional la Chandeleur.", True, "2 februarie."),
 ("nombres-60-100", "*Soixante-dix* este 60.", False, "Este 70."),
 ("livret-de-cuisine", "*Mélangez !* este la imperativ.", True, "Forma *vous*, fără pronume."),
 ("lire-la-fete", "*Un invité* este o invitație.", False, "Este un invitat."),
]
C = [
 ("pronom-cod", "Ce gâteau ? Je ___ mange ! Cette tarte ? Je ___ coupe. Les bougies ? Je ___ souffle.", ["le", "la", "les"], ["le", "la", "les", "lui", "elle"], "Masculin, feminin, plural."),
 ("verbe-vouloir", "Je ___ danser, nous ___ chanter et ils ___ manger.", ["veux", "voulons", "veulent"], ["veux", "voulons", "veulent", "veut", "voulez"], "*je, nous, ils*"),
 ("nombres-60-100", "70, c'est ___. 80, c'est ___. 100, c'est ___.", ["soixante-dix", "quatre-vingts", "cent"], ["soixante-dix", "quatre-vingts", "cent", "soixante", "mille"], "60 + 10, 4 × 20."),
 ("decrire-un-evenement", "La fête a ___ le ___ mai, ___ la cour du collège.", ["lieu", "premier", "dans"], ["lieu", "premier", "dans", "place", "un"], "*avoir lieu*, 1er, loc."),
 ("livret-de-cuisine", "D'abord, ___ la farine et les œufs. Ensuite, ___ les pommes en morceaux. Enfin, ___ cuire le gâteau.", ["mélangez", "coupez", "faites"], ["mélangez", "coupez", "faites", "ingrédients", "buvez"], "Trei pași la imperativ."),
]
D = [
 ("fetes-de-famille", "Potrivește ocazia cu urarea.", ["un anniversaire", "le 31 décembre à minuit", "un mariage"], ["Joyeux anniversaire !", "Bonne année !", "Vive les mariés !"], ["Bonne année !", "Vive les mariés !", "Joyeux anniversaire !", "Bon appétit !"], "Ocazia", "Urarea", "*Bon appétit !*: la masă.", "lr"),
 ("nombres-60-100", "Potrivește numărul cu numele.", ["72", "82", "92"], ["soixante-douze", "quatre-vingt-deux", "quatre-vingt-douze"], ["quatre-vingt-deux", "quatre-vingt-douze", "soixante-douze", "soixante-deux"], "Numărul", "Numele", "62 = *soixante-deux*", "r"),
 ("pronom-cod", "Potrivește propoziția cu varianta scurtă.", ["Je vois Marie.", "Je vois Marc.", "Je vois mes amis."], ["Je la vois.", "Je le vois.", "Je les vois."], ["Je le vois.", "Je les vois.", "Je la vois.", "Je te vois."], "Întreg", "Cu pronume", "*te* = pe tine", "lr"),
 ("plats-traditionnels", "Potrivește data cu mâncarea.", ["le 6 janvier", "le 2 février", "le 25 décembre"], ["la galette des rois", "les crêpes", "la bûche"], ["les crêpes", "la bûche", "la galette des rois", "les œufs en chocolat"], "Data", "Mâncarea", "Ouăle de ciocolată: de Paște.", "lr"),
 ("une-fete-surprise", "Potrivește cuvântul cu traducerea.", ["une bougie", "un cadeau", "un invité"], ["o lumânare", "un cadou", "un invitat"], ["un cadou", "un invitat", "o lumânare", "un secret"], "În franceză", "În română", "Un secret: *un secret*.", "l"),
]
E_ = [
 ("w", "pronom-cod", "Înlocuiește: *Je lis ce livre. → Je … lis.*", ["le", "Je le lis"], "Masculin."),
 ("w", "pronom-cod", "Înlocuiește: *Tu aimes les fêtes ? → Tu … aimes ?*", ["les", "Tu les aimes"], "Plural."),
 ("w", "nombres-60-100", "Scrie cu cifre: *quatre-vingt-dix-huit*", ["98"], "80 + 18"),
 ("w", "nombres-60-100", "Scrie în litere: *66*", ["soixante-six", "soixante six"], "60 + 6"),
 ("w", "verbe-vouloir", "*Les invités … (vouloir) danser.*", ["veulent", "Les invités veulent danser"], "*ils veulent*"),
 ("w", "une-fete-surprise", "*On … (être) prêts !*", ["est", "On est prêts"], "*il est → on est*"),
 ("w", "fetes-de-famille", "Completează: *… année, mamie !*", ["Bonne", "Bonne année, mamie"], "Feminin."),
 ("w", "plats-traditionnels", "Completează: *une tarte … fraises*", ["aux", "une tarte aux fraises"], "*à + les*"),
]
scrie(3, "On va faire la fête !", L, A, B, C, D, E_, materie="franceza", pre="fr")
