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
Object.assign(MORE, {
"lucrul-mecanic": [
 {"id":"lm1","t":"num","q":"Împingi o ladă cu 50 N pe 4 m, în sensul mișcării. Cât lucru mecanic efectuezi, în J?","a":200,"u":"J","e":"L = F · d = 50 · 4 = 200 J."},
 {"id":"lm2","t":"mcq","q":"1 J este lucrul mecanic al unei forțe de:","o":["1 N pe 1 m","1 kg pe 1 m","1 N în 1 s","1 W pe 1 m"],"a":0,"e":"1 J = 1 N · 1 m."},
 {"id":"lm3","t":"tf","q":"Ții un ghiozdan nemișcat în mână: forța ta nu efectuează lucru mecanic.","a":true,"e":"Fără deplasare, L = 0, oricât de obosit ai fi."},
 {"id":"lm4","t":"tf","q":"Forța de frecare efectuează un lucru mecanic rezistent (negativ).","a":true,"e":"Are sens opus deplasării."},
 {"id":"lm5","t":"num","q":"Ridici uniform un corp de 3 kg la 2 m. Cât lucru mecanic efectuezi tu, în J? (g = 10 N/kg)","a":60,"u":"J","e":"Tragi cu F = G = 30 N pe 2 m: L = 60 J. Greutatea face în același timp −60 J."},
 {"id":"lm6","t":"mcq","q":"Cărați un geamantan pe orizontală, ținându-l de mâner. Ce lucru face forța care îl ține?","o":["pozitiv","negativ","zero","depinde de viteză"],"a":2,"e":"Forța e verticală, deplasarea orizontală: unghi de 90°, L = 0."},
 {"id":"lm7","t":"num","q":"Tragi o sanie cu 100 N la 60° față de orizontală, pe 10 m. Cât e lucrul mecanic, în J? (cos 60° = 0,5)","a":500,"u":"J","e":"L = F · d · cos 60° = 100 · 10 · 0,5 = 500 J."}
],
"puterea": [
 {"id":"pu1","t":"num","q":"Un motor efectuează 6 000 J în 30 s. Ce putere are, în W?","a":200,"u":"W","e":"P = L / t = 6 000 / 30 = 200 W."},
 {"id":"pu2","t":"mcq","q":"1 W înseamnă:","o":["1 J în fiecare secundă","1 N pe 1 m","1 J în fiecare oră","1 N în 1 s"],"a":0,"e":"1 W = 1 J/s."},
 {"id":"pu3","t":"num","q":"Un elev de 50 kg urcă 3 m de scări în 5 s. Ce putere dezvoltă, în W? (g = 10 N/kg)","a":300,"u":"W","e":"L = 500 · 3 = 1 500 J; P = 1 500 / 5 = 300 W."},
 {"id":"pu4","t":"tf","q":"Două macarale ridică aceeași greutate la aceeași înălțime. Cea mai rapidă are puterea mai mare.","a":true,"e":"Același lucru mecanic, în timp mai scurt."},
 {"id":"pu5","t":"num","q":"Un bec de 60 W funcționează 10 s. Câtă energie folosește, în J?","a":600,"u":"J","e":"E = P · t = 60 · 10 = 600 J."},
 {"id":"pu6","t":"mcq","q":"Un cal-putere (CP) este aproximativ:","o":["1 W","100 W","736 W","10 000 W"],"a":2,"e":"Calul-putere metric are circa 735,5 W."},
 {"id":"pu7","t":"num","q":"O mașină trage cu 2 000 N la viteza de 20 m/s. Ce putere are, în kW?","a":40,"u":"kW","e":"P = F · v = 2 000 · 20 = 40 000 W = 40 kW."}
],
"randamentul": [
 {"id":"ra1","t":"num","q":"Lucrul util e 300 J, lucrul consumat 400 J. Cât e randamentul, în %?","a":75,"u":"%","e":"η = 300 / 400 = 0,75 = 75%."},
 {"id":"ra2","t":"tf","q":"Randamentul unei mașini reale este mai mic de 100%.","a":true,"e":"O parte din lucru se pierde prin frecare, sub formă de căldură."},
 {"id":"ra3","t":"num","q":"Pe un plan înclinat fără frecare, lung de 5 m și înalt de 1 m, urci uniform un corp de 50 kg. Cu ce forță tragi, în N? (g = 10 N/kg)","a":100,"u":"N","e":"F · l = G · h, deci F = 500 · 1 / 5 = 100 N."},
 {"id":"ra4","t":"mcq","q":"Planul înclinat fără frecare:","o":["îți micșorează lucrul mecanic","îți micșorează forța, dar crește drumul","îți micșorează și forța, și drumul","nu ajută deloc"],"a":1,"e":"Lucrul mecanic e același; câștigi la forță, pierzi la drum."},
 {"id":"ra5","t":"num","q":"Urci un corp de 200 N la 2 m, pe un plan lung de 5 m, trăgând cu 100 N. Cât e randamentul, în %?","a":80,"u":"%","e":"Lu = 200 · 2 = 400 J; Lc = 100 · 5 = 500 J; η = 80%."},
 {"id":"ra6","t":"mcq","q":"Lucrul mecanic util la ridicarea unui corp pe planul înclinat este:","o":["F · l","G · h","G · l","F · h"],"a":1,"e":"Util e să ridici corpul la înălțimea h: G · h."}
],
"energia-mecanica": [
 {"id":"em1","t":"num","q":"Ce energie cinetică are un corp de 4 kg care se mișcă cu 5 m/s, în J?","a":50,"u":"J","e":"Ec = m v² / 2 = 4 · 25 / 2 = 50 J."},
 {"id":"em2","t":"num","q":"Ce energie potențială are un corp de 2 kg la 10 m înălțime, în J? (g = 10 N/kg)","a":200,"u":"J","e":"Ep = m g h = 2 · 10 · 10 = 200 J."},
 {"id":"em3","t":"mcq","q":"Dacă viteza unui corp se dublează, energia lui cinetică:","o":["se dublează","crește de 4 ori","rămâne la fel","scade la jumătate"],"a":1,"e":"Ec depinde de pătratul vitezei: 2² = 4."},
 {"id":"em4","t":"tf","q":"Fără frecări, energia mecanică totală a unui corp care cade rămâne constantă.","a":true,"e":"Ep se transformă în Ec, dar suma e aceeași."},
 {"id":"em5","t":"num","q":"O bilă de 1 kg cade liber de la 5 m. Ce energie cinetică are jos, în J? (g = 10 N/kg, fără frecări)","a":50,"u":"J","e":"Toată Ep = 1 · 10 · 5 = 50 J devine Ec."},
 {"id":"em6","t":"num","q":"Un resort cu k = 200 N/m e comprimat cu 0,1 m. Ce energie elastică are, în J?","a":1,"u":"J","e":"Ee = k x² / 2 = 200 · 0,01 / 2 = 1 J."},
 {"id":"em7","t":"mcq","q":"La punctul cel mai de sus al traiectoriei, o minge aruncată vertical are:","o":["Ec maximă","Ep maximă","Ep zero","ambele zero"],"a":1,"e":"Acolo se oprește o clipă: Ec = 0, Ep maximă."}
],
"lucrul-energie": [
 {"id":"le1","t":"match","q":"Potrivește mărimea cu formula.","pairs":[["lucrul mecanic","L = F · d"],["puterea","P = L / t"],["randamentul","η = Lu / Lc"],["energia cinetică","Ec = m v² / 2"]],"e":"Formulele unității 3."},
 {"id":"le2","t":"mcq","q":"Care unitate NU e a energiei sau a lucrului mecanic?","o":["J","kJ","W","N · m"],"a":2,"e":"Wattul e unitatea puterii."}
]});
Object.assign(MORE, {
"oscilatii": [
 {"id":"os1","t":"num","q":"Un pendul face 20 de oscilații complete în 40 s. Cât e perioada, în s?","a":2,"u":"s","e":"T = t / n = 40 / 20 = 2 s."},
 {"id":"os2","t":"num","q":"Perioada unei oscilații e 0,25 s. Cât e frecvența, în Hz?","a":4,"u":"Hz","e":"ν = 1 / T = 1 / 0,25 = 4 Hz."},
 {"id":"os3","t":"mcq","q":"Amplitudinea este:","o":["timpul unei oscilații","numărul de oscilații pe secundă","depărtarea maximă față de poziția de echilibru","lungimea firului"],"a":2,"e":"Elongația maximă."},
 {"id":"os4","t":"tf","q":"Perioada unui pendul (la unghiuri mici) nu depinde de masa corpului atârnat.","a":true,"e":"Depinde de lungimea firului și de g."},
 {"id":"os5","t":"mcq","q":"Ca un pendul să oscileze mai încet (perioadă mai mare):","o":["scurtezi firul","lungești firul","pui un corp mai greu","îl împingi mai tare"],"a":1,"e":"Pendulul lung are perioada mai mare."},
 {"id":"os6","t":"mcq","q":"Hertzul (Hz) înseamnă:","o":["o oscilație pe minut","o oscilație pe secundă","o secundă pe oscilație","un metru pe secundă"],"a":1,"e":"1 Hz = 1 oscilație/s."},
 {"id":"os7","t":"tf","q":"Oscilațiile unui leagăn lăsat liber se sting din cauza frecărilor.","a":true,"e":"Energia se pierde treptat; sunt oscilații amortizate."}
],
"undele": [
 {"id":"un1","t":"num","q":"O undă are viteza 340 m/s și frecvența 170 Hz. Cât e lungimea de undă, în m?","a":2,"u":"m","e":"λ = v / ν = 340 / 170 = 2 m."},
 {"id":"un2","t":"mcq","q":"Unda transportă:","o":["materie","energie, fără să transporte materie","doar aer","doar apă"],"a":1,"e":"Particulele oscilează pe loc; energia pleacă mai departe."},
 {"id":"un3","t":"mcq","q":"În unda longitudinală, particulele oscilează:","o":["perpendicular pe direcția de propagare","pe direcția de propagare","în cerc","deloc"],"a":1,"e":"Ca la un resort lung împins de la un capăt: comprimări și rarefieri."},
 {"id":"un4","t":"tf","q":"Unda de pe o coardă scuturată în sus și în jos este transversală.","a":true,"e":"Coarda oscilează perpendicular pe direcția în care fuge unda."},
 {"id":"un5","t":"num","q":"Pe un lac, crestele valurilor sunt la 0,5 m una de alta și trec 4 pe secundă. Ce viteză au valurile, în m/s?","a":2,"u":"m/s","e":"v = λ · ν = 0,5 · 4 = 2 m/s."},
 {"id":"un6","t":"mcq","q":"Lungimea de undă este distanța:","o":["parcursă de undă într-o perioadă","dintre sursă și ureche","parcursă într-o secundă","dintre două valuri oarecare"],"a":0,"e":"λ = v · T: drumul undei într-o perioadă, de exemplu între două creste vecine."},
 {"id":"un7","t":"tf","q":"Undele mecanice se pot propaga și în vid.","a":false,"e":"Au nevoie de un mediu: aer, apă, solid."}
],
"sunetul": [
 {"id":"su1","t":"num","q":"Vezi fulgerul și auzi tunetul după 3 s. La ce distanță e, în m? (v = 340 m/s)","a":1020,"u":"m","e":"d = v · t = 340 · 3 = 1 020 m."},
 {"id":"su2","t":"num","q":"Strigi spre un perete de stâncă și auzi ecoul după 2 s. La ce distanță e peretele, în m? (v = 340 m/s)","a":340,"u":"m","e":"Sunetul merge dus-întors: d = 340 · 2 / 2 = 340 m."},
 {"id":"su3","t":"mcq","q":"În ce mediu sunetul e cel mai rapid?","o":["aer","apă","oțel","vid"],"a":2,"e":"În solide e cel mai rapid; în vid nu se propagă."},
 {"id":"su4","t":"tf","q":"Sunetul se propagă prin vid.","a":false,"e":"E o undă mecanică: are nevoie de mediu."},
 {"id":"su5","t":"mcq","q":"Sunetul în aer este o undă:","o":["transversală","longitudinală","electromagnetică","staționară"],"a":1,"e":"Aerul e comprimat și rarefiat pe direcția de propagare."},
 {"id":"su6","t":"num","q":"Un sonar trimite un semnal în mare și primește ecoul după 4 s. Ce adâncime are marea, în m? (v în apă = 1 500 m/s)","a":3000,"u":"m","e":"d = 1 500 · 4 / 2 = 3 000 m."},
 {"id":"su7","t":"tf","q":"Vezi fulgerul înaintea tunetului pentru că lumina e mult mai rapidă decât sunetul.","a":true,"e":"Lumina ajunge practic instantaneu; sunetul face circa 3 s pe kilometru."}
],
"caracteristicile-sunetului": [
 {"id":"cs1","t":"mcq","q":"Înălțimea sunetului depinde de:","o":["amplitudine","frecvență","timbru","viteză"],"a":1,"e":"Frecvență mare: sunet înalt (subțire)."},
 {"id":"cs2","t":"mcq","q":"Omul aude sunete cu frecvența între aproximativ:","o":["2 Hz și 2 000 Hz","20 Hz și 20 000 Hz","200 Hz și 200 000 Hz","0 și 100 Hz"],"a":1,"e":"Sub 20 Hz: infrasunete; peste 20 000 Hz: ultrasunete."},
 {"id":"cs3","t":"tf","q":"Liliecii folosesc ultrasunete ca să se orienteze.","a":true,"e":"Ecolocația: ascultă ecoul propriilor strigăte."},
 {"id":"cs4","t":"mcq","q":"Aceeași notă cântată la pian și la vioară diferă prin:","o":["înălțime","timbru","frecvența principală","viteza sunetului"],"a":1,"e":"Timbrul vine din armonicele care se adaugă notei de bază."},
 {"id":"cs5","t":"mcq","q":"Intensitatea (tăria) sunetului depinde mai ales de:","o":["amplitudine","frecvență","culoare","perioadă"],"a":0,"e":"Amplitudine mare: sunet tare."},
 {"id":"cs6","t":"tf","q":"Un sunet de 30 000 Hz este un infrasunet.","a":false,"e":"E un ultrasunet: peste 20 000 Hz."},
 {"id":"cs7","t":"num","q":"Nota La are 440 Hz. Câte oscilații face membrana difuzorului în 5 s?","a":2200,"e":"440 · 5 = 2 200 oscilații."}
],
"sunetul-recap": [
 {"id":"sr1","t":"match","q":"Potrivește mărimea cu formula.","pairs":[["frecvența","ν = 1 / T"],["lungimea de undă","λ = v / ν"],["distanța ecoului","d = v · t / 2"]],"e":"Formulele unității 6."},
 {"id":"sr2","t":"mcq","q":"Care sunet NU îl auzi?","o":["440 Hz","5 000 Hz","15 Hz","15 000 Hz"],"a":2,"e":"15 Hz e infrasunet."}
]});
