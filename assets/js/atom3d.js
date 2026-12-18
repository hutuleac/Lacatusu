// Atom 3D (Three.js): nucleu din protoni + neutroni, electroni pe straturi K, L, M, N.
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { element, shells } from './elements.js';

const COL = { p: 0xff6b5e, n: 0xa9b4c9, e: 0xffd23f };
const SHELL_R = [1.9, 2.9, 3.9, 4.8];

export function mountAtom(host, { z = 6, onChange } = {}) {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  host.prepend(renderer.domElement);

  const scene = new THREE.Scene();
  const cam = new THREE.PerspectiveCamera(40, 1, .1, 100);
  cam.position.set(0, 3, 13);
  scene.add(new THREE.HemisphereLight(0xdfe8ff, 0x0b1020, 1.4));
  const key = new THREE.DirectionalLight(0xffffff, 2.2); key.position.set(4, 6, 8); scene.add(key);

  const controls = new OrbitControls(cam, renderer.domElement);
  controls.enableDamping = true; controls.enablePan = false;
  // pe telefon: swipe vertical derulează pagina, swipe orizontal rotește; rotița nu mai blochează derularea
  controls.enableZoom = false; renderer.domElement.style.touchAction = 'pan-y';
  controls.autoRotate = !reduce; controls.autoRotateSpeed = 1.2;

  const ball = new THREE.SphereGeometry(1, 32, 20);
  const mat = c => new THREE.MeshStandardMaterial({ color: c, roughness: .35, metalness: .05 });
  const mats = { p: mat(COL.p), n: mat(COL.n), e: new THREE.MeshStandardMaterial({ color: COL.e, emissive: COL.e, emissiveIntensity: .7 }) };

  let atom = new THREE.Group(), electrons = [];
  scene.add(atom);

  function build(zNew) {
    scene.remove(atom); atom = new THREE.Group(); electrons = [];
    const el = element(zNew); const total = zNew + el.n;
    // nucleu: puncte pe o spirală Fibonacci în volume mici, protoni și neutroni amestecați
    const nr = .32 * Math.cbrt(total) + .05;
    // amestecă uniform protonii și neutronii
    const kinds = []; let pu = 0, nu = 0;
    for (let i = 0; i < total; i++) {
      const takeP = nu >= el.n || (pu < zNew && pu / zNew <= nu / el.n);
      kinds.push(takeP ? 'p' : 'n'); takeP ? pu++ : nu++;
    }
    kinds.forEach((k, i) => {
      const m = new THREE.Mesh(ball, mats[k]); m.scale.setScalar(.3);
      const t = i / Math.max(1, total - 1), phi = Math.acos(1 - 2 * t), th = i * 2.399963;
      const r = total === 1 ? 0 : nr * Math.cbrt((i + .5) / total);
      m.position.set(r * Math.sin(phi) * Math.cos(th), r * Math.cos(phi), r * Math.sin(phi) * Math.sin(th));
      atom.add(m);
    });
    shells(zNew).forEach((count, s) => {
      const R = SHELL_R[s];
      const shell = new THREE.Mesh(new THREE.SphereGeometry(R, 40, 24),
        new THREE.MeshBasicMaterial({ color: 0x5ad1ff, transparent: true, opacity: .05, depthWrite: false }));
      atom.add(shell);
      const ring = new THREE.Mesh(new THREE.TorusGeometry(R, .012, 6, 120), new THREE.MeshBasicMaterial({ color: 0x5ad1ff, transparent: true, opacity: .35 }));
      ring.rotation.x = Math.PI / 2 + s * .35; ring.rotation.y = s * .6; atom.add(ring);
      for (let k = 0; k < count; k++) {
        const e = new THREE.Mesh(ball, mats.e); e.scale.setScalar(.14);
        e.userData = { R, a: (k / count) * Math.PI * 2, tilt: ring.rotation.clone(), speed: .9 / (s + 1) };
        atom.add(e); electrons.push(e);
      }
    });
    scene.add(atom);
    onChange?.(el);
  }

  const v = new THREE.Vector3();
  function place(dt) {
    for (const e of electrons) {
      const u = e.userData; u.a += dt * u.speed;
      v.set(Math.cos(u.a) * u.R, Math.sin(u.a) * u.R, 0).applyEuler(u.tilt);
      e.position.copy(v);
    }
  }

  function size() {
    const w = host.clientWidth, h = host.clientHeight;
    renderer.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix();
  }
  new ResizeObserver(size).observe(host); size();

  let running = true, last = performance.now(), visible = true;
  new IntersectionObserver(([en]) => { visible = en.isIntersecting; }).observe(host);
  renderer.setAnimationLoop(now => {
    const dt = Math.min(.05, (now - last) / 1000); last = now;
    if (!visible) return;
    if (running && !reduce) place(dt);
    controls.update(); renderer.render(scene, cam);
  });

  build(z); place(0);
  return {
    set: zNew => { build(zNew); place(0); },
    toggle: () => (running = !running),
  };
}
