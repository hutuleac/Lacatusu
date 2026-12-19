// lume: true → contururile întregii lumi (lume.json, Natural Earth 1:110m), pentru Pacific și Asia.
// Hartă Leaflet cu puncte colorate, pe contururile țărilor de azi (Natural Earth, domeniu public, în assets/data/istorie/europa.json); fără Leaflet sau fără internet, o listă de butoane.
// puncte: [lat, lng, nume, text, culoare, eticheta: 'top' (implicit) sau 'bottom']
const CSS = 'https://cdn.jsdelivr.net/npm/leaflet@1.9.4/dist/leaflet.css';
export async function mountHarta(host, { center = [48, 15], zoom = 4, onPick, lume = false }) {
  const pick = (n, t) => onPick?.(n, t);
  try {
    const L = await import('leaflet');
    if (!document.querySelector(`link[href="${CSS}"]`)) await new Promise(ok => { // pozițiile etichetelor cer CSS-ul încărcat
      const l = Object.assign(document.createElement('link'), { rel: 'stylesheet', href: CSS, onload: ok, onerror: ok });
      document.head.append(l);
    });
    const map = L.map(host, { scrollWheelZoom: false, dragging: !L.Browser.mobile, minZoom: lume ? 1 : 3, maxZoom: 7 }).setView(center, zoom);
    const geo = await fetch(new URL(`../../data/istorie/${lume ? 'lume' : 'europa'}.json`, import.meta.url)).then(r => r.json());
    L.geoJSON(geo, { interactive: false, style: { color: '#2a3658', weight: 1, fillColor: '#1a2440', fillOpacity: 1 } }).addTo(map);
    map.attributionControl.addAttribution('<a href="https://www.naturalearthdata.com/">Natural Earth</a>');
    const g = L.layerGroup().addTo(map);
    return {
      // fit: încadrează punctele; etichetele stau permanent doar când sunt puține
      show(P, fit = true) {
        g.clearLayers();
        P.forEach(([la, lo, n, t, c, d]) => L.circleMarker([la, lo], { radius: 9, color: '#0b1020', weight: 2, fillColor: c, fillOpacity: 1 })
          .bindTooltip(n, { permanent: P.length <= 12, direction: typeof d === 'string' ? d : 'top', offset: d === 'bottom' ? [0, 8] : [0, -8], className: 'mtip' }).on('click', () => pick(n, t)).addTo(g));
        if (fit && P.length > 1) map.fitBounds(P.map(p => [p[0], p[1]]), { padding: [30, 30], maxZoom: 6 });
      },
    };
  } catch {
    host.classList.add('map-off');
    return {
      show(P) {
        host.innerHTML = '<p class="mute">Harta nu s-a putut încărca. Alege un loc din listă:</p>' + P.map(([, , n, , c], i) => `<button class="btn ghost" data-i="${i}" style="border-color:${c}">${n}</button>`).join(' ');
        host.querySelectorAll('button').forEach(b => b.onclick = () => pick(P[b.dataset.i][2], P[b.dataset.i][3]));
      },
    };
  }
}
