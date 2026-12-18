// Explicații pentru desene și grafice, pe lecții: selector CSS → text.
// Se aplică și după ce un desen se redesenează. Selectorul cel mai apropiat de punctul atins câștigă.
export const TIPS = {
  atomul: {
    '#zsvg': 'Mărim vârful creionului de tot mai multe ori. Trage cursorul de dedesubt ca să intri mai adânc, până la atom.',
    '.stadium svg': 'Atomul mărit cât un stadion. Electronii s-ar mișca pe la tribune (cercul punctat), departe de nucleu, iar între ei e aproape gol.',
    '.stadium rect': 'Terenul de fotbal, pentru comparație. Nucleul e mult mai mic decât terenul.',
    '.stadium circle[r="2.5"]': 'Nucleul: o gămălie de ac în mijlocul stadionului. Între el și electroni e aproape gol.',
    '.beam': 'Comparația maselor: protonul și neutronul cântăresc cam la fel, electronul de circa 1840 de ori mai puțin.',
  },
  izotopi: {
    '#hTrio .iso': 'Izotopii hidrogenului: toți au un proton, dar 0, 1 sau 2 neutroni. Apasă pe unul ca să afli mai mult.',
    '#neon': 'Doi izotopi ai neonului: amândoi au 10 protoni. Diferă doar neutronii, 10 sau 12.',
    '#bal': 'Balanța clorului: arată masa medie a amestecului de izotopi ³⁵Cl și ³⁷Cl. Linia verde punctată e 35,45, masa din tabel: clorul din natură are cam trei sferturi ³⁵Cl.',
    '#bal polygon': 'Masa medie a clorului din amestecul tău. Se mută spre izotopul care e mai mult.',
  },
  invelisul: {
    '#nSvg': 'Câți electroni încap pe un strat: 2n². Stratul K (n = 1) ia 2, L ia 8, M ia 18.',
    '#cfgSvg': 'Configurația atomului ales. Stratul evidențiat e ultimul, cel cu electronii de valență.',
  },
  tabelul: {
    '#saw': 'Câți electroni are fiecare element pe ultimul strat. Urcă de la 1 la 8, apoi o ia de la capăt. De aici vine numele de „periodic”.',
  },
  metalele: {
    '#heroIon': 'Sodiul cedează electronul de pe ultimul strat. Rămâne cu 10 electroni și 11 protoni, deci devine ionul Na⁺.',
    '#lewisEq': 'Formula Lewis: punctele sunt electronii de valență. Metalul îi cedează și rămâne ion pozitiv.',
  },
  nemetalele: {
    '#heroIon': 'Clorul primește un electron pe ultimul strat și ajunge la 8. Are 18 electroni și 17 protoni, deci devine ionul Cl⁻.',
    '#lewisEq': 'Formula Lewis: punctele sunt electronii de valență. Nemetalul primește electroni până la 8.',
  },
  'compusii-ionici': {
    '#xfer': 'Sodiul dă un electron clorului. Na devine Na⁺, Cl devine Cl⁻, iar sarcinile opuse se atrag.',
    '#cell': 'Testul de conductivitate: dacă prin lichid se mișcă ioni, circuitul se închide și becul se aprinde.',
    '#cell rect': 'Electrozii: plăcuțe de metal legate la baterie. Ionii pozitivi merg spre catod (−), cei negativi spre anod (+).',
    '#cell circle[r="26"]': 'Becul. Se aprinde doar dacă ionii se pot mișca, adică în soluție sau topitură.',
    '#cell .ion': 'Un ion care se mișcă spre electrodul cu sarcină opusă. Așa trece curentul.',
    '#ionBox': 'Ionii pe care i-ai pus. Formula e corectă când sarcinile plus și minus se anulează.',
  },
  valenta: {
    '#hands': 'Valența ca „mâini”: fiecare mână e o legătură pe care atomul o poate face.',
    '#hands line': 'O „mână” = o legătură. Numărul de mâini e valența atomului.',
  },
  formulele: {
    '#crossHero': 'Regula în cruce: valența unui element devine indicele celuilalt. Apoi simplifici, dacă se poate.',
    '#fSvg': 'Formula ta. Cifrele mici de jos, indicii, spun câți atomi de fiecare fel sunt.',
  },
  'masa-molara': {
    '#scaleSvg': 'Pe fiecare taler e câte 1 mol: 6,022 · 10²³ particule. Particulele mai grele fac talerul mai greu.',
    '#scaleSvg polygon': 'Suportul cântarului. Brațul se înclină spre talerul mai greu.',
    '#scaleSvg g': 'Un taler cu 1 mol de substanță. Masa lui în grame = masa molară.',
  },
  calcule: {
    '#heroBar': 'Sus: câți atomi sunt în apă (H 2, O 1). Jos: cât cântăresc. Oxigenul e greu, așa că ia aproape toată masa.',
  },
};
