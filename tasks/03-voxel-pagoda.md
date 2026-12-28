# Task 03: Multi-Tiered Voxel Pagoda Builder

- **ROLE:** Backend
- **FILES TO READ:** `AGENTS.md`, `CONTRACT.md`, `src/voxel/engine.js`
- **FILES TO CREATE:** `src/voxel/pagoda.js`

## Specification
Implement `export function buildPagoda(vb, cx = 0, cz = 0)` in `src/voxel/pagoda.js`, using `vb.set(x, y, z, color)` and `vb.fillBox(x1, y1, z1, x2, y2, z2, color)`:

1. **Stone Foundation & Stairs (`y = 0..2`)**:
   - Stepped stone base (`0x8d99ae` and `0x6c757d` trim) centered at `(cx, cz)`:
     - `y=0`: `cx-10..cx+10, cz-10..cz+10`
     - `y=1`: `cx-9..cx+9, cz-9..cz+9`
     - `y=2`: `cx-8..cx+8, cz-8..cz+8`
   - Front/back/side entrance stairs at `z = cz+9..cz+11` and `z = cz-11..cz-9` (width `3` centered on `cx`, stepping up `y=0,1,2`), with stone balustrade posts (`0xb0bec5`) and warm lantern caps (`0xffe082`).

2. **5 Tapered Pagoda Tiers**:
   - Loop `tier = 0..4` with shrinking half-widths: `wallR = 6 - tier` (so `6, 5, 4, 3, 2`), tier height `h = 5` (first tier `6`), starting at `baseY = 3`.
   - For each tier:
     - **Walls**: cream plaster (`0xf4ead5`) for the inner box `[-wallR..wallR]`, hollow or solid.
     - **Corner & Mid Pillars**: crimson/vermilion (`0xc82828`) at the 4 corners and midpoints, plus dark timber (`0x3b2820`) horizontal beams at top and bottom of the tier.
     - **Glowing Shoji Windows / Doors**: warm golden-yellow (`0xffd27d`) 2-voxel-tall windows centered on each of the 4 faces (and a tall entrance doorway on `tier === 0` facing `+Z`).
     - **Balcony / Railing** on `tier > 0`: dark wood (`0x4e342e`) with red posts (`0xc82828`) around `wallR + 1`.
     - **Curved Sweeping Roof Eaves**:
       - 3 stepped roof layers above the tier (`roofR = wallR + 3`, then `wallR + 2`, then `wallR + 1`), dark slate-blue-charcoal (`0x263238`) with lighter ridge accent (`0x37474f`) and gold corner tips (`0xf5c542`) curving UP by `+1` voxel at the 4 corners!
       - Under-eave rafters in warm timber (`0x5d4037`).

3. **Gold Spire (Sorin) on Top**:
   - Above the 5th tier roof, build a stepped pedestal (`0x263238`) and a tall golden finial spire (`0xf5c542` and `0xffd54f`) rising 7 voxels high with 3 decorative rings.

## Check Command
Run this command ONCE, then stop immediately:
```
node --check src/voxel/pagoda.js
```
