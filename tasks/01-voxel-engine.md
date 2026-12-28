# Task 01: Core Voxel Engine

- **ROLE:** Backend
- **FILES TO READ:** `AGENTS.md`, `CONTRACT.md`
- **FILES TO CREATE:** `src/voxel/engine.js`

## Specification
Implement `export class VoxelBuilder` in `src/voxel/engine.js`:
- `constructor()`: initializes `this.voxels = new Map()` mapping `"x,y,z"` -> integer hex color (`0xRRGGBB`).
- `set(x, y, z, color)`: rounds `x, y, z` with `Math.round`, stores `this.voxels.set(\`\${rx},\${ry},\${rz}\`, color)`.
- `fillBox(x1, y1, z1, x2, y2, z2, color)`: loops from `Math.min` to `Math.max` on each axis (inclusive) and calls `this.set(x, y, z, color)`.
- `fillCylinder(cx, y1, y2, cz, radius, color)`: loops `y` from `Math.min(y1, y2)` to `Math.max(y1, y2)`, and `dx, dz` in `[-ceil(r)..ceil(r)]` where `dx*dx + dz*dz <= radius*radius`, calling `this.set(cx + dx, y, cz + dz, color)`.
- `buildInstancedMesh(THREE)`:
  - Creates `new THREE.BoxGeometry(1, 1, 1)` and `new THREE.MeshStandardMaterial({ roughness: 0.75, metalness: 0.05 })`.
  - Creates `const mesh = new THREE.InstancedMesh(geometry, material, this.voxels.size)`.
  - Sets `mesh.castShadow = true; mesh.receiveShadow = true;`.
  - Uses `const dummy = new THREE.Object3D()` and `const c = new THREE.Color()` to set `mesh.setMatrixAt(i, dummy.matrix)` and `mesh.setColorAt(i, c.setHex(color))` for every voxel.
  - Calls `mesh.instanceMatrix.needsUpdate = true;` and `if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;`.
  - Returns `mesh`.

## Check Command
Run this command ONCE, then stop immediately:
```
node --check src/voxel/engine.js
```
