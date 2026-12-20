"""Testele cu notă pentru Matematică 7, unitatea 1 (mulțimea numerelor reale). Scrie assets/data/matematica/teste-u1.js."""
from ist_common import scrie

L = {"radacina-patrata": "Rădăcina pătrată. Estimarea ei", "radicali": "Scoaterea și introducerea factorilor sub radical",
     "numere-reale": "Numere iraționale. Mulțimea numerelor reale", "modul-ordonare": "Modulul. Compararea și ordonarea numerelor reale",
     "operatii-reale": "Operații cu numere reale. Raționalizarea", "medii": "Media aritmetică ponderată și media geometrică",
     "reale-recap": "Recapitulare: numere reale"}

A = [
    ("radacina-patrata", "√169 este egal cu:", ["13", "−13", "84,5", "17"], 0, "13² = 169."),
    ("radacina-patrata", "√60 este cuprins între:", ["6 și 7", "7 și 8", "8 și 9", "29 și 31"], 1, "49 < 60 < 64."),
    ("radicali", "√80 este egal cu:", ["8√10", "4√5", "5√4", "16√5"], 1, "80 = 16 · 5."),
    ("radicali", "3√6 scris sub un singur radical este:", ["√18", "√36", "√54", "√216"], 2, "3² · 6 = 54."),
    ("numere-reale", "Care număr este irațional?", ["√81", "0,(81)", "√18", "−8,1"], 2, "18 nu e pătrat perfect."),
    ("numere-reale", "Mulțimea A = {−√4; 1/2; √3; 0}. A ∩ ℤ este:", ["{0}", "{−√4; 0}", "{1/2; 0}", "{√3}"], 1, "−√4 = −2 e întreg, iar 0 e întreg."),
    ("modul-ordonare", "|2 − √5| este egal cu:", ["2 − √5", "√5 − 2", "√5 + 2", "−2 − √5"], 1, "√5 ≈ 2,24 > 2, deci 2 − √5 e negativ."),
    ("modul-ordonare", "Cel mai mic dintre numerele −2√3, −3√2, −4, −√15 este:", ["−2√3", "−3√2", "−4", "−√15"], 1, "√12, √18, √16, √15: cel mai mare sub radical, 18, dă cel mai mic număr negativ."),
    ("operatii-reale", "15/√5 este egal cu:", ["3", "3√5", "5√3", "√3"], 1, "15√5 : 5 = 3√5."),
    ("operatii-reale", "√20 + √45 − √5 este egal cu:", ["4√5", "√60", "6√5", "5√4"], 0, "2√5 + 3√5 − √5 = 4√5."),
    ("medii", "Media geometrică a numerelor 9 și 16 este:", ["12,5", "12", "25", "144"], 1, "√144 = 12."),
    ("medii", "Media aritmetică ponderată a notelor 10 (pondere 2) și 7 (pondere 1) este:", ["8,5", "9", "9,5", "8"], 1, "(20 + 7) : 3 = 9."),
]

B = [
    ("radacina-patrata", "√(−8)² = 8.", True, "(−8)² = 64, √64 = 8."),
    ("radacina-patrata", "√0,9 = 0,3.", False, "0,3² = 0,09. √0,9 ≈ 0,95."),
    ("radicali", "√27 = 3√3.", True, "27 = 9 · 3."),
    ("radicali", "√16 + √9 = √25.", False, "4 + 3 = 7, iar √25 = 5."),
    ("numere-reale", "Orice număr natural este și număr real.", True, "ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ."),
    ("numere-reale", "Numărul 2,(5) este irațional.", False, "E periodic, deci rațional: 23/9."),
    ("modul-ordonare", "4√2 > 3√3.", True, "√32 > √27."),
    ("modul-ordonare", "|−√7| = −√7.", False, "Modulul e pozitiv: √7."),
    ("operatii-reale", "√6 · √6 = 6.", True, "(√6)² = 6."),
    ("medii", "Media geometrică a numerelor 1 și 9 este 5.", False, "√9 = 3. 5 e media aritmetică."),
]

C = [
    ("radacina-patrata", "Rădăcina pătrată a numărului 0,64 este ___, iar √1 600 = ___.", ["0,8", "40"], ["0,8", "0,08", "40", "400"], "0,8² = 0,64; 40² = 1 600."),
    ("radicali", "√18 = ___√2, iar 2√5 = √___.", ["3", "20"], ["3", "9", "20", "10"], "18 = 9 · 2; 2² · 5 = 20."),
    ("numere-reale", "Numerele care nu se pot scrie ca fracție se numesc ___, iar mulțimea lor împreună cu ℚ formează mulțimea ___.", ["iraționale", "ℝ"], ["iraționale", "întregi", "ℝ", "ℤ"], "ℝ = ℚ ∪ (ℝ \\ ℚ)."),
    ("operatii-reale", "Raționalizat, 1/√2 = ___, iar 4/√2 = ___.", ["√2/2", "2√2"], ["√2/2", "2√2", "4√2", "√2"], "Amplifici cu √2."),
    ("medii", "Media aritmetică a numerelor 2 și 8 este ___, iar media lor geometrică este ___.", ["5", "4"], ["5", "4", "16", "10"], "(2 + 8) : 2 = 5; √16 = 4."),
]

D = [
    ("radicali", "Asociază fiecare radical cu forma lui simplificată.", ["√8", "√12", "√50"], ["2√2", "2√3", "5√2"], ["2√3", "5√2", "4√2", "2√2"], "A", "B", "8 = 4 · 2; 12 = 4 · 3; 50 = 25 · 2."),
    ("numere-reale", "Asociază fiecare număr cu cea mai mică mulțime din care face parte.", ["−√9", "√0,25", "√7"], ["ℤ", "ℚ", "ℝ"], ["ℕ", "ℤ", "ℚ", "ℝ"], "A", "B", "−√9 = −3; √0,25 = 0,5; √7 e irațional."),
    ("modul-ordonare", "Asociază fiecare modul cu valoarea lui.", ["|−5|", "|1 − √2|", "|√3 − 3|"], ["5", "√2 − 1", "3 − √3"], ["−5", "5", "√2 − 1", "3 − √3"], "A", "B", "Modulul schimbă semnul numerelor negative."),
    ("operatii-reale", "Asociază fiecare calcul cu rezultatul.", ["√2 · √18", "(2√3)²", "√48 : √3"], ["6", "12", "4"], ["6", "12", "4", "36"], "A", "B", "√36 = 6; 4 · 3 = 12; √16 = 4."),
    ("medii", "Asociază perechea de numere cu media ei geometrică.", ["2 și 18", "5 și 20", "3 și 6"], ["6", "10", "3√2"], ["6", "10", "3√2", "9"], "A", "B", "√36 = 6; √100 = 10; √18 = 3√2."),
]

E_ = [
    ("n", "radacina-patrata", "O curte pătrată are aria de 625 m². Câți metri de gard trebuie pentru a o împrejmui?", 100, "m", "Latura = √625 = 25 m; perimetrul 4 · 25 = 100 m."),
    ("n", "radicali", "Calculează √12 + √75 − √27. Rezultatul este k√3. Cât este k?", 4, "", "2√3 + 5√3 − 3√3 = 4√3."),
    ("t", "numere-reale", "Câte elemente are A ∩ (ℝ \\ ℚ), dacă A = {√2; √4; √8; √16; √32; π}?", ["2", "3", "4", "6"], 2, "√2, √8, √32 și π sunt iraționale; √4 = 2, √16 = 4."),
    ("n", "modul-ordonare", "Calculează |√3 − 2| + |√3 − 1|.", 1, "", "2 − √3 + √3 − 1 = 1."),
    ("n", "operatii-reale", "Calculează a = 18/√3 − √108 + √3 · √12.", 6, "", "18/√3 = 6√3, √108 = 6√3, √3 · √12 = √36 = 6. Deci a = 6."),
    ("n", "operatii-reale", "Calculează (√50 − √8) · √2.", 6, "", "(5√2 − 2√2) · √2 = 3√2 · √2 = 6."),
    ("n", "medii", "La un magazin, 4 kg de cartofi costă 3 lei/kg, iar 6 kg costă 4,5 lei/kg. Prețul mediu al celor 10 kg, în lei/kg:", 3.9, "lei/kg", "(12 + 27) : 10 = 3,9."),
    ("n", "medii", "Media geometrică a numerelor a = 7 − 4√3 și b = 7 + 4√3 este:", 1, "", "a · b = 49 − 48 = 1, iar √1 = 1."),
]

scrie(1, "Mulțimea numerelor reale", L, A, B, C, D, E_, materie="matematica", pre="rm")
