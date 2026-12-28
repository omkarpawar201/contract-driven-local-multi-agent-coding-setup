# Task 04: Voxel Garden, Koi Pond, Bridge & Cherry Blossoms

- **ROLE:** Backend
- **FILES TO READ:** `AGENTS.md`, `CONTRACT.md`, `src/voxel/engine.js`
- **FILES TO CREATE:** `src/voxel/garden.js`

## Specification
Implement `export function buildGarden(vb)` in `src/voxel/garden.js` (keeping the pagoda footprint `-12..12` in X/Z clear at `y >= 0` so it doesn't overwrite the pagoda):

1. **Terrain (`-34..34` in X and Z)**:
   - Base earth layer `y = -2..-1` in rich soil (`0x5d4037`).
   - Top grass at `y = -1` (or gentle rolling hills `y = 0..2` along the outer edges `|x| > 20` or `|z| > 20`) using varied greens (`0x4caf50`, `0x66bb6a`, `0x388e3c`, `0x7cb342` moss).
   - Stepping-stone paths (`0xb0bec5`, `0x90a4ae`) leading from the pagoda front (`z = 12..30`) and curving around the garden.

2. **Koi Pond & Arched Red Bridge**:
   - Carve a curved pond on the front-right/side (`x = 12..28, z = -8..20`): water voxels at `y = -1` (`0x29b6f6`, `0x0288d1`), sandy/stone pond bed at `y = -2` (`0x8d6e63`, `0x78909c`), and rocky shoreline boulders (`0x78909c`, `0x90a4ae`).
   - Add lily pads (`0x2e7d32`) with pink lotus blossoms (`0xf48fb1`) and a few orange/white koi (`0xff7043`, `0xffffff`) in the pond.
   - Build an **arched red-wood bridge** (`0xb71c1c` railings/posts, `0x5d4037` deck planks) spanning across the pond around `z = 6..10`.

3. **Cherry Blossom (Sakura) Trees**:
   - Helper `addSakuraTree(vb, tx, tz, scale = 1)` that builds a gnarled dark-bark trunk (`0x4e342e`) with 3–4 angled branches and a lush, layered pink blossom canopy (`0xffb7c5`, `0xff8da1`, `0xffd1dc`, `0xf48fb1`).
   - Place **5–6 sakura trees** of varying sizes around the pagoda and pond (e.g., `(-18, -14)`, `(18, -18)`, `(-20, 14)`, `(24, 24)`, `(-14, 24)`, `(-26, 0)`), plus scattered fallen pink petals on the grass and pond!

4. **Bamboo Groves, Pine Trees & Stone Lanterns**:
   - Add 2 small clusters of tall segmented bamboo (`0x2e7d32`, `0x66bb6a`) and 2–3 layered dark-green Japanese pine/bonsai trees (`0x1b5e20`, `0x2e7d32`) with warm trunks (`0x4e342e`).
   - Add 4 traditional stone lanterns (`toro`, `0x9e9e9e` base/cap with glowing `0xffe082` core) along the path and bridge.
   - Add colorful garden flower clusters (`0xffeb3b`, `0xff7043`, `0xab47bc`, `0xff80ab`).

## Check Command
Run this command ONCE, then stop immediately:
```
node --check src/voxel/garden.js
```
