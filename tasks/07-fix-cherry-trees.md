# Task 07: Fix Cherry Trees in src/voxel/garden.js

- **ROLE:** Backend
- **FILES TO READ:** `src/voxel/garden.js`
- **FILES TO EDIT:** `src/voxel/garden.js`

## Exact Fix Required
Replace ONLY the `addSakuraTree(vb, tx, tz, scale = 1)` function and its calls in `src/voxel/garden.js` so each cherry tree has:
1. A **1x1 brown trunk** (`trunkColor = 0x4e342e`), **4 to 6 blocks tall** (`const trunkH = 4 + Math.floor(Math.random() * 3);`, i.e., `y = 0..trunkH - 1` at `(tx, y, tz)`).
2. A **rounded pink canopy**: all blocks within **radius 3** of the trunk top (`topY = trunkH`), using `dx*dx + dy*dy + dz*dz <= 9` for `dx, dy, dz` in `-3..3` (skipping the trunk itself if `y < trunkH`), colored with `sakuraColors = [0xffb7c5, 0xff8da1, 0xffd1dc, 0xf48fb1]`.

Keep everything else in `src/voxel/garden.js` unchanged.

## Check Command
Run this command ONCE, then stop immediately:
```
node --check src/voxel/garden.js
```
