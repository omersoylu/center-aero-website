import * as THREE from "three";
import { shared, lerp, clamp, smooth } from "../journey/kit.js";
import { aircraft } from "../journey/models.js";
import { FLEET, buildAircraft } from "./fleet.js";
import { SPANS } from "./fleet-data";
import { fan, gear, seal, stack, tow } from "./figures.js";

/* One WebGL context draws every figure on the page; each result is copied to the figure's own canvas.
   `q` is the scroll position of a figure: 1 entering from below, 0 centred, -1 leaving at the top. */
const one = (build, o) => ({ items: () => [{ md: build(), at: [0, 0], ...o }], ...o });
const enter = (rest, from = 1) => (q) => lerp(rest, from, smooth(clamp(q * 1.5 - .15)));
export const SCENES = {
  plate: one(aircraft, { tall: 16.5, yaw: .62, pitch: .55, size: .53, at: [0, -.4], open: enter(.12), turn: .22 }),
  fan: one(fan, { tall: 13, yaw: 1.12, pitch: .1, open: enter(0), turn: .5 }),
  gear: one(gear, { tall: 18.5, yaw: .5, pitch: .2, open: enter(0), at: [-.6, -.7], turn: .35 }),
  seal: one(seal, { tall: 15, yaw: .55, pitch: .52, open: enter(.72), at: [0, -1.6], cycle: [1, 2, 3], turn: .2 }),
  stack: one(stack, { tall: 14.5, yaw: .3, pitch: .3, roll: -.62, open: enter(.8), at: [.7, 2.2], cycle: [1, 2, 3], turn: .2 }),
  tow: one(tow, { tall: 13.5, yaw: .5, pitch: .42, open: enter(.55), at: [0, .2], cycle: [1, 2, 3], turn: .2 }),
};
/* Aircraft of one segment side by side, noses on one line, drawn to one scale (orthographic: spans are exact). */
for (const key of Object.keys(FLEET)) SCENES[key] = {
  fleet: true, wide: SPANS[key].wide, items: () => FLEET[key].map((t, i) => ({ md: buildAircraft(t), x: SPANS[key].types[i].x, front: t.spec.blades ? t.span / 2 : t.length / 2 })),
};

/* One of each kind, drawn to the same width. */
SCENES.trio = { fleet: true, wide: 50, pitch: .62, items: () => [["commercial", 2, -17], ["rotary", 1, 0], ["business", 1, 17]].map(([k, i, x]) => { const t = FLEET[k][i], s = 14.6 / t.span; return { md: buildAircraft(t), x, scale: s, front: (t.spec.blades ? t.span : t.length) / 2 * s }; }) };

let eng = null;
function engine() {
  if (eng) return eng;
  const r = new THREE.WebGLRenderer({ antialias: true }); r.toneMapping = THREE.NoToneMapping; r.setClearColor(0x0b0e14); r.setPixelRatio(1); r.setSize(16, 16, false);
  const figs = new Set(), far = new THREE.Vector2(9, 9), still = matchMedia("(prefers-reduced-motion: reduce)").matches, p = new THREE.Vector3(); let raf = 0, last = 0, bw = 16, bh = 16;
  function draw(f, dt) {
    const b = f.box.getBoundingClientRect(); if (!b.width || b.bottom < -20 || b.top > innerHeight + 20) return;
    if (!f.items) { f.items = f.def.items(); f.scene = new THREE.Scene(); f.items.forEach((i) => f.scene.add(i.md.rig)); }
    const dpr = Math.min(devicePixelRatio, 2, 1700 / b.width), w = Math.round(b.width * dpr), h = Math.round(b.height * dpr), d = f.def, asp = w / h;
    if (w > bw || h > bh) { bw = Math.max(bw, w); bh = Math.max(bh, h); r.setSize(bw, bh, false); }
    if (d.fleet) { const hw = d.wide / 2; f.cam ||= new THREE.OrthographicCamera(); Object.assign(f.cam, { left: -hw, right: hw, top: hw / asp, bottom: -hw / asp, near: -300, far: 400 }); }
    else { f.cam ||= new THREE.PerspectiveCamera(20, asp, 1, 200); const tall = d.tall * Math.max(1, 1.45 / asp); f.cam.aspect = asp; f.cam.fov = Math.atan(tall / 120) * 360 / Math.PI; }
    f.cam.position.z = 60; f.cam.updateProjectionMatrix(); f.cam.updateMatrixWorld();
    const q = clamp((b.top + b.height / 2 - innerHeight / 2) / (innerHeight / 2 + b.height / 2), -1, 1), k = 1 - Math.exp(-dt * 4); f.t += dt; f.grow = still ? 1 : Math.min(1, f.grow + dt * .9); f.q = f.q === null || still ? q : lerp(f.q, q, 1 - Math.exp(-dt * 8));
    f.sx = lerp(f.sx, f.m.in ? f.m.x : 0, k); f.sy = lerp(f.sy, f.m.in ? f.m.y : 0, k);
    const sel = f.sel >= 0 ? f.sel : d.cycle && !still ? d.cycle[Math.floor(f.t / 1.8) % d.cycle.length] : -1;
    f.items.forEach((it, i) => { const rig = it.md.rig;
      if (d.fleet) { const pitch = lerp(d.pitch || .84, .16, smooth(clamp(f.q * 1.35 - .1))) + f.sy * .05; rig.rotation.set(pitch, Math.PI / 2, 0); rig.scale.setScalar(it.scale || 1); rig.position.set(it.x, -d.wide / asp / 2 * .9 + it.front * Math.sin(pitch), 0); it.md.pose(dt, { vis: 1, open: 0, sel: -1, still, grow: smooth(clamp(f.grow * 1.6 - i * .25)) }); }
      else { rig.rotation.set(d.pitch - f.sy * .12, d.yaw + f.sx * .16 - f.q * d.turn, d.roll || 0); rig.scale.setScalar(d.size || 1); rig.position.set(it.at[0], it.at[1], 0); it.md.pose(dt, { vis: 1, open: d.open(f.q), sel, still, grow: smooth(f.grow) }); } });
    const mouse = shared.mouse.value.clone(), a0 = shared.asp.value; if (f.m.in) f.glow.lerp(p.set(f.m.x, f.m.y, 0), 1 - Math.exp(-dt * 12)); else f.glow.copy(far); shared.mouse.value.copy(f.glow); shared.asp.value = asp;
    r.setViewport(0, 0, w, h); r.setScissor(0, 0, w, h); r.setScissorTest(true); r.render(f.scene, f.cam); shared.mouse.value.copy(mouse); shared.asp.value = a0;
    if (f.canvas.width !== w || f.canvas.height !== h) { f.canvas.width = w; f.canvas.height = h; } f.ctx.drawImage(r.domElement, 0, bh - h, w, h, 0, 0, w, h);
    for (const pt of f.points) { const part = f.items[0].md.parts[pt.part]; p.fromArray(pt.at); part.g.localToWorld(p).project(f.cam); pt.el.style.left = (p.x * 50 + 50) + "%"; pt.el.style.top = (50 - p.y * 50) + "%"; pt.el.dataset.on = sel === pt.part ? "1" : "0"; }
  }
  function frame(now) { const dt = Math.min(.05, Math.max(0, (now - last) / 1000)); last = now; for (const f of figs) if (f.live) draw(f, still ? 0 : dt); raf = [...figs].some((f) => f.live) && !document.hidden ? requestAnimationFrame(frame) : 0; }
  const wake = () => { if (!raf) { last = performance.now(); raf = requestAnimationFrame(frame); } }; document.addEventListener("visibilitychange", wake);
  return (eng = { figs, far, wake });
}

export function mountLine(box, name, points) {
  const e = engine(), canvas = document.createElement("canvas"); canvas.style.cssText = "position:absolute;inset:0;width:100%;height:100%;display:block"; box.prepend(canvas);
  const f = { box, canvas, ctx: canvas.getContext("2d"), def: SCENES[name], points, sel: -1, q: null, t: 0, grow: 0, sx: 0, sy: 0, m: { x: 0, y: 0, in: false }, glow: e.far.clone(), live: false }; e.figs.add(f);
  const off = new AbortController(), o = { signal: off.signal };
  box.addEventListener("pointermove", (ev) => { if (ev.pointerType !== "mouse") return; const b = box.getBoundingClientRect(); f.m.x = (ev.clientX - b.left) / b.width * 2 - 1; f.m.y = 1 - (ev.clientY - b.top) / b.height * 2; if (!f.m.in) f.glow.set(f.m.x, f.m.y); f.m.in = true; }, o);
  box.addEventListener("pointerleave", () => { f.m.in = false; }, o);
  const io = new IntersectionObserver(([x]) => { f.live = x.isIntersecting; if (f.live) e.wake(); }, { rootMargin: "60px" }); io.observe(box);
  return { select: (i) => { f.sel = i; }, stop() { io.disconnect(); off.abort(); e.figs.delete(f); canvas.remove(); f.scene?.traverse((x) => { x.geometry?.dispose(); [x.material].flat().forEach((m) => m?.dispose?.()); }); } };
}
