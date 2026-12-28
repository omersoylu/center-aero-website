import { model, prof, v3, lerp, sin, cos, pow, sqrt, abs, min, PI, TAU } from "./kit.js";
const prism = (surf, w, line, h0, h1, at, { cuts = 1, longs = 1 } = {}) => {
  const L = [...line, line[0]], mid = line.reduce((s, p) => [s[0] + p[0] / line.length, s[1] + p[1] / line.length], [0, 0]);
  surf(w, Array.from({ length: cuts + 1 }, (_, i) => L.map(([a, b]) => at(a, b, lerp(h0, h1, i / cuts)))), { longs });
  for (const h of [h0, h1]) surf(w, [L.map(([a, b]) => at(a, b, h)), L.map(() => at(mid[0], mid[1], h))], { rings: false });
};
const soft = (pts, n = 4) => pts.flatMap((p, i) => { const a = pts[(i + pts.length - 1) % pts.length], b = pts[(i + 1) % pts.length], k = .22, A = [lerp(p[0], a[0], k), lerp(p[1], a[1], k)], B = [lerp(p[0], b[0], k), lerp(p[1], b[1], k)]; return Array.from({ length: n + 1 }, (_, j) => { const t = j / n, q = 1 - t; return [q * q * A[0] + 2 * q * t * p[0] + t * t * B[0], q * q * A[1] + 2 * q * t * p[1] + t * t * B[1]]; }); });
const xyz = (a, b, h) => v3(a, b, h), UP = [0, 0, PI / 2];

const blade = () => model("Engine parts", { axial: false, wait: .3, zoom: .8, pitch: .16, yaw: .3, lift: .4 }, (part) => {
  const foil = (u, k = 1) => Array.from({ length: 37 }, (_, j) => { const a = j / 36 * TAU, x = .5 + .5 * cos(a), yt = .55 * (.2969 * sqrt(x) - .126 * x - .3516 * x * x + .2843 * x ** 3 - .1015 * x ** 4), c = lerp(6.7, 7.3, u) * k, s = (x - .5) * c, q = (sin(a) >= 0 ? 1 : -1) * yt * c * lerp(1, .55, u) + .5 * c * x * (1 - x), tw = lerp(.12, .62, u); return v3(-.9 + 2.4 * pow(u, 1.8) + s * cos(tw) + q * sin(tw), lerp(-4, 8.9, u) + s * .16 * u, -s * sin(tw) + q * cos(tw)); });
  part("", "", v3(0, 0, 0), v3(0, 2.4, 0), {}, ({ surf, circle }) => { const g = Array.from({ length: 23 }, (_, i) => foil(i / 22)); surf("still", g, { longs: 4 }); for (let i = 1; i < 22; i++) circle("still", g[i][17].clone().add(v3(0, 0, .04)), v3(1, 0, 0), v3(0, 1, 0), .11, 8); });
  part("", "", v3(0, 0, 0), v3(5.6, 3.6, 0), {}, ({ surf }) => surf("still", Array.from({ length: 23 }, (_, i) => foil(lerp(.03, .93, i / 22), .62)), { longs: 6 }));
  part("", "", v3(0, 0, 0), v3(0, .2, 0), {}, ({ surf }) => prism(surf, "still", [[-5.2, -4.6], [-5, -4.05], [4, -4.05], [4.2, -4.6], [2.9, -5], [-3.9, -5]], -2.6, 2.6, xyz, { cuts: 8 }));
  part("", "", v3(0, 0, 0), v3(0, -2, 0), {}, ({ surf }) => { const R = [[3.4, -5], [2.9, -5.5], [2.9, -5.9], [3.6, -6.2], [3.5, -6.6], [2.4, -6.9], [2.3, -7.3], [3, -7.7], [2.9, -8.1], [1.9, -8.4], [1.8, -8.8], [2.4, -9.2], [2.3, -9.6], [1.7, -10.3]]; prism(surf, "still", [...R, ...R.slice().reverse().map(([x, y]) => [-x, y])].map(([x, y]) => [x - .5, y]), -2.3, 2.3, xyz, { cuts: 7 }); });
});

const motor = () => model("Rotables", { wait: .3, zoom: .74, pitch: .34, yaw: .5, gap: .8, mid: .3, lift: .5 }, (part) => {
  part("", "", 0, -7.5, { spin: 0 }, ({ rev, circle }) => { const s = (a, r) => (r > 5 ? 5.3 + 2.5 * pow(abs(sin(2 * a)), 3) : r); rev("still", [[-10, 2.4], [-10, 3.4], [-10, 4.4], [-10, 5.4], [-9.3, 5.4], [-8.8, 5.4], [-8.8, 4.8], [-8.2, 4.6]], { shape: s, seg: 96, longs: 0 }); rev("still", [[-10.4, 1.7], [-10.4, 2.5], [-10, 2.6]]); for (let i = 0; i < 4; i++) { const a = (i + .5) * PI / 2, c = (r, q) => circle("still", v3(-10.04, r * cos(a), r * sin(a)), v3(0, 1, 0), v3(0, 0, 1), q, 18); c(6.7, .55); c(4, .35); } });
  part("", "", 0, -4, { spin: 0 }, ({ rev }) => { rev("still", [...prof(-8.6, -5, 9, (u) => lerp(4.4, 6, pow(u, .7))), [-4.9, 6.5], [-4, 6.5]], { longs: 6 }); rev("still", [[-8.6, 4.4], [-8.6, 2]], { solid: false }); });
  part("", "", 0, 0, { spin: 2 }, ({ rev }) => { const teeth = (n, d) => (a, r) => r + (sin(n * a + .4) > 0 ? d : 0); rev("spin", [[-14.4, .1], [-14.4, .9], [-14.2, 1.1], [-12.4, 1.1], [-12.3, .9]], { shape: teeth(14, .22), seg: 112, longs: 4 }); rev("spin", [[-12.3, 1.3], [-9, 1.3], [-4, 1.3], [7, 1.3]], { longs: 12 }); rev("spin", [[-3, 1.4], [-3, 3.4], [-2.4, 3.9], ...prof(-2, 5, 9, () => 4.1), [5, 1.4]], { shape: (a, r) => r - (r > 3.5 && sin(18 * a) > .5 ? .35 : 0), seg: 108, longs: 3 }); });
  part("", "", 0, 6.5, { spin: 0 }, ({ rev }) => { rev("still", [[-4, 5.3], [-4, 6.5], [-3.4, 6.5], [-3.4, 5.7]]); rev("still", prof(-3.3, 5.6, 4, () => 5.7), { shape: (a, r) => r + (sin(26 * a + .5) > 0 ? .75 : 0), seg: 156, longs: 3, rings: 4 }); rev("still", [[5.7, 5.7], [5.7, 6.4], [6.3, 6.4], [6.3, 5]]); });
  part("", "", 0, v3(6.5, 3.4, 0), { spin: 0 }, ({ surf, circle }) => { prism(surf, "still", [[2, 6.2], [2, 7.7], [9, 7.7], [9, 6.2]], -2.7, 2.7, xyz, { cuts: 4 }); for (let i = 0; i < 3; i++) { const x = 3.4 + i * 2.1, post = (r0, y0, y1, S) => surf("still", [[.01, y0], [r0, y0], [r0, y1], [.01, y1]].map(([r, y]) => Array.from({ length: S + 1 }, (_, j) => v3(x + r * cos(j / S * TAU), y, r * sin(j / S * TAU)))), { longs: S / 6 }); post(.95, 7.7, 8.4, 6); post(.5, 8.4, 10.2, 12); for (let k = 0; k < 4; k++) circle("still", v3(x, 8.8 + k * .35, 0), v3(1, 0, 0), v3(0, 0, 1), .52, 12); } });
  part("", "", 0, 11, { spin: 0 }, ({ rev, surf }) => { rev("still", [[6.3, 6.1], [7, 6.2], [8, 6.2], [9.4, 6.2], [10.8, 6.1], [11.6, 5.6], [12, 4.6], [12, 3], [12, 1.4], [12, .1]], { longs: 6 }); for (let b = 0; b < 8; b++) for (let k = 0; k < 4; k++) { const a = b / 8 * TAU + k * .11; surf("still", [7.6, 10].map((x) => [a, a + .06].map((q) => v3(x, 6.25 * cos(q), 6.25 * sin(q)))), { longs: 1, solid: false }); } });
});

const hardware = () => model("Expendables", { axial: false, wait: .3, zoom: .86, pitch: .67, yaw: 0, lift: .35 }, (part) => {
  const hex = (af) => (a, r) => min(r, af / 2 / cos(((a % (PI / 3)) + PI / 3) % (PI / 3) - PI / 6));
  const put = (x, y, z, up, opt, f) => part("", "", v3(x, y, z), v3(x * 1.13, y + up, z * 1.06), opt, f);
  const bolt = (x, z, th, up) => put(x, 1.75, z, up, { turn: [0, th, 0], spin: 1.6 }, ({ rev, seg }) => { rev("spin", [[-5.2, .05], [-5.2, .8], [-5.2, 1.5], [-5, 1.95], [-3.6, 1.95], [-3.5, 1.5], [-3.5, 1]], { shape: hex(3.5), seg: 72, longs: 12 }); rev("spin", prof(-3.5, 1.8, 8, () => 1), { longs: 6 }); rev("spin", [[1.8, 1], [1.9, .86], [4.9, .86], [5.1, .7], [5.1, .02]], { rings: false }); let p = null; for (let i = 0; i <= 200; i++) { const a = i / 200 * 8 * TAU, r = .97, c = v3(1.9 + i / 200 * 3, r * cos(a), r * sin(a)); if (p) seg("spin", p, c, v3(0, cos(a), sin(a))); p = c; } });
  bolt(-5.3, -7.6, .3, 3.4); bolt(-3.4, -3.6, PI + .23, 5); bolt(-7, 2.6, -.2, 3);
  const nut = (x, z, up) => put(x, 1.4, z, up, { turn: UP, spin: 1.6 }, ({ rev }) => { rev("spin", [[-1.4, 1.1], [-1.4, 1.7], [-1.25, 2.05], [.3, 2.05], [.5, 1.7], [.7, 1.62], [1.3, 1.55], [1.4, 1.4], [1.4, 1.1]], { shape: hex(3.6), seg: 72, longs: 12 }); rev("spin", prof(-1.4, 1.4, 6, () => 1.08), { solid: false }); });
  nut(2.7, -9, 4); nut(7, -5.8, 2.6); nut(8.9, .1, 4.4);
  const washer = (x, y, z, up) => put(x, y, z, up, { turn: UP, spin: 1 }, ({ rev }) => rev("spin", [[-.13, 1.35], [-.13, 1.9], [-.13, 2.4], [.13, 2.4], [.13, 1.9], [.13, 1.35], [-.13, 1.35]]));
  washer(3.4, .15, -1.6, 1.6); washer(-.2, .15, 1.3, 3); washer(4.8, .15, 3.2, 3.6); washer(.9, .4, 5, 5);
  const insert = (x, z, up) => put(x, 1.6, z, up, { turn: UP, spin: 2 }, ({ surf }) => { const n = 7 * 26, c = (i) => { const a = i / 26 * TAU; return [lerp(-1.55, 1.55, i / n), a]; }; surf("spin", Array.from({ length: n + 1 }, (_, i) => { const [h, a] = c(i); return [[1.3, -.17], [1.62, 0], [1.3, .17], [1.3, -.17]].map(([r, d]) => v3(h + d, r * cos(a), r * sin(a))); }), { rings: false, longs: 1 }); });
  insert(-5.9, 7.6, 3); insert(-1, 10, 1.8); insert(4.6, 8.7, 3.4);
});

const chemicals = () => model("Chemicals", { axial: false, wait: .3, zoom: .84, pitch: .28, yaw: 0, lift: .35 }, (part) => {
  const F = -7.2, tube = (x, z, d) => {
    part("", "", v3(x, F, z), v3(x + d * .5, F, z), { turn: UP, spin: .9 }, ({ rev }) => rev("spin", [[0, 1.45], [0, 1.72], [.3, 1.78], [.35, 1.66], ...prof(.6, 11.7, 14, () => 1.66), [11.9, 1.8], [12.2, 1.8], [12.25, 1.5], [12, 1.3], [12, .7]], { longs: 12 }));
    part("", "", v3(x, F + 12.1, z), v3(x + d * .9, F + 14.6, z), { turn: UP, spin: 1.8 }, ({ rev }) => rev("spin", [[0, .72], [0, .8], [.8, .72], [.85, .56], ...prof(1, 4.8, 9, (u) => lerp(.52, .16, u)), [4.8, .02]], { longs: 9 }));
    part("", "", v3(x, F + .6, z), v3(x + d * .5, F - 3, z), { turn: UP, spin: 1.2 }, ({ rev }) => rev("spin", [[0, .02], [0, .8], [0, 1.4], [.3, 1.6], [1, 1.6], [1.5, 1.2], [1.6, .5], [1.6, .02]]));
  };
  tube(.17, 0, -.6); tube(3.7, 1.2, 1.4);
  part("", "", v3(-3.8, F, 3.2), v3(-4.8, F, 3.2), { turn: UP, spin: .9 }, ({ rev }) => { rev("spin", [[0, .1], [0, 1.4], [0, 2.7], [.2, 2.85], [.4, 2.72], ...prof(.7, 4.9, 6, () => 2.7), [5.2, 2.85], [5.4, 2.8], [5.4, 2.35], [5.2, 2.3]], { longs: 12 }); rev("spin", [[4.2, 2.6], [4.2, 1.6], [4.2, .6], [4.2, .02]]); });
  part("", "", v3(-3.8, F + 5.25, 3.2), v3(-4.8, F + 9, 3.2), { turn: UP, spin: 1.4 }, ({ rev }) => rev("spin", [[-.3, 2.2], [.15, 2.25], [.2, 2.5], [.05, 2.1], [-.05, 1.9], [-.05, 1.2], [-.05, .6], [-.05, .02]]));
});

const ground = () => model("Ground support", { axial: false, wait: .3, zoom: .8, pitch: .2, yaw: .34, lift: .4 }, (part) => {
  const S = [[-11.6, 1.2], [-11, -2.8], [-5.8, -5.6], [-3.4, -5], [-4.8, -.6], [-5.4, 3.7], [-6.7, 5.6], [-8.8, 5.4], [-9.8, 3.6]];
  part("", "", v3(-10, 3.1, 0), v3(-11.6, 4, 0), { turn: [0, 0, -.42], spin: .5 }, ({ rev }) => rev("spin", [[-4.6, 2.3], [-4.6, 2.9], [-4.2, 2.95], [-4.1, 2.7], ...prof(-3.8, 1.6, 7, () => 2.65)], { longs: 9 }));
  for (const s of [1, -1]) part("", "", v3(0, 0, 0), v3(0, 0, s * 2.4), {}, ({ surf, circle }) => { prism(surf, "still", soft(S), s * 1.7, s * 2.5, xyz, { longs: 5 }); for (const [x, y] of [[-7.4, 3.5], [-6.6, -1]]) circle("still", v3(x, y, s * 2.55), v3(1, 0, 0), v3(0, 1, 0), 1.15, 20); });
  for (const [x, y, d] of [[-7.4, 3.5, 6.5], [-6.6, -1, 8]]) part("", "", v3(x, y, .3), v3(x, y, d), { turn: [0, -PI / 2, 0], spin: 1.4 }, ({ rev }) => rev("spin", [[-3.4, .02], [-3.4, .75], ...prof(-3.2, 2.7, 7, () => .85), [2.7, 1.1], [3.2, 1.1], [3.3, .9], [3.3, .02]], { longs: 12 }));
  part("", "", v3(0, 0, 0), v3(2, -1.6, 0), {}, ({ tube }) => tube("still", [v3(-7, -2, 0), v3(-5, -4.4, 0), v3(-2.4, -6.2, 0), v3(.2, -7.4, 0), v3(2.4, -6.8, 0), v3(3.2, -4.8, 0), v3(2.4, -3.1, 0), v3(1, -3, 0)], 1.05, 54, 15));
  const chock = (x, y, z, ox, oy) => part("", "", v3(x, y, z), v3(x + ox, y + oy, z), { turn: [0, .3, 0] }, ({ surf }) => { const L = []; for (let i = 0; i <= 7; i++) { const u = i / 7; L.push([lerp(-4.2, -1.9, u), lerp(-2.6, 2.6, u)]); if (i < 7) L.push([lerp(-4.2, -1.9, u + .1) + .28, lerp(-2.6, 2.6, u + .1)]); } prism(surf, "still", [...L, ...L.slice().reverse().map(([a, b]) => [-a, b])], -2.8, 2.8, xyz, { cuts: 3 }); });
  chock(6, -2, -5, .5, 2.8); chock(10.2, -4, 0, .8, -1.2);
});

const brake = () => model("Brake", { wait: .3, zoom: .78, pitch: .1, yaw: .75, gap: .8, mid: .3, lift: .5 }, (part) => {
  const lug = (n, d, w = .55) => (a, r) => r + (cos(n * a) > w ? d : 0), at = (x, r, a) => v3(x, r * cos(a), r * sin(a));
  part("", "", 0, -11.5, { spin: 0 }, ({ tube }) => { const P = []; for (let i = 0; i <= 40; i++) { const a = .25 + i / 40 * (TAU - .5); P.push(at(-8.7 - .35 * cos(10 * a), 8.7 + .45 * cos(5 * a), a)); } tube("still", P, .24, 150, 10); });
  part("", "", 0, -6.4, { spin: 0 }, ({ surf }) => { for (let b = 0; b < 10; b++) { const a = (b + .5) / 10 * TAU, c = at(0, 7.1, a); surf("still", [[-9, .02], [-9, .8], [-8.8, 1.15], [-7.6, 1.2], [-6.2, 1.2]].map(([x, r]) => Array.from({ length: 21 }, (_, j) => v3(x, c.y + r * cos(j / 20 * TAU), c.z + r * sin(j / 20 * TAU)))), { longs: 5 }); } });
  part("", "", 0, -3, { spin: 0 }, ({ rev, circle }) => { rev("still", [[-3.6, 5.1], [-8.4, 5.1], [-8.5, 5.4], [-8.2, 5.8], [-7.8, 6], [-7.5, 7], [-7.3, 8.1], [-6.6, 8.6], [-5, 8.6], [-3.8, 8.6], [-3.6, 8.2], [-3.6, 5.1]], { shape: (a, r) => r + (r > 7.5 ? .4 * pow(abs(cos(5 * a)), 4) : 0), seg: 120, longs: 10 }); for (let b = 0; b < 10; b++) { const a = (b + .5) / 10 * TAU; circle("still", at(-7.55, 7.1, a), v3(0, 1, 0), v3(0, 0, 1), 1.25, 20); } });
  part("", "", 0, 1, { spin: 0 }, ({ rev }) => rev("still", [[-3.4, 4.6], [-3.4, 5.2], ...prof(-3, 5.4, 6, () => 5.2), [5.4, 4.6]], { shape: (a, r) => r + (r > 5 && cos(9 * a) > .5 ? .5 : 0), seg: 108, longs: 3, rings: 7 }));
  for (let i = 0; i < 7; i++) { const x = -2.6 + i * 1.3, rot = i % 2 === 0, h = rot ? .42 : .3; part("", "", x, x * 2.6 + 6, { spin: rot ? 1.4 : 0 }, ({ rev }) => rev(rot ? "spin" : "still", [[-h, 5.9], [-h, 7], [-h, rot ? 8.4 : 7.9], [h, rot ? 8.4 : 7.9], [h, 7], [h, 5.9], [-h, 5.9]], { shape: rot ? (a, r) => r + (r > 8 && cos(9 * a) > .6 ? .6 : 0) : lug(18, .3, .4), seg: 108 })); }
  part("", "", 0, 15.5, { spin: 0 }, ({ rev }) => rev("still", [[5.9, 5.4], [5.9, 7], [5.9, 8.4], [6.4, 8.7], [7.2, 8.7], [7.4, 8.3], [7.4, 7], [7.4, 5.4], [5.9, 5.4]], { shape: (a, r) => r + (r > 8.2 && cos(9 * a) > .75 ? .6 : 0), seg: 108, longs: 12 }));
});

export const CARDS = { engine: blade, rotables: motor, expendables: hardware, chemicals, ground, "landing-gear": brake };
export const OFFSET = { "landing-gear": [-.4, -.2], rotables: [.2, -.6], ground: [-.5, .5] };
