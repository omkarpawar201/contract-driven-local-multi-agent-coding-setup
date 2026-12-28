import * as THREE from 'three';
import { OrbitControls } from 'three/examples/js/controls/OrbitControls';

export function createScene(THREE, OrbitControls) {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0xffeef6);
  scene.fog = new THREE.FogExp2(0xffeef6, 0.0055);

  const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 500);
  camera.position.set(52, 34, 56);

  const renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  document.body.appendChild(renderer.domElement);

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.05;
  controls.target.set(0, 12, 0);
  controls.maxPolarAngle = Math.PI * 0.48;
  controls.minDistance = 18;
  controls.maxDistance = 140;

  scene.add(new THREE.HemisphereLight(0xfff5f8, 0x3d5a3c, 0.85));
  const directionalLight = new THREE.DirectionalLight(0xfff0dd, 1.8);
  directionalLight.position.set(45, 70, 35);
  directionalLight.castShadow = true;
  directionalLight.shadow.mapSize = new THREE.Vector2(2048, 2048);
  directionalLight.shadow.camera.left = -55;
  directionalLight.shadow.camera.right = 55;
  directionalLight.shadow.camera.top = 55;
  directionalLight.shadow.camera.bottom = -55;
  directionalLight.shadow.camera.near = 1;
  directionalLight.shadow.camera.far = 200;
  directionalLight.shadow.bias = -0.0005;
  scene.add(directionalLight);
  scene.add(new THREE.PointLight(0xffb74d, 1.6, 35));

  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  return { scene, camera, renderer, controls };
}