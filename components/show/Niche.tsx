/*
 * Gold line-work of a painted ayvan niche: a pointed arch, a vase and a symmetric bouquet, drawn the way an embroiderer
 * transfers a mural to a pattern. Every path has pathLength=1, so a scrub can draw it with stroke-dashoffset 1 -> 0.
 * The static state (no JS, reduced motion) is fully drawn.
 */
const C = 150; // axis of symmetry

// a path and its mirror across the axis (paths are written for the left half, in absolute coordinates)
const mirror = (d: string) => d.replace(/(-?\d+(?:\.\d+)?) (-?\d+(?:\.\d+)?)/g, (_, x, y) => `${2 * C - Number(x)} ${y}`);

const leaf = (x: number, y: number, dx: number, dy: number) => {
  // an almond leaf from (x,y) towards (x+dx, y+dy)
  const nx = -dy * 0.32, ny = dx * 0.32;
  return `M${x} ${y} Q${x + dx / 2 + nx} ${y + dy / 2 + ny} ${x + dx} ${y + dy} Q${x + dx / 2 - nx} ${y + dy / 2 - ny} ${x} ${y}`;
};
const rosette = (x: number, y: number, r: number) => {
  // eight petals round a centre
  let d = `M${x + r * 0.35} ${y} A${r * 0.35} ${r * 0.35} 0 1 0 ${x - r * 0.35} ${y} A${r * 0.35} ${r * 0.35} 0 1 0 ${x + r * 0.35} ${y}`;
  for (let k = 0; k < 8; k++) {
    const a = (k * Math.PI) / 4, b = a + Math.PI / 8, c = a - Math.PI / 8;
    const p = (ang: number, rr: number) => `${(x + Math.cos(ang) * rr).toFixed(1)} ${(y + Math.sin(ang) * rr).toFixed(1)}`;
    d += ` M${p(c, r * 0.4)} Q${p(c, r * 1.05)} ${p(a, r)} Q${p(b, r * 1.05)} ${p(b, r * 0.4)}`;
  }
  return d;
};
const tulip = (x: number, y: number, s: number) =>
  `M${x} ${y} Q${x - s * 0.7} ${y - s * 0.4} ${x - s * 0.5} ${y - s * 1.3} Q${x - s * 0.2} ${y - s * 0.8} ${x} ${y - s * 1.5} Q${x + s * 0.2} ${y - s * 0.8} ${x + s * 0.5} ${y - s * 1.3} Q${x + s * 0.7} ${y - s * 0.4} ${x} ${y}`;

const ARCH = [
  'M24 392 V156 Q24 66 150 18 Q276 66 276 156 V392',
  'M42 392 V162 Q42 84 150 40 Q258 84 258 162 V392',
  'M8 392 V8 H292 V392',
];
const VASE = 'M126 380 H174 L168 368 Q196 346 192 312 Q188 286 166 278 Q172 268 162 258 H138 Q128 268 134 278 Q112 286 108 312 Q104 346 132 368 Z';
const VASE_BAND = 'M112 318 H188 M118 340 H182';
const LEFT_STEMS = [
  'M146 258 Q132 214 108 184',
  'M146 258 Q118 236 86 228',
  'M148 258 Q140 190 122 128',
];
const LEFT_LEAVES = [leaf(130, 226, -22, -6), leaf(114, 196, -16, 12), leaf(138, 182, -20, -14), leaf(100, 232, -14, 14)];
const LEFT_FLOWERS = [tulip(86, 228, 16), tulip(122, 128, 14)];

export const NICHE_PATHS: string[] = [
  ...ARCH,
  VASE,
  VASE_BAND,
  'M150 258 V96', // the central stem
  ...LEFT_STEMS, ...LEFT_STEMS.map(mirror),
  ...LEFT_LEAVES, ...LEFT_LEAVES.map(mirror),
  rosette(150, 84, 16), rosette(108, 176, 13), rosette(192, 176, 13),
  ...LEFT_FLOWERS, ...LEFT_FLOWERS.map(mirror),
  rosette(150, 324, 7), // the medallion on the vase
  'M24 392 H276',
];

export function Niche({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 300 400" aria-hidden="true" focusable="false" preserveAspectRatio="xMidYMid meet">
      {NICHE_PATHS.map((d, i) => <path key={i} d={d} pathLength={1} />)}
    </svg>
  );
}

/** The arch's inner opening, for clipping a photograph into the niche (objectBoundingBox units). */
export const ARCH_CLIP = 'M0.14 0.98 V0.405 Q0.14 0.21 0.5 0.1 Q0.86 0.21 0.86 0.405 V0.98 Z'; // bottom = the floor line at y 392/400
