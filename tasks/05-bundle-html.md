# Task 05: Generate Single-File HTML via Small Bundler Script

- **ROLE:** App
- **FILES TO READ:** `AGENTS.md`
- **FILES TO CREATE:** `src/voxel/bundle.mjs` (which generates `voxel_pagoda.html`)

## Specification
Do NOT read the other `.js` files into your context. Instead, write a small Node.js script `src/voxel/bundle.mjs` that:
1. Reads `src/voxel/engine.js`, `src/voxel/scene.js`, `src/voxel/pagoda.js`, and `src/voxel/garden.js` using `fs.readFileSync(..., 'utf8')`.
2. Strips any `import ...;` lines and replaces `export class ` -> `class ` and `export function ` -> `function ` in those strings.
3. Writes `voxel_pagoda.html` containing:
   - `<title>Voxel Pagoda Garden</title>`
   - Inline `<style>` (`body { margin: 0; overflow: hidden; font-family: system-ui, sans-serif; }`, plus a top-left glassmorphism `#hud` badge: `"Voxel Pagoda Garden"` and `"Drag to orbit · Scroll to zoom · Right-drag to pan"`).
   - `<script type="importmap">` with:
     - `"three": "https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js"`
     - `"three/addons/": "https://cdn.jsdelivr.net/npm/three@0.170.0/examples/jsm/"`
   - `<script type="module">` with:
     - `import * as THREE from 'three';`
     - `import { OrbitControls } from 'three/addons/controls/OrbitControls.js';`
     - The 4 stripped module bodies
     - Scene setup:
       ```js
       const { scene, camera, renderer, controls } = createScene(THREE, OrbitControls);
       const vb = new VoxelBuilder();
       buildGarden(vb);
       buildPagoda(vb, 0, 0);
       const voxelMesh = vb.buildInstancedMesh(THREE);
       scene.add(voxelMesh);
       ```
     - Falling sakura petals (`THREE.Points` with 250 pink `0xffb7c5` particles drifting down from `y=45` to `0` and wrapping).
     - `animate()` loop calling `requestAnimationFrame(animate)`, updating petals, `controls.update()`, and `renderer.render(scene, camera)`.

## Check Command
Run this command ONCE, then stop immediately:
```
node src/voxel/bundle.mjs && node -e "const fs=require('fs'),h=fs.readFileSync('voxel_pagoda.html','utf8'),m=h.match(/<script type=\"module\">([\s\S]*?)<\/script>/); if(!m) process.exit(1); fs.writeFileSync('logs/_bundle_check.mjs', m[1]);" && node --check logs/_bundle_check.mjs
```
