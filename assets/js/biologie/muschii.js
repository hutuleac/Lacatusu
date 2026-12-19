import { $, fmt, cap, swap, setAttrs, mountSteps, lesson, seg } from './kit.js';
import { ARM, bicepsForce } from './lever.js';
const quest = lesson('muschii');

/* ---------- Antet: din ce e făcut un mușchi ---------- */
{
  const fib = (y, cls) => `<rect class="${cls}" x="120" y="${y}" width="200" height="12" rx="6" fill="#ff6b5e"/>`;
  $('#heroMu').innerHTML = `
    <g id="mA"><path d="M40 150 L80 150 C110 100 290 100 320 150 C290 200 110 200 80 150z M320 150 L360 150" fill="#ff8f84" stroke="#eef1f8" stroke-width="2"/>
      <path d="M20 150 H80 M320 150 H380" stroke="#eef1f8" stroke-width="8" stroke-linecap="round"/><text x="34" y="176" font-size="12" fill="#eef1f8">tendon</text><text x="200" y="154" text-anchor="middle" font-size="13" font-weight="700" fill="#1b2747">corpul mușchiului</text></g>
    <g id="mB" opacity="0">${[0, 1, 2, 3].map(i => `<ellipse cx="200" cy="${100 + i * 34}" rx="120" ry="15" fill="#ff8f84" stroke="#ff6b5e" stroke-width="2"/>`).join('')}<text x="200" y="250" text-anchor="middle" font-size="13" fill="#eef1f8">fascicule</text></g>
    <g id="mC" opacity="0">${[90, 110, 130, 150, 170, 190].map(y => fib(y, 'fb')).join('')}<path d="M60 70 C90 70 100 120 120 120" stroke="#ffd23f" stroke-width="4" fill="none"/><text x="56" y="62" font-size="12" fill="#ffd23f">nerv</text><text x="220" y="236" text-anchor="middle" font-size="13" fill="#eef1f8">fibre musculare</text></g>` +
    cap('o0', 'mușchiul și tendoanele', '#eef1f8', 1, 200, 36) + cap('o1', 'în interior: fascicule', '#ff8f84', 0, 200, 36) +
    cap('o2', 'fiecare fascicul: multe fibre', '#ff6b5e', 0, 200, 36) + cap('o3', 'impulsul vine: fibrele se scurtează', '#ffd23f', 0, 200, 36);
  mountSteps($('#heroMu').parentElement, {
    steps: [
      ['Mușchiul', 'Un mușchi scheletic: corpul la mijloc, tendoanele la capete, prinse de oase.'],
      ['Fasciculele', 'Dacă îl tai, vezi că e făcut din mănunchiuri: fasciculele.'],
      ['Fibrele', 'Fiecare fascicul are multe fibre musculare, celule lungi. Un nerv le aduce comanda.'],
      ['Contracția', 'Când vine impulsul nervos, fibrele se scurtează toate odată. Mușchiul trage de tendoane și mișcă osul.'],
    ],
    build(tl) {
      tl.addLabel('s0');
      tl.addLabel('s1').to('#mA', { opacity: 0, duration: .4 }, 's1').to('#mB', { opacity: 1, duration: .4 }, 's1+=.3'); swap(tl, '#o0', '#o1', 's1');
      tl.addLabel('s2').to('#mB', { opacity: 0, duration: .4 }, 's2').to('#mC', { opacity: 1, duration: .4 }, 's2+=.3'); swap(tl, '#o1', '#o2', 's2');
      tl.addLabel('s3').to('.fb', { attr: { width: 150, x: 145, height: 16 }, duration: .6 }, 's3'); swap(tl, '#o2', '#o3', 's3');
      tl.addLabel('s4', '+=.2');
    },
    final() { setAttrs('#mA,#mB', { opacity: 0 }); setAttrs('#mC', { opacity: 1 }); setAttrs('.fb', { width: 150, x: 145, height: 16 }); setAttrs('#o0', { opacity: 0 }); setAttrs('#o3', { opacity: 1 }); },
  });
}

/* ---------- Laborator: antagoniștii și pârghia ---------- */
{
  const S = { x: 110, y: 60 }, E = { x: 110, y: 160 }; // umăr, cot
  function draw() {
    const flex = $('#muPos [aria-pressed=true]').dataset.v === '1', m = +$('#muMass [aria-pressed=true]').dataset.v;
    const a = flex ? -60 : 30, r = a * Math.PI / 180, L = 150;    // unghiul antebrațului față de orizontală
    const H = { x: E.x + L * Math.cos(r), y: E.y + L * Math.sin(r) };
    const ins = { x: E.x + 28 * Math.cos(r), y: E.y + 28 * Math.sin(r) };
    const bic = flex ? 26 : 12, tri = flex ? 10 : 20;               // grosimea arată cine e contractat
    $('#muLab').innerHTML = `
      <line x1="${S.x}" y1="${S.y}" x2="${E.x}" y2="${E.y}" stroke="#e9e4da" stroke-width="14" stroke-linecap="round"/>
      <line x1="${E.x}" y1="${E.y}" x2="${H.x}" y2="${H.y}" stroke="#e9e4da" stroke-width="12" stroke-linecap="round"/>
      <path d="M${S.x + 8} ${S.y + 6} Q${S.x + 8 + bic} ${(S.y + E.y) / 2} ${ins.x} ${ins.y}" stroke="#ff6b5e" stroke-width="${bic / 2 + 6}" fill="none" stroke-linecap="round"/>
      <path d="M${S.x - 8} ${S.y + 6} Q${S.x - 8 - tri} ${(S.y + E.y) / 2} ${E.x - 10} ${E.y + 12}" stroke="#5ad1ff" stroke-width="${tri / 2 + 6}" fill="none" stroke-linecap="round"/>
      <circle cx="${E.x}" cy="${E.y}" r="7" fill="#ffd23f"/>
      ${m ? `<rect x="${H.x - 12}" y="${H.y - 8}" width="24" height="30" rx="5" fill="#a9b4c9"/><text x="${H.x}" y="${H.y + 12}" text-anchor="middle" font-size="11" font-weight="700" fill="#1b2747">${m} kg</text>` : ''}
      <text x="${S.x + 30}" y="${S.y + 30}" font-size="12" font-weight="700" fill="#ff6b5e">biceps</text>
      <text x="${S.x - 80}" y="${S.y + 60}" font-size="12" font-weight="700" fill="#5ad1ff">triceps</text>
      <text x="${E.x + 10}" y="${E.y + 24}" font-size="11" fill="#ffd23f">cot</text>`;
    const F = bicepsForce(m);
    $('#muRead').textContent = !flex ? '' : m ? `F = ${m * ARM.g} N · ${fmt(ARM.hand * 100, 0)} cm / ${fmt(ARM.insert * 100, 0)} cm = ${fmt(F, 0)} N` : 'Palma e goală.';
    $('#muTxt').innerHTML = flex
      ? `<b style="color:var(--p)">Bicepsul se contractă</b> (se scurtează și se îngroașă), <b style="color:var(--acc)">tricepsul se relaxează</b>. ${m ? `Bicepsul trage de ${fmt(ARM.hand / ARM.insert, 2)} ori mai tare decât greutatea din palmă.` : ''}`
      : '<b style="color:var(--acc)">Tricepsul se contractă</b> și întinde cotul; <b style="color:var(--p)">bicepsul se relaxează</b>. Niciunul nu împinge: fiecare doar trage.';
  }
  seg('muPos', draw); seg('muMass', draw); draw();
}

quest();
