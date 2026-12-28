# Task 05c: Fix Missing ${content} and Invalid setAttribute in src/voxel/bundle.mjs

- **ROLE:** App
- **FILES TO READ:** `src/voxel/bundle.mjs`
- **FILES TO EDIT:** `src/voxel/bundle.mjs`

## Exact Fixes Required in `src/voxel/bundle.mjs`
1. Inside `<script type="module">`, right after:
   ```js
   import * as THREE from 'three';
   import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
   ```
   you MUST include:
   ```js
   ${content}
   ```
   so `VoxelBuilder`, `createScene`, `buildPagoda`, and `buildGarden` are defined in `voxel_pagoda.html`.
2. Remove the invalid line:
   `petals.geometry.setAttribute('size', 0.35);`
   (`PointsMaterial({ color: 0xffb7c5, size: 0.35 })` already sets the size.)

## Check Command
Run this command ONCE, then stop immediately:
```
node src/voxel/bundle.mjs; Select-String -Path voxel_pagoda.html -Pattern "function createScene"
```
