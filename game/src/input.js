// The Last Light of Gull Rock — mouse and keyboard.
// One job: turn clicks and keys into game actions, and make the cursor say
// what will answer back before the player commits to it.

// Which hotspot, if any, holds this point in the scene.
function hotspotAt(px, py) {
  for (const spot of HOTSPOTS) {
    const r = spot.rect;
    if (px >= r.x && px <= r.x + r.w && py >= r.y && py <= r.y + r.h) return spot;
  }
  return null;
}

// Mouse position in canvas pixels, whatever the page's zoom.
function canvasPoint(canvas, event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * GULL.width,
    y: ((event.clientY - rect.top) / rect.height) * GULL.height,
  };
}

// The cursor label: a small brass tag that follows the mouse and names the
// thing under it, so the player never clicks blind.
function drawCursorLabel(ctx, hovered, selectedId, mouse) {
  if (!hovered && !selectedId) return;
  const text = hovered
    ? selectedId
      ? `Use ${itemLabel(selectedId)} on ${hovered.label}`
      : hovered.label
    : `Holding: ${itemLabel(selectedId)}`;
  ctx.font = 'bold 14px Georgia, serif';
  const w = ctx.measureText(text).width + 20;
  let x = mouse.x + 16;
  let y = mouse.y + 14;
  if (x + w > GULL.width) x = mouse.x - w - 8;
  if (y + 30 > GULL.height) y = mouse.y - 34;
  ctx.fillStyle = 'rgba(18,14,20,0.92)';
  roundRect(ctx, x, y, w, 26, 6);
  ctx.fill();
  ctx.strokeStyle = PALETTE.brass;
  ctx.lineWidth = 1;
  roundRect(ctx, x, y, w, 26, 6);
  ctx.stroke();
  ctx.fillStyle = PALETTE.brassBright;
  ctx.fillText(text, x + 10, y + 18);
}

function itemLabel(itemId) {
  const item = INVENTORY.find((entry) => entry.id === itemId);
  return item ? item.label : itemId;
}

// Keyboard: Tab walks the hotspots, Enter uses the focused one, 1/2 pick
// an object, Esc puts it away, R starts the night again after the win.
function bindKeyboard(game) {
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Tab') {
      event.preventDefault();
      game.cycleFocus();
    } else if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      game.activateFocused();
    } else if (event.key === 'Escape') {
      game.clearSelection();
    } else if (event.key === '1' || event.key === '2') {
      const item = INVENTORY.find((entry) => entry.key === event.key);
      if (item) game.toggleItem(item.id);
    } else if (event.key.toLowerCase() === 'r') {
      game.restart();
    } else if (event.key.toLowerCase() === 'h') {
      game.toggleHelp();
    }
  });
}

// Mouse: hover tracks the hotspot under the cursor; a click on an inventory
// slot picks an object; a click on a hotspot uses it, or touches it.
function bindMouse(canvas, game) {
  canvas.addEventListener('mousemove', (event) => {
    const point = canvasPoint(canvas, event);
    game.setMouse(point.x, point.y);
    const spot = hotspotAt(point.x, point.y);
    game.setHovered(spot);
    canvas.style.cursor = spot || slotAt(point.x, point.y) ? 'pointer' : 'default';
  });

  canvas.addEventListener('click', (event) => {
    const point = canvasPoint(canvas, event);
    game.clickAt(point.x, point.y);
  });

  canvas.addEventListener('mouseleave', () => {
    game.setHovered(null);
  });
}
