// Trusa de modele 3D: bile și bețișoare sau model compact, cu unghiurile reale.
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

const COLOR = { H: 0xf4f6fb, C: 0x2b2f38, N: 0x3a6dff, O: 0xff4d4d, Cl: 0x3ddc84 };
// raze van der Waals (pm) pentru modelul compact; în bile și bețișoare folosim bile mici
const VDW = { H: 120, C: 170, N: 155, O: 152, Cl: 175 };
const t = Math.acos(-1 / 3); // unghiul tetraedric ≈ 109,5°
const d2r = Math.PI / 180;
// atomi: [simbol, x, y, z] în Å; legături: [i, j, ordin]
export const MOLS = {
  H2: { name: 'hidrogen, H₂', atoms: [['H', -.37, 0, 0], ['H', .37, 0, 0]], bonds: [[0, 1, 1]] },
  Cl2: { name: 'clor, Cl₂', atoms: [['Cl', -1, 0, 0], ['Cl', 1, 0, 0]], bonds: [[0, 1, 1]] },
  HCl: { name: 'acid clorhidric, HCl', atoms: [['Cl', 0, 0, 0], ['H', 1.27, 0, 0]], bonds: [[0, 1, 1]] },
  O2: { name: 'oxigen, O₂', atoms: [['O', -.6, 0, 0], ['O', .6, 0, 0]], bonds: [[0, 1, 2]] },
  N2: { name: 'azot, N₂', atoms: [['N', -.55, 0, 0], ['N', .55, 0, 0]], bonds: [[0, 1, 3]] },
  H2O: { name: 'apă, H₂O', atoms: [['O', 0, 0, 0], ['H', .96 * Math.sin(52.25 * d2r), -.96 * Math.cos(52.25 * d2r), 0], ['H', -.96 * Math.sin(52.25 * d2r), -.96 * Math.cos(52.25 * d2r), 0]], bonds: [[0, 1, 1], [0, 2, 1]] },
  NH3: { name: 'amoniac, NH₃', atoms: [['N', 0, .12, 0], ...[0, 1, 2].map(k => ['H', .94 * Math.cos(k * 2.094), -.27, .94 * Math.sin(k * 2.094)])], bonds: [[0, 1, 1], [0, 2, 1], [0, 3, 1]] },
  CH4: { name: 'metan, CH₄', atoms: [['C', 0, 0, 0], ['H', 0, 1.09, 0], ...[0, 1, 2].map(k => ['H', 1.09 * Math.sin(t) * Math.cos(k * 2.094), 1.09 * Math.cos(t), 1.09 * Math.sin(t) * Math.sin(k * 2.094)])], bonds: [[0, 1, 1], [0, 2, 1], [0, 3, 1], [0, 4, 1]] },
};

export function mountMolecule(host, { mol = 'H2O' } = {}) {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2)); host.prepend(renderer.domElement);
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(36, 1, .1, 100); cam.position.set(0, .8, 4.6);
  scene.add(new THREE.HemisphereLight(0xffffff, 0x0b1020, 1.5));
  const key = new THREE.DirectionalLight(0xffffff, 2.2); key.position.set(4, 6, 5); scene.add(key);
  const controls = new OrbitControls(cam, renderer.domElement);
  controls.enableDamping = true; controls.enablePan = false; controls.autoRotate = !reduce; controls.autoRotateSpeed = 2;
  // pe telefon: swipe vertical derulează pagina, swipe orizontal rotește; rotița nu mai blochează derularea
  controls.enableZoom = false; renderer.domElement.style.touchAction = 'pan-y';
  const sphere = new THREE.SphereGeometry(1, 40, 24), stick = new THREE.CylinderGeometry(.07, .07, 1, 16);
  const mats = {}; const mat = s => mats[s] ??= new THREE.MeshStandardMaterial({ color: COLOR[s], roughness: .35 });
  const stickMat = new THREE.MeshStandardMaterial({ color: 0xc9d2e3, roughness: .5 });
  let group = new THREE.Group(), cur = mol, compact = false;
  function build() {
    scene.remove(group); group = new THREE.Group();
    const M = MOLS[cur];
    M.atoms.forEach(([s, x, y, z]) => { const m = new THREE.Mesh(sphere, mat(s)); m.position.set(x, y, z); m.scale.setScalar(compact ? VDW[s] / 100 * .8 : (s === 'H' ? .22 : .34)); group.add(m); });
    if (!compact) M.bonds.forEach(([i, j, o]) => {
      const a = new THREE.Vector3(...M.atoms[i].slice(1)), b = new THREE.Vector3(...M.atoms[j].slice(1));
      const dir = b.clone().sub(a), len = dir.length(), mid = a.clone().add(b).multiplyScalar(.5);
      const perp = new THREE.Vector3(0, 0, 1).cross(dir).normalize().multiplyScalar(.16);
      for (let k = 0; k < o; k++) {
        const c = new THREE.Mesh(stick, stickMat); c.scale.y = len;
        c.position.copy(mid).add(perp.clone().multiplyScalar(k - (o - 1) / 2));
        c.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.clone().normalize()); group.add(c);
      }
    });
    scene.add(group);
  }
  const size = () => { const w = host.clientWidth, h = host.clientHeight; renderer.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); };
  new ResizeObserver(size).observe(host); size(); build();
  let vis = true; new IntersectionObserver(([en]) => vis = en.isIntersecting).observe(host);
  renderer.setAnimationLoop(() => { if (!vis) return; controls.update(); renderer.render(scene, cam); });
  return { set: k => { cur = k; build(); }, setCompact: v => { compact = v; build(); }, toggleSpin: () => (controls.autoRotate = !controls.autoRotate) };
}
