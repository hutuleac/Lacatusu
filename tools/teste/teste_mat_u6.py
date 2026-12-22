"""Testele cu notă pentru Matematică 7, unitatea 6 (asemănarea). Scrie assets/data/matematica/teste-u6.js."""
from ist_common import scrie

L = {"segmente-proportionale": "Segmente proporționale. Paralele echidistante", "thales": "Teorema lui Thales și reciproca",
     "triunghiuri-asemenea": "Triunghiuri asemenea. Teorema fundamentală", "criterii-asemanare": "Criteriile de asemănare. Aplicații", "asemanare-recap": "Recapitulare: asemănarea"}

A = [
    ("segmente-proportionale", "Dacă AB = 15 cm și CD = 25 cm, raportul AB/CD este:", ["5/3", "3/5", "10", "2/5"], 1, "15/25 = 3/5."),
    ("segmente-proportionale", "Dacă x/8 = 3/4, atunci x este:", ["6", "4", "12", "7"], 0, "4x = 24."),
    ("segmente-proportionale", "M ∈ (AB), AM/MB = 1/4 și AB = 30 cm. AM are:", ["7,5 cm", "24 cm", "10 cm", "6 cm"], 3, "AM/AB = 1/5."),
    ("thales", "MN ∥ BC, AM = 6, MB = 9, AN = 8. NC este:", ["11", "10", "12", "13,5"], 2, "6/9 = 8/12."),
    ("thales", "MN ∥ BC, AM = 2, AB = 8 și AC = 12. AN este:", ["3", "4", "6", "9"], 0, "2/8 = 3/12."),
    ("thales", "Pentru care valori, cu M ∈ (AB) și N ∈ (AC), avem MN ∥ BC?", ["AM = 1, MB = 2, AN = 2, NC = 3", "AM = 4, MB = 5, AN = 5, NC = 6", "AM = 2, MB = 6, AN = 3, NC = 8", "AM = 2, MB = 5, AN = 4, NC = 10"], 3, "2 · 10 = 5 · 4."),
    ("triunghiuri-asemenea", "MN ∥ BC, AM = 3, AB = 9 și BC = 15. MN este:", ["9", "5", "45", "7,5"], 1, "MN/15 = 1/3."),
    ("triunghiuri-asemenea", "ΔABC ∼ ΔDEF. Care egalitate este corectă?", ["AB/DE = AC/DF", "AB/DF = AC/DE", "AB/EF = BC/DE", "AB/DE = DF/AC"], 0, "Laturile corespund în ordinea literelor."),
    ("triunghiuri-asemenea", "Raportul de asemănare este 3/4. Raportul ariilor este:", ["3/4", "6/8", "9/16", "√3/2"], 2, "(3/4)²."),
    ("criterii-asemanare", "Un gard de 1,5 m are umbra de 2 m, iar o casă are umbra de 8 m. Casa are:", ["7,5 m", "10,6 m", "4 m", "6 m"], 3, "1,5/2 = 6/8."),
    ("criterii-asemanare", "Triunghiurile cu laturile 5, 6, 9 și 10, 12, 18 sunt asemenea după:", ["UU", "LLL", "LUL", "nu sunt asemenea"], 1, "Toate rapoartele sunt 1/2."),
    ("criterii-asemanare", "Un triunghi dreptunghic are un unghi de 35°. Este asemenea cu un triunghi dreptunghic care are un unghi de:", ["45°", "65°", "55°", "70°"], 2, "Al treilea unghi este 90° − 35° = 55°."),
]

B = [
    ("segmente-proportionale", "Segmentele de 2, 3, 6 și 9 cm, în această ordine, sunt proporționale.", True, "2 · 9 = 3 · 6."),
    ("segmente-proportionale", "Șase paralele echidistante determină pe o secantă 6 segmente alăturate.", False, "Determină 5."),
    ("thales", "Dacă MN ∥ BC, cu M ∈ AB și N ∈ AC, atunci MB/AB = NC/AC.", True, "E o consecință a teoremei lui Thales."),
    ("thales", "Dacă AM = 3, MB = 3, AN = 4 și NC = 4, atunci MN este linie mijlocie.", True, "M și N sunt mijloace."),
    ("thales", "Teorema lui Thales se aplică și dacă MN nu este paralelă cu BC.", False, "Paralelismul e chiar ipoteza."),
    ("triunghiuri-asemenea", "Raportul perimetrelor a două triunghiuri asemenea este egal cu raportul de asemănare.", True, "Toate laturile au același raport."),
    ("triunghiuri-asemenea", "Dacă laturile cresc de 4 ori, aria crește de 8 ori.", False, "Crește de 16 ori."),
    ("criterii-asemanare", "Oricare două triunghiuri dreptunghice isoscele sunt asemenea.", True, "Au unghiurile de 90°, 45°, 45°."),
    ("criterii-asemanare", "Oricare două triunghiuri dreptunghice sunt asemenea.", False, "Unghiurile ascuțite pot fi diferite."),
    ("criterii-asemanare", "La LUL, unghiul congruent trebuie să fie cuprins între laturile proporționale.", True, "E condiția criteriului."),
]

C = [
    ("segmente-proportionale", "Un segment de 24 cm se împarte în părți proporționale cu 1 și 3. Partea mică are ___ cm, iar partea mare ___ cm.", ["6", "18"], ["6", "18", "8", "16"], "4k = 24, k = 6."),
    ("thales", "Dacă MN ∥ BC și AM/MB = 2/7, atunci AN/NC = ___ și AN/AC = ___.", ["2/7", "2/9"], ["2/7", "2/9", "7/2", "7/9"], "AC = 2k + 7k."),
    ("triunghiuri-asemenea", "Raportul de asemănare 5 dă raportul perimetrelor ___ și raportul ariilor ___.", ["5", "25"], ["5", "25", "10", "20"], "k și k²."),
    ("criterii-asemanare", "Două unghiuri congruente: criteriul ___. Trei laturi proporționale: criteriul ___.", ["UU", "LLL"], ["UU", "LLL", "LUL", "ULU"], "Vezi cele trei criterii."),
    ("triunghiuri-asemenea", "O paralelă la o latură a unui triunghi formează cu celelalte două un triunghi ___ cu cel dat. Este teorema ___ a asemănării.", ["asemenea", "fundamentală"], ["asemenea", "fundamentală", "congruent", "reciprocă"], "Teorema fundamentală a asemănării."),
]

D = [
    ("segmente-proportionale", "Asociază fiecare proporție cu valoarea lui x.", ["x/5 = 4/10", "3/x = 1/4", "6/9 = x/12"], ["2", "12", "8"], ["8", "2", "12", "10"], "A", "B", "10x = 20; x = 12; 9x = 72."),
    ("thales", "MN ∥ BC și AM/MB = 1/2. Asociază lungimile corespunzătoare.", ["AN = 5, NC = ?", "NC = 5, AN = ?", "AC = 18, AN = ?"], ["10", "2,5", "6"], ["9", "10", "6", "2,5"], "A", "B", "NC = 2 · AN; AN = NC : 2; AN = AC : 3."),
    ("triunghiuri-asemenea", "Asociază raportul laturilor cu raportul ariilor.", ["1/3", "2/3", "3/2"], ["1/9", "4/9", "9/4"], ["9/4", "2/9", "1/9", "4/9"], "A", "B", "Se ridică la pătrat."),
    ("criterii-asemanare", "Asociază datele cu criteriul de asemănare.", ["unghiuri de 30° și 70° în ambele", "laturile 2, 4, 5 și 6, 12, 15", "laturile 3 și 5 cu 60° între ele, respectiv 6 și 10 cu 60° între ele"], ["UU", "LLL", "LUL"], ["LLL", "LUL", "UU", "niciunul"], "A", "B", "Te uiți ce elemente sunt date."),
    ("criterii-asemanare", "La aceeași oră, un băț de 1 m are umbra de 2 m. Asociază umbra cu înălțimea.", ["umbra de 12 m", "umbra de 5 m", "umbra de 20 m"], ["6 m", "2,5 m", "10 m"], ["10 m", "24 m", "6 m", "2,5 m"], "A", "B", "Înălțimea e jumătate din umbră."),
]

E_ = [
    ("n", "thales", "În ΔABC, MN ∥ BC, M ∈ AB, N ∈ AC. AM = 8 cm, MB = 12 cm, AC = 25 cm. Cât este NC?", 25 * 12 / 20, "cm", "MB/AB = 12/20 = NC/25."),
    ("n", "triunghiuri-asemenea", "ΔABC are laturile 6, 8 și 12 cm. ΔMNP ∼ ΔABC și are perimetrul 39 cm. Cât este latura cea mai mare a lui ΔMNP?", 12 * 39 / 26, "cm", "k = 39/26 = 1,5; 12 · 1,5 = 18."),
    ("n", "triunghiuri-asemenea", "MN este linie mijlocie în ΔABC, iar aria lui ABC este 48 cm². Cât este aria lui AMN?", 48 / 4, "cm²", "Raportul laturilor e 1/2, al ariilor 1/4."),
    ("n", "criterii-asemanare", "Un copil de 1,5 m stă la 4 m de o lampă de pe stradă și are umbra de 2 m. La ce înălțime e becul?", 1.5 * 6 / 2, "m", "Triunghiuri asemenea cu bazele 2 m și 2 + 4 = 6 m: h/6 = 1,5/2."),
    ("n", "triunghiuri-asemenea", "Trapezul ABCD are AB ∥ CD, AB = 15 cm, CD = 10 cm. Diagonalele se taie în O și AO = 6 cm. Cât este OC?", 6 * 10 / 15, "cm", "ΔOAB ∼ ΔOCD: 6/OC = 15/10."),
    ("n", "segmente-proportionale", "Un cablu de 72 m se taie în trei bucăți proporționale cu 2, 3 și 4. Cât are bucata din mijloc (cea proporțională cu 3)?", 72 / 9 * 3, "m", "9k = 72, k = 8."),
    ("t", "triunghiuri-asemenea", "MN ∥ BC, AM/MB = 1/2. Ce fracție din aria lui ABC este aria lui AMN?", ["1/4", "1/2", "1/9", "4/9"], 2, "AM/AB = 1/3, iar (1/3)² = 1/9."),
    ("n", "criterii-asemanare", "Pe o hartă la scara 1 : 25 000, două cabane sunt la 8 cm distanță. Câți kilometri sunt în realitate?", 8 * 25000 / 100000, "km", "8 · 25 000 = 200 000 cm = 2 km."),
]

scrie(6, "Asemănarea triunghiurilor", L, A, B, C, D, E_, materie="matematica", pre="rm")
