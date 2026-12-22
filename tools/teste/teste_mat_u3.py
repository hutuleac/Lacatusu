"""Testele cu notă pentru Matematică 7, unitatea 3 (organizarea datelor). Scrie assets/data/matematica/teste-u3.js."""
from ist_common import scrie

L = {"produs-cartezian": "Produsul cartezian. Sistemul de axe", "distanta-puncte": "Distanța dintre două puncte în plan",
     "dependente": "Dependențe funcționale: tabele și grafice", "statistica": "Date statistice. Poligonul frecvențelor", "date-recap": "Recapitulare: organizarea datelor"}

A = [
    ("produs-cartezian", "Dacă A = {0, 1} și B = {2, 3, 4}, numărul elementelor lui A × B este:", ["5", "6", "8", "9"], 1, "2 · 3 = 6."),
    ("produs-cartezian", "Punctul M(5, −3) se află în cadranul:", ["I", "II", "III", "IV"], 3, "Abscisă pozitivă, ordonată negativă."),
    ("produs-cartezian", "Care pereche aparține lui {1, 2} × {7, 8}?", ["(2, 7)", "(7, 2)", "(1, 2)", "(8, 1)"], 0, "Prima componentă e din {1, 2}, a doua din {7, 8}."),
    ("distanta-puncte", "Distanța dintre A(−2, 4) și B(3, 4) este:", ["1", "√5", "5", "7"], 2, "Aceeași ordonată: 3 + 2 = 5."),
    ("distanta-puncte", "Distanța dintre A(1, 0) și B(4, 4) este:", ["7", "5", "√7", "25"], 1, "√(9 + 16) = 5."),
    ("distanta-puncte", "Distanța de la origine la punctul (4, 4) este:", ["8", "4", "2√2", "4√2"], 3, "√32 = 4√2."),
    ("dependente", "Dacă y = 3x − 2, pentru x = 5 obținem y egal cu:", ["13", "9", "17", "6"], 0, "15 − 2 = 13."),
    ("dependente", "Tabelul x: 2, 4, 6 și y: 5, 10, 15 arată mărimi direct proporționale. Raportul y : x este:", ["2", "3", "2,5", "5"], 2, "5 : 2 = 2,5."),
    ("dependente", "Pe un grafic temperatură–timp, linia coboară. Temperatura:", ["crește", "e constantă", "e negativă", "scade"], 3, "Valorile de pe verticală se micșorează."),
    ("statistica", "Datele sunt 2, 3, 3, 3, 5, 5. Cea mai frecventă valoare este:", ["3", "5", "2", "3,5"], 0, "3 apare de trei ori."),
    ("statistica", "Media aritmetică a datelor 2, 3, 3, 3, 5, 5 este:", ["3", "4", "3,5", "21"], 2, "21 : 6 = 3,5."),
    ("statistica", "Din 40 de elevi, 12 joacă șah. Frecvența relativă este:", ["12%", "30%", "28%", "40%"], 1, "12 : 40 = 0,3."),
]

B = [
    ("produs-cartezian", "Punctul (0, 5) se află pe axa Oy.", True, "Abscisa este 0."),
    ("produs-cartezian", "Dacă A are 6 elemente și B are 2, atunci A × B are 8 elemente.", False, "6 · 2 = 12."),
    ("produs-cartezian", "Ordonata punctului (4, −1) este −1.", True, "A doua coordonată."),
    ("distanta-puncte", "Distanța dintre două puncte poate fi negativă.", False, "E o rădăcină pătrată, deci cel puțin 0."),
    ("distanta-puncte", "Punctele (3, 4) și (−5, 0) sunt la aceeași distanță de origine.", True, "Ambele sunt la distanța 5."),
    ("dependente", "Graficul dependenței y = x + 1 trece prin origine.", False, "Pentru x = 0, y = 1."),
    ("dependente", "Punctul (2, 6) este pe graficul dependenței y = 3x.", True, "3 · 2 = 6."),
    ("dependente", "La mărimi direct proporționale, dacă x se dublează, y se dublează.", True, "y = kx."),
    ("statistica", "Frecvența unei valori arată de câte ori apare ea.", True, "E definiția."),
    ("statistica", "În poligonul frecvențelor, frecvențele se citesc pe axa orizontală.", False, "Pe orizontală sunt valorile, pe verticală frecvențele."),
]

C = [
    ("produs-cartezian", "Prima coordonată a unui punct se numește ___, iar a doua se numește ___.", ["abscisă", "ordonată"], ["abscisă", "ordonată", "origine", "axă"], "M(abscisă, ordonată)."),
    ("produs-cartezian", "Punctul (−7, 2) se află la distanța ___ de axa Oy și la distanța ___ de axa Ox.", ["7", "2"], ["7", "2", "5", "9"], "|x| până la Oy, |y| până la Ox."),
    ("distanta-puncte", "Pentru A(0, 0) și B(9, 12), AB² = ___, deci AB = ___.", ["225", "15"], ["225", "15", "21", "441"], "81 + 144 = 225."),
    ("dependente", "Un bilet costă 6 lei. Pentru x bilete plătești ___ lei, deci pentru 9 bilete ___ lei.", ["6x", "54"], ["6x", "x + 6", "54", "15"], "y = 6x."),
    ("statistica", "Frecvențele 3, 5, 8 și 4 au suma ___, deci valoarea cu frecvența 5 reprezintă ___% din date.", ["20", "25"], ["20", "25", "5", "40"], "5 : 20 = 25%."),
]

D = [
    ("produs-cartezian", "Asociază fiecare punct cu locul lui.", ["(−3, 0)", "(−3, 2)", "(3, −2)"], ["axa Ox", "cadranul II", "cadranul IV"], ["axa Oy", "cadranul IV", "axa Ox", "cadranul II"], "A", "B", "Te uiți la semnele coordonatelor."),
    ("produs-cartezian", "Asociază fiecare punct cu simetricul lui față de axa Oy.", ["(1, 4)", "(−1, 4)", "(1, −4)"], ["(−1, 4)", "(1, 4)", "(−1, −4)"], ["(1, 4)", "(−1, −4)", "(4, 1)", "(−1, 4)"], "A", "B", "Se schimbă semnul abscisei."),
    ("distanta-puncte", "Asociază fiecare punct cu distanța lui până la origine.", ["(5, 12)", "(1, 2)", "(0, −4)"], ["13", "√5", "4"], ["√5", "17", "4", "13"], "A", "B", "√169; √5; |−4|."),
    ("dependente", "Asociază fiecare dependență cu un punct de pe graficul ei.", ["y = 2x", "y = x + 2", "y = 5 − x"], ["(3, 6)", "(3, 5)", "(3, 2)"], ["(3, 5)", "(3, 2)", "(3, 6)", "(3, 9)"], "A", "B", "Înlocuiești x cu 3."),
    ("statistica", "Asociază fiecare șir de date cu media lui.", ["4, 6, 5", "5, 5, 5, 9", "10, 7"], ["5", "6", "8,5"], ["8,5", "6", "17", "5"], "A", "B", "15 : 3; 24 : 4; 17 : 2."),
]

E_ = [
    ("n", "distanta-puncte", "Triunghiul ABC are A(0, 0), B(8, 0) și C(8, 6). Cât este perimetrul lui?", 8 + 6 + 10, "", "AB = 8, BC = 6, AC = √(64 + 36) = 10."),
    ("n", "distanta-puncte", "Un dreptunghi are vârfurile (1, 1), (7, 1), (7, 5) și (1, 5). Cât este aria lui?", 6 * 4, "", "Laturile sunt 7 − 1 = 6 și 5 − 1 = 4."),
    ("n", "dependente", "Un abonament costă 20 de lei pe lună plus 2 lei pentru fiecare oră de teren. Într-o lună ai plătit 46 de lei. Câte ore ai jucat?", (46 - 20) / 2, "ore", "20 + 2x = 46."),
    ("n", "dependente", "O lumânare de 24 cm se scurtează cu 3 cm pe oră. După câte ore are 9 cm?", (24 - 9) / 3, "ore", "24 − 3x = 9."),
    ("n", "statistica", "Nota 7 apare de 3 ori, nota 8 de 5 ori și nota 10 de 2 ori. Cât este media?", (21 + 40 + 20) / 10, "", "(21 + 40 + 20) : 10 = 8,1."),
    ("n", "statistica", "Media a patru numere este 9. Trei dintre ele sunt 6, 8 și 12. Care e al patrulea?", 36 - 26, "", "Suma e 4 · 9 = 36; 36 − 26 = 10."),
    ("t", "distanta-puncte", "Triunghiul cu vârfurile A(0, 0), B(4, 0) și C(2, 5) este:", ["echilateral", "dreptunghic", "isoscel", "oarecare (scalen)"], 2, "AC = BC = √29, iar AB = 4."),
    ("n", "produs-cartezian", "A = {x natural, x < 4} și B = {x natural, 1 < x < 5}. Câte elemente are A × B?", 4 * 3, "", "A = {0, 1, 2, 3}, B = {2, 3, 4}: 4 · 3 = 12."),
]

scrie(3, "Elemente de organizare a datelor", L, A, B, C, D, E_, materie="matematica", pre="rm")
