"""Generează testele cu notă (assets/data/istorie/teste-u1.js). Rulare: python3 tools/teste/teste_ist_u1.py"""
import json
from pathlib import Path
from datetime import date, timedelta
L = {"aliantele": "Marile alianțe", "primul-razboi": "Primul Război Mondial", "romania-razboi": "România în Primul Război Mondial", "tratatele": "Tratatele de pace. Noua hartă a Europei"}
A = [
 ("aliantele", "Italia a făcut parte, înainte de război, din:", ["Antanta", "Tripla Alianță", "Liga Națiunilor", "Puterile Centrale din 1915"], 1, "Dar în 1915 a intrat de partea Antantei."),
 ("aliantele", "Antanta Cordială (1904) a fost încheiată între:", ["Franța și Marea Britanie", "Germania și Austro-Ungaria", "Rusia și Serbia", "Italia și Franța"], 0, "Și-au rezolvat disputele coloniale."),
 ("aliantele", "Cursa înarmărilor navale a avut loc mai ales între:", ["Marea Britanie și Germania", "Franța și Italia", "Rusia și Serbia", "România și Bulgaria"], 0, "Germania voia o flotă pe măsura celei britanice."),
 ("primul-razboi", "Frontul de vest s-a desfășurat mai ales în:", ["Rusia și Polonia", "Franța și Belgia", "Italia", "Balcani"], 1, "Război de tranșee."),
 ("primul-razboi", "Planul german al unui război rapid a eșuat în bătălia de pe:", ["Marna", "Somme", "Gallipoli", "Caporetto"], 0, "Septembrie 1914."),
 ("primul-razboi", "Rusia a ieșit din război prin pacea de la:", ["Versailles", "Brest-Litovsk", "București", "Trianon"], 1, "Martie 1918."),
 ("primul-razboi", "Arma folosită pentru prima dată pe scară mare la Ypres, în 1915:", ["tancul", "gazele toxice", "bomba atomică", "avionul cu reacție"], 1, "Clorul."),
 ("romania-razboi", "Regele României în anii războiului, după 1914, a fost:", ["Carol I", "Ferdinand", "Carol al II-lea", "Mihai I"], 1, "Carol I a murit în octombrie 1914."),
 ("romania-razboi", "Prim-ministrul care a condus România în război a fost:", ["Ion I. C. Brătianu", "Mihail Kogălniceanu", "Alexandru Ioan Cuza", "Nicolae Titulescu"], 0, "A reprezentat-o și la Conferința de pace."),
 ("romania-razboi", "Misiunea militară franceză din Moldova a fost condusă de generalul:", ["Berthelot", "Foch", "Joffre", "Pétain"], 0, "Henri Berthelot."),
 ("tratatele", "Liga Națiunilor a fost înființată în:", ["1914", "1918", "1920", "1945"], 2, "La Geneva."),
 ("tratatele", "Unirea Bucovinei a fost recunoscută prin tratatul de la:", ["Saint-Germain", "Neuilly", "Sèvres", "Versailles"], 0, "Cu Austria, 1919."),
]
B = [
 ("aliantele", "Imperiul German a fost proclamat în 1871.", True, "După victoria asupra Franței."),
 ("aliantele", "Austro-Ungaria era un stat format dintr-un singur popor.", False, "Peste zece popoare."),
 ("primul-razboi", "Primul Război Mondial a început în 1914.", True, "28 iulie."),
 ("primul-razboi", "Bulgaria a luptat de partea Antantei.", False, "De partea Puterilor Centrale, din 1915."),
 ("primul-razboi", "„Război total” înseamnă că și economia și civilii erau implicați în efortul de război.", True, "Fabrici, cartele, femei în locul bărbaților."),
 ("romania-razboi", "Bucureștiul a fost ocupat în decembrie 1916.", True, "Capitala s-a mutat la Iași."),
 ("romania-razboi", "Regele Ferdinand a ratificat Pacea de la București din 1918.", False, "Nu a ratificat-o."),
 ("romania-razboi", "Ecaterina Teodoroiu a murit în luptele de la Mărășești.", True, "August 1917."),
 ("tratatele", "Tratatul de la Versailles a limitat armata Germaniei la cel mult 100 000 de oameni.", True, "Și a cerut despăgubiri."),
 ("tratatele", "Polonia a reapărut ca stat independent după Primul Război Mondial.", True, "În 1918."),
]
C = [
 ("aliantele", "Tripla Alianță a fost încheiată în anul ___, iar Tripla Înțelegere în anul ___.", ["1882", "1907"], ["1907", "1918", "1882", "1871"], "Douăzeci și cinci de ani între ele."),
 ("primul-razboi", "Atentatul de la ___ a avut loc pe 28 iunie 1914, iar armistițiul s-a semnat la ___.", ["Sarajevo", "Compiègne"], ["Compiègne", "Viena", "Sarajevo", "Versailles"], "Pretextul și sfârșitul."),
 ("romania-razboi", "În 1916, capitala s-a mutat la ___, iar Transilvania s-a unit cu România la ___.", ["Iași", "Alba Iulia"], ["Alba Iulia", "Cluj", "Iași", "Chișinău"], "Refugiul și Unirea."),
 ("romania-razboi", "Basarabia s-a unit prin votul ___, iar Bucovina prin ___ General al Bucovinei.", ["Sfatului Țării", "Congresul"], ["Congresul", "Parlamentului", "Sfatului Țării", "Consiliul"], "Chișinău și Cernăuți."),
 ("tratatele", "Principiul ___ popoarelor a fost propus de președintele american ___.", ["autodeterminării", "Wilson"], ["Wilson", "colonizării", "autodeterminării", "Roosevelt"], "Cele 14 puncte."),
]
D = [
 ("aliantele", "Asociază statul cu tabăra din 1914.", ["Germania", "Rusia", "Imperiul Otoman"], ["Puterile Centrale", "Antanta", "Puterile Centrale, din noiembrie 1914"], ["Antanta", "Puterile Centrale, din noiembrie 1914", "Puterile Centrale", "neutră"], "Statul", "Tabăra", "Cele două blocuri."),
 ("primul-razboi", "Asociază bătălia cu anul.", ["Marna", "Verdun", "Caporetto"], ["1914", "1916", "1917"], ["1917", "1914", "1916", "1918"], "Bătălia", "Anul", "Pe fronturi diferite."),
 ("romania-razboi", "Asociază provincia cu locul unirii.", ["Basarabia", "Bucovina", "Transilvania"], ["Chișinău", "Cernăuți", "Alba Iulia"], ["Alba Iulia", "Chișinău", "Cernăuți", "Iași"], "Provincia", "Locul", "Marea Unire."),
 ("tratatele", "Asociază tratatul cu statul învins.", ["Versailles", "Trianon", "Neuilly"], ["Germania", "Ungaria", "Bulgaria"], ["Bulgaria", "Germania", "Ungaria", "Austria"], "Tratatul", "Statul", "Pacea din 1919–1920."),
 ("tratatele", "Asociază liderul cu țara lui.", ["Wilson", "Clemenceau", "Lloyd George"], ["SUA", "Franța", "Marea Britanie"], ["Marea Britanie", "SUA", "Franța", "Italia"], "Liderul", "Țara", "Conferința de pace."),
]
d = lambda s: date.fromisoformat(s)
E_ = [
 ("n", "primul-razboi", "Câți ani au trecut de la Tripla Alianță (1882) până la începutul războiului (1914)?", 1914 - 1882, "ani", "1914 − 1882 = 32."),
 ("n", "romania-razboi", "România a declarat război pe 14 august 1916, stil vechi. Ce zi din august era în stil nou? (diferența: 13 zile)", (d("1916-08-14") + timedelta(days=13)).day, "", "14 + 13 = 27 august."),
 ("n", "primul-razboi", "Câte luni întregi au trecut de la intrarea SUA în război (aprilie 1917) până la armistițiu (noiembrie 1918)?", (1918 - 1917) * 12 + (11 - 4), "luni", "12 + 7 = 19 luni."),
 ("t", "aliantele", "De ce un conflict între Austro-Ungaria și Serbia a devenit război mondial?", ["din cauza vremii", "din cauza sistemului de alianțe", "pentru că Serbia era o mare putere", "pentru că SUA au atacat"], 1, "Fiecare mare putere și-a urmat aliații."),
 ("t", "primul-razboi", "De ce atacurile pe frontul de vest câștigau foarte puțin teren?", ["soldații refuzau să lupte", "tranșeele, sârma ghimpată și mitralierele favorizau apărarea", "nu existau arme", "era mereu iarnă"], 1, "Apărarea era mult mai puternică."),
 ("t", "romania-razboi", "De ce a fost România obligată să ceară pace în 1918?", ["câștigase războiul", "Rusia ieșise din război și România rămăsese singură pe front", "regele a abdicat", "SUA i-au cerut"], 1, "Izolată în Moldova."),
 ("t", "tratatele", "De ce a fost slabă Liga Națiunilor?", ["avea prea multe armate", "SUA nu au intrat în ea și nu avea armată proprie", "era în Asia", "nu avea membri"], 1, "Nu a putut opri agresiunile din anii 1930."),
 ("t", "tratatele", "De ce numea Germania Tratatul de la Versailles un „Diktat”?", ["l-a scris ea", "i-a fost impus, fără negocieri", "era foarte scurt", "era în germană"], 1, "Învinșii au primit tratatele gata scrise."),
]
assert d("1916-08-14") + timedelta(days=13) == d("1916-08-27")
q = {}
for i, (l, t, o, a, e) in enumerate(A): q[f"is1-a{i+1:02}"] = {"t": "mcq", "q": t, "o": o, "a": a, "e": e, "lectie": l}
for i, (l, t, a, e) in enumerate(B): q[f"is1-b{i+1:02}"] = {"t": "tf", "q": t, "a": a, "e": e, "lectie": l}
for i, (l, t, a, o, e) in enumerate(C): q[f"is1-c{i+1:02}"] = {"t": "fill", "q": t, "a": a, "o": o, "e": e, "lectie": l}
for i, (l, t, left, a, right, ha, hb, e) in enumerate(D): q[f"is1-d{i+1:02}"] = {"t": "match", "q": t, "left": left, "a": a, "right": right, "ha": ha, "hb": hb, "e": e, "lectie": l}
for i, x in enumerate(E_):
    if x[0] == "t": _, l, t, o, a, e = x; q[f"is1-e{i+1:02}"] = {"t": "mcq", "q": t, "o": o, "a": a, "e": e, "lectie": l}
    else: _, l, t, a, u, e = x; q[f"is1-e{i+1:02}"] = {"t": "num", "q": t, "a": round(a, 4), "u": u, "tol": 0.05 if a > 0.1 else 0.0015, "e": e, "lectie": l}
for k, v in q.items():
    if v["t"] == "match": assert len(set(v["a"])) == 3 and all(x in v["right"] for x in v["a"]), k
    if v["t"] == "fill": assert all(x in v["o"] for x in v["a"]), k
tests = []
for k in range(10):
    a = [f"is1-a{(k * 4 + j) % 12 + 1:02}" for j in range(4)]; b = [f"is1-b{(k * 3 + j) % 10 + 1:02}" for j in range(3)]
    tests.append([{"r": "I", "title": "Alege varianta corectă.", "pts": 0.75, "qs": a},
        {"r": "II", "title": "Stabilește dacă afirmația este adevărată (A) sau falsă (F).", "pts": 0.5, "qs": b},
        {"r": "III", "title": "Completează spațiile libere cu termenii potriviți.", "pts": 1.5, "qs": [f"is1-c{k % 5 + 1:02}"]},
        {"r": "IV", "title": "Asociază fiecare element din coloana A cu cel potrivit din coloana B.", "pts": 1.5, "qs": [f"is1-d{k % 5 + 1:02}"]},
        {"r": "V", "title": "Aplică ce ai învățat.", "pts": 1.5, "qs": [f"is1-e{k % 8 + 1:02}"]}])
T = {"key": "istorie-7-u1", "unit": 1, "unitTitle": "Lumea la sfârșitul secolului al XIX-lea și începutul secolului al XX-lea", "time": 30, "tests": tests, "q": q,
     "lessons": {s: {"title": t, "url": s + ".html"} for s, t in L.items()}}
open(Path(__file__).resolve().parents[2] / "assets/data/istorie/teste-u1.js", "w").write("export const TESTE = " + json.dumps(T, ensure_ascii=False, separators=(",", ":")) + ";\n")
print(len(q))
