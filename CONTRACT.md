# Project Contract: Voxel Pagoda Garden (Three.js)

## Architecture
Build modular ES6 files under `src/voxel/`, then bundle into a single self-contained `voxel_pagoda.html` (using Three.js `0.170.0` via CDN `importmap` so it can be pasted into one HTML file and opened in Chrome).

## Voxel Engine API (`src/voxel/engine.js` — Owner: `Backend`)
- `class VoxelBuilder`:
  - `constructor()` — stores voxels in a `Map<string, number>` (`"x,y,z" -> hexColor`) so overlapping voxels cleanly overwrite.
  - `set(x, y, z, color)` — rounds `x, y, z` to integers and sets voxel color (`0xRRGGBB` number).
  - `fillBox(x1, y1, z1, x2, y2, z2, color)` — fills inclusive integer box.
  - `fillCylinder(cx, y1, y2, cz, radius, color)` — fills vertical cylinder.
  - `buildInstancedMesh(THREE)` — returns a `THREE.InstancedMesh` of `BoxGeometry(1, 1, 1)` with `MeshStandardMaterial({ roughness: 0.75, metalness: 0.05 })`, `castShadow = true`, `receiveShadow = true`, and per-instance colors set via `setColorAt(i, color)`.

## Scene & Camera (`src/voxel/scene.js` — Owner: `Frontend`)
- `createScene(THREE, OrbitControls)`:
  - Sets sky gradient/background (`0xffeef6` warm sakura sky) + subtle `FogExp2(0xffeef6, 0.006)`.
  - `PerspectiveCamera(45, w/h, 0.1, 500)` positioned at `(48, 34, 52)` looking at `(0, 12, 0)`.
  - `WebGLRenderer({ antialias: true })` with `shadowMap.enabled = true`, `PCFSoftShadowMap`, `ACESFilmicToneMapping`.
  - `OrbitControls` with `enableDamping = true`, `target.set(0, 12, 0)`, `maxPolarAngle = Math.PI * 0.48`.
  - `HemisphereLight`, warm `DirectionalLight` (sun with shadows covering `-50..50`), and subtle warm `PointLight` for pagoda lantern glow.
  - Returns `{ scene, camera, renderer, controls }`.

## Pagoda Builder (`src/voxel/pagoda.js` — Owner: `Backend`)
- `buildPagoda(vb, cx = 0, cz = 0)`:
  - Multi-tiered (5 tiers) traditional Japanese/East Asian voxel pagoda on a raised stone foundation (`y = 0..2`) with corner stairs.
  - Each tier has: crimson/vermilion pillars (`0xc82828`), cream/ivory plaster walls (`0xf4ead5`), dark timber trim (`0x3b2820`), warm glowing paper windows/lanterns (`0xffd27d`), and curved upturned sweeping eaves (`0x263238` / `0x1e272e` slate-blue-charcoal) with gold finial spire (`0xf5c542`) on top.

## Garden, Pond, Bridge & Cherry Blossoms (`src/voxel/garden.js` — Owner: `Backend`)
- `buildGarden(vb)`:
  - Lush varied terrain (`-36..36` in X/Z) with layered grass greens (`0x4caf50`, `0x66bb6a`, `0x388e3c`), moss patches (`0x7cb342`), and stepping-stone paths (`0xb0bec5`, `0x90a4ae`).
  - Winding koi pond (`0x29b6f6` / `0x0288d1` translucent-look blue water voxels) with lily pads (`0x2e7d32`), lotus flowers (`0xf48fb1`), and orange/white koi (`0xff7043`, `0xffffff`).
  - Arched red-wood bridge (`0xb71c1c`, `0x5d4037`) spanning the pond.
  - Stone lanterns (`toro`, `0x9e9e9e` with `0xffe082` glowing core) and bamboo/pine trees (`0x2e7d32`, `0x1b5e20`).
  - Multiple **cherry blossom (sakura) trees** with gnarled dark bark (`0x4e342e`) and lush multi-tone pink canopies (`0xffb7c5`, `0xff8da1`, `0xffd1dc`, `0xf48fb1`) plus fallen petals on the grass and water.

## Single-File HTML Bundle (`voxel_pagoda.html` — Owner: `App`)
- Self-contained single HTML file with Three.js `0.170.0` `importmap`, inline CSS + HUD title overlay, falling sakura petal particle system (`THREE.Points` or instanced petals), and all `src/voxel/*.js` modules combined cleanly with zero external local dependencies.
