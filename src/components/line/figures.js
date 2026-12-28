import { model, prof, v3, lerp, sin, cos, pow, max, min, PI, TAU } from "../journey/kit.js";
/* Figures of the product-group cards. Parts are numbered as in the legends: part 1 = balloon 1. */
const UP = [0, 0, PI / 2];
const box = (surf, x0, x1, y0, y1, z0, z1, n = 8) => { const L = [[y0, z0], [y0, z1], [y1, z1], [y1, z0], [y0, z0]]; surf("still", Array.from({ length: n + 1 }, (_, i) => L.map(([y, z]) => v3(lerp(x0, x1, i / n), y, z))), { longs: 1 }); for (const x of [x0, x1]) surf("still", [L.map(([y, z]) => v3(x, y, z)), L.map(() => v3(x, (y0 + y1) / 2, (z0 + z1) / 2))], { rings: false }); };
const hex = (af) => (a, r) => min(r, af / 2 / cos(((a % (PI / 3)) + PI / 3) % (PI / 3) - PI / 6));

/* 18-blade fan in its cowl, seen from the front. */
export const fan = () => model("Fan", { axial: false, lift: .3 }, (part) => {
  part("", "", v3(0, 0, 0), v3(-2.4, 0, 0), { dir: 5 }, ({ rev, row }) => { rev("spin", prof(-2, .5, 13, (u) => 1.3 * pow(max(u, .0001), .62))); row("spin", 0, 18, 1.28, 4.3, 1.3, 2, .35, 1.02, { cuts: 12, sweep: .6, K: 7 }); });
  part("", "", v3(0, 0, 0), v3(1.6, 0, 0), {}, ({ rev, row }) => { rev("still", [[-2, 4.75], [-2.1, 4.95], [-1.9, 5.2], [-1.2, 5.45], [0, 5.6], [1.6, 5.5], [3.2, 5.1]], { longs: 6, seg: 96 }); rev("still", [[-2, 4.75], [-1.2, 4.5], [0, 4.42], [2.6, 4.42]], { solid: false, seg: 96 }); row("still", 2.2, 30, 2, 4.4, .8, .8, -.3, -.12, { cuts: 3, K: 3 }); rev("still", prof(1.4, 3, 4, () => 2), {}); });
});

/* Main landing gear: strut, side brace, torque link, two wheels. */
export const gear = () => model("Gear", { axial: false, lift: .3 }, (part) => {
  const cyl = (surf, r, y0, y1, n = 8) => surf("still", Array.from({ length: n + 1 }, (_, i) => Array.from({ length: 25 }, (_, j) => v3(r * cos(j / 24 * TAU), lerp(y0, y1, i / n), r * sin(j / 24 * TAU)))), { longs: 6 });
  part("", "", v3(0, 0, 0), v3(0, 1.4, 0), {}, ({ surf, tube }) => { cyl(surf, .75, 0, 7.4, 16); cyl(surf, .95, 6.2, 7.2, 3); tube("still", [v3(0, 6.6, 0), v3(2.4, 7.1, 0), v3(5.2, 7.8, 0)], .28, 20, 10); tube("still", [v3(-.2, 7.2, -1.7), v3(-.2, 7.3, 0), v3(-.2, 7.2, 1.7)], .42, 14, 12); });
  part("", "", v3(0, 0, 0), v3(0, 0, 0), {}, ({ surf, tube }) => { cyl(surf, .42, -3.8, 0, 12); tube("still", [v3(0, .6, .7), v3(0, -1.2, 2), v3(0, -3, .5)], .16, 16, 8); tube("still", [v3(-2.9, -3.8, 0), v3(0, -3.8, 0), v3(2.9, -3.8, 0)], .34, 12, 12); });
  for (const s of [1, -1]) part("", "", v3(s * 2.2, -3.8, 0), v3(s * 4.2, -3.8, 0), { dir: 4 * s }, ({ rev }) => { const p = []; for (let i = 0; i <= 26; i++) { const a = lerp(-.36, 1.36, i / 26) * PI, c = cos(a), q = sin(a), f = (v, k) => Math.sign(v) * pow(Math.abs(v), k); p.push([-.85 * f(c, .7), 2 + .75 * f(q, .62)]); } rev("spin", p, { seg: 72 }); rev("spin", [[-.7, 1.35], [-.3, 1.1], [-.25, .6], [-.4, .35]], { longs: 6 }); rev("spin", [[.7, 1.35], [.3, 1.1], [.25, .6], [.4, .35]], { longs: 6 }); });
});

/* Sealed lap joint: 1 fillet seal, 2 fay seal, 3 cap seal. */
export const seal = () => model("Seal", { axial: false, lift: .25 }, (part) => {
  part("", "", v3(0, 0, 0), v3(0, 0, 0), {}, ({ surf }) => { box(surf, -9, 2.4, -.5, 0, -4, 4, 14); });
  part("", "", v3(2.5, .3, 0), v3(3.1, 1.2, 0), {}, ({ surf }) => surf("still", Array.from({ length: 23 }, (_, i) => Array.from({ length: 9 }, (_, j) => { const a = j / 8 * PI / 2, r = .85 + .08 * sin(i * 1.3); return v3(-5 - r * cos(a), r * sin(a) - .1, lerp(-4, 4, i / 22)); })), { longs: 2 }));
  part("", "", v3(0, .06, 0), v3(0, 1, 0), {}, ({ surf }) => box(surf, -2.4, 2.4, 0, .14, -4, 4, 12));
  part("", "", v3(0, .2, 0), v3(0, 4.4, 0), {}, ({ surf }) => { for (const z of [-2.7, 0, 2.7]) for (const x of [-1, 1.2]) surf("still", Array.from({ length: 7 }, (_, i) => { const a = i / 6 * PI / 2; return Array.from({ length: 19 }, (_, j) => v3(x + .82 * cos(a) * cos(j / 18 * TAU), .5 + .62 * sin(a), z + .82 * cos(a) * sin(j / 18 * TAU))); }), { longs: 6 }); });
  part("", "", v3(0, .2, 0), v3(0, 2.1, 0), {}, ({ surf }) => box(surf, -2.4, 9, 0, .5, -4, 4, 14));
});

/* 1 bolt, 2 washer, 3 nut. */
export const stack = () => model("Stack", { axial: false, lift: .3 }, (part) => {
  part("", "", v3(0, 0, 0), v3(0, 0, 0), {}, () => {});
  part("", "", v3(0, 0, 0), v3(0, 2.6, 0), { turn: UP, dir: 2 }, ({ rev, seg }) => { rev("spin", [[1.6, .05], [1.6, .7], [1.6, 1.4], [1.45, 1.85], [.3, 1.85], [.15, 1.6], [0, 1.6], [0, .9]], { shape: hex(3.3), seg: 72, longs: 12 }); rev("spin", prof(-3.4, 0, 9, () => .9), { longs: 9 }); rev("spin", [[-6.4, .1], [-6.4, .62], [-6.2, .78], [-3.4, .78]], { rings: false }); let p = null; for (let i = 0; i <= 260; i++) { const a = i / 260 * 9 * TAU, c = v3(-6.2 + i / 260 * 2.8, .88 * cos(a), .88 * sin(a)); if (p) seg("spin", p, c, v3(0, cos(a), sin(a))); p = c; } });
  part("", "", v3(0, -2.9, 0), v3(0, -4.7, 0), { turn: UP, dir: 2 }, ({ rev }) => rev("spin", [[-.14, .95], [-.14, 1.5], [-.14, 2.05], [.14, 2.05], [.14, 1.5], [.14, .95], [-.14, .95]]));
  part("", "", v3(0, -4, 0), v3(0, -7.4, 0), { turn: UP, dir: 2 }, ({ rev }) => { rev("spin", [[-.9, .92], [-.9, 1.4], [-.75, 1.85], [.5, 1.85], [.62, 1.5], [1.1, 1.35], [1.2, 1.2], [1.2, .92]], { shape: hex(3.3), seg: 72, longs: 12 }); rev("spin", prof(-.9, 1.2, 5, () => .92), { solid: false }); });
});

/* Tow bar: 1 tow head, 2 shear pin, 3 wheel set. */
export const tow = () => model("Tow bar", { axial: false, lift: .3 }, (part) => {
  part("", "", v3(0, 0, 0), v3(0, 0, 0), {}, ({ tube }) => { tube("still", [v3(-6, 0, 0), v3(0, 0, 0), v3(8.6, 0, 0)], .42, 30, 14); tube("still", [v3(8.6, 0, 0), v3(9.3, 0, .7), v3(10.1, 0, 0), v3(9.3, 0, -.7), v3(8.6, 0, 0)], .2, 24, 8); });
  part("", "", v3(0, 0, 0), v3(-2.6, 0, 0), {}, ({ surf }) => { box(surf, -7.6, -6, -.6, .6, -1.1, 1.1, 4); for (const s of [1, -1]) box(surf, -10.2, -7.6, -.45, .45, s * 1.1 - .25, s * 1.1 + .25, 5); });
  part("", "", v3(-6.8, .2, 0), v3(-8, 3.4, 0), { turn: UP }, ({ rev }) => { rev("still", [[-1.2, .02], [-1.2, .26], [.8, .26], [.8, .55], [1.1, .55], [1.1, .02]], { seg: 24, longs: 4 }); });
  part("", "", v3(2.4, -1.7, 0), v3(2.4, -4, 0), { turn: [0, PI / 2, 0], dir: 3 }, ({ rev }) => { for (const s of [1, -1]) rev("spin", [[s * 1.7, .3], [s * 1.6, .7], [s * 1.55, 1.15], [s * 1.7, 1.45], [s * 2, 1.55], [s * 2.3, 1.45], [s * 2.45, 1.15], [s * 2.4, .7], [s * 2.3, .3]], { seg: 48 }); rev("spin", [[-1.6, .18], [1.6, .18]], { longs: 6, seg: 18 }); });
});
