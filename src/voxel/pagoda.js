export function buildPagoda(vb, cx = 0, cz = 0) {
  const stoneFoundation = { 0: 0x8d99ae, 1: 0x6c757d, 2: 0xb0bec5, 3: 0xffe082 };
  const pagodaColors = {
    walls: 0xf4ead5,
    pillars: 0xc82828,
    timber: 0x3b2820,
    windows: 0xffd27d,
    roof: 0x263238,
    roofRidge: 0x37474f,
    roofCorner: 0xf5c542,
    spire: 0xf5c542,
    spireAccent: 0xffd54f
  };

  // Stone foundation & stairs
  for (let y = 0; y <= 2; y++) {
    const r = 10 - y;
    vb.fillBox(cx - r, y, cz - r, cx + r, y, cz + r, stoneFoundation[y]);
  }

  // Entrance stairs
  for (let z = cz - 11; z <= cz + 9; z++) {
    if (z % 2 === 0) {
      vb.fillBox(cx - 10, 0, z, cx + 10, 2, z, stoneFoundation[0]);
      vb.fillBox(cx - 10, 3, z, cx + 10, 5, z, stoneFoundation[1]);
      vb.fillBox(cx - 10, 6, z, cx + 10, 7, z, stoneFoundation[2]);
    } else {
      vb.fillBox(cx - 10, 1, z, cx + 10, 3, z, stoneFoundation[0]);
      vb.fillBox(cx - 10, 4, z, cx + 10, 6, z, stoneFoundation[1]);
      vb.fillBox(cx - 10, 7, z, cx + 10, 8, z, stoneFoundation[2]);
    }
  }

  // 5 pagoda tiers
  let currentBaseY = 3;
  let topRoofY = 3;
  for (let tier = 0; tier <= 4; tier++) {
    const wallR = 6 - tier;
    const h = tier === 0 ? 6 : 5;
    const baseY = currentBaseY;

    // Walls
    vb.fillBox(cx - wallR, baseY, cz - wallR, cx + wallR, baseY + h, cz + wallR, pagodaColors.walls);

    // Corner pillars
    for (let x of [-wallR, wallR]) {
      for (let z of [-wallR, wallR]) {
        vb.fillBox(x, baseY, z, x + 1, baseY + h, z + 1, pagodaColors.pillars);
      }
    }

    // Mid pillars
    for (let x of [-wallR, wallR]) {
      for (let z of [-wallR, wallR]) {
        vb.fillBox(x, baseY, z, x + 1, baseY + h, z + 1, pagodaColors.pillars);
      }
    }

    // Timber beams
    vb.fillBox(cx - wallR, baseY, cz - wallR, cx + wallR, baseY + 1, cz + wallR, pagodaColors.timber);
    vb.fillBox(cx - wallR, baseY + h - 1, cz - wallR, cx + wallR, baseY + h, cz + wallR, pagodaColors.timber);

    // Shoji windows
    for (let face of ['x-', 'x+', 'y-', 'y+']) {
      const dir = face[0];
      const axis = face[1] === '-' ? -1 : 1;
      const otherAxis = face[1] === '-' ? 'x' : 'z';
      const otherDir = face[1] === '-' ? -1 : 1;
      const windowR = wallR - 1;
      vb.fillBox(cx - windowR, baseY + 1, cz - windowR, cx + windowR, baseY + 3, cz + windowR, pagodaColors.windows);
      vb.fillBox(cx - windowR, baseY + 1, cz - windowR, cx + windowR, baseY + 3, cz + windowR, pagodaColors.windows);
    }

    // Entrance doorway on tier 0
    if (tier === 0) {
      vb.fillBox(cx - 3, baseY, cz - 1, cx + 3, baseY + 3, cz + 1, pagodaColors.windows);
    }

    // Balcony railing
    if (tier > 0) {
      for (let x of [-wallR, wallR]) {
        for (let z of [-wallR, wallR]) {
          vb.fillBox(x, baseY + h - 1, z, x + 1, baseY + h + 1, z + 1, pagodaColors.timber);
        }
      }
    }

    // Gold corners on all 4 corners of every tier
    for (const sx of [-wallR, wallR]) {
      for (const sz of [-wallR, wallR]) {
        vb.fillBox(sx, baseY + h, sz, sx + 1, baseY + h + 1, sz + 1, pagodaColors.roofCorner);
      }
    }

    // Roofs (each tier)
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
  }

  // Gold spire
  const spireY = topRoofY + 1;
  for (let y = 0; y < 7; y++) {
    const color = (y % 3 === 0) ? pagodaColors.spireAccent : pagodaColors.spire;
    vb.set(cx, spireY + y, cz, color);
  }
}