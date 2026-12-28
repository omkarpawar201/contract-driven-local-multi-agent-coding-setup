import fs from 'fs';

const files = ['engine.js', 'scene.js', 'pagoda.js', 'garden.js'];
const content = files.map(f => fs.readFileSync(`src/voxel/${f}`, 'utf8'))
  .map(s => s.replace(/^\s*import\s+.*?;\s*$/gm, '').replace(/export\s+(class|function)\s+/g, '$1 '))
  .join('\n\n');

const html = `
<!DOCTYPE html>
<html>
<head>
  <title>Voxel Pagoda Garden</title>
  <style>
    body { margin: 0; overflow: hidden; font-family: system-ui, sans-serif; }
    #hud {
      position: absolute;
      top: 16px;
      left: 16px;
      background: rgba(255, 255, 255, 0.25);
      backdrop-filter: blur(12px);
      padding: 12px 16px;
      border-radius: 12px;
      font-size: 14px;
      font-weight: 600;
      box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
    }
  </style>
</head>
<body>
  <div id="hud">
    <div>Voxel Pagoda Garden</div>
    <div>Drag to orbit · Scroll to zoom · Right-drag to pan</div>
  </div>
  <script type="importmap">
    {
      "imports": {
        "three": "https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js",
        "three/addons/": "https://cdn.jsdelivr.net/npm/three@0.170.0/examples/jsm/"
      }
    }
  </script>
  <script type="module">
    import * as THREE from 'three';
    import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
    ${content}
    const { scene, camera, renderer, controls } = createScene(THREE, OrbitControls);
    const vb = new VoxelBuilder();
    buildGarden(vb);
    buildPagoda(vb, 0, 0);
    const voxelMesh = vb.buildInstancedMesh(THREE);
    scene.add(voxelMesh);

    const petals = new THREE.Points();
    petals.geometry = new THREE.BufferGeometry();
    const vertices = [];
    for (let i = 0; i < 250; i++) {
      vertices.push(
        (Math.random() - 0.5) * 65,
        Math.random() * 45,
        (Math.random() - 0.5) * 65
      );
    }
    petals.geometry.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
    petals.material = new THREE.PointsMaterial({ color: 0xd81b60, size: 1.05 });
    scene.add(petals);

    function animate() {
      requestAnimationFrame(animate);
      const pos = petals.geometry.attributes.position;
      const arr = pos.array;
      for (let i = 0; i < 250; i++) {
        arr[i * 3 + 1] -= 0.08;
        if (arr[i * 3 + 1] < 0) arr[i * 3 + 1] = 45;
      }
      pos.needsUpdate = true;
      controls.update();
      renderer.render(scene, camera);
    }
    animate();
  </script>
</body>
</html>
  `;

fs.writeFileSync('voxel_pagoda.html', html);