// The Last Light of Gull Rock — the dialogue box.
// One job: show one spoken line at a time, wrapped, with its speaker's name.

const DIALOGUE = {
  box: { x: 190, y: 470, w: 900, h: 118 },
  maxCharsPerLine: 86,
};

function drawDialogue(ctx, line, time) {
  if (!line) return;
  const box = DIALOGUE.box;

  // Panel with a brass edge and a soft drop shadow.
  ctx.fillStyle = 'rgba(0,0,0,0.4)';
  roundRect(ctx, box.x + 4, box.y + 5, box.w, box.h, 10);
  ctx.fill();
  ctx.fillStyle = PALETTE.panel;
  roundRect(ctx, box.x, box.y, box.w, box.h, 10);
  ctx.fill();
  ctx.strokeStyle = PALETTE.panelEdge;
  ctx.lineWidth = 2;
  roundRect(ctx, box.x, box.y, box.w, box.h, 10);
  ctx.stroke();

  // Speaker's name tab.
  const speaker = line.split(':')[0];
  ctx.fillStyle = PALETTE.brass;
  roundRect(ctx, box.x + 18, box.y - 14, speaker.length * 9 + 28, 26, 6);
  ctx.fill();
  ctx.fillStyle = '#1c1410';
  ctx.font = 'bold 14px Georgia, serif';
  ctx.fillText(speaker, box.x + 32, box.y + 4);

  // The words, wrapped.
  ctx.fillStyle = PALETTE.ink;
  ctx.font = '17px Georgia, serif';
  const words = wrapDialogue(line, DIALOGUE.maxCharsPerLine);
  for (let i = 0; i < words.length; i++) {
    ctx.fillText(words[i], box.x + 24, box.y + 34 + i * 24);
  }

  // A blinking "click to continue" mark, bottom right.
  if (Math.floor(time / 500) % 2 === 0) {
    ctx.fillStyle = PALETTE.brassBright;
    ctx.font = '13px Georgia, serif';
    ctx.fillText('click to continue ▸', box.x + box.w - 150, box.y + box.h - 12);
  }
}

// Wrap a dialogue line on word boundaries; the speaker prefix is dropped
// from the body because the name tab already shows it.
function wrapDialogue(line, maxChars) {
  const body = line.includes(':') ? line.slice(line.indexOf(':') + 1).trim() : line;
  const words = body.split(' ');
  const lines = [];
  let current = '';
  for (const word of words) {
    if ((current + ' ' + word).trim().length > maxChars && current.length > 0) {
      lines.push(current.trim());
      current = word;
    } else {
      current = (current + ' ' + word).trim();
    }
  }
  if (current.length > 0) lines.push(current);
  return lines.slice(0, 3);
}

// The ending banner: drawn over the scene when the night is won.
function drawEnding(ctx, progress, time) {
  if (!progress.won) return;
  ctx.fillStyle = 'rgba(10, 8, 16, 0.55)';
  ctx.fillRect(0, 0, GULL.width, GULL.sceneBottom);

  const pulse = 0.85 + Math.sin(time * 0.002) * 0.15;
  ctx.fillStyle = `rgba(255,217,122,${pulse})`;
  ctx.font = 'bold 54px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('THE MERRYWEATHER TURNS', GULL.width / 2, 250);
  ctx.fillStyle = PALETTE.ink;
  ctx.font = 'italic 26px Georgia, serif';
  ctx.fillText('Gull Rock shines again — and Wren is the keeper now.', GULL.width / 2, 300);
  ctx.font = '20px Georgia, serif';
  ctx.fillText('The End — thank you for playing. Press R to keep the light another night.', GULL.width / 2, 350);
  ctx.textAlign = 'left';
}
