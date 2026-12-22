# Engleză 7: design

Aprobat pe 23 decembrie 2026.

## De ce
A șasea materie, după Matematică. Site-ul vechi (lacatusu.com/invata-altfel/engleza-7/) are gata doar U4 și U5. Publicul: elevi de 12–13 ani, mai ales pe telefon. Urmează franceza.

## Abordări
- **A (aleasă): pilot pe U4, apoi U5, apoi U1–U3 și U6–U10, cu push după fiecare unitate.** Formatul de limbă se verifică pe o unitate întreagă înainte să fie copiat.
- B: toate cele 10 unități deodată. O problemă de format s-ar repeta în zeci de pagini. Respinsă.

## Ce construim
- Materia `engleza-7` în `SUBJECTS`: `content/engleza-7/`, `assets/js/engleza/`, `assets/data/engleza/`, progresul în `ia-engleza7`.
- 10 unități, în ordinea manualului Art Klett 2024 (Puchta, Stranks, Lewis-Jones ș.a.), confirmat de autor: The easy life; Sporting moments; Travellers' tales; The ways we learn; Social networking; My life in music; Future bodies; Making a difference; News from the future; Always look on the bright side.
- U4 și U5 păstrează slug-urile și întrebările de deschidere de pe site-ul vechi. Celelalte se scriu după planificarea manualului.
- Explicațiile sunt în română; exemplele, textele și exercițiile, în engleză.
- Lecția: animație în pași (`mountSteps`), laborator (construiești propoziția, sortezi, completezi dialogul), misiune și exerciții. Unitatea: recapitulare și 10 teste cu notă.
- Pronunția: atingi textul englezesc și îl auzi cu vocea dispozitivului (Web Speech API). Fără voce engleză, pagina merge la fel, doar fără sunet.

## Reguli
- Textele de citit sunt originale, pe aceleași teme. Nu copiem textele manualului.
- Răspunsurile scrise acceptă variantele corecte (*I've* / *I have*, apostrof drept sau curbat, majuscule, punct final). Comparația stă într-un singur loc, cu test.
- Textul englezesc are `lang="en"`.

## Non-scopuri
Fără înregistrarea vocii copilului, fără fișiere audio generate, fără cont, backend sau npm.

## Lăsat în seama constructorului
Laboratorul fiecărei lecții, textele și întrebările.
