# Task 05b: Fix src/voxel/bundle.mjs

- **ROLE:** App
- **FILES TO READ:** `src/voxel/bundle.mjs`
- **FILES TO EDIT:** `src/voxel/bundle.mjs`

## Bugs to Fix in `src/voxel/bundle.mjs`
1. Strip all `import ...;` lines properly:
   `s.replace(/^import\s+.*?;\s*$/gm, '').replace(/export\s+(class|function)\s+/g, '$1 ')`
2. Fix `<script type="importmap">` to wrap `"three"` and `"three/addons/"` inside `"imports"`:
   ```json
   {
     "imports": {
       "three": "https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js",
       "three/addons/": "https://cdn.jsdelivr.net/npm/three@0.170.0/examples/jsm/"
     }
   }
   ```
3. Inside `<script type="module">`, remove `import * as engine/scene/pagoda/garden ...` and instead interpolate `${content}` right after `import { OrbitControls } ...;`.
4. Fix `petals` geometry and animation:
   - Spread `x, z` across `(Math.random() - 0.5) * 65` and `y` across `Math.random() * 45`.
   - Use `new THREE.Float32BufferAttribute(vertices, 3)` and `size: 0.35`.
   - In `animate()`, update the flat `Float32Array`:
     ```js
     const pos = petals.geometry.attributes.position;
     const arr = pos.array;
     for (let i = 0; i < 250; i++) {
       arr[i * 3 + 1] -= 0.08;
       if (arr[i * 3 + 1] < 0) arr[i * 3 + 1] = 45;
     }
     pos.needsUpdate = true;
     ```

## Check Command
Run this command ONCE, then stop immediately:
```
node src/voxel/bundle.mjs
```
