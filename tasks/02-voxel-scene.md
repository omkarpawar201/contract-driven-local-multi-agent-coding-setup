# Task 02: Three.js Scene, Lighting & OrbitControls

- **ROLE:** Frontend
- **FILES TO READ:** `AGENTS.md`, `CONTRACT.md`
- **FILES TO CREATE:** `src/voxel/scene.js`

## Specification
Implement `export function createScene(THREE, OrbitControls)` in `src/voxel/scene.js`:
- Create `scene = new THREE.Scene()`.
- Set `scene.background = new THREE.Color(0xffeef6)` and `scene.fog = new THREE.FogExp2(0xffeef6, 0.0055)`.
- Create `camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 500)`.
  - `camera.position.set(52, 34, 56)`.
- Create `renderer = new THREE.WebGLRenderer({ antialias: true })`:
  - `renderer.setSize(window.innerWidth, window.innerHeight)`
  - `renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))`
  - `renderer.shadowMap.enabled = true`
  - `renderer.shadowMap.type = THREE.PCFSoftShadowMap`
  - `renderer.toneMapping = THREE.ACESFilmicToneMapping`
  - `renderer.toneMappingExposure = 1.05`
  - `document.body.appendChild(renderer.domElement)`
- Create `controls = new OrbitControls(camera, renderer.domElement)`:
  - `controls.enableDamping = true`
  - `controls.dampingFactor = 0.05`
  - `controls.target.set(0, 12, 0)`
  - `controls.maxPolarAngle = Math.PI * 0.48`
  - `controls.minDistance = 18`
  - `controls.maxDistance = 140`
- Add lighting:
  - `HemisphereLight(0xfff5f8, 0x3d5a3c, 0.85)`
  - `DirectionalLight(0xfff0dd, 1.8)` at `(45, 70, 35)` with `castShadow = true`, shadow map size `2048x2048`, shadow camera bounds `left=-55, right=55, top=55, bottom=-55, near=1, far=200`, `shadow.bias = -0.0005`.
  - `PointLight(0xffb74d, 1.6, 35)` at `(0, 14, 0)` for warm pagoda lantern glow.
- Add `window.addEventListener('resize', ...)` to update `camera.aspect`, `camera.updateProjectionMatrix()`, and `renderer.setSize(window.innerWidth, window.innerHeight)`.
- Return `{ scene, camera, renderer, controls }`.

## Check Command
Run this command ONCE, then stop immediately:
```
node --check src/voxel/scene.js
```
