# Matematică 7, pilot U4 (Patrulaterul): plan de implementare

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Materia `matematica-7` pe site, cu unitatea 4 completă: 8 lecții, recapitulare și 10 teste. Celelalte unități apar „În lucru”.

**Architecture:** O materie nouă în `SUBJECTS`, construită ca la Fizică. Avem un kit propriu, `assets/js/matematica/kit.js`, cu `lesson`, `seg`, `fmt` și `mountSteps`, și un loader, `libs.js`, pentru JSXGraph și KaTeX. Formulele stau în `geom.js`, cu teste. Fiecare lecție are antet cu animație în pași, laborator JSXGraph și misiune.

**Tech Stack:** HTML static, ES modules, GSAP 3.13, JSXGraph 1.14.4 și KaTeX 0.19.1 de pe jsDelivr, testele cu `node --test`, iar generatorul de teste e în Python.

**Spec:** `docs/superpowers/specs/2026-12-20-matematica-7-design.md`

## Global Constraints
- Toate regulile din CLAUDE.md: română cu diacritice, virgulă zecimală, temă închisă, fără gradient pe text, `prefers-reduced-motion`, fără id-ul `bar`, `onkeydown` scris cu `if`.
- JSXGraph: `https://cdn.jsdelivr.net/npm/jsxgraph@1.14.4/distrib/jsxgraphcore.mjs` și `.../jsxgraph.css`. KaTeX: `https://cdn.jsdelivr.net/npm/katex@0.19.1/dist/katex.mjs` și `.../katex.min.css`.
- Bibliotecile se încarcă prin `import()` dinamic. Dacă încărcarea eșuează, rămâne un SVG static desenat din JS, iar restul paginii merge.
- Punctele care se trag au zona de atingere de cel puțin 44 px, iar la 390 px lățime nu apare depășire orizontală.
- Orice număr afișat vine din `geom.js`.

## Review Focus
1. JSXGraph nu se încarcă (offline sau CDN căzut): laboratorul arată figura statică și un mesaj, fără erori în consolă. Se verifică în browser, cu ruta CDN blocată.
2. Un vârf tras peste altul face patrulaterul concav sau autointersectat. Unghiurile afișate trebuie să rămână corecte, iar suma de 360° se afirmă doar la convex. Test: `isConvex` în `geom.test.mjs`.
3. Pe mobil, tragerea unui punct nu derulează pagina. Pe `.jxgbox` se pune `touch-action: none`.
4. Răspunsurile cu virgulă sau cu punct („12,5” și „12.5”) sunt acceptate amândouă, prin `parseNum` existent.
5. Măsurile se rotunjesc la grad întreg înainte de afișare, ca suma să dea exact 360 și nu 359,99.

---

### Task 1: Materia matematica-7 și bibliotecile

**Files:**
- Modify: `tools/build.py`, cu `MAT_UNITS` (7 unități; lecțiile U4 sunt mai jos), `SUBJECTS["matematica-7"]`, `ICONS` (7 iconițe noi: `radical`, `ecuatie`, `grafic`, `patrulater`, `cerc`, `asemanare`, `pitagora`) și textul indexului rădăcină, care trebuie să includă matematica.
- Create: `content/matematica-7/surse.json`, `assets/js/matematica/kit.js`, `assets/js/matematica/libs.js`, `assets/js/matematica/geom.js`, `assets/data/matematica/bank.js`, `tests/geom.test.mjs`
- Modify: `assets/css/app.css`, cu stilul `.jxgbox` pe temă închisă și `touch-action: none`.

**Interfaces (Produces):**
- `libs.js`: `loadJXG(): Promise<JXG|null>`, `board(el, {bbox, ...}): Promise<Board|null>` (temă închisă, fără axe implicite, fără navigare), `tex(el, src): Promise<void>` (cu rezervă `el.textContent = src`).
- `geom.js` (funcții pure, punctele sunt `[x, y]`): `dist(A,B)`, `angleAt(P,Q,R)` care întoarce unghiul din Q, în grade, `polyAngles(pts)`, `isConvex(pts)`, `area(pts)` (formula Gauss, valoare absolută), `perimeter(pts)`, `mid(A,B)`, `centroid(A,B,C)`, `parallel(A,B,C,D, eps=1e-9)`, `classify(pts)`, care întoarce `'pătrat'|'romb'|'dreptunghi'|'paralelogram'|'trapez'|'oarecare'`.
- `kit.js` reexportă `$, $$, fmt, seg, val, cap, swap, setAttrs, mountSteps, lesson(slug, n=7, slugs=[slug])`, cu banca din `data/matematica/bank.js`.

Lecțiile U4 (slug, titlu, întrebare, glifă):
```
patrulaterul      Patrulaterul convex. Suma unghiurilor          De ce fac unghiurile oricărei foi rupte în patru colțuri tot 360°?   ⬠
paralelogramul    Paralelogramul. Proprietăți                    Ce figură apare când două linii de tramvai se încrucișează?          ▱
linia-mijlocie    Linia mijlocie în triunghi. Centrul de greutate În ce punct ții un triunghi de carton în echilibru pe un creion?   △
dreptunghiul      Dreptunghiul. Proprietăți                      Cum verifică un tâmplar că o ramă are colțurile drepte, fără echer?  ▭
rombul            Rombul. Proprietăți                            Ce au în comun Coloana Infinită, zmeul și un covor oltenesc?         ◇
patratul          Pătratul. Proprietăți                          Indicatorul galben „Drum cu prioritate” e romb sau pătrat?           □
trapezul          Trapezul. Linia mijlocie în trapez             Ce legătură are aparatul acrobaților de la circ cu geometria?        ⏢
arii              Perimetre și arii                              De ce un paralelogram „strâmb” are aceeași arie ca un dreptunghi?    A
patrulater-recap  Recapitulare: Patrulaterul                     Ești gata de testul despre patrulatere?                              ✓
teste-u4          Teste recapitulative, unitatea 4               10 teste cu notă, ca la sfârșitul unității                          10
```
Unitățile 1–3 și 5–7 primesc lecțiile din programă, ca slug-uri fără fișier, deci apar „În lucru”.

- [ ] **Step 1: Teste** în `tests/geom.test.mjs`:
  `angleAt([1,0],[0,0],[0,1]) ≈ 90`; suma `polyAngles([[0,0],[4,0],[5,3],[1,2]])` este 360 (±1e-9); `isConvex` e `true` pentru pătratul unitate și `false` pentru `[[0,0],[4,0],[1,1],[0,4]]`; `area([[0,0],[4,0],[4,3],[0,3]]) === 12`; `centroid([0,0],[6,0],[0,9])` dă `[2,3]`; `classify` întoarce `'pătrat'` pentru `[[0,0],[2,0],[2,2],[0,2]]`, `'romb'` pentru `[[0,0],[3,0],[4.8,2.4],[1.8,2.4]]` (latura 3) și `'trapez'` pentru `[[0,0],[6,0],[4,2],[1,2]]`.
- [ ] **Step 2:** rulezi `node --test tests/geom.test.mjs`. Rezultatul așteptat: FAIL (modulul lipsește).
- [ ] **Step 3:** implementezi `geom.js`, `libs.js`, `kit.js`, `bank.js` (`export const BANK = {}`, completată la fiecare lecție) și intrările din `build.py`.
- [ ] **Step 4:** rulezi `node --test tests/` și `python3 tools/build.py`. Rezultatul așteptat: testele trec, iar `matematica-7/index.html` există, cu 7 unități „În lucru”.
- [ ] **Step 5:** commit `Matematică 7: materia, bibliotecile și geometria de bază`.

### Task 2–9: Câte o lecție din U4

**Files (pentru fiecare slug):** `content/matematica-7/<slug>.html` (meta `{"gsap":true,"jsxgraph":true,...}`), `assets/js/matematica/<slug>.js`, întrebările în `BANK[slug]` (cel puțin 10: mcq, tf, num) și sursele în `surse.json`.

Structura e cea a lecțiilor de fizică: hero cu `mountSteps`, „Tu ce crezi?” cu `data-predict`, secțiuni teoretice cu `.cases` și `data-tip`, laborator JSXGraph, exercițiu `data-check`, misiune, „Pe scurt” și nota „Lecție alternativă…”.

Laboratoarele:
| slug | laborator (JSXGraph) | ce se verifică |
|---|---|---|
| patrulaterul | tragi cele 4 vârfuri; se afișează unghiurile și suma, plus mesajul convex/concav | `polyAngles`, `isConvex` |
| paralelogramul | tragi 3 vârfuri, al 4-lea se calculează; diagonalele se înjumătățesc | `mid` |
| linia-mijlocie | triunghi tras; MN ∥ BC și MN = BC/2; centrul de greutate G | `mid`, `centroid` |
| dreptunghiul | paralelogram cu un unghi variabil; diagonalele devin egale doar la 90° | `dist` |
| rombul | rombul se deformează; diagonalele rămân ⟂ și sunt bisectoare | `angleAt` |
| patratul | tragi un patrulater liber; `classify` îl numește pe loc | `classify` |
| trapezul | baze trase; linia mijlocie = (B+b)/2; isoscel sau dreptunghic | `dist` |
| arii | paralelogram „strâmb” care se taie și se mută ca dreptunghi; aria rămâne aceeași | `area` |

- [ ] Pentru fiecare: scrii lecția, rulezi build, deschizi pagina la 390 px (zero erori în consolă, butoanele răspund), apoi commit `Matematică 7: lecția <titlu>`.
- [ ] La `classify` și `arii`, cazurile noi primesc test în `geom.test.mjs` înainte de cod.

### Task 10: Recapitularea și testele cu notă

**Files:** `content/matematica-7/patrulater-recap.html`, `assets/js/matematica/patrulater-recap.js` (`lesson('patrulater-recap', 10, [cele 8 slug-uri])`), `tools/teste/mat_common.py` (copie a lui `ist_common.py`, cu prefixul `ma{n}-`, cheia `matematica-7-u{n}` și ieșirea `assets/data/matematica/`), `tools/teste/teste_mat_u4.py` (12 A, 10 B, 5 C, 5 D, 8 E, cu răspunsurile numerice calculate în Python), `content/matematica-7/teste-u4.html` (`data-dir="matematica/"`).

- [ ] Rulezi `python3 tools/teste/teste_mat_u4.py`. Rezultatul așteptat: tipărește `40`. Apoi deschizi un test, îl completezi și primești notă.
- [ ] Commit.

### Task 11: Verificarea, documentația și deploy-ul
- [ ] `node --test tests/`: totul trece.
- [ ] Playwright (`hasTouch`, 390 px, `cache-control: no-cache`): fiecare pagină din U4 are zero erori, fără depășire, cu un punct tras în fiecare laborator. Testul de rezervă: blochezi `cdn.jsdelivr.net/npm/jsxgraph*` și pagina rămâne utilizabilă.
- [ ] Actualizezi CLAUDE.md (secțiunea „Materii”, bibliotecile JSXGraph și KaTeX trec la „Acum”), README și memoria.
- [ ] Commit, push pe `main`, iar URL-urile `hutuleac.github.io/Lacatusu/matematica-7/*.html` întorc 200.
