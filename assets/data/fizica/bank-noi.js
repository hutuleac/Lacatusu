// Întrebări pentru unitățile 1–3 și 6, scrise după programa de clasa a VII-a.
export const MORE = {};
Object.assign(MORE, {
"marimi-vectoriale": [
 {"id":"mv1","t":"mcq","q":"Care mărime este vectorială?","o":["masa","temperatura","forța","timpul"],"a":2,"e":"Forța are direcție și sens, deci e vectorială. Celelalte sunt scalare."},
 {"id":"mv2","t":"mcq","q":"Un vector este caracterizat de:","o":["doar mărime","punct de aplicație, direcție, sens și modul","doar direcție","unitate de măsură și culoare"],"a":1,"e":"Punct de aplicație, direcție, sens și modul (mărime)."},
 {"id":"mv3","t":"tf","q":"Volumul este o mărime scalară.","a":true,"e":"Volumul se descrie complet printr-un număr și o unitate."},
 {"id":"mv4","t":"tf","q":"Două forțe cu același modul sunt întotdeauna egale.","a":false,"e":"Vectorii sunt egali doar dacă au și aceeași direcție și același sens."},
 {"id":"mv5","t":"num","q":"Mergi 300 m spre nord, apoi te întorci 100 m spre sud. Cât este deplasarea, în metri?","a":200,"u":"m","e":"Deplasarea e 300 − 100 = 200 m spre nord. Distanța parcursă e 400 m."},
 {"id":"mv6","t":"num","q":"Faci un tur complet al unui teren, de 400 m, și te oprești de unde ai plecat. Cât e deplasarea, în metri?","a":0,"u":"m","e":"Ai ajuns în punctul de plecare: deplasarea e 0, deși distanța e 400 m."},
 {"id":"mv7","t":"mcq","q":"Pe desen, o forță de 30 N e reprezentată de o săgeată de 3 cm. Ce scară s-a folosit?","o":["1 cm = 3 N","1 cm = 10 N","1 cm = 30 N","1 cm = 90 N"],"a":1,"e":"30 N / 3 cm = 10 N la fiecare centimetru."},
 {"id":"mv8","t":"mcq","q":"Ce mărime e scalară?","o":["viteza","deplasarea","greutatea","energia"],"a":3,"e":"Energia e un număr cu unitate (J), fără direcție."}
]});
Object.assign(MORE, {
"compunerea-vectorilor": [
 {"id":"cv1","t":"num","q":"Două forțe de 6 N și 8 N acționează pe aceeași direcție, în același sens. Cât e rezultanta, în N?","a":14,"u":"N","e":"Același sens: se adună, 6 + 8 = 14 N."},
 {"id":"cv2","t":"num","q":"Două forțe de 6 N și 8 N acționează pe aceeași direcție, în sensuri opuse. Cât e rezultanta, în N?","a":2,"u":"N","e":"Sensuri opuse: se scad, 8 − 6 = 2 N, în sensul forței mai mari."},
 {"id":"cv3","t":"num","q":"Două forțe perpendiculare au 6 N și 8 N. Cât e rezultanta, în N?","a":10,"u":"N","e":"Teorema lui Pitagora: √(36 + 64) = √100 = 10 N."},
 {"id":"cv4","t":"mcq","q":"Regula paralelogramului spune că rezultanta a doi vectori cu aceeași origine este:","o":["latura cea mai lungă","diagonala paralelogramului construit pe ei, din origine","suma modulelor","diferența modulelor"],"a":1,"e":"Diagonala care pornește din originea comună."},
 {"id":"cv5","t":"mcq","q":"Rezultanta a două forțe de 5 N și 3 N poate avea:","o":["orice valoare între 2 N și 8 N","doar 8 N","doar 2 N","peste 8 N"],"a":0,"e":"Minimul, 2 N, la sensuri opuse; maximul, 8 N, în același sens; între ele, după unghi."},
 {"id":"cv6","t":"tf","q":"La regula triunghiului, așezi al doilea vector cu originea în vârful primului.","a":true,"e":"Rezultanta unește originea primului cu vârful celui de-al doilea."},
 {"id":"cv7","t":"tf","q":"Dacă unghiul dintre două forțe egale crește, rezultanta lor crește.","a":false,"e":"Scade: la 0° e maximă, la 180° e zero."},
 {"id":"cv8","t":"num","q":"Două forțe de câte 10 N fac între ele un unghi de 120°. Cât e rezultanta, în N?","a":10,"u":"N","e":"Paralelogramul e un romb format din două triunghiuri echilaterale: diagonala are tot 10 N."}
]});
Object.assign(MORE, {
"descompunerea-vectorilor": [
 {"id":"dv1","t":"num","q":"O forță de 20 N face 60° cu orizontala. Cât e componenta ei orizontală, în N? (cos 60° = 0,5)","a":10,"u":"N","e":"Fx = F · cos 60° = 20 · 0,5 = 10 N."},
 {"id":"dv2","t":"num","q":"O forță de 10 N face 30° cu orizontala. Cât e componenta verticală, în N? (sin 30° = 0,5)","a":5,"u":"N","e":"Fy = F · sin 30° = 10 · 0,5 = 5 N."},
 {"id":"dv3","t":"mcq","q":"Componentele unei forțe orizontale, pe axele x (orizontal) și y (vertical), sunt:","o":["Fx = F, Fy = 0","Fx = 0, Fy = F","Fx = Fy = F / 2","Fx = Fy = F"],"a":0,"e":"Forța stă toată pe axa x."},
 {"id":"dv4","t":"tf","q":"Componentele unui vector pe două axe perpendiculare refac vectorul prin regula paralelogramului.","a":true,"e":"Descompunerea e operația inversă compunerii."},
 {"id":"dv5","t":"tf","q":"Componenta orizontală a unei forțe crește când forța devine mai înclinată față de orizontală.","a":false,"e":"Scade: cos α scade când α crește."},
 {"id":"dv6","t":"num","q":"Componentele unei forțe sunt 6 N și 8 N. Cât e forța, în N?","a":10,"u":"N","e":"F = √(36 + 64) = 10 N."},
 {"id":"dv7","t":"mcq","q":"Tragi o sanie cu sfoara la 45°. Ce componentă o mișcă înainte?","o":["cea verticală","cea orizontală","niciuna","amândouă la fel"],"a":1,"e":"Sania se mișcă pe orizontală; componenta verticală doar o ușurează."}
]});
Object.assign(MORE, {
"concepte-fizica": [
 {"id":"cf1","t":"match","q":"Potrivește operația cu regula.","pairs":[["două forțe în același sens","R = F₁ + F₂"],["două forțe în sens opus","R = F₁ − F₂"],["două forțe perpendiculare","R = √(F₁² + F₂²)"]],"e":"Pe aceeași direcție aduni sau scazi; perpendicular, Pitagora."},
 {"id":"cf2","t":"mcq","q":"Care pereche conține doar mărimi vectoriale?","o":["masă și forță","viteză și greutate","timp și deplasare","volum și densitate"],"a":1,"e":"Viteza și greutatea au direcție și sens."}
]});
Object.assign(MORE, {
"interactiunea": [
 {"id":"in1","t":"mcq","q":"Unitatea de măsură a forței în SI este:","o":["kilogramul","newtonul","joule-ul","pascalul"],"a":1,"e":"Newtonul (N), după Isaac Newton."},
 {"id":"in2","t":"mcq","q":"O minge lovită își schimbă viteza. Ce efect are interacțiunea?","o":["static","dinamic","termic","niciunul"],"a":1,"e":"Schimbarea vitezei e efectul dinamic; deformarea e efectul static."},
 {"id":"in3","t":"tf","q":"Forța de acțiune și forța de reacțiune acționează asupra aceluiași corp.","a":false,"e":"Acționează asupra unor corpuri diferite, de aceea nu se anulează."},
 {"id":"in4","t":"tf","q":"Magnetul atrage cuiul fără să-l atingă: e o interacțiune la distanță.","a":true,"e":"Interacțiunile magnetice, electrice și gravitaționale se fac și la distanță."},
 {"id":"in5","t":"mcq","q":"Pământul atrage un măr cu 2 N. Cu ce forță atrage mărul Pământul?","o":["0 N","mult mai puțin de 2 N","2 N","mult mai mult de 2 N"],"a":2,"e":"Principiul acțiunii și reacțiunii: forțe egale și opuse."},
 {"id":"in6","t":"mcq","q":"Forța se măsoară cu:","o":["cântarul","dinamometrul","barometrul","rigla"],"a":1,"e":"Dinamometrul: un resort a cărui alungire arată forța."},
 {"id":"in7","t":"tf","q":"Când apeși o minge de burete cu degetul, efectul interacțiunii este static.","a":true,"e":"Mingea se deformează."}
],
"greutatea": [
 {"id":"gr1","t":"num","q":"Ce greutate are un corp de 5 kg pe Pământ? (g = 10 N/kg)","a":50,"u":"N","e":"G = m · g = 5 · 10 = 50 N."},
 {"id":"gr2","t":"num","q":"Un corp are pe Pământ greutatea de 300 N (g = 10 N/kg). Ce masă are, în kg?","a":30,"u":"kg","e":"m = G / g = 300 / 10 = 30 kg."},
 {"id":"gr3","t":"mcq","q":"Duci un corp de pe Pământ pe Lună. Ce se schimbă?","o":["masa","greutatea","amândouă","niciuna"],"a":1,"e":"Masa e aceeași; greutatea e de aproximativ 6 ori mai mică."},
 {"id":"gr4","t":"tf","q":"Greutatea are direcția verticalei locului și sensul spre centrul Pământului.","a":true,"e":"De aceea firul cu plumb arată verticala."},
 {"id":"gr5","t":"num","q":"Pe Lună g ≈ 1,6 N/kg. Ce greutate are acolo un astronaut cu echipament, de 150 kg, în N?","a":240,"u":"N","e":"G = 150 · 1,6 = 240 N."},
 {"id":"gr6","t":"mcq","q":"Masa se măsoară în:","o":["N","kg","N/kg","m/s"],"a":1,"e":"Kilogram. Greutatea, fiind o forță, se măsoară în newtoni."},
 {"id":"gr7","t":"tf","q":"Cântarul de baie îți arată, de fapt, greutatea, transformată în kilograme.","a":true,"e":"El măsoară cât apeși și împarte la g."}
],
"forta-elastica": [
 {"id":"fe1","t":"num","q":"Un resort cu k = 200 N/m se alungește cu 0,05 m. Cât e forța elastică, în N?","a":10,"u":"N","e":"F = k · Δl = 200 · 0,05 = 10 N."},
 {"id":"fe2","t":"num","q":"Un corp de 2 kg atârnă de un resort cu k = 400 N/m. Cu câți cm se alungește? (g = 10 N/kg)","a":5,"u":"cm","e":"Δl = m g / k = 20 / 400 = 0,05 m = 5 cm."},
 {"id":"fe3","t":"mcq","q":"Constanta elastică k se măsoară în:","o":["N","N/m","N·m","m/N"],"a":1,"e":"k = F / Δl, deci N/m."},
 {"id":"fe4","t":"tf","q":"Forța elastică are sensul opus deformării.","a":true,"e":"Resortul întins trage înapoi; cel comprimat împinge înapoi."},
 {"id":"fe5","t":"tf","q":"Legea lui Hooke e valabilă oricât de tare întinzi resortul.","a":false,"e":"Doar până la limita de elasticitate; peste ea resortul rămâne deformat."},
 {"id":"fe6","t":"mcq","q":"Două resorturi primesc aceeași forță. Cel cu k mai mare:","o":["se alungește mai mult","se alungește mai puțin","se alungește la fel","nu se alungește"],"a":1,"e":"Δl = F / k: k mare, alungire mică. Resortul e mai „tare”."},
 {"id":"fe7","t":"num","q":"Un resort lung de 20 cm ajunge la 26 cm sub o forță de 3 N. Cât e k, în N/m?","a":50,"u":"N/m","e":"Δl = 6 cm = 0,06 m; k = 3 / 0,06 = 50 N/m."}
],
"frecarea": [
 {"id":"fr1","t":"num","q":"O ladă de 20 kg alunecă pe podea, μ = 0,3. Cât e forța de frecare, în N? (g = 10 N/kg)","a":60,"u":"N","e":"Ff = μ · m · g = 0,3 · 200 = 60 N."},
 {"id":"fr2","t":"mcq","q":"Forța de frecare la alunecare depinde de:","o":["aria suprafeței de contact","apăsarea normală și natura suprafețelor","culoarea corpului","doar de masă"],"a":1,"e":"Ff = μ · N. Aria, în modelul din manual, nu contează."},
 {"id":"fr3","t":"tf","q":"Frecarea are sensul opus mișcării (sau tendinței de mișcare).","a":true,"e":"Se opune alunecării."},
 {"id":"fr4","t":"tf","q":"Frecarea e mereu dăunătoare.","a":false,"e":"Fără ea n-ai putea merge, frâna sau ține un creion."},
 {"id":"fr5","t":"num","q":"Tragi uniform o sanie de 40 kg cu 20 N, pe orizontală. Cât e μ? (g = 10 N/kg)","a":0.05,"e":"Mișcare uniformă: F = Ff, deci μ = 20 / 400 = 0,05."},
 {"id":"fr6","t":"mcq","q":"Cum micșorezi frecarea?","o":["cu nisip pe gheață","prin lubrifiere sau rulmenți","cu crampoane","apăsând mai tare"],"a":1,"e":"Uleiul și rulmenții scad frecarea; nisipul și crampoanele o măresc."},
 {"id":"fr7","t":"mcq","q":"Împingi o ladă cu 30 N și nu se mișcă. Cât e frecarea?","o":["0 N","30 N","mai mult de 30 N","nu se poate ști"],"a":1,"e":"Lada e în repaus: frecarea echilibrează exact forța ta, 30 N."}
]});
Object.assign(MORE, {
"interactiuni": [
 {"id":"ir1","t":"match","q":"Potrivește forța cu formula ei.","pairs":[["greutatea","G = m · g"],["forța elastică","F = k · Δl"],["forța de frecare","F = μ · N"]],"e":"Cele trei formule ale unității."},
 {"id":"ir2","t":"mcq","q":"Un corp de 2 kg atârnă de un resort cu k = 100 N/m. Ce alungire are? (g = 10 N/kg)","o":["2 cm","20 cm","0,2 cm","200 cm"],"a":1,"e":"Δl = m g / k = 20 / 100 = 0,2 m = 20 cm."}
]});
