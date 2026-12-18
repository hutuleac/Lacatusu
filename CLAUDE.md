# Lacatusu · Chimie 7

Lecții interactive statice pentru clasa a VII-a. Publicul: copii de 12–13 ani. Tot textul de pe site e în română, cu diacritice (ș, ț).

## Reguli

- Editezi `content/*.html` și `assets/`, apoi rulezi `python3 tools/build.py`. Nu edita `chimie-7/*.html`: e generat. Fișierele generate se urcă și ele în commit, pentru că Pages servește `main` direct.
- Lecție nouă: o adaugi în `UNITS` din `tools/build.py`, scrii `content/<slug>.html` (comentariu JSON de metadate pe primul rând) și `assets/js/<slug>.js`, iar întrebările misiunii le pui în `BANK[slug]` din `assets/data/bank.js`.
- Fără framework și fără npm. Three.js 0.170 vine prin importmap (meta `"three": true`), cu text de rezervă dacă nu se încarcă.
- Refolosește ce există înainte să scrii cod nou: `data-predict`, `data-steps`, `data-check`, `.flip`, `mountQuest`, `pickQuestions`, `parseFormula`, `molarMass`, `crossFormula`, `fmt` sau `sci`.
- Masele atomice sunt rotunjite ca în manual (Cl 35,5). Numerele afișate folosesc virgula zecimală (`fmt`), iar intrările acceptă și virgula (`parseNum`).
- Design: temă închisă, culori pentru particule p `#ff6b5e`, n `#a9b4c9`, e `#ffd23f`, accent `#5ad1ff`. Fără etichete mici deasupra titlurilor. Animațiile respectă `prefers-reduced-motion`. Nu pune link sau buton în interiorul unui `<button>`.
- Afirmațiile științifice și istorice trebuie să poată fi verificate. Dacă un număr se poate calcula, calculează-l în cod.

## Verificare înainte de push

1. `node --test tests/`. Pentru logică nouă în `elements.js`, adaugă un test.
2. Pornește `python3 -m http.server 8765` și deschide fiecare pagină modificată: zero erori în consolă și fără depășire orizontală la lățimea de 390 px.
3. Commit cu un mesaj scurt în română și un corp descriptiv, fără linii Co-Authored-By, apoi push pe `main`. După deploy, verifici că URL-urile de pe `hutuleac.github.io/Lacatusu/chimie-7/` întorc 200.
