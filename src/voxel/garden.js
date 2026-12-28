export function buildGarden(vb) {
  // Terrain: earth layer and grass
  const earthColor = '0x5d4037';
  const grassColors = ['0x4caf50', '0x66bb6a', '0x388e3c', '0x7cb342', '0x2e7d32'];

  // Base earth layer
  for (let x = -34; x <= 34; x++) {
    for (let z = -34; z <= 34; z++) {
      vb.set(x, -2, z, earthColor);
      vb.set(x, -1, z, earthColor);
    }
  }

  // Rolling grass hills on outer edges
  for (let x = -34; x <= 34; x++) {
    for (let z = -34; z <= 34; z++) {
      if (Math.abs(x) > 20 || Math.abs(z) > 20) {
        const grass = grassColors[Math.floor(Math.random() * grassColors.length)];
        vb.set(x, 0, z, grass);
        vb.set(x, 1, z, grass);
        vb.set(x, 2, z, grass);
      }
    }
  }

  // Stepping-stone paths from pagoda front
  for (let z = 12; z <= 30; z++) {
    for (let x = -18; x <= 18; x += 4) {
      vb.set(x, -1, z, '0xb0bec5');
      vb.set(x, 0, z, '0x90a4ae');
    }
  }

  // Koi pond and arched red-wood bridge
  const pondColor = '0x29b6f6';
  const waterColor = '0x0288d1';
  const bridgeColor = '0xb71c1c';
  const deckColor = '0x5d4037';

  // Pond area
  for (let x = 12; x <= 28; x++) {
    for (let z = -8; z <= 20; z++) {
      if (Math.abs(x - 20) < 4 && Math.abs(z - 14) < 4) {
        // Bridge over pond
        for (let y = -1; y <= 0; y++) {
          vb.set(x, y, z, bridgeColor);
        }
        for (let y = -1; y <= 0; y++) {
          vb.set(x, y, z, deckColor);
        }
      } else {
        // Water
        vb.set(x, -1, z, pondColor);
        vb.set(x, -2, z, '0x8d6e63');
        vb.set(x, -3, z, '0x78909c');
      }
    }
  }

  // Cherry blossom trees
  const sakuraColors = ['0xffb7c5', '0xff8da1', '0xffd1dc', '0xf48fb1'];
  const trunkColor = '0x4e342e';
  const trunkColor2 = '0x2e7d32';

  function addSakuraTree(vb, tx, tz, scale = 1) {
    const trunkH = 4 + Math.floor(Math.random() * 3);
    const topY = trunkH;
    // Trunk: 1x1 brown, trunkH blocks tall
    for (let y = 0; y < trunkH; y++) {
      vb.set(tx, y, tz, trunkColor);
    }
    // Canopy: rounded pink, radius 3 from trunk top
    for (let dx = -3; dx <= 3; dx++) {
      for (let dy = -3; dy <= 3; dy++) {
        for (let dz = -3; dz <= 3; dz++) {
          if (dx * dx + dy * dy + dz * dz <= 9) {
            if (dy < 0) continue; // skip trunk
            const color = sakuraColors[Math.floor(Math.random() * sakuraColors.length)];
            vb.set(tx + dx * scale, topY + dy * scale, tz + dz * scale, color);
          }
        }
      }
    }
  }

  addSakuraTree(vb, -18, -14, 1.2);
  addSakuraTree(vb, 18, -18, 1.5);
  addSakuraTree(vb, -20, 14, 1.0);
  addSakuraTree(vb, 24, 24, 1.3);
  addSakuraTree(vb, -14, 24, 1.1);
  addSakuraTree(vb, -26, 0, 1.4);

  // Bamboo groves
  const bambooColors = ['0x2e7d32', '0x66bb6a'];
  function addBamboo(vb, tx, tz, scale = 1) {
    for (let y = 0; y < 15 * scale; y++) {
      for (let x = -Math.floor(2 * scale); x <= Math.floor(2 * scale); x++) {
        for (let z = -Math.floor(2 * scale); z <= Math.floor(2 * scale); z++) {
          if (Math.sqrt(x * x + z * z) < 1.5 * scale) {
            const color = bambooColors[Math.floor(Math.random() * bambooColors.length)];
            vb.set(tx + x * scale, y, tz + z * scale, color);
          }
        }
      }
    }
  }

  addBamboo(vb, -22, -16, 1.2);
  addBamboo(vb, 22, -16, 1.5);
  addBamboo(vb, -22, 16, 1.0);
  addBamboo(vb, 22, 16, 1.3);

  // Pine trees
  const pineColors = ['0x1b5e20', '0x2e7d32'];
  function addPine(vb, tx, tz, scale = 1) {
    for (let y = 0; y < 12 * scale; y++) {
      for (let x = -Math.floor(2 * scale); x <= Math.floor(2 * scale); x++) {
        for (let z = -Math.floor(2 * scale); z <= Math.floor(2 * scale); z++) {
          if (Math.sqrt(x * x + z * z) < 1.5 * scale) {
            const color = Math.random() > 0.7 ? pineColors[0] : pineColors[1];
            vb.set(tx + x * scale, y, tz + z * scale, color);
          }
        }
      }
    }
  }

  addPine(vb, -24, -18, 1.2);
  addPine(vb, 24, -18, 1.5);
  addPine(vb, -24, 18, 1.0);
  addPine(vb, 24, 18, 1.3);

  // Stone lanterns
  const lanternColors = ['0x9e9e9e', '0xffe082'];
  function addLantern(vb, tx, tz, scale = 1) {
    for (let y = 0; y < 8 * scale; y++) {
      for (let x = -Math.floor(1.5 * scale); x <= Math.floor(1.5 * scale); x++) {
        for (let z = -Math.floor(1.5 * scale); z <= Math.floor(1.5 * scale); z++) {
          if (Math.sqrt(x * x + z * z) < 1.2 * scale) {
            const color = Math.random() > 0.7 ? lanternColors[0] : lanternColors[1];
            vb.set(tx + x * scale, y, tz + z * scale, color);
          }
        }
      }
    }
  }

  addLantern(vb, -16, -16, 1.2);
  addLantern(vb, 16, -16, 1.5);
  addLantern(vb, -16, 16, 1.0);
  addLantern(vb, 16, 16, 1.3);

  // Flower clusters
  const flowerColors = ['0xffeb3b', '0xff7043', '0xab47bc', '0xff80ab'];
  function addFlowers(vb, tx, tz, scale = 1) {
    for (let y = 0; y < 2 * scale; y++) {
      for (let x = -Math.floor(2 * scale); x <= Math.floor(2 * scale); x++) {
        for (let z = -Math.floor(2 * scale); z <= Math.floor(2 * scale); z++) {
          if (Math.sqrt(x * x + z * z) < 1.5 * scale) {
            const color = flowerColors[Math.floor(Math.random() * flowerColors.length)];
            vb.set(tx + x * scale, y, tz + z * scale, color);
          }
        }
      }
    }
  }

  addFlowers(vb, -18, -18, 1.2);
  addFlowers(vb, 18, -18, 1.5);
  addFlowers(vb, -18, 18, 1.0);
  addFlowers(vb, 18, 18, 1.3);
}

export default buildGarden;