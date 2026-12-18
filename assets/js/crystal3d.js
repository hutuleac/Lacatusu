// Cristalul de NaCl în 3D: ionii alternează; un clic arată cei 6 vecini.
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

export function mountCrystal(host, { onPick } = {}) {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2)); host.prepend(renderer.domElement);
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(38, 1, .1, 100);
  cam.position.set(7, 5, 9);
  scene.add(new THREE.HemisphereLight(0xdfe8ff, 0x0b1020, 1.3));
  const key = new THREE.DirectionalLight(0xffffff, 2.4); key.position.set(5, 8, 6); scene.add(key);
  const controls = new OrbitControls(cam, renderer.domElement);
  controls.enableDamping = true; controls.enablePan = false; controls.autoRotate = !reduce; controls.autoRotateSpeed = 1;
  // pe telefon: swipe vertical derulează pagina, swipe orizontal rotește; rotița nu mai blochează derularea
  controls.enableZoom = false; renderer.domElement.style.touchAction = 'pan-y';
  const geo = new THREE.SphereGeometry(1, 32, 20);
  const mNa = new THREE.MeshStandardMaterial({ color: 0xb48cff, roughness: .35 }), mCl = new THREE.MeshStandardMaterial({ color: 0x4ade9b, roughness: .35 });
  const mHi = new THREE.MeshStandardMaterial({ color: 0xffd23f, emissive: 0xffd23f, emissiveIntensity: .5 });
  let group = new THREE.Group(), balls = [], n = 3, compact = false, picked = null;

  function build() {
    scene.remove(group); group = new THREE.Group(); balls = [];
    const off = (n - 1) / 2;
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) for (let k = 0; k < n; k++) {
      const na = (i + j + k) % 2 === 0;
      // raze reale Na⁺ 102 pm, Cl⁻ 181 pm; distanța Na–Cl ≈ 283 pm = 1 unitate aici
      const r = compact ? (na ? 102 : 181) / 283 : (na ? .2 : .32);
      const m = new THREE.Mesh(geo, na ? mNa : mCl); m.scale.setScalar(r);
      m.position.set(i - off, j - off, k - off); m.userData = { na, i, j, k };
      group.add(m); balls.push(m);
    }
    if (!compact) {
      const lineMat = new THREE.LineBasicMaterial({ color: 0x5ad1ff, transparent: true, opacity: .25 }), pts = [];
      for (const a of balls) for (const b of balls) if (a.position.distanceTo(b.position) === 1 && a.id < b.id) pts.push(a.position, b.position);
      group.add(new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(pts), lineMat));
    }
    scene.add(group); picked = null;
  }
  const ray = new THREE.Raycaster(), ptr = new THREE.Vector2(); let down;
  renderer.domElement.addEventListener('pointerdown', e => down = [e.clientX, e.clientY]);
  renderer.domElement.addEventListener('pointerup', e => {
    if (!down || Math.hypot(e.clientX - down[0], e.clientY - down[1]) > 5) return;
    const r = renderer.domElement.getBoundingClientRect();
    ptr.set((e.clientX - r.left) / r.width * 2 - 1, -(e.clientY - r.top) / r.height * 2 + 1);
    ray.setFromCamera(ptr, cam);
    const hit = ray.intersectObjects(balls)[0]; if (!hit) return;
    picked = hit.object; const nb = balls.filter(b => b.position.distanceTo(picked.position) === 1);
    const base = x => x.userData.na ? mNa : mCl;
    balls.forEach(x => { x.material = x === picked ? mHi : nb.includes(x) ? base(x) : fade(base(x)); });
    onPick?.(picked.userData.na, nb.length);
  });
  const fades = new Map();
  function fade(m) { if (!fades.has(m)) fades.set(m, Object.assign(m.clone(), { transparent: true, opacity: .12 })); return fades.get(m); }

  const size = () => { const w = host.clientWidth, h = host.clientHeight; renderer.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); };
  new ResizeObserver(size).observe(host); size(); build();
  let vis = true; new IntersectionObserver(([en]) => vis = en.isIntersecting).observe(host);
  renderer.setAnimationLoop(() => { if (!vis) return; controls.update(); renderer.render(scene, cam); });
  return {
    setN: v => { n = v; cam.position.setLength(5 + n * 3); build(); },
    setCompact: v => { compact = v; build(); },
    reset: () => { balls.forEach(b => { b.visible = true; b.material = b.userData.na ? mNa : mCl; }); },
  };
}
