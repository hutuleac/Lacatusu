// Animație în pași cu GSAP: legendă, câte un buton pe pas, glisor de derulare.
// build(tl, gsap) pune etichetele s0…sN pe cronologie (N = steps.length).
// final() desenează starea de la sfârșit dacă GSAP nu se încarcă.
export function mountSteps(panel, { steps, build, final, replay }) {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const cap = document.createElement('p'), seg = document.createElement('div'), scrub = document.createElement('input');
  cap.className = 'def'; cap.setAttribute('aria-live', 'polite'); cap.style.margin = '8px 0 12px';
  seg.className = 'seg'; seg.setAttribute('role', 'group'); seg.setAttribute('aria-label', 'Pașii animației');
  seg.innerHTML = steps.map(([t], i) => `<button data-s="${i}">${i + 1}. ${t}</button>`).join('');
  Object.assign(scrub, { type: 'range', min: 0, max: 1000, value: 0 });
  scrub.setAttribute('aria-label', 'Derulează animația pas cu pas'); scrub.style.cssText = 'width:100%;margin-top:12px';
  panel.append(cap, seg, scrub);
  const btns = [...seg.children];
  const show = i => {
    if (cap.dataset.s === String(i)) return;
    cap.dataset.s = i; cap.textContent = steps[i][1];
    btns.forEach((b, k) => b.setAttribute('aria-pressed', k === i));
  };
  show(0);
  return import('gsap').then(({ gsap }) => {
    const tl = gsap.timeline({ paused: true, defaults: { ease: 'power2.out', duration: .6 }, onUpdate() {
      scrub.value = Math.round(tl.progress() * 1000); scrub.style.setProperty('--p', tl.progress() * 100 + '%');
      let i = steps.length - 1; while (i > 0 && tl.time() < tl.labels['s' + i]) i--; show(i);
    } });
    build(tl, gsap);
    const end = i => tl.labels['s' + (i + 1)] - .001;
    // fără mișcare: fiecare pas sare direct la starea lui finală (false = rulează onUpdate)
    btns.forEach((b, i) => b.onclick = () => reduce ? tl.seek(end(i), false) : tl.tweenFromTo(tl.labels['s' + i], end(i)));
    scrub.oninput = () => { tl.pause(); tl.progress(scrub.value / 1000); };
    if (replay) replay.onclick = () => reduce ? tl.seek(tl.duration(), false) : tl.restart();
    if (reduce) tl.progress(1); else tl.play();
    return tl;
  }).catch(err => {
    console.warn('Animația în pași rulează fără GSAP:', err);
    seg.hidden = scrub.hidden = true; if (replay) replay.hidden = true;
    final(); show(steps.length - 1);
  });
}
