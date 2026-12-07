// The Last Light of Gull Rock — the painted scene.
// One job: draw the cottage interior, the storm outside the window, and the
// three hotspots so each one looks usable. Pure canvas, no images.

function drawScene(ctx, progress, time) {
  const W = GULL.width;
  const H = GULL.sceneBottom;

  drawStoneWalls(ctx, W, H);
  drawFloorAndRug(ctx, W, H);
  drawBeams(ctx, W);
  drawWindow(ctx, progress, time);
  drawCabinet(ctx, progress);
  drawLantern(ctx, progress, time);
  drawFireplace(ctx, time);
  drawTableAndBooks(ctx);
  drawHotspotGlows(ctx, progress, time);
}

// --- walls, floor, beams -------------------------------------------------

function drawStoneWalls(ctx, W, H) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, PALETTE.wallLight);
  g.addColorStop(1, PALETTE.wallDark);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  // Stone courses: soft horizontal bands with a darker mortar line.
  ctx.strokeStyle = 'rgba(0,0,0,0.25)';
  ctx.lineWidth = 2;
  for (let y = 60; y < H; y += 64) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(W, y);
    ctx.stroke();
  }
  // Vertical joints, staggered per course.
  for (let row = 0; row < 9; row++) {
    const y = 60 + row * 64;
    const offset = row % 2 === 0 ? 90 : 210;
    for (let x = offset; x < W; x += 240) {
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x, y + 64);
      ctx.stroke();
    }
  }
}

function drawFloorAndRug(ctx, W, H) {
  const g = ctx.createLinearGradient(0, 480, 0, H);
  g.addColorStop(0, PALETTE.floorLight);
  g.addColorStop(1, PALETTE.floorDark);
  ctx.fillStyle = g;
  ctx.fillRect(0, 480, W, H - 480);
  // Floorboards.
  ctx.strokeStyle = 'rgba(0,0,0,0.3)';
  ctx.lineWidth = 2;
  for (let x = 40; x < W; x += 130) {
    ctx.beginPath();
    ctx.moveTo(x, 480);
    ctx.lineTo(x - 30, H);
    ctx.stroke();
  }
  // The rug: deep red with a gold border, under the lantern's light.
  ctx.fillStyle = PALETTE.rugRed;
  roundRect(ctx, 380, 520, 520, 100, 12);
  ctx.fill();
  ctx.strokeStyle = PALETTE.rugGold;
  ctx.lineWidth = 5;
  roundRect(ctx, 394, 532, 492, 76, 8);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(201,151,63,0.6)';
  ctx.lineWidth = 2;
  roundRect(ctx, 430, 548, 420, 44, 6);
  ctx.stroke();
}

function drawBeams(ctx, W) {
  ctx.fillStyle = PALETTE.woodDark;
  ctx.fillRect(0, 0, W, 34);
  ctx.fillStyle = PALETTE.wood;
  ctx.fillRect(0, 34, W, 8);
  // Two posts framing the scene.
  ctx.fillStyle = PALETTE.woodDark;
  ctx.fillRect(330, 42, 26, 440);
  ctx.fillRect(924, 42, 26, 440);
  ctx.fillStyle = PALETTE.woodLight;
  ctx.fillRect(330, 42, 6, 440);
  ctx.fillRect(924, 42, 6, 440);
}

// --- the round window: the storm and the ship ------------------------------

function drawWindow(ctx, progress, time) {
  const cx = 800;
  const cy = 190;
  const r = 96;

  // Brass ring and rivets.
  ctx.fillStyle = PALETTE.brass;
  ctx.beginPath();
  ctx.arc(cx, cy, r + 12, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = PALETTE.brassBright;
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    ctx.beginPath();
    ctx.arc(cx + Math.cos(a) * (r + 6), cy + Math.sin(a) * (r + 6), 3, 0, Math.PI * 2);
    ctx.fill();
  }

  // The sea at night, lit by lightning now and then.
  const flash = lightningFlash(time);
  const sky = ctx.createLinearGradient(cx, cy - r, cx, cy + r);
  sky.addColorStop(0, flash ? '#5a6d8a' : PALETTE.seaNight);
  sky.addColorStop(1, PALETTE.seaStorm);
  ctx.fillStyle = sky;
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.clip();

  // Moon, half-hidden by cloud.
  ctx.fillStyle = '#e8e2c8';
  ctx.beginPath();
  ctx.arc(cx - 42, cy - 48, 16, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = flash ? '#7d8aa0' : PALETTE.seaNight;
  ctx.beginPath();
  ctx.arc(cx - 36, cy - 52, 14, 0, Math.PI * 2);
  ctx.fill();

  // Waves.
  ctx.strokeStyle = PALETTE.foam;
  ctx.lineWidth = 3;
  ctx.globalAlpha = 0.8;
  for (let i = 0; i < 3; i++) {
    const wy = cy + 30 + i * 22;
    ctx.beginPath();
    for (let x = cx - r; x <= cx + r; x += 8) {
      const y = wy + Math.sin(x * 0.05 + time * 0.002 + i * 2) * 5;
      if (x === cx - r) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
  ctx.globalAlpha = 1;

  // The Merryweather, sails down, running before the storm.
  drawShip(ctx, cx + 8, cy + 42, progress);
  // Rain streaks on the glass.
  ctx.strokeStyle = 'rgba(207,227,234,0.35)';
  ctx.lineWidth = 1;
  for (let i = 0; i < 14; i++) {
    const rx = cx - r + ((i * 37 + time * 0.05) % (r * 2));
    const ry = cy - r + ((i * 53) % (r * 2));
    ctx.beginPath();
    ctx.moveTo(rx, ry);
    ctx.lineTo(rx - 4, ry + 14);
    ctx.stroke();
  }
  // Window crossbars.
  ctx.strokeStyle = PALETTE.brass;
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(cx - r, cy);
  ctx.lineTo(cx + r, cy);
  ctx.moveTo(cx, cy - r);
  ctx.lineTo(cx, cy + r);
  ctx.stroke();
  ctx.restore();

  // When the lamp is lit, its beam sweeps out of the window.
  if (progress.lampLit) drawBeam(ctx, cx, cy, time);
}

function lightningFlash(time) {
  // A flash every ~7 seconds, lasting a blink.
  const cycle = (time % 7000) / 7000;
  return cycle > 0.9 && cycle < 0.94;
}

function drawShip(ctx, x, y, progress) {
  ctx.save();
  ctx.translate(x, y);
  // Hull.
  ctx.fillStyle = '#1a1a22';
  ctx.beginPath();
  ctx.moveTo(-34, 0);
  ctx.lineTo(34, 0);
  ctx.lineTo(24, 14);
  ctx.lineTo(-24, 14);
  ctx.closePath();
  ctx.fill();
  // Mast and furled sail.
  ctx.fillStyle = '#1a1a22';
  ctx.fillRect(-2, -34, 4, 36);
  ctx.fillStyle = progress.won ? '#f2c14e' : '#8a8a92';
  ctx.beginPath();
  ctx.moveTo(-2, -30);
  ctx.lineTo(22, -18);
  ctx.lineTo(-2, -12);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawBeam(ctx, cx, cy, time) {
  const sweep = Math.sin(time * 0.0006) * 0.5;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(sweep);
  const g = ctx.createLinearGradient(0, 0, 340, 0);
  g.addColorStop(0, 'rgba(255,217,122,0.85)');
  g.addColorStop(1, 'rgba(255,217,122,0)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(0, -14);
  ctx.lineTo(340, -70);
  ctx.lineTo(340, 70);
  ctx.lineTo(0, 14);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

// --- the chart cabinet ------------------------------------------------------

function drawCabinet(ctx, progress) {
  const x = 950;
  const y = 300;
  const w = 190;
  const h = 260;

  ctx.fillStyle = PALETTE.wood;
  roundRect(ctx, x, y, w, h, 6);
  ctx.fill();
  ctx.strokeStyle = PALETTE.woodDark;
  ctx.lineWidth = 4;
  roundRect(ctx, x, y, w, h, 6);
  ctx.stroke();

  // Shelves of rolled charts and a brass compass.
  ctx.fillStyle = PALETTE.woodDark;
  ctx.fillRect(x + 14, y + 90, w - 28, 8);
  ctx.fillRect(x + 14, y + 170, w - 28, 8);
  ctx.fillStyle = '#d8cdb4';
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    ctx.arc(x + 40 + i * 34, y + 78, 10, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = PALETTE.brass;
  ctx.beginPath();
  ctx.arc(x + 150, y + 60, 16, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#2e2a33';
  ctx.beginPath();
  ctx.arc(x + 150, y + 60, 11, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = PALETTE.brassBright;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x + 150, y + 60);
  ctx.lineTo(x + 158, y + 52);
  ctx.stroke();

  // The drawer: shut, or open with the tide chart spilling out.
  ctx.fillStyle = PALETTE.woodLight;
  roundRect(ctx, x + 16, y + 190, w - 32, 52, 4);
  ctx.fill();
  ctx.strokeStyle = PALETTE.woodDark;
  ctx.lineWidth = 3;
  roundRect(ctx, x + 16, y + 190, w - 32, 52, 4);
  ctx.stroke();
  if (progress.chartRead) {
    // The open drawer and the chart itself, unrolled below it.
    ctx.fillStyle = '#efe3c2';
    roundRect(ctx, x - 30, y + 196, 120, 70, 3);
    ctx.fill();
    ctx.fillStyle = '#3a2f26';
    ctx.font = 'bold 13px Georgia, serif';
    ctx.fillText('HIGH TIDE', x - 18, y + 222);
    ctx.fillText('AT NINE', x - 18, y + 240);
    ctx.strokeStyle = '#7a2e2e';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x - 18, y + 250);
    ctx.lineTo(x + 70, y + 250);
    ctx.stroke();
  } else {
    // Brass keyhole, waiting for the key.
    ctx.fillStyle = PALETTE.brass;
    ctx.beginPath();
    ctx.arc(x + w / 2, y + 216, 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#1c1410';
    ctx.beginPath();
    ctx.arc(x + w / 2, y + 214, 3, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillRect(x + w / 2 - 2, y + 214, 4, 8);
  }
}

// --- the great lantern ------------------------------------------------------

function drawLantern(ctx, progress, time) {
  const cx = 545;
  const top = 118;
  // Chain from the beam.
  ctx.strokeStyle = '#1c1410';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(cx, 42);
  ctx.lineTo(cx, top);
  ctx.stroke();

  // Warm halo while the wick burns.
  if (progress.oiled || progress.lampLit) {
    const flicker = 0.75 + Math.sin(time * 0.011) * 0.08 + Math.sin(time * 0.023) * 0.05;
    const halo = ctx.createRadialGradient(cx, top + 90, 10, cx, top + 90, 260 * flicker);
    halo.addColorStop(0, 'rgba(255,217,122,0.5)');
    halo.addColorStop(1, 'rgba(255,217,122,0)');
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(cx, top + 90, 260, 0, Math.PI * 2);
    ctx.fill();
  }

  // Brass body.
  ctx.fillStyle = PALETTE.brass;
  ctx.beginPath();
  ctx.moveTo(cx - 42, top + 40);
  ctx.lineTo(cx + 42, top + 40);
  ctx.lineTo(cx + 34, top + 150);
  ctx.lineTo(cx - 34, top + 150);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = PALETTE.brassBright;
  ctx.fillRect(cx - 42, top + 36, 84, 8);
  ctx.fillRect(cx - 34, top + 150, 68, 8);

  // Glass and flame.
  if (progress.oiled || progress.lampLit) {
    ctx.fillStyle = 'rgba(255,217,122,0.95)';
    ctx.beginPath();
    ctx.ellipse(cx, top + 100, 20, 42, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#fff3c4';
    ctx.beginPath();
    ctx.ellipse(cx, top + 104, 9, 26, 0, 0, Math.PI * 2);
    ctx.fill();
  } else {
    ctx.fillStyle = 'rgba(40,44,54,0.9)';
    roundRect(ctx, cx - 26, top + 56, 52, 82, 6);
    ctx.fill();
    ctx.strokeStyle = 'rgba(207,227,234,0.4)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(cx - 14, top + 60);
    ctx.lineTo(cx - 8, top + 132);
    ctx.stroke();
  }

  // The lamp's cap and finial.
  ctx.fillStyle = PALETTE.brass;
  ctx.beginPath();
  ctx.moveTo(cx - 30, top + 40);
  ctx.lineTo(cx + 30, top + 40);
  ctx.lineTo(cx + 16, top + 12);
  ctx.lineTo(cx - 16, top + 12);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.arc(cx, top + 8, 8, 0, Math.PI * 2);
  ctx.fill();
}

// --- fireplace, table, books -------------------------------------------------

function drawFireplace(ctx, time) {
  const x = 60;
  const y = 380;
  ctx.fillStyle = '#241f28';
  roundRect(ctx, x, y, 170, 180, 8);
  ctx.fill();
  ctx.fillStyle = '#17131a';
  roundRect(ctx, x + 26, y + 60, 118, 120, 6);
  ctx.fill();
  // Low embers, always burning.
  const flicker = 0.8 + Math.sin(time * 0.009) * 0.2;
  ctx.fillStyle = `rgba(214,106,42,${0.75 * flicker})`;
  ctx.beginPath();
  ctx.ellipse(x + 85, y + 150, 34, 18, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = `rgba(242,193,78,${0.8 * flicker})`;
  ctx.beginPath();
  ctx.ellipse(x + 85, y + 146, 18, 10, 0, 0, Math.PI * 2);
  ctx.fill();
  // Mantel: a shell, a candle, Marlow's pipe.
  ctx.fillStyle = PALETTE.wood;
  ctx.fillRect(x - 8, y - 6, 186, 16);
  ctx.fillStyle = '#e8e2c8';
  ctx.beginPath();
  ctx.arc(x + 40, y - 24, 12, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#f4ead8';
  ctx.fillRect(x + 120, y - 34, 8, 30);
}

function drawTableAndBooks(ctx) {
  // A small table under the window with Marlow's logbook.
  ctx.fillStyle = PALETTE.woodDark;
  ctx.fillRect(700, 330, 200, 12);
  ctx.fillRect(716, 342, 10, 90);
  ctx.fillRect(874, 342, 10, 90);
  ctx.fillStyle = '#7a2e2e';
  roundRect(ctx, 740, 306, 90, 24, 3);
  ctx.fill();
  ctx.fillStyle = '#efe3c2';
  ctx.fillRect(746, 310, 78, 16);
  ctx.strokeStyle = '#3a2f26';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(752, 316);
  ctx.lineTo(818, 316);
  ctx.moveTo(752, 321);
  ctx.lineTo(810, 321);
  ctx.stroke();
}

// --- hotspot glows: each usable thing announces itself -----------------------

function drawHotspotGlows(ctx, progress, time) {
  const pulse = 0.5 + Math.sin(time * 0.003) * 0.25;
  for (const spot of HOTSPOTS) {
    // A hotspot that has served its purpose stops glowing.
    if (spot.id === 'lantern' && progress.lampLit) continue;
    if (spot.id === 'cabinet' && progress.chartRead) continue;
    const r = spot.rect;
    ctx.save();
    ctx.strokeStyle = `rgba(242,193,78,${pulse})`;
    ctx.lineWidth = 3;
    ctx.setLineDash([10, 8]);
    ctx.lineDashOffset = -time * 0.02;
    roundRect(ctx, r.x - 8, r.y - 8, r.w + 16, r.h + 16, 14);
    ctx.stroke();
    ctx.restore();
    // Brass rivet at the top corner, like a label pin.
    ctx.fillStyle = PALETTE.brassBright;
    ctx.beginPath();
    ctx.arc(r.x + r.w - 6, r.y + 6, 4, 0, Math.PI * 2);
    ctx.fill();
  }
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}
