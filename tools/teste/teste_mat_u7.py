"""Testele cu notă pentru Matematică 7, unitatea 7 (relații metrice). Scrie assets/data/matematica/teste-u7.js."""
from math import sqrt

from ist_common import scrie

L = {"proiectii": "Proiecții ortogonale. Teorema înălțimii", "teorema-catetei": "Teorema catetei", "pitagora": "Teorema lui Pitagora și reciproca",
     "trigonometrie": "Sinus, cosinus, tangentă, cotangentă", "rezolvare-triunghi": "Rezolvarea triunghiului dreptunghic", "metrice-recap": "Recapitulare: relații metrice"}
K = "ΔABC, ∢A = 90°, AD ⊥ BC. "

A = [
    ("proiectii", K + "BD = 5 și DC = 20. AD este:", ["12,5", "10", "25", "5√5"], 1, "√(5 · 20) = √100."),
    ("proiectii", K + "Proiecția catetei AC pe ipotenuză este:", ["DC", "BD", "AD", "AB"], 0, "C rămâne în C, A se proiectează în D."),
    ("teorema-catetei", K + "DC = 4 și BC = 9. AC este:", ["5", "36", "√13", "6"], 3, "√(4 · 9) = 6."),
    ("teorema-catetei", K + "AB = 4 și BC = 8. BD este:", ["4", "1", "2", "32"], 2, "16 : 8 = 2."),
    ("pitagora", "Catetele au 10 și 24. Ipotenuza este:", ["26", "34", "2√119", "28"], 0, "√(100 + 576) = √676."),
    ("pitagora", "Care numere pot fi laturile unui triunghi dreptunghic?", ["5, 6, 7", "6, 8, 9", "8, 10, 12", "12, 16, 20"], 3, "144 + 256 = 400."),
    ("pitagora", "Ipotenuza are 6, iar o catetă 2. Cealaltă catetă este:", ["4", "4√2", "2√10", "√8"], 1, "√(36 − 4) = √32."),
    ("trigonometrie", "Într-un triunghi 5-12-13, tangenta unghiului opus catetei de 12 este:", ["5/12", "12/13", "12/5", "5/13"], 2, "Opusa / alăturata."),
    ("trigonometrie", "sin 45° este:", ["√2/2", "1/2", "√3/2", "1"], 0, "Din tabelul de valori."),
    ("trigonometrie", "Dacă sin u = 5/13, cu u ascuțit, atunci cos u este:", ["8/13", "13/5", "5/12", "12/13"], 3, "√(1 − 25/169) = 12/13."),
    ("rezolvare-triunghi", "Un triunghi echilateral are latura 8 cm. Înălțimea lui este:", ["4 cm", "4√3 cm", "8√3 cm", "4√2 cm"], 1, "8√3/2."),
    ("rezolvare-triunghi", "Aria hexagonului regulat cu latura 6 cm este:", ["36√3 cm²", "9√3 cm²", "54√3 cm²", "108 cm²"], 2, "6 · 36√3/4."),
]

B = [
    ("proiectii", "Proiecția unui segment paralel cu dreapta are aceeași lungime ca segmentul.", True, "Se formează un dreptunghi."),
    ("proiectii", K + "AD · BC = AB · AC.", True, "Ambele sunt dublul ariei."),
    ("teorema-catetei", K + "AC² = BD · BC.", False, "AC² = DC · BC."),
    ("pitagora", "Triunghiul cu laturile 1, 1 și √2 este dreptunghic.", True, "1 + 1 = 2."),
    ("pitagora", "Dacă 6² + 8² ≠ 11², triunghiul cu laturile 6, 8, 11 nu este dreptunghic.", True, "11 e latura cea mai mare: 100 ≠ 121."),
    ("pitagora", "Diagonala unui dreptunghi cu laturile 5 și 12 este 17.", False, "Este √169 = 13."),
    ("trigonometrie", "tg 30° = √3.", False, "tg 30° = √3/3, tg 60° = √3."),
    ("trigonometrie", "Cosinusul unui unghi ascuțit este mai mic decât 1.", True, "Cateta e mai scurtă decât ipotenuza."),
    ("rezolvare-triunghi", "Apotema pătratului este egală cu diagonala lui.", False, "Este jumătate din latură."),
    ("rezolvare-triunghi", "Hexagonul regulat se împarte în 6 triunghiuri echilaterale.", True, "Cu vârful comun în centru."),
]

C = [
    ("proiectii", K + "AD² = BD · ___, iar AD · BC = AB · ___.", ["DC", "AC"], ["DC", "AC", "BC", "AD"], "Teorema înălțimii și aria scrisă în două feluri."),
    ("pitagora", "Într-un triunghi dreptunghic, pătratul ___ este egal cu suma pătratelor ___.", ["ipotenuzei", "catetelor"], ["ipotenuzei", "catetelor", "înălțimii", "unghiurilor"], "Teorema lui Pitagora."),
    ("trigonometrie", "sin 30° = ___, iar tg 45° = ___.", ["1/2", "1"], ["1/2", "1", "√3/2", "√3"], "Valori din tabel."),
    ("trigonometrie", "Raportul dintre cateta opusă și ipotenuză se numește ___, iar cel dintre cateta alăturată și ipotenuză ___.", ["sinus", "cosinus"], ["sinus", "cosinus", "tangentă", "cotangentă"], "Definițiile."),
    ("rezolvare-triunghi", "Un pătrat cu latura 4 are diagonala ___ și apotema ___.", ["4√2", "2"], ["4√2", "2", "8", "2√2"], "l√2 și l/2."),
]

D = [
    ("teorema-catetei", K + "BD = 9, DC = 16. Asociază.", ["AB", "AC", "AD"], ["15", "20", "12"], ["12", "25", "15", "20"], "A", "B", "√(9 · 25), √(16 · 25), √(9 · 16)."),
    ("pitagora", "Asociază catetele cu ipotenuza.", ["3 și 4", "8 și 15", "1 și 3"], ["5", "17", "√10"], ["17", "√10", "7", "5"], "A", "B", "√25, √289, √10."),
    ("trigonometrie", "Asociază fiecare expresie cu valoarea ei.", ["cos 60°", "sin 60°", "tg 60°"], ["1/2", "√3/2", "√3"], ["√3", "√3/2", "√3/3", "1/2"], "A", "B", "Din tabelul de valori."),
    ("trigonometrie", "Triunghi 3-4-5, u opus catetei de 4. Asociază.", ["sin u", "cos u", "tg u"], ["4/5", "3/5", "4/3"], ["3/4", "4/3", "4/5", "3/5"], "A", "B", "Opusa e 4, alăturata e 3."),
    ("rezolvare-triunghi", "Figurile au latura de 6 cm. Asociază apotema.", ["triunghi echilateral", "pătrat", "hexagon regulat"], ["√3 cm", "3 cm", "3√3 cm"], ["3 cm", "3√3 cm", "6 cm", "√3 cm"], "A", "B", "l√3/6, l/2, l√3/2."),
]

E_ = [
    ("n", "proiectii", K + "AD = 8 cm și BD = 4 cm. Cât este BC?", 4 + 64 / 4, "cm", "DC = 64 : 4 = 16; BC = 4 + 16."),
    ("n", "teorema-catetei", K + "BD = 3 cm și DC = 9 cm. Cât este AB?", sqrt(3 * 12), "cm", "BC = 12; AB² = 3 · 12 = 36."),
    ("n", "pitagora", "Un romb are diagonalele de 16 cm și 12 cm. Cât este latura lui?", sqrt(8**2 + 6**2), "cm", "Diagonalele se înjumătățesc perpendicular: √(64 + 36)."),
    ("n", "pitagora", "Un vapor merge 9 km spre nord, apoi 12 km spre est. La ce distanță în linie dreaptă e de punctul de plecare?", sqrt(81 + 144), "km", "√225."),
    ("n", "trigonometrie", "O rampă urcă 1,5 m și face cu orizontala un unghi de 30°. Ce lungime are rampa?", 1.5 / 0.5, "m", "sin 30° = 1,5/L, deci L = 3."),
    ("n", "rezolvare-triunghi", "Un trapez isoscel are bazele 16 cm și 6 cm, iar laturile neparalele 13 cm. Cât este înălțimea?", sqrt(13**2 - 5**2), "cm", "(16 − 6) : 2 = 5; √(169 − 25)."),
    ("t", "rezolvare-triunghi", "Un triunghi echilateral are perimetrul 30 cm. Aria lui este:", ["100√3 cm²", "50√3 cm²", "25√3 cm²", "75 cm²"], 2, "l = 10; 100√3/4."),
    ("n", "pitagora", "Un triunghi dreptunghic are ipotenuza 25 cm și o catetă 7 cm. Cât este aria lui?", 7 * sqrt(625 - 49) / 2, "cm²", "Cealaltă catetă: √576 = 24; 7 · 24 : 2."),
]

scrie(7, "Relații metrice în triunghiul dreptunghic", L, A, B, C, D, E_, materie="matematica", pre="rm")
