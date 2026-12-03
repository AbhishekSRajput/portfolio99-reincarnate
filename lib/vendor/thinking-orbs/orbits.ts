/*! thinking-orbs 0.3.2 "working" orb, 20px preset | (c) 2026 Jakub Antalik | @license MIT
 * https://github.com/Jakubantalik/Libraries.dev — full licence in ./LICENSE */

/**
 * The "working" state of thinking-orbs (particles on tilted orbits) at its
 * hand-tuned 20px inline preset, copied as typed source from the port the
 * author's PixelGhost extension already ships. Only this one animation is
 * kept: no React wrapper, other states or page-wide "cursor gravity", and no
 * package dependency. It is pure geometry plus a 2D canvas paint; callers own
 * the canvas, the frame loop and the reduced-motion decision.
 * The arithmetic is unchanged from `frameOrbits`, `paintFrame` and the size-20
 * orbits preset (`count 0.238`, `size 2.4`, `speed 3.9`).
 */

interface Dot {
  x: number;
  y: number;
  z: number;
  r: number;
  /** 0 = full ink, 1 = background — the library's monochrome ramp. */
  white: number;
  a?: number;
}

/** Seconds of animation per second of wall clock at the 20px preset. */
export const ORB_SPEED = 3.9;

/** BASE_PROFILES.orbits after scaleCounts(0.238) and scaleRadii(2.4). */
const ORBIT_N = 3;
const GHOST_N = 10;
const GHOST_R = 0.9 * 2.4;
const GHOST_A = 0.5;
const PARTICLES = 3;
const PART_R = 1.2 * 2.4;
const PART_R_DEPTH = 1.6 * 2.4;
const RS_POW = 0.6;
const R_MIN = 0.3;

function hashD(a: number, b: number): number {
  const h = Math.sin(a * 12.9898 + b * 78.233) * 43758.5453;
  return h - Math.floor(h);
}

function makeProj(yaw: number, tilt: number, cx: number, cy: number) {
  const st = Math.sin(tilt);
  const ct = Math.cos(tilt);
  const sy = Math.sin(yaw);
  const cyw = Math.cos(yaw);
  return (x: number, y: number, z: number): [number, number, number] => {
    const x1 = x * cyw + z * sy;
    const z1 = -x * sy + z * cyw;
    const y1 = y * ct - z1 * st;
    const z2 = y * st + z1 * ct;
    return [cx + x1, cy - y1, z2];
  };
}

/** One frame of the orbits animation for a `size`-px square at time `t` s. */
function frameOrbits(size: number, t: number): Dot[] {
  const cx = size / 2;
  const cy = size / 2;
  const R = (size / 2) * 0.82;
  const pt = makeProj(t * 0.12, 0.3, cx, cy);
  const rs = (size / 300) ** RS_POW;
  const dots: Dot[] = [];
  for (let orb = 0; orb < ORBIT_N; orb++) {
    const h1 = hashD(orb, 1.7);
    const h2 = hashD(orb, 5.2);
    const h3 = hashD(orb, 8.9);
    const ro = R * (0.45 + 0.52 * h1);
    const th = h1 * 2 * Math.PI;
    const phi = Math.acos(2 * h2 - 1);
    const nx = Math.sin(phi) * Math.cos(th);
    const ny = Math.cos(phi);
    const nz = Math.sin(phi) * Math.sin(th);
    let ux = -ny;
    let uy = nx;
    const uz = 0;
    const ul = Math.max(1e-6, Math.sqrt(ux * ux + uy * uy));
    ux /= ul;
    uy /= ul;
    const vx = ny * uz - nz * uy;
    const vy = nz * ux - nx * uz;
    const vz = nx * uy - ny * ux;
    const speed = (0.25 + 0.55 * h3) * (h3 > 0.5 ? 1 : -1);
    const at = (a: number): [number, number, number] =>
      pt(
        (ux * Math.cos(a) + vx * Math.sin(a)) * ro,
        (uy * Math.cos(a) + vy * Math.sin(a)) * ro,
        (uz * Math.cos(a) + vz * Math.sin(a)) * ro,
      );
    for (let k = 0; k < GHOST_N; k++) {
      const [x, y, z] = at((k / GHOST_N) * 2 * Math.PI);
      const depth = (z / ro + 1) / 2;
      dots.push({ x, y, z, r: GHOST_R * rs, white: 0.72, a: GHOST_A * (0.4 + 0.6 * depth) });
    }
    for (let m = 0; m < PARTICLES; m++) {
      const [x, y, z] = at(t * speed + (m / PARTICLES) * 2 * Math.PI + h2 * 6);
      const depth = (z / ro + 1) / 2;
      dots.push({ x, y, z, r: (PART_R + PART_R_DEPTH * depth) * rs, white: 0.3 - 0.22 * depth });
    }
  }
  const visible = dots.filter((d) => (d.a ?? 1) >= 0.02);
  for (const d of visible) d.r = Math.max(R_MIN, d.r);
  return visible.sort((a, b) => a.z - b.z);
}

/**
 * Paint one frame. `dark` means a dark background, so the ink is light — the
 * library's monochrome rule, unchanged.
 */
export function paintOrb(
  ctx: CanvasRenderingContext2D,
  size: number,
  t: number,
  dark: boolean,
): void {
  ctx.clearRect(0, 0, size, size);
  for (const d of frameOrbits(size, t)) {
    const w = Math.min(1, Math.max(0, d.white));
    const g = Math.round((dark ? 1 - w : w) * 255);
    ctx.fillStyle = `rgba(${g},${g},${g},${d.a ?? 1})`;
    ctx.beginPath();
    ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
    ctx.fill();
  }
}
