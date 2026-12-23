# Franceză 7: design

23 decembrie 2026. Urmează formatul aprobat la engleză (`2026-12-23-engleza-7-design.md`); aici sunt doar diferențele.

## Ce construim
- Materia `franceza-7`: 8 unități, în ordinea manualului Booklet 2024 (limba modernă 2; Belabed, Dobre, Ionescu). Ordinea a fost confirmată din cuprinsul manualului digital; titlurile U4 și U5 de pe site-ul vechi coincid.
- U4 (pilot) și U5 păstrează slug-urile și întrebările de deschidere de pe site-ul vechi. Celelalte sunt scrise de noi.
- „Mise en route” (recapitularea de la începutul manualului) nu are unitate proprie.

## Decizii
- **Cod comun.** Uneltele de limbă stau în `assets/js/limba.js`; `engleza/kit.js` și `franceza/kit.js` aleg doar limba și banca. Pagina de teste alege limba din `data-say`.
- **Accentele contează**, dar au tratament separat: taste é è ê à… sub fiecare căsuță, mesajul „Aproape! … verifică accentele”, o a doua încercare la misiune și jumătate de punct la teste.
- **Gramatica se calculează** (`franceza/gram.js`): partitiv, contractat, prezent, viitor, passé composé, numere, feminin, plural, cu teste scrise după reguli, nu după cod.
- Textele de citit sunt originale. Nu copiem textele manualului.

## Non-scopuri
Ca la engleză: fără înregistrarea vocii, fișiere audio, cont, backend sau npm.
