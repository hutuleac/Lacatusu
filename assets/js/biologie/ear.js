// Schema urechii (secțiune), cu un id pe fiecare parte: p + nume. Desen simplificat, proporții aproximative.
export const EAR = [
  ['pav', 'Pavilionul', 'externă', 'Strânge undele sonore și le trimite în conduct.'],
  ['can', 'Conductul auditiv', 'externă', 'Duce sunetul la timpan. Glandele lui fac ceară, care oprește praful.'],
  ['tim', 'Timpanul', 'medie', 'Membrană subțire care vibrează când o lovesc undele sonore.'],
  ['cio', 'Ciocanul', 'medie', 'Primul oscior, lipit de timpan. Preia vibrația.'],
  ['nic', 'Nicovala', 'medie', 'Osciorul din mijloc.'],
  ['sca', 'Scărița', 'medie', 'Cel mai mic os din corp, de circa 3 mm. Împinge în fereastra ovală.'],
  ['fer', 'Fereastra ovală', 'internă', 'Membrana prin care vibrația intră în lichidul din urechea internă.'],
  ['mel', 'Melcul', 'internă', 'Tub răsucit, plin cu lichid. Organul lui Corti, din melc, are celulele care transformă vibrația în impuls nervos.'],
  ['ner', 'Nervul auditiv', 'cale', 'Duce impulsurile spre creier.'],
  ['tem', 'Lobul temporal', 'centru', 'Aici, în scoarța cerebrală, impulsurile devin sunete pe care le recunoști.'],
];
export const earSVG = (p = '') => `
  <path id="${p}pav" d="M48 50 C8 70 8 180 50 214 C66 204 58 160 74 140 C62 112 76 76 48 50z" fill="#a9b4c9" opacity=".35" stroke="#a9b4c9" stroke-width="2"/>
  <path id="${p}can" d="M72 118 H150 V146 H72z" fill="#a9b4c9" opacity=".2" stroke="#a9b4c9" stroke-width="2"/>
  <line id="${p}tim" x1="152" y1="106" x2="152" y2="158" stroke="#ff6b5e" stroke-width="5" stroke-linecap="round"/>
  <path id="${p}cio" d="M156 132 l12 -14 l7 5 l-12 15z" fill="#ffd23f"/>
  <circle id="${p}nic" cx="182" cy="118" r="7" fill="#ffd23f"/>
  <path id="${p}sca" d="M189 122 l15 8 l-3 7 l-15 -8z" fill="#ffd23f"/>
  <ellipse id="${p}fer" cx="208" cy="136" rx="3" ry="9" fill="#ff6b5e"/>
  <path id="${p}tro" d="M176 152 C172 190 168 214 160 236" fill="none" stroke="#a9b4c9" stroke-width="7" stroke-linecap="round" opacity=".4"/>
  <g id="${p}cs" fill="none" stroke="#3ddc84" stroke-width="5" opacity=".8"><ellipse cx="230" cy="88" rx="13" ry="22"/><ellipse cx="246" cy="98" rx="22" ry="11"/><ellipse cx="226" cy="104" rx="20" ry="10" transform="rotate(-35 226 104)"/></g>
  <path id="${p}mel" d="M252 162 m-5 0 a5 5 0 1 1 10 0 a11 11 0 1 1 -22 0 a17 17 0 1 1 34 0 a23 23 0 1 1 -46 0" fill="none" stroke="#5ad1ff" stroke-width="6" stroke-linecap="round"/>
  <path id="${p}ner" d="M276 150 C300 140 318 120 340 112" fill="none" stroke="#ffd23f" stroke-width="5" stroke-linecap="round"/>
  <g id="${p}tem"><path d="M332 70 c20 -30 64 -14 60 22 c-2 26 -34 30 -52 20 c-14 -8 -16 -26 -8 -42z" fill="#ff6b5e" opacity=".3" stroke="#ff6b5e" stroke-width="2"/><text x="362" y="96" text-anchor="middle" font-size="12" font-weight="700" fill="#eef1f8">lob</text><text x="362" y="110" text-anchor="middle" font-size="12" font-weight="700" fill="#eef1f8">temporal</text></g>`;
