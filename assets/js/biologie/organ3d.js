// Organ 3D din BodyParts3D (.glb): îl rotești, atingi o parte ca să afli ce e, îl tai în secțiune.
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

// parts: { numeNod: { name, color, opacity?, info } }; nodurile cu același name formează o singură parte
export function mountOrgan(host, { model, parts, view = [0, .3, 3.2], onPick }) {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2)); renderer.localClippingEnabled = true;
  host.prepend(renderer.domElement);
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(36, 1, .05, 50); cam.position.set(...view);
  scene.add(new THREE.HemisphereLight(0xffffff, 0x1a2140, 1.6));
  const key = new THREE.DirectionalLight(0xffffff, 2); key.position.set(3, 4, 5); scene.add(key);
  const controls = new OrbitControls(cam, renderer.domElement);
  controls.enableDamping = true; controls.enablePan = false; controls.enableZoom = false;
  controls.autoRotate = !reduce; controls.autoRotateSpeed = 1.5;
  renderer.domElement.style.touchAction = 'pan-y';
  // secțiunea: taie tot ce e în fața planului x = 0
  const plane = new THREE.Plane(new THREE.Vector3(-1, 0, 0), 0), meshes = [];
  const ready = new GLTFLoader().loadAsync(`../assets/models/${model}.glb`).then(g => {
    g.scene.traverse(o => {
      if (!o.isMesh || !parts[o.name]) return;
      const p = parts[o.name];
      o.geometry.computeVertexNormals();
      o.material = new THREE.MeshStandardMaterial({ color: p.color, roughness: .55, side: THREE.DoubleSide,
        transparent: (p.opacity ?? 1) < 1, opacity: p.opacity ?? 1, depthWrite: (p.opacity ?? 1) === 1 });
      o.userData = p; meshes.push(o);
    });
    scene.add(g.scene);
  });
  const size = () => { const w = host.clientWidth, h = host.clientHeight; renderer.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); };
  new ResizeObserver(size).observe(host); size();
  let vis = true; new IntersectionObserver(([en]) => vis = en.isIntersecting).observe(host);
  renderer.setAnimationLoop(() => { if (!vis) return; controls.update(); renderer.render(scene, cam); });

  // atingere fără tragere = alegi o parte
  const ray = new THREE.Raycaster(), down = { x: 0, y: 0 };
  let picked = null;
  function pick(name) {
    picked = name;
    meshes.forEach(m => m.material.emissive.setHex(m.userData.name === name ? 0x3a3a10 : 0));
    const m = meshes.find(x => x.userData.name === name); if (m) onPick?.(m.userData);
  }
  renderer.domElement.addEventListener('pointerdown', e => { down.x = e.clientX; down.y = e.clientY; });
  renderer.domElement.addEventListener('pointerup', e => {
    if (Math.hypot(e.clientX - down.x, e.clientY - down.y) > 6) return;
    const r = renderer.domElement.getBoundingClientRect();
    ray.setFromCamera({ x: (e.clientX - r.left) / r.width * 2 - 1, y: -(e.clientY - r.top) / r.height * 2 + 1 }, cam);
    const hit = ray.intersectObjects(meshes.filter(m => m.visible)).find(h => !h.object.material.clippingPlanes?.length || plane.distanceToPoint(h.point) >= 0);
    if (hit) { controls.autoRotate = false; pick(hit.object.userData.name); }
  });
  return {
    ready,
    pick,
    get picked() { return picked; },
    cut(on) { meshes.forEach(m => m.material.clippingPlanes = on ? [plane] : []); },
    // arată fața: întoarce camera spre o direcție
    face(x, y, z) { controls.autoRotate = false; cam.position.set(x, y, z); },
    spin(on) { controls.autoRotate = on && !reduce; },
  };
}
