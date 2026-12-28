export class VoxelBuilder {
  constructor() {
    this.voxels = new Map();
  }

  set(x, y, z, color) {
    const rx = Math.round(x);
    const ry = Math.round(y);
    const rz = Math.round(z);
    this.voxels.set(`${rx},${ry},${rz}`, color);
  }

  fillBox(x1, y1, z1, x2, y2, z2, color) {
    const minX = Math.min(x1, x2);
    const maxX = Math.max(x1, x2);
    const minY = Math.min(y1, y2);
    const maxY = Math.max(y1, y2);
    const minZ = Math.min(z1, z2);
    const maxZ = Math.max(z1, z2);
    for (let x = minX; x <= maxX; x++) {
      for (let y = minY; y <= maxY; y++) {
        for (let z = minZ; z <= maxZ; z++) {
          this.set(x, y, z, color);
        }
      }
    }
  }

  fillCylinder(cx, y1, y2, cz, radius, color) {
    const minY = Math.min(y1, y2);
    const maxY = Math.max(y1, y2);
    const dxRange = Math.ceil(radius);
    for (let y = minY; y <= maxY; y++) {
      for (let dx = -dxRange; dx <= dxRange; dx++) {
        for (let dz = -dxRange; dz <= dxRange; dz++) {
          if (dx * dx + dz * dz <= radius * radius) {
            this.set(cx + dx, y, cz + dz, color);
          }
        }
      }
    }
  }

  buildInstancedMesh(THREE) {
    const geometry = new THREE.BoxGeometry(1, 1, 1);
    const material = new THREE.MeshStandardMaterial({ roughness: 0.75, metalness: 0.05 });
    const mesh = new THREE.InstancedMesh(geometry, material, this.voxels.size);
    mesh.castShadow = true;
    mesh.receiveShadow = true;

    const dummy = new THREE.Object3D();
    const c = new THREE.Color();

    let i = 0;
    this.voxels.forEach((color, key) => {
      const [x, y, z] = key.split(',').map(Number);
      dummy.position.set(x, y, z);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
      mesh.setColorAt(i, c.setHex(color));
      i++;
    });

    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;

    return mesh;
  }
}