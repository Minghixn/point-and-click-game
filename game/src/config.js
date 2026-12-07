// The Last Light of Gull Rock — canvas size, palette and hotspot geometry.
// One job: every number the rest of the game lays itself out from.

const GULL = {
  width: 1280,
  height: 720,
  sceneBottom: 640, // the painted scene ends here; the inventory strip is below
  inventoryTop: 640,
};

// Painted palette: dusk inside a stone lighthouse cottage.
const PALETTE = {
  wallDark: '#2e2a33',
  wallLight: '#4a4238',
  floorDark: '#3a2f26',
  floorLight: '#5d4a35',
  woodDark: '#4a3220',
  wood: '#6b4a2a',
  woodLight: '#8a6537',
  brass: '#c9973f',
  brassBright: '#f2c14e',
  lampGlow: '#ffd97a',
  seaNight: '#16283e',
  seaStorm: '#1d3a52',
  foam: '#cfe3ea',
  rugRed: '#7a2e2e',
  rugGold: '#c9973f',
  scarf: '#b23a2e',
  coat: '#3d5a4a',
  beard: '#d8d2c4',
  skin: '#e8c39a',
  ink: '#f4ead8',
  inkDim: '#c9bda6',
  panel: 'rgba(18, 14, 20, 0.88)',
  panelEdge: '#8a6537',
};

// Hotspot rectangles in scene coordinates. Each one is drawn to look usable:
// a warm rim, a small brass rivet, and a pulsing glow while it still matters.
const HOTSPOTS = [
  {
    id: 'lantern',
    label: 'The Great Lantern',
    rect: { x: 470, y: 120, w: 150, h: 210 },
    hint: 'The great brass lantern. Cold and dark.',
  },
  {
    id: 'cabinet',
    label: 'The Chart Cabinet',
    rect: { x: 950, y: 300, w: 190, h: 260 },
    hint: 'An oak cabinet, its drawer shut tight.',
  },
  {
    id: 'window',
    label: 'The Round Window',
    rect: { x: 700, y: 90, w: 200, h: 200 },
    hint: 'A round window on the storm and the sea.',
  },
  {
    id: 'marlow',
    label: 'Old Marlow',
    rect: { x: 1050, y: 380, w: 130, h: 230 },
    hint: 'Old Marlow, keeper of Gull Rock for forty years.',
  },
];

// Inventory slots, left to right in the strip. Both objects are carried from
// the start, so the strip always shows two objects, as the game promises.
const INVENTORY = [
  { id: 'key', label: 'Brass Key', key: '1' },
  { id: 'oil', label: 'Oil Can', key: '2' },
];

const SLOT = { w: 120, h: 64, gap: 16, y: 648 };
