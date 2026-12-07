// The Last Light of Gull Rock — the people in the room.
// One job: draw Wren and Old Marlow so each reads by silhouette.

function drawCharacters(ctx, progress, time) {
  drawWren(ctx, time);
  drawMarlow(ctx, progress, time);
}

// Wren, the apprentice: green coat, red scarf, hair tied back, standing
// by the lantern with one hand shading her eyes toward the window.
function drawWren(ctx, time) {
  const x = 400;
  const ground = 560;
  const sway = Math.sin(time * 0.0012) * 2;

  ctx.save();
  ctx.translate(x + sway, ground);

  // Shadow.
  ctx.fillStyle = 'rgba(0,0,0,0.35)';
  ctx.beginPath();
  ctx.ellipse(0, 2, 52, 10, 0, 0, Math.PI * 2);
  ctx.fill();

  // Coat: a long green shape, wide at the hem.
  ctx.fillStyle = PALETTE.coat;
  ctx.beginPath();
  ctx.moveTo(-26, -118);
  ctx.quadraticCurveTo(-34, -40, -30, 0);
  ctx.lineTo(30, 0);
  ctx.quadraticCurveTo(34, -40, 26, -118);
  ctx.closePath();
  ctx.fill();
  // Coat hem and buttons.
  ctx.strokeStyle = '#2c4436';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(-30, -6);
  ctx.lineTo(30, -6);
  ctx.stroke();
  ctx.fillStyle = PALETTE.brassBright;
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    ctx.arc(0, -100 + i * 22, 3, 0, Math.PI * 2);
    ctx.fill();
  }

  // Arm raised toward the window.
  ctx.strokeStyle = PALETTE.coat;
  ctx.lineWidth = 14;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(18, -104);
  ctx.quadraticCurveTo(48, -120, 62, -142);
  ctx.stroke();
  // Hand.
  ctx.fillStyle = PALETTE.skin;
  ctx.beginPath();
  ctx.arc(64, -144, 8, 0, Math.PI * 2);
  ctx.fill();

  // Head and hair.
  ctx.fillStyle = PALETTE.skin;
  ctx.beginPath();
  ctx.arc(0, -146, 24, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#3a2a1c';
  ctx.beginPath();
  ctx.arc(0, -152, 25, Math.PI, Math.PI * 2);
  ctx.fill();
  // Hair tied back.
  ctx.fillStyle = '#3a2a1c';
  ctx.beginPath();
  ctx.ellipse(-24, -138, 8, 20, 0.4, 0, Math.PI * 2);
  ctx.fill();

  // The red scarf: the silhouette's one bright mark.
  ctx.fillStyle = PALETTE.scarf;
  ctx.beginPath();
  ctx.moveTo(-22, -126);
  ctx.quadraticCurveTo(0, -112, 22, -126);
  ctx.lineTo(18, -112);
  ctx.quadraticCurveTo(0, -100, -18, -112);
  ctx.closePath();
  ctx.fill();
  // Scarf tail, fluttering in the draught from the window.
  const flutter = Math.sin(time * 0.004) * 6;
  ctx.beginPath();
  ctx.moveTo(-16, -116);
  ctx.quadraticCurveTo(-34, -100 + flutter, -30, -78 + flutter);
  ctx.quadraticCurveTo(-18, -92, -12, -108);
  ctx.closePath();
  ctx.fill();

  // Boots.
  ctx.fillStyle = '#241a12';
  ctx.fillRect(-26, -4, 20, 8);
  ctx.fillRect(6, -4, 20, 8);

  ctx.restore();
}

// Old Marlow: seated on a stool by the fire, grey beard to his belt,
// a blanket over his knees, a pipe that never quite goes out.
function drawMarlow(ctx, progress, time) {
  const x = 1115;
  const ground = 600;
  const breathe = Math.sin(time * 0.0009) * 2;

  ctx.save();
  ctx.translate(x, ground);

  // Shadow.
  ctx.fillStyle = 'rgba(0,0,0,0.35)';
  ctx.beginPath();
  ctx.ellipse(0, 2, 56, 10, 0, 0, Math.PI * 2);
  ctx.fill();

  // Stool.
  ctx.fillStyle = PALETTE.woodDark;
  ctx.fillRect(-34, -52, 68, 10);
  ctx.fillRect(-28, -42, 8, 44);
  ctx.fillRect(20, -42, 8, 44);

  // Blanket over the knees.
  ctx.fillStyle = '#5a3a5a';
  ctx.beginPath();
  ctx.moveTo(-30, -52);
  ctx.quadraticCurveTo(-38, -10, -30, 0);
  ctx.lineTo(34, 0);
  ctx.quadraticCurveTo(38, -14, 30, -52);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = PALETTE.rugGold;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-32, -26);
  ctx.lineTo(32, -26);
  ctx.stroke();

  // Body: a heavy brown coat, shoulders rounded by forty winters.
  ctx.fillStyle = '#5d4630';
  ctx.beginPath();
  ctx.moveTo(-30, -118);
  ctx.quadraticCurveTo(-38, -70, -30, -52);
  ctx.lineTo(30, -52);
  ctx.quadraticCurveTo(38, -70, 30, -118);
  ctx.closePath();
  ctx.fill();

  // Head.
  ctx.fillStyle = PALETTE.skin;
  ctx.beginPath();
  ctx.arc(0, -146 + breathe, 24, 0, Math.PI * 2);
  ctx.fill();
  // Bald head, white fringe.
  ctx.fillStyle = PALETTE.beard;
  ctx.beginPath();
  ctx.arc(-20, -150 + breathe, 8, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(20, -150 + breathe, 8, 0, Math.PI * 2);
  ctx.fill();
  // The beard: down to his belt, the thing the room knows him by.
  ctx.fillStyle = PALETTE.beard;
  ctx.beginPath();
  ctx.moveTo(-18, -138 + breathe);
  ctx.quadraticCurveTo(-24, -96, -12, -74 + breathe);
  ctx.quadraticCurveTo(0, -64 + breathe, 12, -74 + breathe);
  ctx.quadraticCurveTo(24, -96, 18, -138 + breathe);
  ctx.closePath();
  ctx.fill();

  // Bushy brows and a nose that has seen every storm.
  ctx.strokeStyle = PALETTE.beard;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(-16, -152 + breathe);
  ctx.lineTo(-6, -150 + breathe);
  ctx.moveTo(6, -150 + breathe);
  ctx.lineTo(16, -152 + breathe);
  ctx.stroke();

  // Pipe, with a curl of smoke that drifts up and fades.
  ctx.strokeStyle = '#2e2018';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(18, -128 + breathe);
  ctx.lineTo(34, -120 + breathe);
  ctx.stroke();
  ctx.fillStyle = '#2e2018';
  ctx.beginPath();
  ctx.arc(36, -118 + breathe, 6, 0, Math.PI * 2);
  ctx.fill();
  const smoke = (time * 0.0004) % 1;
  ctx.strokeStyle = `rgba(220,220,220,${0.5 * (1 - smoke)})`;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(36, -126 + breathe);
  ctx.quadraticCurveTo(44, -150 - smoke * 30, 38, -170 - smoke * 30);
  ctx.stroke();

  // After the win, Marlow lifts his hat — the one celebration he allows.
  if (progress.won) {
    ctx.fillStyle = '#3a2a1c';
    ctx.beginPath();
    ctx.ellipse(0, -168 + breathe, 26, 8, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillRect(-14, -186 + breathe, 28, 18);
  } else {
    // His flat cap, pulled low.
    ctx.fillStyle = '#3a2a1c';
    ctx.beginPath();
    ctx.ellipse(0, -166 + breathe, 27, 9, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
}
