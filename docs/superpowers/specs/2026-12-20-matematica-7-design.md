# Matematică 7: design

## De ce
Am încheiat Chimie, Fizică, Biologie și Istorie 7. Matematica e a cincea materie. Publicul: elevi de 12–13 ani. Lecțiile urmează programa OMEN 3393/2017 și au aceleași reguli ca celelalte materii, descrise în CLAUDE.md.

## Abordări
- **A (aleasă): pilot pe U4 (Patrulaterul), apoi celelalte unități pe rând, cu push după fiecare unitate.** Stilul și JSXGraph se verifică pe o unitate întreagă înainte să fie copiate în celelalte.
- B: toate cele 7 unități deodată. Ar ieși mai repede, dar o problemă se vede abia pe 40 de pagini. Respinsă.

## Ce construim
- O materie nouă, `matematica-7`, în `SUBJECTS`: `content/matematica-7/`, `assets/js/matematica/`, `assets/data/matematica/`, progresul în `ia-matematica7`.
- 7 unități: U1 Numere reale, U2 Ecuații și sisteme, U3 Organizarea datelor, U4 Patrulaterul, U5 Cercul, U6 Asemănarea, U7 Relații metrice.
- U4 și U5 au aceleași lecții și aceleași întrebări de deschidere ca pe site-ul vechi (lacatusu.com/invata-altfel/matematica-7/). U1–U3, U6 și U7 se scriu după programă.
- Fiecare unitate are lecții, o recapitulare și 10 teste cu notă. Testele se generează cu `tools/teste/teste_mat_uN.py`, în același format ca la celelalte materii.
- Fiecare lecție are o animație în pași în antet (`mountSteps`, GSAP), o figură interactivă (laboratorul), o misiune din bancă și exerciții cu verificare.

## Biblioteci noi
- **JSXGraph** (`"jsxgraph": true`): construcții geometrice pe care le tragi cu degetul și grafice în sistemul de axe.
- **KaTeX** (`"katex": true`): radicali, fracții și formule.

Amândouă se încarcă cu `import()` dinamic și au stare de rezervă, adică un SVG static sau text simplu.

## Reguli
- Numerele afișate se calculează în cod, într-un `geom.js` sau `alg.js` cu teste în `tests/`. Pe ecran apar cu virgulă zecimală.
- Exercițiile acceptă și răspunsuri echivalente, de exemplu 2√3 și √12, sau 0,5 și 1/2.
- Pe mobil, punctele trase au zona de atingere ≥ 44 px. La 390 px lățime nu există depășire orizontală.

## Non-scopuri
Fără cont, fără backend și fără npm. Explicațiile de pe site-ul vechi se pot refolosi sau rescrie, unde altă variantă e mai clară.

## Lăsat în seama constructorului
Laboratorul fiecărei lecții, textul și întrebările.
