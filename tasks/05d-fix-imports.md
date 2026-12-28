# Task 05d: Fix Import Stripping Regex in src/voxel/bundle.mjs

- **ROLE:** App
- **FILES TO READ:** `src/voxel/bundle.mjs`
- **FILES TO EDIT:** `src/voxel/bundle.mjs`

## Fix Required
In `src/voxel/bundle.mjs`, replace:
`.replace(/import\s+\S+\s*;/g, '')`
with:
`.replace(/^\s*import\s+.*?;\s*$/gm, '')`
so multi-word `import * as THREE from 'three';` and `import { OrbitControls } ...;` lines from `scene.js` are completely stripped before bundling.

## Check Command
Run this command ONCE, then stop immediately:
```
node src/voxel/bundle.mjs
```
