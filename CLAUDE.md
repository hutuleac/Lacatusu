# Lacatusu · Învață altfel (Chimie 7, Fizică 7)

Lecții interactive statice pentru clasa a VII-a. Publicul: copii de 12–13 ani. Tot textul de pe site e în română, cu diacritice (ș, ț).

## Reguli

- Editezi `content/*.html` și `assets/`, apoi rulezi `python3 tools/build.py`. Nu edita `chimie-7/*.html`: e generat. Fișierele generate se urcă și ele în commit, pentru că Pages servește `main` direct.
- Lecție nouă: o adaugi în `UNITS` din `tools/build.py`, scrii `content/<slug>.html` (comentariu JSON de metadate pe primul rând) și `assets/js/<slug>.js`, iar întrebările misiunii le pui în `BANK[slug]` din `assets/data/bank.js` (unitățile 1–2: `bank-u12.js`). Jocurile de sortare pe categorii folosesc `mountSort` din `sort.js`.
- Fără framework și fără npm. Bibliotecile vin prin importmap, doar pe paginile care le cer în meta (`"three": true`, `"gsap": true`), definite în `LIBS` din `tools/build.py`. Le încarci cu `import()` dinamic și ai stare de rezervă dacă nu se încarcă, ca restul paginii să meargă.
- Refolosește ce există înainte să scrii cod nou: `data-predict`, `data-steps`, `data-check`, `.flip`, `mountQuest`, `pickQuestions`, `parseFormula`, `molarMass`, `crossFormula`, `fmt`, `sci` sau `mountSteps` (animație în pași, `steps.js`).
- Masele atomice sunt rotunjite ca în manual (Cl 35,5). Numerele afișate folosesc virgula zecimală (`fmt`), iar intrările acceptă și virgula (`parseNum`).
- Design: temă închisă, culori pentru particule p `#ff6b5e`, n `#a9b4c9`, e `#ffd23f`, accent `#5ad1ff`. Fără etichete mici deasupra titlurilor. Animațiile respectă `prefers-reduced-motion`. Nu pune link sau buton în interiorul unui `<button>`.
- Mișcarea și explicațiile vin din `fx.js` și `explain.js`, pornite de `initPage()`. Un grup interactiv nou primește indiciu automat dacă folosește clasele existente (`.opts`, `.picker`, `.seg`, `[data-check]` etc.). Pentru o explicație pe un element, pune `data-tip="..."` (pentru desenele redesenate din JS, adaugă selectorul în `assets/data/tips.js`). Nu pune explicații pe SVG-urile din laboratoare unde copilul atinge des, și nici pe linii subțiri pe care degetul nu le nimerește; termenii noi de glosar intră în `GLOSSAR` din `explain.js`.
- Handler de tastă: nu scrie `onkeydown = e => cond && f()`. Întoarce false și blochează tastarea. Folosește `if (e.key === 'Enter') { e.preventDefault(); f(); }`.
- Nu folosi text cu gradient și nici umbre colorate (le semnalează hook-ul de design). Culorile tari se folosesc pline.
- Id-urile din `content/` nu pot fi `bar` (e bara de progres din antet) și nu se pot repeta pe pagină.
- Orice element pus direct în `<body>` cu `position: fixed` trebuie adăugat la excepțiile din `body>:not(...)` din `app.css`.
- Afirmațiile științifice și istorice trebuie să poată fi verificate. Dacă un număr se poate calcula, calculează-l în cod.

## Materii

- `SUBJECTS` din `tools/build.py` ține materiile. Chimia stă în `content/`, iar celelalte în `content/<materie>/` (de exemplu `content/fizica-7/`, cu `surse.json` propriu). JS-ul lor e în `assets/js/<prefix>/` (fizica: `assets/js/fizica/`), iar datele în `assets/data/fizica/`. Indexul comun de la rădăcină (`index.html`) e generat și el.
- Lecțiile din `UNITS` care nu au încă fișier apar în index ca „În lucru”, fără link. Progresul se salvează separat pe fiecare materie (`ia-chimie7`, `ia-fizica7`, după folder). Testele de unitate primesc `data-dir="fizica/"` pe `#tests`.
- Fizica 7 are toate cele șase unități. U4 și U5 sunt refăcute după lacatusu.com/invata-altfel/fizica-7/; U1–U3 și U6 sunt scrise după programa din 2017 (pe site-ul vechi erau „În lucru”), cu întrebări în `assets/data/fizica/bank-noi.js`. Testele cu notă ale U1–U3 și U6 se generează din băncile din `assets/data/fizica/teste-uN.js` (aceeași structură ca U4 și U5: 4 alegeri, 3 A/F, completare, asociere, aplicație). Fiecare lecție are o animație în pași GSAP în antet și un laborator SVG. Matter.js e folosit doar la bazinul din `legea-arhimede`, unde plutirea se calculează pe partea scufundată; în rest, GSAP și SVG, ca numerele să rămână exacte.
- Lecțiile de fizică importă din `assets/js/fizica/kit.js` (`lesson`, `seg`, `val`, `arrow`, `cap`, `swap`, `fmt` cu 1 000, `mountSteps`). Formulele stau în `mech.js` (U1–U4), `fluids.js` (U5) și `waves.js` (U6), cu teste în `tests/`. Recapitulările dau la `lesson()` lista lecțiilor din care vin întrebările misiunii.

## Biblioteci: ce folosim și ce urmează

- **Acum:** Three.js 0.170 (3D) și GSAP 3.13 (cronologii pe pași). Animațiile în pași trec prin `mountSteps` din `steps.js`: legendă, butoane pe pași, glisor, mișcare redusă și stare de rezervă fără GSAP. Lecția dă doar pașii, `build(tl)` cu etichetele s0…sN și `final()`. O folosesc antetele din `compusii-ionici`, `metalele`, `nemetalele`, `valenta` (H₂O din „mâini”) și `formulele` (regula în cruce, cu pasul Simplifică), plus antetele din `calcule` (Fe₂O₃) și `separare` (cristalizare) și secțiunile cu animație în pași din `invelisul` (`#umplere`, Ca: K, L, M, N), `masa-molara` (n = m / M), `moleculele` (HCl), `izotopi` (masa atomică a clorului) și `atomul` (buletinul fierului), plus antetele din `solutii`, `concentratia` și `fenomene`. `element(z)` merge doar până la Z = 20: pentru elemente mai grele scrie simbolul direct. Acum toate lecțiile au cel puțin o animație în pași; una nouă o pui lângă desenul pe care îl explică. Pe mobil, `explain.js` mărește textul din SVG, deci o etichetă lungă se rupe pe rânduri (`tspan`), nu se micșorează cu `font-size`. Pentru pulsul unui punct dintr-un grup care se mișcă, animă `attr: { r }`, nu `scale`. Ca să schimbi exemplul pe loc (ca la `formulele`), oprește cronologia veche cu `kill()`, scoate din panou legenda, butoanele și glisorul vechi, apoi apelează din nou `mountSteps`. Desenele de molecule respectă forma reală (apa e îndoită, ≈104,5°). La `seek` dai `false`, altfel nu se mai apelează `onUpdate`.
- **Când apare nevoia:** KaTeX + mhchem (formule și ecuații, ușor), Matter.js (fizică 2D: plutire, sedimentare, ciocniri; întâi pilot pe o lecție), 3Dmol.js (molecule reale din PDB/SDF, biologie), JSXGraph (geometrie și grafice trase cu degetul, matematică), Leaflet + GeoJSON (hărți la istorie). Modele 3D de biologie: fișiere `.glb` cu licență liberă, încărcate cu GLTFLoader din Three.js. Rapier doar dacă nu mai ajunge fizica 2D.
- **Evităm:** React, Vue sau Svelte (ar cere pas de compilare), Babylon.js și A-Frame (dublează Three.js), D3 (prea greu; pentru grafice ajunge SVG-ul sau Observable Plot) și Lottie (ar cere un designer cu After Effects).

## Verificare înainte de push

1. `node --test tests/`. Pentru logică nouă în `elements.js`, adaugă un test.
2. Pornește `python3 -m http.server 8765` și deschide fiecare pagină modificată: zero erori în consolă și fără depășire orizontală la lățimea de 390 px. Pe mobil emulat (`hasTouch`), atinge fiecare buton din laboratoarele modificate și scrie în fiecare căsuță: trebuie să se schimbe ceva și să apară feedback. În Playwright pune `cache-control: no-cache`, altfel rulezi JS vechi.
3. Commit cu un mesaj scurt în română și un corp descriptiv, fără linii Co-Authored-By, apoi push pe `main`. După deploy, verifici că URL-urile de pe `hutuleac.github.io/Lacatusu/chimie-7/` întorc 200.
