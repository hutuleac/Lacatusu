"""Partea comună a generatoarelor de teste (istorie, matematică, engleză, franceză): construiește 10 teste din băncile A–E și scrie assets/data/<materie>/teste-uN.js."""
import json
from pathlib import Path


def scrie(n, titlu, L, A, B, C, D, E_, materie="istorie", pre="is"):
    assert [len(x) for x in (A, B, C, D, E_)] == [12, 10, 5, 5, 8], "băncile au mărimi fixe"
    p = f"{pre}{n}-"
    q = {}
    for i, (l, t, o, a, e) in enumerate(A): q[f"{p}a{i+1:02}"] = {"t": "mcq", "q": t, "o": o, "a": a, "e": e, "lectie": l}
    for i, (l, t, a, e) in enumerate(B): q[f"{p}b{i+1:02}"] = {"t": "tf", "q": t, "a": a, "e": e, "lectie": l}
    for i, (l, t, a, o, e) in enumerate(C): q[f"{p}c{i+1:02}"] = {"t": "fill", "q": t, "a": a, "o": o, "e": e, "lectie": l}
    for i, (l, t, left, a, right, ha, hb, e, *en) in enumerate(D): q[f"{p}d{i+1:02}"] = {"t": "match", "q": t, "left": left, "a": a, "right": right, "ha": ha, "hb": hb, "e": e, "lectie": l} | ({"en": en[0]} if en else {})
    for i, x in enumerate(E_):
        if x[0] == "t": _, l, t, o, a, e = x; q[f"{p}e{i+1:02}"] = {"t": "mcq", "q": t, "o": o, "a": a, "e": e, "lectie": l}
        elif x[0] == "w": _, l, t, a, e = x; q[f"{p}e{i+1:02}"] = {"t": "write", "q": t, "a": a, "e": e, "lectie": l}
        else: _, l, t, a, u, e = x; q[f"{p}e{i+1:02}"] = {"t": "num", "q": t, "a": round(a, 4), "u": u, "tol": 0.05 if a > 0.1 else 0.0015, "e": e, "lectie": l}
    if materie in ("engleza", "franceza"):
        for v in q.values():
            if v["t"] == "fill": v["en"] = "l"
        for i, v in enumerate(v for v in q.values() if v["t"] == "mcq"):  # răspunsul corect nu stă mereu pe aceeași literă
            if not all(x.strip("*")[:1].isdigit() for x in v["o"]):
                bun = v["o"].pop(v["a"]); v["a"] = (i * 3 + n) % (len(v["o"]) + 1); v["o"].insert(v["a"], bun)
    for k, v in q.items():
        if v["t"] == "match": assert len(set(v["a"])) == 3 and all(x in v["right"] for x in v["a"]), k
        if v["t"] == "fill": assert all(x in v["o"] for x in v["a"]), k
    tests = []
    for k in range(10):
        a = [f"{p}a{(k * 4 + j) % 12 + 1:02}" for j in range(4)]; b = [f"{p}b{(k * 3 + j) % 10 + 1:02}" for j in range(3)]
        tests.append([{"r": "I", "title": "Alege varianta corectă.", "pts": 0.75, "qs": a},
            {"r": "II", "title": "Stabilește dacă afirmația este adevărată (A) sau falsă (F).", "pts": 0.5, "qs": b},
            {"r": "III", "title": "Completează spațiile libere cu termenii potriviți.", "pts": 1.5, "qs": [f"{p}c{k % 5 + 1:02}"]},
            {"r": "IV", "title": "Asociază fiecare element din coloana A cu cel potrivit din coloana B.", "pts": 1.5, "qs": [f"{p}d{k % 5 + 1:02}"]},
            {"r": "V", "title": "Aplică ce ai învățat.", "pts": 1.5, "qs": [f"{p}e{k % 8 + 1:02}"]}])
    T = {"key": f"{materie}-7-u{n}", "unit": n, "unitTitle": titlu, "time": 30, "tests": tests, "q": q,
         "lessons": {s: {"title": t, "url": s + ".html"} for s, t in L.items()}}
    open(Path(__file__).resolve().parents[2] / f"assets/data/{materie}/teste-u{n}.js", "w").write("export const TESTE = " + json.dumps(T, ensure_ascii=False, separators=(",", ":")) + ";\n")
    print(len(q))
