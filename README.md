# Învață altfel · Chimie clasa a VII-a

Lecții interactive statice: HTML, vanilla JS și Three.js de pe CDN. Nu au pas de build.

- `content/<lecție>.html`: conținutul fiecărei lecții. Paginile din `chimie-7/` se generează cu `python3 tools/build.py` (nu le edita direct)
- `assets/js/<lecție>.js`: interacțiunile fiecărei lecții. Modulele comune sunt `common.js` (misiuni, pași, carduri), `ionlab.js`, `ptable.js`, `atom3d.js`, `crystal3d.js` și `molecule3d.js`
- `assets/data/`: banca de întrebări și testele recapitulative
- `assets/js/elements.js`: logica pentru atom, cu test în `tests/` (`node --test tests/`)
- Pagina salvată a site-ului vechi e păstrată doar ca referință.

Rulare locală: `python3 -m http.server`, apoi deschide `/chimie-7/`.
