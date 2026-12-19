# Prompts și decizii: cum a evoluat Chimie 7

Drumul de la paginile vechi de pe lacatusu.com/invata-altfel/chimie-7 la lecțiile interactive de acum. Prompturile sunt cele scrise de autor (din claude-mem, 18–19 decembrie 2026), păstrate cum au fost scrise. Deciziile și bibliotecile vin din conversații și din istoricul git.

## Pe scurt

1. **Rescriere:** lecțiile statice devin pagini interactive pentru copii de 12–13 ani, cu un generator Python (`tools/build.py`) și fără framework.
2. **Mobil și accesibilitate:** fără zoom la dublu-tap, derulare liberă, text lizibil în desene, căsuțe care primesc cifre, contrast verificat automat.
3. **Animații în pași:** GSAP, pornit ca pilot și extins apoi la ioni, învelișul de electroni, valență și formule, prin modulul comun `mountSteps`.

## 1. Rescrierea (18 dec., 17:58–18:37)

> arunca un ochi peste fisierele din folderul de lucru. daca mai ai nevoie de alte detalii, te poti uita peste sursa direct: https://lacatusu.com/invata-altfel/chimie-7/index.html Poti sa le rescrii 10x better si mai potrivite pelntru clasa 7's, si pentru nivelul de intelegere a unui copil din clasa respectiva ? Focus maxim pe partea vizuala, interactivitate, explicatii, hover effects, si alte best practices pentru asa ceva. Foloseste librariile disponibile din python, sau abordeaza altele mai potrivite pentru partea grafica, dinamica, 3D. Daca ajuta in etapa asta, sau mai incolo foloseste skill-urile de la impecable. La final fa push: https://github.com/hutuleac/Lacatusu.git Intreaba daca e nevoie de clarificari

> fa o pagine pe github si da-mi un link direct

> continua cu restul lectiilor pana la final, si push.

> scrie un claude.md si readme

**Decizii:**
- Pagini statice pe GitHub Pages, servite direct din `main`. Conținutul stă în `content/*.html`, iar `tools/build.py` generează `chimie-7/*.html` (antet, navigare, cuprins, lecția următoare).
- Fără npm și fără framework. Three.js vine prin importmap, doar pe paginile care îl cer.
- O lecție-pilot (Atomul) a fixat șablonul. Apoi au urmat restul lecțiilor și testele.
- Tot textul e în română, cu diacritice. Masele atomice sunt rotunjite ca în manual, iar numerele se scriu cu virgulă zecimală.

## 2. Mișcare, mobil, explicații (18 dec., 20:15–21:07)

> arata rezonabil dar nu 100% functinal si responsive. adauga mai multe animatii, miscari, chiar sicproactive, care sa sugereze userului ca poate interactiona cu butoanele, animatiile, ca poate selecta anumite optiuni! go wile and even 10x more dynamic, animated, interactive and captivating. ise bold colors to point some things

> fixeaza si aceste semnalari

> si verifica partea de adaptivitate sicmobile friendly. sunt cateva butoane care nu le poti apasa prea repede, ca ia in considerare dubblu click si face zoom. mai sunt unele imagini, si cand dai scool pe pagina se blocheaza cumva sicramane la ele sa interactionezi cu ele, trebuie sa dai click pein alte pari sa poti derula din nou mai sus sau jos

> dupa ce finalizezi fixurile. sa faci conmit si push

> mareste textul mic din desene pe mobil si adauga mai multe interactiuni, hover, si explicatii pentru elementele prezentate, imagini, grafice, explicatii

> fa-le si mobile friendly

> Rândul tău: câți moli sunt în 4 g de sulf (S = 32)? verifica casuta de aici. pe mobil nu pot pune nici o valoare. verifica si altele similare

> verifica toate jocurile si laboratoarele pe mobil updateaza si documentatia!

> adauga explicatii si la grafice si desenele fara particule

**Decizii:**
- `fx.js` aduce indicii proactive (grupurile interactive „respiră” până le atingi), confetti și animații de intrare. Toate respectă `prefers-reduced-motion`.
- Culori tari, dar pline: fără text cu gradient și fără strălucire colorată (semnalate de verificarea de design Impeccable).
- Pe mobil: `touch-action: manipulation` (fără zoom la dublu-tap). Modelele 3D se rotesc doar cu swipe orizontal, ca pagina să se poată derula.
- `explain.js` pune explicații la atingere pe termeni, particule, desene și grafice (`data-tip`, `tips.js`, glosar). Textul din desene nu coboară sub 12 px.
- Bug corectat: handlerele de tastă de forma `onkeydown = e => cond && f()` blocau tastarea. Regula a intrat în CLAUDE.md.
- Verificarea de la fiecare push: teste, zero erori în consolă, fără depășire la 390 px, fiecare buton atins pe mobil emulat.

## 3. Unitățile 1–2 și prima pagină (18 dec., 21:10–22:01)

> fa si unitatile 1 si 2

> fix the finding also

> refa si prima pagina, si structureaza-o intr-un mod mai clar, usor de urmarit si navigat spre ce te intereseaza specific. Poti crea box-uri mari, cu pictograme/skeme/ iconuri, sau ce e potrivit pentru a fi extrem de usor de urmarit si cautat ce te intereseaza. Fa o structura logica si simpla

> verifica te rog la Citește volumul din cilindrul gradat PAre ca atunci cand adaugi valoare in casuta pentru test, nu este tocmai varianta corecta. Pare mai mare cu 2, dar verifica

**Decizii:**
- Zece lecții noi și teste pentru unitățile 1–2. Jocurile de sortare folosesc `mountSort`, iar întrebările stau în `bank-u12.js`.
- Prima pagină are unități ca plăci mari, căutare, carduri de lecții cu simbol și butonul „continuă” (progresul e în `localStorage`).
- Cilindrul gradat: baza meniscului cade acum exact pe volumul cerut (desenul era cu 2 mL mai sus).

## 4. Bibliotecile (18 dec., 22:12–22:30)

> care e stack-ul folosit aici in repo ? mai ales pentru animatii, transizii

> ce alte librarii sau stack-uri ar ajuta ? Pentru mai multe animatii, explicatii 3d, randari de obiecte si fenomene fizice/chimice (poate mai incolo si matematica sau biologie si isotrie

> da, fă pilotul GSAP pe compusii-ionici. Si noteaza aceste recomandari de librarii pentru folosirea lor viitoare.

> da. hai sa mergem l urmatorul candidat

**Decizii:**
- Stack-ul de atunci: CSS, Web Animations API și Three.js 0.170. Fără nicio bibliotecă de animație.
- **Adăugat:** GSAP 3.13, pentru cronologii pe pași. `LIBS` din `build.py` pune o bibliotecă în importmap doar pe paginile care o cer în meta (`"gsap": true`).
- **La nevoie:** KaTeX + mhchem (ecuații), Matter.js (fizică 2D, întâi un pilot), 3Dmol.js (molecule reale), JSXGraph (matematică), Leaflet + GeoJSON (istorie), modele `.glb` cu GLTFLoader (biologie).
- **Evităm:** React, Vue, Svelte (ar cere un pas de compilare), Babylon.js și A-Frame (dublează Three.js), D3 (prea greu), Lottie (ar cere After Effects).
- Pilotul a mers, așa că a devenit modul comun: `steps.js` / `mountSteps` (legendă, buton pe fiecare pas, glisor, mișcare redusă, stare de rezervă fără GSAP). L-au folosit apoi metalele și nemetalele.

## 5. Animații în pași pe alte lecții (19 dec.)

> continue with Următorii candidați buni ar fi învelișul de electroni (cum se umplu straturile K, L, M) și valența.

> fix tese also

> continue with formulele criss-cross animation

> fix the two siimplifications also

> update th documentation

**Decizii:**
- Învelișul: o secțiune nouă în care calciul își umple straturile K, L, M, N (2, 8, 8, 2), calculate cu `shells()`. Calciul arată și că M se oprește la 8.
- Valența: „mâinile” lui H, O, N, C, apoi H₂O legătură cu legătură. Apa e desenată îndoită (≈104,5°), nu în linie, ca să nu învețe copiii o formă greșită.
- Contrast: butoanele cu gradient au acum fundal plin dedesubt, iar albul pe roz (3,3:1) a devenit text închis. Verificarea de design a rămas fără semnalări.
- Formulele: regula în cruce în 5 pași, cu alegere între Al₂O₃, CO₂ (C₂O₄ → CO₂) și CaO (Ca₂O₂ → CaO). Indicii vin din `crossFormula` și `gcd`.

## Reguli care au rămas din toate acestea

- Afirmațiile științifice se pot verifica, iar ce se poate calcula se calculează în cod.
- Mai întâi pilot pe o lecție, apoi extindere.
- Orice schimbare se verifică pe mobil emulat înainte de push. După deploy, URL-urile live trebuie să răspundă cu 200.
- Detaliile curente stau în `CLAUDE.md` și `README.md`. Fișierul ăsta e istoria lor.
