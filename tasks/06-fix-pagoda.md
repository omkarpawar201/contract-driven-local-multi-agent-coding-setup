# Task 06: Rewrite Pagoda Roofs, Gold Corners, and Finial in src/voxel/pagoda.js

- **ROLE:** Backend
- **FILES TO READ:** `src/voxel/pagoda.js`
- **FILES TO EDIT:** `src/voxel/pagoda.js` (use a single `Write` call to replace `src/voxel/pagoda.js` cleanly)

## Exact Requirements
1. Keep the stone foundation (`y = 0..2`), stairs, walls, pillars, timber beams, shoji windows, doorway, and balcony railings.
2. Track `let currentBaseY = 3;` and `let topRoofY = 3;` before `for (let tier = 0; tier <= 4; tier++)`:
   - `const wallR = 6 - tier;`
   - `const h = tier === 0 ? 6 : 5;`
   - `const baseY = currentBaseY;`
3. **Roofs (each tier)**:
   - 3 stepped square layers that **shrink going up**:
     ```js
     for (let step = 0; step < 3; step++) {
       const w = wallR + 3 - step;
       const y = baseY + h + step;
       for (let x = -w; x <= w; x++) {
         for (let z = -w; z <= w; z++) {
           vb.set(cx + x, y, cz + z, pagodaColors.roof);
         }
       }
       // Raise all 4 corners by 1 block with gold accents using loop over (±w, ±w)
       for (const sx of [-w, w]) {
         for (const sz of [-w, w]) {
           vb.set(cx + sx, y + 1, cz + sz, pagodaColors.roofCorner);
         }
       }
       topRoofY = y;
     }
     currentBaseY = topRoofY + 1;
     ```
4. **Finial (Gold Spire)**:
   - Compute `y` directly from `topRoofY` (do NOT hardcode `spireY`):
     ```js
     const spireY = topRoofY + 1;
     for (let y = 0; y < 7; y++) {
       const color = (y % 3 === 0) ? pagodaColors.spireAccent : pagodaColors.spire;
       vb.set(cx, spireY + y, cz, color);
     }
     ```

## Check Command
Run this command ONCE, then stop immediately:
```
node --check src/voxel/pagoda.js
```
