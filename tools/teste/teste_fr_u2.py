"""Generează testele cu notă (assets/data/franceza/teste-u2.js). Rulare: python3 tools/teste/teste_fr_u2.py"""
from ist_common import scrie
fr = lambda *o: [f"*{x}*" for x in o]
L = {"ma-matinee": "Dimineața Léei", "situer-dans-le-temps": "Ora și momentele zilei", "activites-quotidiennes": "Activități zilnice", "les-repas": "Mesele zilei", "verbes-pronominaux": "Verbele pronominale", "tout-chaque": "Tout și chaque", "verbe-boire": "Boire", "lire-une-journee": "Citim: două zile diferite", "repas-en-france": "Masa în Franța", "un-menu-francais": "Un meniu francez"}
A = [
 ("verbes-pronominaux", "Completează: *Tu … laves les mains ?*", fr("se", "te", "me", "vous"), 1, "*tu te*"),
 ("verbes-pronominaux", "Completează: *Nous … promenons.*", fr("se", "nous", "vous", "me"), 1, "*nous nous*"),
 ("tout-chaque", "Completează: *Elle lit … les soirs.*", fr("tout", "toutes", "tous", "chaque"), 2, "Masculin plural."),
 ("tout-chaque", "Completează: *… élève a un livre.*", fr("Tous", "Chaque", "Toute", "Tous les"), 1, "Singular, fără articol."),
 ("verbe-boire", "Completează: *Vous … quoi ?*", fr("boivez", "buvez", "boivent", "bois"), 1, "*vous buvez*"),
 ("situer-dans-le-temps", "Cum spui 5:15?", fr("cinq heures et quart", "cinq heures moins le quart", "cinq heures et demie", "quatre heures et quart"), 0, "*et quart*"),
 ("situer-dans-le-temps", "*Huit heures moins vingt* înseamnă:", ["8:20", "7:40", "8:40", "7:20"], 1, "Opt fără douăzeci."),
 ("activites-quotidiennes", "*Je me lève* înseamnă:", ["Mă spăl.", "Mă ridic din pat.", "Mă culc.", "Mă îmbrac."], 1, "*se lever*"),
 ("les-repas", "*Le déjeuner* este:", ["micul dejun", "prânzul", "gustarea", "cina"], 1, "La prânz."),
 ("un-menu-francais", "Completează: *une glace … fraises*", fr("aux", "au", "de les", "à la"), 0, "*à + les*"),
 ("ma-matinee", "Ce cuvânt arată ultimul pas?", fr("d'abord", "ensuite", "enfin", "puis"), 2, "La sfârșit."),
 ("repas-en-france", "Brânza se servește tradițional:", ["la început", "înainte de desert", "după desert", "doar dimineața"], 1, "Între plat și dessert."),
]
B = [
 ("verbes-pronominaux", "*Je ne me couche pas* este corect.", True, "*ne* + *me* + verb + *pas*"),
 ("verbe-boire", "*Ils buvent* este corect.", False, "*ils boivent*"),
 ("tout-chaque", "După *chaque* pui pluralul.", False, "Mereu singular."),
 ("situer-dans-le-temps", "*Midi* este ora 12 ziua.", True, "Noaptea: *minuit*."),
 ("les-repas", "*Une assiette* este o farfurie.", True, "Feminin."),
 ("activites-quotidiennes", "*Souvent* înseamnă „rar”.", False, "Înseamnă „des”."),
 ("un-menu-francais", "*Bon appétit !* este corect.", True, "*appétit*: masculin."),
 ("lire-une-journee", "*Fatigant* și *fatigué* înseamnă același lucru.", False, "Obositor / obosit."),
 ("ma-matinee", "*À l'heure* înseamnă „la timp”.", True, "*être à l'heure*"),
 ("verbes-pronominaux", "*Je lave mon chien* nu are nevoie de *me*.", True, "Acțiunea e asupra câinelui."),
]
C = [
 ("verbes-pronominaux", "Je ___ réveille, puis mon frère ___ lave et mes parents demandent : « Vous ___ préparez ? »", ["me", "se", "vous"], ["me", "se", "vous", "te", "nous"], "Fiecare persoană are pronumele ei."),
 ("tout-chaque", "Je travaille ___ la semaine, mais ___ les dimanches, je dors et ___ mois, je pars en voyage.", ["toute", "tous", "chaque"], ["toute", "tous", "chaque", "tout", "toutes"], "Feminin, plural, fără articol."),
 ("verbe-boire", "Je ___ du lait, nous ___ du thé et ils ___ de l'eau.", ["bois", "buvons", "boivent"], ["bois", "buvons", "boivent", "boit", "buvent"], "Trei rădăcini."),
 ("les-repas", "Le matin, je prends mon petit ___. Vers seize heures, c'est le ___. Le soir, c'est l'heure du ___.", ["déjeuner", "goûter", "dîner"], ["déjeuner", "goûter", "dîner", "dessert", "plat"], "Mesele, în ordinea zilei."),
 ("situer-dans-le-temps", "7:30, c'est sept heures et ___. 7:15, c'est sept heures et ___. 12:00, c'est ___.", ["demie", "quart", "midi"], ["demie", "quart", "midi", "minuit", "demi"], "*une heure et demie*, cu *-e*."),
]
D = [
 ("activites-quotidiennes", "Potrivește verbul cu traducerea.", ["se réveiller", "s'habiller", "se coucher"], ["a se trezi", "a se îmbrăca", "a se culca"], ["a se îmbrăca", "a se culca", "a se trezi", "a se juca"], "În franceză", "În română", "A se juca: *jouer*.", "l"),
 ("verbes-pronominaux", "Potrivește persoana cu forma.", ["je", "vous", "elle"], ["m'appelle", "vous appelez", "s'appelle"], ["vous appelez", "s'appelle", "m'appelle", "nous appelons"], "Persoana", "Forma", "*nous nous appelons*", "lr"),
 ("situer-dans-le-temps", "Potrivește ora cu ceasul.", ["une heure et quart", "une heure moins le quart", "une heure et demie"], ["1:15", "12:45", "1:30"], ["12:45", "1:30", "1:15", "1:45"], "Ora", "Ceasul", "1:45 = *deux heures moins le quart*", "l"),
 ("les-repas", "Potrivește obiectul cu traducerea.", ["un couteau", "une cuillère", "un verre"], ["un cuțit", "o lingură", "un pahar"], ["o lingură", "un pahar", "un cuțit", "o farfurie"], "În franceză", "În română", "O farfurie: *une assiette*.", "l"),
 ("un-menu-francais", "Potrivește mâncarea cu locul ei.", ["une salade verte", "un poulet rôti", "une mousse au chocolat"], ["entrée", "plat", "dessert"], ["plat", "dessert", "entrée", "boisson"], "Mâncarea", "Locul", "*une boisson* = o băutură.", "lr"),
]
E_ = [
 ("w", "verbes-pronominaux", "*Je … (se reposer).*", ["me repose", "Je me repose"], "*me* + *-e*"),
 ("w", "verbes-pronominaux", "Pune la negativ: *Tu te lèves.*", ["Tu ne te lèves pas"], "*ne te … pas*"),
 ("w", "tout-chaque", "Completează cu forma lui *tout*: *Je vois … les étoiles.* (*une étoile*)", ["toutes", "Je vois toutes les étoiles"], "Feminin plural."),
 ("w", "verbe-boire", "*On … (boire) du thé ?*", ["boit", "On boit du thé"], "*on* = ca *il*."),
 ("w", "situer-dans-le-temps", "Completează cu un cuvânt: 9:30 = *neuf heures et …*", ["demie", "neuf heures et demie"], "Cu *-e*."),
 ("w", "activites-quotidiennes", "Scrie infinitivul: „a se spăla”", ["se laver"], "Cu *se*."),
 ("w", "un-menu-francais", "Completează: *une tarte … citron*", ["au", "une tarte au citron"], "*à + le*"),
 ("w", "les-repas", "Completează cu un cuvânt: *Je … la table.* („pun”, *mettre*)", ["mets", "Je mets la table"], "*je mets*"),
]
scrie(2, "Ma journée", L, A, B, C, D, E_, materie="franceza", pre="fr")
