// The Last Light of Gull Rock — story, dialogue and puzzle logic.
// One job: what happens when the player touches something, and what the
// people in the room say about it. Old Marlow remembers everything.

const STORY = {
  title: 'The Last Light of Gull Rock',
  intro: 'Storm night on Gull Rock. The great lamp is dark, and the ship Merryweather is an hour from the rocks.',
};

// Every line Marlow can say, picked by what the player has already done.
// He never repeats his first greeting once the work has begun.
const MARLOW_LINES = {
  greeting:
    'Marlow: "So. My last night, and the lamp is dark. You are the keeper now, Wren — oil the lantern, read the tide chart, and light her before the Merryweather comes."',
  afterOil:
    'Marlow: "There she smells — good oil, that. The wick will take a flame now. The chart, Wren. The chart tells you when the tide turns."',
  afterChart:
    'Marlow: "High tide at the bell of nine, and the Merryweather rides it in. Light the lamp, girl, and let her see us."',
  idle:
    'Marlow: "The lamp, the chart, the window. That is the whole of keeping, and the whole of it is tonight."',
  afterWin:
    'Marlow: "She turns! Look at her turn, Wren. Forty years I kept this light, and tonight it was yours."',
};

const HINT_LINES = {
  lanternDry:
    'Wren: "The lantern is dry as bone. It will not burn without oil — the oil can, in my satchel."',
  lanternReady:
    'Wren: "The lantern is oiled and ready. The tide chart says high tide at nine — I should look out the window."',
  lanternLit:
    'Wren: "The lamp is lit! Its beam is sweeping the sea."',
  cabinetLocked:
    'Wren: "Locked tight. The brass key in my satchel fits this drawer — Marlow gave it to me this morning."',
  cabinetOpen:
    'Wren: "The tide chart: HIGH TIDE AT THE BELL OF NINE. The Merryweather rides the tide in — I must light the lamp before nine."',
  windowEarly:
    'Wren: "Through the glass: the Merryweather, sails down, running before the storm. She cannot see the rocks in this dark."',
  windowReady:
    'Wren: "The Merryweather is close now. The lantern is oiled, the tide is known — it is time to light the lamp!"',
  keyOnLantern:
    'Wren: "A key will not light a lamp. The oil can, though — that is what the lantern is thirsty for."',
  oilOnCabinet:
    'Wren: "Oil on the cabinet? No. The drawer wants the brass key."',
  keyOnWindow:
    'Wren: "Nothing to unlock out there — only the sea, and the ship."',
  oilOnWindow:
    'Wren: "I will not oil the window. The lamp is what needs it."',
  wrongItem:
    'Wren: "That is not what this needs."',
};

// Fresh progress. Every flag is a fact the story can remember.
function freshProgress() {
  return {
    oiled: false,
    chartRead: false,
    lookedOut: false,
    lampLit: false,
    won: false,
    talked: false,
    moves: 0,
  };
}

// The one rule of the night: the lamp may only be lit once it is oiled, the
// tide is known, and Wren has seen the ship with her own eyes.
function readyToLight(progress) {
  return progress.oiled && progress.chartRead && progress.lookedOut;
}

// What Marlow says right now, given the night so far.
function marlowSays(progress) {
  if (progress.won) return MARLOW_LINES.afterWin;
  if (progress.chartRead) return MARLOW_LINES.afterChart;
  if (progress.oiled) return MARLOW_LINES.afterOil;
  if (progress.talked) return MARLOW_LINES.idle;
  return MARLOW_LINES.greeting;
}

// Use an inventory item on a hotspot. Returns the dialogue line to show and
// the new progress. Pure: it never touches the canvas.
function useItemOn(itemId, hotspotId, progress) {
  const next = { ...progress, moves: progress.moves + 1 };
  let line = HINT_LINES.wrongItem;

  if (hotspotId === 'lantern' && itemId === 'oil') {
    if (next.oiled) {
      line = next.lampLit ? HINT_LINES.lanternLit : HINT_LINES.lanternReady;
    } else {
      next.oiled = true;
      line =
        'Wren: "Oil in the reservoir, wick trimmed. The lantern is ready — she only wants a flame now."';
    }
  } else if (hotspotId === 'lantern' && itemId === 'key') {
    line = HINT_LINES.keyOnLantern;
  } else if (hotspotId === 'cabinet' && itemId === 'key') {
    if (next.chartRead) {
      line = HINT_LINES.cabinetOpen;
    } else {
      next.chartRead = true;
      line = HINT_LINES.cabinetOpen;
    }
  } else if (hotspotId === 'cabinet' && itemId === 'oil') {
    line = HINT_LINES.oilOnCabinet;
  } else if (hotspotId === 'window' && itemId === 'key') {
    line = HINT_LINES.keyOnWindow;
  } else if (hotspotId === 'window' && itemId === 'oil') {
    line = HINT_LINES.oilOnWindow;
  } else if (hotspotId === 'marlow') {
    line = marlowSays(next);
  }
  return { progress: next, line };
}

// Touch a hotspot with empty hands. Returns the line and the new progress.
function touchHotspot(hotspotId, progress) {
  const next = { ...progress, moves: progress.moves + 1 };
  let line = HINT_LINES.wrongItem;

  if (hotspotId === 'lantern') {
    if (next.lampLit) line = HINT_LINES.lanternLit;
    else if (next.oiled) line = HINT_LINES.lanternReady;
    else line = HINT_LINES.lanternDry;
  } else if (hotspotId === 'cabinet') {
    if (next.chartRead) line = HINT_LINES.cabinetOpen;
    else line = HINT_LINES.cabinetLocked;
  } else if (hotspotId === 'window') {
    next.lookedOut = true;
    if (readyToLight(next)) {
      next.lampLit = true;
      next.won = true;
      line =
        'Wren: "NOW — the lamp catches! Its beam sweeps the sea, and the Merryweather turns away from the rocks. Gull Rock is saved!"';
    } else if (next.oiled && next.chartRead) {
      line = HINT_LINES.windowReady;
    } else {
      line = HINT_LINES.windowEarly;
    }
  } else if (hotspotId === 'marlow') {
    next.talked = true;
    line = marlowSays(next);
  }
  return { progress: next, line };
}

// One-line status for the top bar, so the player always knows the night.
function nightStatus(progress) {
  if (progress.won) return 'The Merryweather is safe — Gull Rock shines again.';
  const done = [progress.oiled, progress.chartRead, progress.lookedOut].filter(Boolean).length;
  return `Night tasks: ${done} of 3 done — oil the lantern, read the chart, watch the sea.`;
}
