# Task 01b: Fix buildInstancedMesh in src/voxel/engine.js

- **ROLE:** Backend
- **FILES TO READ:** `src/voxel/engine.js`
- **FILES TO EDIT:** `src/voxel/engine.js`

## Bug to Fix
In `buildInstancedMesh(THREE)`, the `this.voxels.forEach(...)` loop currently passes `x` as the instance index and never updates `dummy.position`.
Fix it to:
```js
    let i = 0;
    this.voxels.forEach((color, key) => {
      const [x, y, z] = key.split(',').map(Number);
      dummy.position.set(x, y, z);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
      mesh.setColorAt(i, c.setHex(color));
      i++;
    });
```

## Check Command
Run this command ONCE, then stop immediately:
```
node --check src/voxel/engine.js
```
