import { model, prof, v3, lerp, clamp, smooth, sin, cos, pow, sqrt, max, abs, PI, TAU } from "../journey/kit.js";

/* The fleet in the line language. Units are metres; nose at -X, up +Y, span along Z. */
const both = (f) => [1, -1].forEach(f), UP = [0, 0, PI / 2];
const foil = (c, th, n = 20) => Array.from({ length: n + 1 }, (_, j) => { const a = j / n * TAU, x = .5 + .5 * cos(a), yt = 5 * th * (.2969 * sqrt(x) - .126 * x - .3516 * x * x + .2843 * x ** 3 - .1015 * x ** 4); return [x * c, (sin(a) >= 0 ? 1 : -1) * yt * c]; });
const lathe = (pr, x0, y0, z0, S = 28) => pr.map(([x, r]) => Array.from({ length: S + 1 }, (_, j) => v3(x0 + x, y0 + r * cos(j / S * TAU), z0 + r * sin(j / S * TAU))));

/** Fixed-wing aircraft from published span and length. */
export const plane = (o) => () => model(o.name, { axial: false, lift: o.length / 90 }, (part) => {
  const L = o.length, R = o.r, half = o.span / 2;
  const fus = (t) => { let r = R, y = 0; if (t < .13) { const q = 1 - t / .13; r = R * pow(max(1 - pow(q, 2.1), .0004), .56); y = -.27 * R * q * q; } if (t > .64) { const q = (t - .64) / .36; r = R * (1 - .92 * pow(q, 1.5)); y = .62 * R * pow(q, 1.6); } return [lerp(-L / 2, L / 2, t), y, r]; };
  part("", "", v3(0, 0, 0), v3(0, 0, 0), {}, ({ surf, circle, seg }) => {
    surf("still", Array.from({ length: 53 }, (_, i) => { const [x, y, r] = fus(i / 52); return Array.from({ length: 37 }, (_, j) => { const q = j / 36 * TAU; return v3(x, y + r * (o.tall || 1.04) * cos(q), r * sin(q)); }); }), { longs: 0 });
    const F = (t, a) => { const [x, y, r] = fus(t); return v3(x, y + r * (o.tall || 1.04) * 1.012 * cos(a), r * 1.012 * sin(a)); };
    for (const [a, b] of [[-.95, -.52], [-.48, -.04], [.04, .48], [.52, .95]]) { const q = [F(.07, a), F(.07, b), F(.098, b * .92), F(.098, a * .92)]; q.forEach((p, i) => seg("still", p, q[(i + 1) % 4])); }
    for (let i = 0; i < o.windows; i++) both((s) => { const p = F(lerp(.17, .72, i / (o.windows - 1)), s * 1.15); circle("still", p, v3(R * .1, 0, 0), v3(0, 1, -s * .45).multiplyScalar(R * .14), 1, 8); });
    const x0 = o.wingX * L, W = (u) => ({ c: u < .34 ? lerp(o.root, lerp(o.root, o.tip, .5), u / .34) : lerp(lerp(o.root, o.tip, .5), o.tip, (u - .34) / .66), x: x0 + o.sweep * u, y: -R * .55 + (o.dihedral ?? .06) * half * u + (o.winglet || 0) * pow(clamp((u - .9) / .1), 1.6), z: lerp(R * .5, half, u) });
    both((s) => surf("still", Array.from({ length: 37 }, (_, i) => { const q = W(i / 36); return foil(q.c, lerp(.13, .1, i / 36)).map(([x, y]) => v3(q.x + x, q.y + y, s * q.z)); })));
    both((s) => { for (const [a, b] of [[.06, .33], [.37, .7], [.74, .9]]) { const P = (u, k) => { const q = W(u); return v3(q.x + q.c * k, q.y + q.c * .025, s * q.z); }, q = [P(a, .74), P(b, .74), P(b, .985), P(a, .985)]; q.forEach((p, i) => seg("still", p, q[(i + 1) % 4])); } });
    const [tx, ty] = fus(.86), H = o.fin, fx = o.ttail ? L * .5 - o.finRoot : tx - o.finRoot * .25, top = ty + R * .3 + H;
    surf("still", Array.from({ length: 17 }, (_, i) => { const u = i / 16; return foil(lerp(o.finRoot, o.finRoot * .42, u), .1).map(([x, z]) => v3(fx + o.finRoot * .72 * u + x, lerp(ty + R * .3, top, u), z)); }));
    const sx = o.ttail ? fx + o.finRoot * .72 : tx - .2 * o.finRoot, sy = o.ttail === 1 ? top : o.ttail === 2 ? lerp(ty + R * .3, top, .45) : ty + R * .15, sc = o.finRoot * (o.ttail ? .5 : .62);
    both((s) => surf("still", Array.from({ length: 15 }, (_, i) => { const u = i / 14; return foil(lerp(sc, sc * .4, u), .1).map(([x, y]) => v3(sx + sc * .75 * u + x, sy + .05 * o.tail * u + y, s * lerp(.05, o.tail / 2, u))); })));
    const pod = (x, y, z, r, len) => { surf("still", lathe(prof(-len * .5, len * .5, 13, (t) => (t < .5 ? r * (.88 + .12 * sin(t * PI)) : lerp(r, r * .56, pow((t - .5) / .5, 1.4)))), x, y, z), { longs: 7 }); surf("still", lathe([[-len * .44, r * .04], [-len * .42, r * .3], [-len * .4, r * .55], [-len * .4, r * .8]], x, y, z), { solid: false }); };
    for (const f of o.pods || []) { const q = W(f); both((s) => pod(q.x - o.podLen * .12, q.y - o.podR * 1.25, s * q.z, o.podR, o.podLen)); }
    if (o.rear) { both((s) => pod(L * .27, R * .42, s * (R + o.podR * .95), o.podR, o.podLen)); if (o.rear === 3) pod(L * .33, R * 1.25, 0, o.podR, o.podLen); }
  });
});

/** Helicopter; the rotor centre is the origin, `rotor` is the main-rotor diameter. */
export const heli = (o) => () => model(o.name, { axial: false, lift: .2 }, (part) => {
  const k = o.rotor / 13.8, tail = (o.length - o.rotor / 2 - (o.fenestron ? .3 : 1.1)) , nose = -4.7 * k, w = 1.12 * k, h = 1.2 * k;
  part("", "", v3(0, 0, 0), v3(0, 0, 0), {}, ({ surf, circle, seg, tube }) => {
    const sec = (t) => { const x = lerp(nose, tail, t), c = clamp((x - nose) / (2.6 * k)), b = smooth(clamp((x - 1.6 * k) / (3 * k))); const front = pow(max(1 - pow(1 - c, 2.2), .0005), .55); return [x, lerp(-1.9 * k - .35 * k * pow(1 - c, 2), -1.15 * k + .5 * k * clamp((x - 4 * k) / (tail - 4 * k)), b), lerp(w * front, .3 * k * lerp(1, .62, t), b), lerp(h * front, .36 * k * lerp(1, .62, t), b)]; };
    const ring = ([x, y, a, b]) => Array.from({ length: 37 }, (_, j) => { const q = j / 36 * TAU, p = (v) => Math.sign(v) * pow(abs(v), .82); return v3(x, y + b * p(cos(q)), a * p(sin(q))); });
    surf("still", Array.from({ length: 57 }, (_, i) => ring(sec(i / 56))));
    /* glazing and doors */
    const at = (x, q) => { const [, y, a, b] = sec((x - nose) / (tail - nose)), p = (v) => Math.sign(v) * pow(abs(v), .82); return v3(x, y + b * 1.012 * p(cos(q)), a * 1.012 * p(sin(q))); };
    const quad = (x1, x2, a1, a2) => { const Q = [at(x1, a1), at(x2, a1), at(x2, a2), at(x1, a2)]; Q.forEach((p, i) => seg("still", p, Q[(i + 1) % 4])); };
    both((s) => { quad(-4.2 * k, -3.2 * k, s * .12, s * .95); quad(-2.9 * k, -2 * k, s * .95, s * 1.5); quad(-1.6 * k, -.4 * k, s * .95, s * 1.5); quad(-.1 * k, 1.1 * k, s * .95, s * 1.5); });
    /* engine deck and mast */
    surf("still", Array.from({ length: 17 }, (_, i) => { const u = i / 16, e = pow(sin(clamp(u * .94 + .03) * PI), .5); return Array.from({ length: 25 }, (_, j) => { const q = j / 24 * TAU; return v3(lerp(-1.7, 3.2, u) * k, -.72 * k + .46 * k * e * cos(q), .78 * k * e * sin(q)); }); }));
    surf("still", lathe([[0, .2 * k], [1, .13 * k]], 0, 0, 0, 12).map((r, i) => r.map((p) => v3(p.z, i ? .05 * k : -.4 * k, p.y))), { longs: 3 });
    /* fin, tailplane */
    const fx = tail - .5 * k, fy = -.7 * k;
    surf("still", Array.from({ length: 13 }, (_, i) => { const u = i / 12; return foil(lerp(1.35, .75, u) * k, .13, 16).map(([x, z]) => v3(fx - .3 * k + 1.0 * k * u + x, fy - .4 * k + 2.3 * k * u, z)); }));
    both((s) => { surf("still", Array.from({ length: 9 }, (_, i) => foil(.72 * k, .12, 14).map(([x, y]) => v3(fx - 1.7 * k + x, -.78 * k + y, s * lerp(.1, 1.7, i / 8) * k)))); surf("still", Array.from({ length: 5 }, (_, i) => foil(.72 * k, .08, 12).map(([x, z]) => v3(fx - 1.7 * k + x, lerp(-1.15, -.45, i / 4) * k, s * 1.7 * k + z)))); });
    if (o.fenestron) for (const r of [.72, .62, .18]) circle("still", v3(fx + .35 * k, fy - .05 * k, .16), v3(1, 0, 0), v3(0, 1, 0), r * k, 26);
    /* skids or wheels */
    if (o.skids) both((s) => { tube("still", [v3(-3.6 * k, -3.35 * k, s * 1.1 * k), v3(-3.1 * k, -3.6 * k, s * 1.1 * k), v3(-1 * k, -3.6 * k, s * 1.1 * k), v3(1.9 * k, -3.6 * k, s * 1.1 * k)], .06 * k, 30, 8); for (const x of [-2.2, .8]) tube("still", [v3(x * k, -3.55 * k, s * 1.1 * k), v3(x * k, -3.1 * k, s * .9 * k), v3(x * k, -2.9 * k, 0)], .05 * k, 10, 8); });
    else { const tyre = (x, y, z, r) => surf("still", Array.from({ length: 9 }, (_, i) => { const a = i / 8 * TAU, q = r * (.7 + .3 * sin(a)); return Array.from({ length: 23 }, (_, j) => v3(x + q * cos(j / 22 * TAU), y + q * sin(j / 22 * TAU), z + .13 * k * cos(a))); })); both((s) => { tyre(1.3 * k, -3.3 * k, s * 1.35 * k, .36 * k); tyre(-3.2 * k, -3.35 * k, s * .17 * k, .26 * k); surf("still", Array.from({ length: 15 }, (_, i) => { const u = i / 14, e = pow(sin(clamp(u * .96 + .02) * PI), .5); return Array.from({ length: 17 }, (_, j) => { const q = j / 16 * TAU; return v3(lerp(-.2, 2.7, u) * k, -2.55 * k + .4 * k * e * cos(q), s * 1.2 * k + .34 * k * e * sin(q)); }); })); }); }
  });
  part("", "", v3(0, .12 * k, 0), v3(0, .12 * k, 0), { turn: UP, dir: 16 }, ({ row, rev, circle }) => { row("spin", 0, o.blades, .55 * k, o.rotor / 2, .46 * k, .4 * k, 1.46, 1.52, { cuts: 18, camber: .05, K: 3 }); rev("spin", [[-.2 * k, .1], [-.14 * k, .42 * k], [.12 * k, .4 * k], [.22 * k, .1]], { seg: 24, longs: 4 }); circle("still", v3(0, 0, 0), v3(0, 1, 0), v3(0, 0, 1), o.rotor / 2, 90); });
  const fx = tail - .15 * k;
  if (o.fenestron) part("", "", v3(fx, -.75 * k, 0), v3(fx, -.75 * k, 0), { turn: [0, PI / 2, 0], dir: 22 }, ({ row }) => row("spin", 0, 8, .18 * k, .6 * k, .14 * k, .12 * k, 1.2, 1.35, { cuts: 2, K: 2 }));
  else part("", "", v3(fx + .5 * k, .95 * k, -.42 * k), v3(fx + .5 * k, .95 * k, -.42 * k), { turn: [0, PI / 2, 0], dir: 24 }, ({ row, circle }) => { row("spin", 0, 4, .14 * k, 1.35 * k, .2 * k, .18 * k, 1.42, 1.5, { cuts: 6, K: 2 }); circle("still", v3(0, 0, 0), v3(0, 1, 0), v3(0, 0, 1), 1.35 * k, 40); });
});

/* Published manufacturer figures, rounded to 0.1 m. */
const C = { dihedral: .07 };
export const FLEET = {
  commercial: [
    { name: "A380-800", span: 79.8, length: 72.7, kind: plane, spec: { ...C, r: 3.7, tall: 1.16, windows: 34, wingX: -.23, root: 18.5, tip: 3.8, sweep: 27, fin: 14.5, finRoot: 13, tail: 30.4, pods: [.36, .64], podR: 1.75, podLen: 7 } },
    { name: "787-9", span: 60.1, length: 62.8, kind: plane, spec: { ...C, r: 2.95, windows: 32, wingX: -.17, root: 12.5, tip: 1.6, sweep: 20, winglet: 1.4, fin: 10, finRoot: 9, tail: 19.8, pods: [.3], podR: 1.85, podLen: 6.8 } },
    { name: "737-800", span: 35.8, length: 39.5, kind: plane, spec: { ...C, r: 1.98, windows: 26, wingX: -.14, root: 8, tip: 1.5, sweep: 9.8, winglet: 2.2, fin: 7, finRoot: 6.4, tail: 14.4, pods: [.24], podR: 1.12, podLen: 4.7 } },
  ],
  rotary: [
    { name: "AW189", span: 14.6, length: 17.6, kind: heli, spec: { blades: 5 } },
    { name: "AW139", span: 13.8, length: 16.7, kind: heli, spec: { blades: 5 } },
    { name: "H145", span: 11, length: 13.6, kind: heli, spec: { blades: 5, fenestron: true, skids: true } },
  ],
  business: [
    { name: "Global 7500", span: 31.7, length: 33.8, kind: plane, spec: { r: 1.38, windows: 16, wingX: -.06, root: 7.2, tip: 1.2, sweep: 10.5, winglet: 1.4, fin: 4.6, finRoot: 5.2, tail: 10.6, ttail: 1, rear: 2, podR: .85, podLen: 5 } },
    { name: "Falcon 7X", span: 26.2, length: 23.4, kind: plane, spec: { r: 1.22, windows: 14, wingX: -.12, root: 6.2, tip: .9, sweep: 8.6, winglet: 1.1, fin: 3.9, finRoot: 4.2, tail: 9.8, ttail: 2, rear: 3, podR: .62, podLen: 3.9 } },
    { name: "Phenom 300", span: 16.2, length: 15.9, kind: plane, spec: { r: .82, windows: 8, wingX: -.05, root: 3.1, tip: .8, sweep: 3.6, winglet: .8, fin: 2.5, finRoot: 2.8, tail: 5.7, ttail: 1, rear: 2, podR: .45, podLen: 2.6 } },
  ],
};
export const buildAircraft = (a) => a.kind({ name: a.name, span: a.span, length: a.length, rotor: a.span, ...a.spec })();
