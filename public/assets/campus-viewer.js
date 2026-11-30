/* Campus.glb interactive preview — auto-rotating, drag to orbit, scroll to zoom.
   Loaded only on the services page via an import map (three.js is vendored
   under assets/vendor/three/). */
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

const stage = document.getElementById('campus-stage');
const loading = document.getElementById('campus-loading');
const progress = document.getElementById('campus-progress');

if (stage) {
  const renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(stage.clientWidth, stage.clientHeight);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  stage.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0xf7f7f7);

  const camera = new THREE.PerspectiveCamera(45, stage.clientWidth / stage.clientHeight, 0.1, 500);

  scene.add(new THREE.HemisphereLight(0xffffff, 0xcccccc, 1.1));
  const sun = new THREE.DirectionalLight(0xffffff, 2.2);
  sun.position.set(8, 14, 6);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.camera.left = -25;
  sun.shadow.camera.right = 25;
  sun.shadow.camera.top = 25;
  sun.shadow.camera.bottom = -25;
  sun.shadow.camera.near = 1;
  sun.shadow.camera.far = 60;
  scene.add(sun);

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.06;
  controls.autoRotate = true;      /* auto-moving */
  controls.autoRotateSpeed = 1.4;
  controls.maxPolarAngle = Math.PI * 0.49;
  controls.minDistance = 4;
  controls.maxDistance = 80;

  /* Soft ground disc so the model sits in the light theme, not in a void. */
  const ground = new THREE.Mesh(
    new THREE.CircleGeometry(80, 64),
    new THREE.MeshStandardMaterial({ color: 0xececec, roughness: 1 })
  );
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  scene.add(ground);

  const group = new THREE.Group();
  scene.add(group);

  const TARGET_SIZE = 14;
  new GLTFLoader().load(
    window.CAMPUS_MODEL_URL || '/assets/models/Campus.glb',
    (gltf) => {
      const model = gltf.scene;
      model.traverse((o) => {
        if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; }
      });
      group.add(model);

      /* Centre the model on the origin and scale it to a known size. */
      const box = new THREE.Box3().setFromObject(group);
      const size = box.getSize(new THREE.Vector3());
      const center = box.getCenter(new THREE.Vector3());
      const scale = TARGET_SIZE / Math.max(size.x, size.y, size.z, 0.0001);
      group.scale.setScalar(scale);
      group.position.copy(center).multiplyScalar(-scale);

      /* Rest the model on the ground plane. */
      const box2 = new THREE.Box3().setFromObject(group);
      group.position.y -= box2.min.y;

      const radius = box2.getBoundingSphere(new THREE.Sphere()).radius;
      camera.position.set(radius * 1.1, radius * 0.75, radius * 1.35);
      controls.target.set(0, radius * 0.35, 0);
      controls.minDistance = radius * 0.4;
      controls.maxDistance = radius * 4;
      controls.update();

      if (loading) loading.classList.add('is-hidden');
    },
    (e) => {
      if (progress && e.total) {
        progress.textContent = ' ' + Math.round((e.loaded / e.total) * 100) + '%';
      }
    },
    () => {
      if (loading) loading.textContent = 'Could not load the campus model.';
    }
  );

  new ResizeObserver(() => {
    const w = stage.clientWidth;
    const h = stage.clientHeight;
    if (!w || !h) return;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  }).observe(stage);

  /* Only render while the viewer is on screen. */
  let visible = true;
  new IntersectionObserver((entries) => { visible = entries[0].isIntersecting; }, { threshold: 0.05 }).observe(stage);

  renderer.setAnimationLoop(() => {
    if (!visible) return;
    controls.update();
    renderer.render(scene, camera);
  });
}
