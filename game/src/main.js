// The Last Light of Gull Rock — the game itself.
// One job: hold the night's state, run the frame loop, and wire the pieces
// together. No network, no assets: everything on screen is drawn by canvas.

const game = {
  canvas: null,
  ctx: null,
  progress: freshProgress(),
  dialogue: MARLOW_LINES.greeting,
  selectedId: null,
  hovered: null,
  focusedIndex: -1,
  mouse: { x: 0, y: 0 },
  showHelp: false,
  startedAt: Date.now(),
};

function startGame() {
  game.canvas = document.getElementById('stage');
  game.ctx = game.canvas.getContext('2d');
  applyShotPreset();
  bindKeyboard(game);
  bindMouse(game.canvas, game);
  requestAnimationFrame(frame);
}

// A ?shot=1..4 query sets the night to a fixed moment, so the game's own
// screenshots can be taken of a real state instead of a staged one.
// 1: the greeting. 2: the lantern oiled. 3: the chart read. 4: the night won.
function applyShotPreset() {
  const shot = new URLSearchParams(window.location.search).get('shot');
  if (shot === '2') {
    game.progress.oiled = true;
    game.dialogue =
      'Wren: "Oil in the reservoir, wick trimmed. The lantern is ready — she only wants a flame now."';
  } else if (shot === '3') {
    game.progress.oiled = true;
    game.progress.chartRead = true;
    game.dialogue = HINT_LINES.cabinetOpen;
  } else if (shot === '4') {
    game.progress.oiled = true;
    game.progress.chartRead = true;
    game.progress.lookedOut = true;
    game.progress.lampLit = true;
    game.progress.won = true;
    game.dialogue = MARLOW_LINES.afterWin;
  }
}

function frame(time) {
  const ctx = game.ctx;
  ctx.clearRect(0, 0, GULL.width, GULL.height);
  drawScene(ctx, game.progress, time);
  drawCharacters(ctx, game.progress, time);
  drawTitleBar(ctx, game.progress);
  drawDialogue(ctx, game.dialogue, time);
  drawInventory(ctx, game.selectedId, game.progress);
  drawEnding(ctx, game.progress, time);
  drawFocusRing(ctx, game);
  drawCursorLabel(ctx, game.hovered, game.selectedId, game.mouse);
  if (game.showHelp) drawHelp(ctx);
  requestAnimationFrame(frame);
}

// The title bar: the game's name and the night's standing, always visible.
function drawTitleBar(ctx, progress) {
  ctx.fillStyle = 'rgba(18,14,20,0.72)';
  ctx.fillRect(0, 0, GULL.width, 40);
  ctx.fillStyle = PALETTE.brassBright;
  ctx.font = 'bold 20px Georgia, serif';
  ctx.fillText(STORY.title, 20, 27);
  ctx.fillStyle = PALETTE.inkDim;
  ctx.font = '15px Georgia, serif';
  ctx.textAlign = 'right';
  ctx.fillText(nightStatus(progress), GULL.width - 20, 26);
  ctx.textAlign = 'left';
}

function drawHelp(ctx) {
  ctx.fillStyle = 'rgba(18,14,20,0.92)';
  roundRect(ctx, 340, 180, 600, 220, 12);
  ctx.fill();
  ctx.strokeStyle = PALETTE.brass;
  ctx.lineWidth = 2;
  roundRect(ctx, 340, 180, 600, 220, 12);
  ctx.stroke();
  ctx.fillStyle = PALETTE.ink;
  ctx.font = 'bold 20px Georgia, serif';
  ctx.fillText('How to keep the light', 370, 220);
  ctx.font = '16px Georgia, serif';
  const lines = [
    'Click a glowing thing to look at it, talk to it, or open it.',
    'Click the Brass Key or the Oil Can, then click where to use it.',
    'Oil the lantern. Read the tide chart. Watch the sea from the window.',
    'When all three are done, look out the window once more and light the lamp.',
    'Tab walks the hotspots, Enter uses one, 1 and 2 pick objects, R restarts.',
  ];
  for (let i = 0; i < lines.length; i++) ctx.fillText(lines[i], 370, 252 + i * 26);
}

// --- actions the input layer calls ------------------------------------------

game.setMouse = function (x, y) {
  game.mouse = { x, y };
};

game.setHovered = function (spot) {
  game.hovered = spot;
};

game.clearSelection = function () {
  game.selectedId = null;
};

game.toggleItem = function (itemId) {
  game.selectedId = game.selectedId === itemId ? null : itemId;
};

game.cycleFocus = function () {
  game.focusedIndex = (game.focusedIndex + 1) % HOTSPOTS.length;
  game.hovered = HOTSPOTS[game.focusedIndex];
};

game.activateFocused = function () {
  const spot = HOTSPOTS[game.focusedIndex];
  if (spot) game.useHotspot(spot.id);
  else game.cycleFocus();
};

game.toggleHelp = function () {
  game.showHelp = !game.showHelp;
};

game.restart = function () {
  game.progress = freshProgress();
  game.dialogue = MARLOW_LINES.greeting;
  game.selectedId = null;
  game.focusedIndex = -1;
};

// A click: an inventory slot picks an object; a hotspot uses the held
// object, or is touched with empty hands; the dialogue box dismisses.
game.clickAt = function (px, py) {
  if (game.progress.won) {
    // On the ending screen, any click starts the night again.
    if (py < GULL.sceneBottom) {
      game.restart();
      return;
    }
  }
  const slot = slotAt(px, py);
  if (slot) {
    game.toggleItem(slot);
    return;
  }
  const box = DIALOGUE.box;
  if (game.dialogue && px >= box.x && px <= box.x + box.w && py >= box.y && py <= box.y + box.h) {
    // Clicking the dialogue box itself only closes the line when it is a
    // plain hint; Marlow's greeting stays until the player moves on.
    return;
  }
  const spot = hotspotAt(px, py);
  if (spot) game.useHotspot(spot.id);
};

game.useHotspot = function (hotspotId) {
  let result;
  if (game.selectedId) {
    result = useItemOn(game.selectedId, hotspotId, game.progress);
    game.selectedId = null;
  } else {
    result = touchHotspot(hotspotId, game.progress);
  }
  game.progress = result.progress;
  game.dialogue = result.line;
};

// The keyboard focus ring: the focused hotspot gets a solid brass frame.
function drawFocusRing(ctx, state) {
  if (state.focusedIndex < 0) return;
  const r = HOTSPOTS[state.focusedIndex].rect;
  ctx.save();
  ctx.strokeStyle = PALETTE.brassBright;
  ctx.lineWidth = 4;
  roundRect(ctx, r.x - 8, r.y - 8, r.w + 16, r.h + 16, 14);
  ctx.stroke();
  ctx.restore();
}

// A small handle for play-testing: the page's own state, readable from the
// console or a headless browser, so a test can prove the game really plays.
window.GAME = game;

document.addEventListener('DOMContentLoaded', startGame);
