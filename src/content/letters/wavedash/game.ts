/** A tiny one-button skating game. Fixed steps, so nico always falls in the same place. */
export const W = 320;
export const H = 400;
const GROUND = 286;
const SPEED = 3.2;
export const FELL = 1230;
export const START = 1010;

/** Roof edges as [from, to]. The first three belong to the clip. */
const roofs: [number, number][] = [
  [-300, 420],
  [490, 830],
  [910, FELL],
];
for (let i = 0, x = FELL + 84; i < 80; i++) {
  const end = x + 330 - Math.min(i, 12) * 9 + ((i * 97) % 90);
  roofs.push([x, end]);
  x = end + 72 + ((i * 41) % 32);
}

export type Run = { x: number; y: number; vy: number; air: boolean; dead: boolean };
export const run = (x = 0): Run => ({ x, y: GROUND, vy: 0, air: false, dead: false });

export function jump(r: Run) {
  if (r.air || r.dead) return;
  r.vy = -8.2;
  r.air = true;
}

export function step(r: Run) {
  if (r.dead) return;
  r.x += SPEED;
  const over = roofs.some(([a, b]) => r.x >= a - 6 && r.x <= b + 6);
  const before = r.y;
  if (r.air || !over) {
    r.air = true;
    r.vy += 0.42;
    r.y += r.vy;
  }
  if (over && r.vy >= 0 && before <= GROUND && r.y >= GROUND) {
    r.y = GROUND;
    r.vy = 0;
    r.air = false;
  }
  if (r.y > H + 30) r.dead = true;
}

/** Nico clears two gaps and forgets the third. */
export function nico(r: Run) {
  if ((r.x > 385 && r.x < 390) || (r.x > 795 && r.x < 800)) jump(r);
}

export function draw(c: CanvasRenderingContext2D, r: Run, shirt: string) {
  const cam = r.x - 84;
  const sky = c.createLinearGradient(0, 0, 0, H);
  sky.addColorStop(0, "#ff8a5b");
  sky.addColorStop(0.75, "#ffd9a0");
  c.fillStyle = sky;
  c.fillRect(0, 0, W, H);
  c.fillStyle = "#fff3d6";
  c.beginPath();
  c.arc(232, 128, 34, 0, 7);
  c.fill();

  for (const [depth, color, base] of [
    [0.18, "#f0a07a", 176],
    [0.42, "#c9687a", 222],
  ] as const) {
    c.fillStyle = color;
    const off = cam * depth;
    for (let i = Math.floor(off / 46) - 1; i < off / 46 + 8; i++) {
      const h = (Math.abs(i * 73) % 64) + 14;
      c.fillRect(i * 46 - off, base - h, 40, H);
    }
  }

  for (const [a, b] of roofs) {
    if (b < cam - 20 || a > cam + W + 20) continue;
    c.fillStyle = "#2b2140";
    c.fillRect(a - cam, GROUND, b - a, H);
    c.fillStyle = "#fff";
    c.fillRect(a - cam, GROUND, b - a, 4);
    c.fillStyle = "#ffc65c";
    for (let x = a + 18; x < b - 22; x += 34)
      for (let y = 0; y < 3; y++)
        if ((x * 7 + y * 13) % 5 > 1.6) c.fillRect(x - cam, GROUND + 24 + y * 30, 12, 15);
  }

  const flag = FELL - cam;
  if (r.x > START - 40 && flag > -60 && flag < W + 60) {
    c.fillStyle = "#111";
    c.fillRect(flag - 8, GROUND - 46, 2.5, 46);
    c.fillRect(flag - 93.5, GROUND - 62, 88, 20);
    c.fillStyle = "#fff";
    c.font = "600 11px Helvetica, Arial, sans-serif";
    c.textAlign = "center";
    c.fillText("nico fell here", flag - 49.5, GROUND - 48);
  }

  c.save();
  c.translate(84, r.y);
  c.rotate(r.air ? Math.max(-0.35, Math.min(0.7, r.vy * 0.045)) : 0);
  c.lineCap = "round";
  c.lineJoin = "round";
  const line = (color: string, w: number, ...p: number[]) => {
    c.strokeStyle = color;
    c.lineWidth = w;
    c.beginPath();
    c.moveTo(p[0] ?? 0, p[1] ?? 0);
    for (let i = 2; i < p.length; i += 2) c.lineTo(p[i] ?? 0, p[i + 1] ?? 0);
    c.stroke();
  };
  const crouch = r.air ? 5 : Math.sin(r.x * 0.05) * 1.2;
  line("#e5322d", 4, -17, -9, -12, -6, 12, -6, 17, -9);
  c.fillStyle = "#fff";
  for (const x of [-9, 9]) {
    c.beginPath();
    c.arc(x, -2.5, 2.8, 0, 7);
    c.fill();
  }
  line("#2f4fc4", 6, -8, -10, -7, -20 + crouch, 0, -28 + crouch);
  line("#2f4fc4", 6, 8, -10, 8, -20 + crouch, 0, -28 + crouch);
  line(shirt, 11, 0, -31 + crouch, 3, -43 + crouch);
  line(shirt, 5, 3, -44 + crouch, 14, r.air ? -54 : -38, 21, r.air ? -60 : -42);
  line(shirt, 5, 1, -44 + crouch, -11, r.air ? -50 : -37, -18, r.air ? -56 : -34);
  c.fillStyle = "#ffd9bd";
  c.beginPath();
  c.arc(6, -57 + crouch, 8, 0, 7);
  c.fill();
  c.fillStyle = "#111";
  c.beginPath();
  c.arc(5.5, -59 + crouch, 8.4, Math.PI, 0);
  c.fill();
  c.fillRect(11, -60 + crouch, 8, 2.5);
  c.restore();
}
