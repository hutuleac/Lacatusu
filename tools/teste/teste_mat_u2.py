"""Testele cu notă pentru Matematică 7, unitatea 2 (ecuații și sisteme). Scrie assets/data/matematica/teste-u2.js."""
from ist_common import scrie

L = {"ecuatii": "Ecuații de forma ax + b = 0", "sisteme": "Sisteme de două ecuații. Substituția și reducerea",
     "probleme-ecuatii": "Probleme rezolvate cu ecuații și sisteme", "ecuatii-recap": "Recapitulare: ecuații și sisteme"}

A = [
    ("ecuatii", "Soluția ecuației 4x − 20 = 0 este:", ["−5", "5", "16", "80"], 1, "4x = 20."),
    ("ecuatii", "Soluția ecuației 3x + 7 = x − 1 este:", ["4", "3", "−3", "−4"], 3, "2x = −8."),
    ("ecuatii", "Care ecuație este echivalentă cu 3x = 12?", ["x − 1 = 3", "x + 4 = 4", "3x + 1 = 12", "x = 9"], 0, "Ambele au S = {4}."),
    ("ecuatii", "Mulțimea soluțiilor ecuației 2(x + 1) = 2x + 5 este:", ["{0}", "ℝ", "∅", "{3}"], 2, "2 = 5 este fals."),
    ("sisteme", "Soluția sistemului x + y = 9 și x − y = 1 este:", ["(4, 5)", "(5, 4)", "(6, 3)", "(8, 1)"], 1, "2x = 10, x = 5, y = 4."),
    ("sisteme", "Dacă y = x + 2 și 3x + y = 14, atunci x este:", ["3", "4", "5", "6"], 0, "4x + 2 = 14."),
    ("sisteme", "Vrei ca x să dispară la adunarea ecuațiilor 2x + y = 5 și 3x + 2y = 8. Le înmulțești cu:", ["2 și 3", "1 și 2", "−3 și −2", "3 și −2"], 3, "6x și −6x se reduc."),
    ("sisteme", "Câte soluții are sistemul x − y = 2 și 2x − 2y = 7?", ["una", "două", "niciuna", "o infinitate"], 2, "2x − 2y ar trebui să fie 4."),
    ("probleme-ecuatii", "„Triplul unui număr, micșorat cu 5, este 16” se scrie:", ["3(x − 5) = 16", "3x + 5 = 16", "x/3 − 5 = 16", "3x − 5 = 16"], 3, "Triplul e 3x; micșorat cu 5: 3x − 5."),
    ("probleme-ecuatii", "Suma a două numere consecutive este 41. Numerele sunt:", ["20 și 21", "19 și 22", "21 și 22", "40 și 41"], 0, "2x + 1 = 41."),
    ("probleme-ecuatii", "Un preț crește cu 10% și devine 220 de lei. Prețul inițial era:", ["198 lei", "210 lei", "200 lei", "242 lei"], 2, "1,1x = 220."),
    ("probleme-ecuatii", "Perimetrul unui dreptunghi este 30 cm, iar lungimea e dublul lățimii. Lățimea este:", ["10 cm", "5 cm", "6 cm", "7,5 cm"], 1, "2(2l + l) = 30."),
]

B = [
    ("ecuatii", "Ecuația 5x = 0 nu are soluții.", False, "x = 0 este soluție."),
    ("ecuatii", "Orice număr real verifică ecuația 0 · x = 0.", True, "S = ℝ."),
    ("ecuatii", "−2 este soluție a ecuației 3x + 10 = 4.", True, "−6 + 10 = 4."),
    ("ecuatii", "Un termen trecut în celălalt membru își păstrează semnul.", False, "Își schimbă semnul."),
    ("sisteme", "Perechea (3, 1) este soluție a sistemului x + y = 4 și x − 2y = 1.", True, "3 + 1 = 4 și 3 − 2 = 1."),
    ("sisteme", "O pereche care verifică doar o ecuație este soluție a sistemului.", False, "Trebuie să le verifice pe amândouă."),
    ("sisteme", "Prin substituție și prin reducere se obține aceeași soluție.", True, "Metoda nu schimbă sistemul."),
    ("probleme-ecuatii", "„De 4 ori mai mare decât x” se scrie x + 4.", False, "Se scrie 4x."),
    ("probleme-ecuatii", "Un preț x redus cu 30% devine 0,7x.", True, "x − 0,3x = 0,7x."),
    ("probleme-ecuatii", "Dacă un obiect costă x lei, 5 obiecte costă 5x lei.", True, "5 · x."),
]

C = [
    ("ecuatii", "Ecuația ax + b = 0 cu a ≠ 0 are ___ soluție, iar dacă a = 0 și b ≠ 0 are ___ soluții.", ["o singură", "zero"], ["o singură", "zero", "două", "o infinitate de"], "x = −b/a; altfel S = ∅."),
    ("ecuatii", "Soluția ecuației 2x − 3 = 7 este ___, iar a ecuației x/4 = 3 este ___.", ["5", "12"], ["5", "2", "12", "7"], "2x = 10; x = 3 · 4."),
    ("sisteme", "Dacă x + y = 20 și x = 3y, atunci y = ___ și x = ___.", ["5", "15"], ["5", "10", "15", "20"], "4y = 20."),
    ("sisteme", "Metoda ___ înlocuiește o necunoscută în cealaltă ecuație, iar metoda ___ adună ecuațiile ca o necunoscută să dispară.", ["substituției", "reducerii"], ["substituției", "reducerii", "balanței", "figurativă"], "Cele două metode din lecție."),
    ("probleme-ecuatii", "Suma a două numere e 50, iar unul e cu 10 mai mare. Numărul mic este ___, iar cel mare ___.", ["20", "30"], ["20", "30", "25", "40"], "2x + 10 = 50."),
]

D = [
    ("ecuatii", "Asociază fiecare ecuație cu soluția ei.", ["2x + 8 = 0", "x/2 = 3", "5x − 5 = 0"], ["−4", "6", "1"], ["1", "4", "−4", "6"], "A", "B", "2x = −8; x = 6; 5x = 5."),
    ("ecuatii", "Asociază fiecare ecuație cu mulțimea soluțiilor.", ["3x = 0", "0 · x = 3", "3x = 3x"], ["{0}", "∅", "ℝ"], ["ℝ", "{3}", "∅", "{0}"], "A", "B", "0/3 = 0; imposibil; identitate."),
    ("sisteme", "Asociază fiecare sistem cu soluția lui.", ["x + y = 6 și x − y = 2", "x + y = 6 și x = y", "x + y = 6 și y = 5x"], ["(4, 2)", "(3, 3)", "(1, 5)"], ["(5, 1)", "(3, 3)", "(4, 2)", "(1, 5)"], "A", "B", "2x = 8; 2x = 6; 6x = 6."),
    ("probleme-ecuatii", "Asociază fiecare enunț cu expresia lui.", ["cu 6 mai mic decât x", "de 6 ori mai mic decât x", "x mărit cu 6%"], ["x − 6", "x/6", "1,06x"], ["6x", "x − 6", "1,06x", "x/6"], "A", "B", "„Cu” cere scădere, „de … ori” cere împărțire."),
    ("probleme-ecuatii", "Asociază fiecare problemă cu răspunsul.", ["Dublul lui x este 18", "Un sfert din x este 5", "x mărit cu 7 este 19"], ["9", "20", "12"], ["12", "20", "9", "26"], "A", "B", "18 : 2; 5 · 4; 19 − 7."),
]

E_ = [
    ("n", "ecuatii", "Rezolvă ecuația 3(x − 1) − 2(x + 2) = 5. x = ?", 5 + 3 + 4, "", "3x − 3 − 2x − 4 = 5, deci x = 12."),
    ("n", "ecuatii", "Rezolvă ecuația x/2 + x/3 = 10. x = ?", 10 * 6 / 5, "", "Înmulțești cu 6: 3x + 2x = 60, x = 12."),
    ("n", "sisteme", "Fie (x, y) soluția sistemului 2x + 5y = 19 și 3x − y = 3. Cât este x · y?", 2 * 3, "", "y = 3x − 3; 2x + 15x − 15 = 19, x = 2, y = 3."),
    ("n", "probleme-ecuatii", "Într-o parcare sunt 15 vehicule, mașini (4 roți) și motociclete (2 roți), în total 50 de roți. Câte mașini sunt?", (50 - 30) / 2, "", "2 · 15 = 30; diferența de 20 vine câte 2 de la fiecare mașină: 10."),
    ("n", "probleme-ecuatii", "La un teatru, 40 de bilete de 25 și 35 de lei s-au vândut cu 1 200 de lei. Câte bilete de 35 de lei au fost?", (1200 - 40 * 25) / 10, "", "x + y = 40 și 25x + 35y = 1 200, deci 10y = 200."),
    ("n", "probleme-ecuatii", "Mama are 38 de ani, iar fiica 12. Peste câți ani va avea mama dublul vârstei fiicei?", 38 - 24, "ani", "38 + x = 2(12 + x), x = 14; proba: 52 = 2 · 26."),
    ("n", "probleme-ecuatii", "Un biciclist merge cu 15 km/h și ajunge cu o oră mai târziu decât ar ajunge cu 20 km/h. Ce distanță are drumul?", 60, "km", "d/15 = d/20 + 1; înmulțești cu 60: 4d = 3d + 60."),
    ("t", "ecuatii", "Pentru ce valoare a lui m are ecuația mx + 6 = 0 soluția x = 2?", ["3", "−12", "−3", "12"], 2, "2m + 6 = 0, m = −3."),
]

scrie(2, "Ecuații și sisteme de ecuații liniare", L, A, B, C, D, E_, materie="matematica", pre="rm")
