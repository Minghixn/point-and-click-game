// The Last Light of Gull Rock — the inventory strip.
// One job: the two objects Wren carries, drawn, selected and used.

function inventorySlotRect(index) {
  const x = 24 + index * (SLOT.w + SLOT.gap);
  return { x, y: SLOT.y, w: SLOT.w, h: SLOT.h };
}

function drawInventory(ctx, selectedId, progress) {
  // The strip itself: dark leather, brass edge.
  ctx.fillStyle = '#1c1410';
  ctx.fillRect(0, GULL.inventoryTop, GULL.width, GULL.height - GULL.inventoryTop);
  ctx.fillStyle = PALETTE.panelEdge;
  ctx.fillRect(0, GULL.inventoryTop, GULL.width, 3);

  ctx.fillStyle = PALETTE.inkDim;
  ctx.font = 'italic 15px Georgia, serif';
  ctx.fillText('Wren’s satchel — click an object, then click where to use it.', 200, GULL.inventoryTop + 28);

  // Keyboard hints on the right.
  ctx.fillStyle = PALETTE.inkDim;
  ctx.font = '13px Georgia, serif';
  ctx.textAlign = 'right';
  ctx.fillText('Tab: next hotspot   Enter: use   1/2: pick object   Esc: put away   R: start again', GULL.width - 24, GULL.inventoryTop + 28);
  ctx.fillText('Click a hotspot, or talk to Marlow.', GULL.width - 24, GULL.inventoryTop + 52);
  ctx.textAlign = 'left';

  for (let i = 0; i < INVENTORY.length; i++) {
    drawSlot(ctx, INVENTORY[i], inventorySlotRect(i), selectedId === INVENTORY[i].id, progress);
  }
}

function drawSlot(ctx, item, rect, selected, progress) {
  ctx.fillStyle = selected ? '#3a2f1c' : '#2a2118';
  roundRect(ctx, rect.x, rect.y, rect.w, rect.h, 8);
  ctx.fill();
  ctx.strokeStyle = selected ? PALETTE.brassBright : PALETTE.panelEdge;
  ctx.lineWidth = selected ? 3 : 2;
  roundRect(ctx, rect.x, rect.y, rect.w, rect.h, 8);
  ctx.stroke();

  if (item.id === 'key') drawBrassKey(ctx, rect.x + 26, rect.y + 32);
  if (item.id === 'oil') drawOilCan(ctx, rect.x + 26, rect.y + 32);

  ctx.fillStyle = selected ? PALETTE.brassBright : PALETTE.ink;
  ctx.font = 'bold 14px Georgia, serif';
  ctx.fillText(item.label, rect.x + 52, rect.y + 28);
  ctx.fillStyle = PALETTE.inkDim;
  ctx.font = '12px Georgia, serif';

  // Used-up marks: the key stays (it is Marlow's), the oil can empties
  // once the lantern drinks. A status line replaces the key hint below it.
  if (item.id === 'oil' && progress.oiled) {
    ctx.fillStyle = 'rgba(28,20,16,0.55)';
    roundRect(ctx, rect.x, rect.y, rect.w, rect.h, 8);
    ctx.fill();
    ctx.fillStyle = PALETTE.inkDim;
    ctx.font = 'italic 13px Georgia, serif';
    ctx.fillText('empty', rect.x + 52, rect.y + 48);
  } else if (item.id === 'key' && progress.chartRead) {
    ctx.fillStyle = PALETTE.inkDim;
    ctx.font = 'italic 13px Georgia, serif';
    ctx.fillText('drawer open', rect.x + 52, rect.y + 48);
  } else {
    ctx.fillText(`[${item.key}]`, rect.x + 52, rect.y + 48);
  }
}

// A brass key: ring, shaft, two teeth.
function drawBrassKey(ctx, x, y) {
  ctx.strokeStyle = PALETTE.brassBright;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(x - 10, y, 9, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x - 1, y);
  ctx.lineTo(x + 22, y);
  ctx.moveTo(x + 14, y);
  ctx.lineTo(x + 14, y + 8);
  ctx.moveTo(x + 21, y);
  ctx.lineTo(x + 21, y + 8);
  ctx.stroke();
}

// An oil can: round body, long spout, handle.
function drawOilCan(ctx, x, y) {
  ctx.fillStyle = '#7a7d84';
  ctx.beginPath();
  ctx.ellipse(x, y + 4, 14, 12, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#565861';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(x + 10, y - 4);
  ctx.lineTo(x + 26, y - 14);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(x - 12, y - 4, 8, Math.PI * 0.6, Math.PI * 1.6);
  ctx.stroke();
  ctx.fillStyle = PALETTE.brass;
  ctx.fillRect(x - 3, y - 12, 6, 6);
}

// Which inventory slot, if any, holds this point.
function slotAt(px, py) {
  for (let i = 0; i < INVENTORY.length; i++) {
    const r = inventorySlotRect(i);
    if (px >= r.x && px <= r.x + r.w && py >= r.y && py <= r.y + r.h) return INVENTORY[i].id;
  }
  return null;
}
