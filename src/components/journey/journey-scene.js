import * as THREE from "three";
import { shared, lerp, clamp, smooth } from "./kit.js";
import { engine, wheel, joint, aircraft } from "./models.js";
import { CARDS } from "./card-models.js";
import { MARK, END, CHAPTERS } from "./timeline";

/* One continuous flight, driven only by scroll: aircraft → engine → wheel → fasteners → chemicals and ground → the mark.
   Time unit is a "beat"; every value below is a keyframe track [beat, value]. */
const track = (keys) => (p) => {
  if (p <= keys[0][0]) return keys[0][1];
  for (let i = 1; i < keys.length; i++) {
    const [b, y] = keys[i];
    if (p < b) { const [a, x] = keys[i - 1], t = smooth((p - a) / (b - a)); return Array.isArray(x) ? x.map((v, k) => lerp(v, y[k], t)) : lerp(x, y, t); }
  }
  return keys[keys.length - 1][1];
};
/* Zooms are interpolated as ratios, so the speed feels even. */
const zoom = (keys) => { const f = track(keys.map(([a, v]) => [a, Math.log(v)])); return (p) => Math.exp(f(p)); };
const steps = (a, b, n) => (p) => (p < a || p >= b ? -1 : Math.min(n - 1, Math.floor((p - a) / (b - a) * n)));

/* Mark geometry: ring centre (0, -35.4) in the logo's own units. */
const MK = .19, mx = (x) => x * MK, my = (y) => -(y + 35.4) * MK;
const DOCK = [mx(17.4), my(-62.4), 0], HEAD = 2.918, TOP = Math.PI / 2;
const NACELLE = [-3.7, -2.35, 5.6], GEAR = [1.2, -4.2, 3.85], ZERO = [0, 0, 0];

const A = {
  vis: track([[0, 1], [3.95, 1], [4.25, 0], [6.85, 0], [7.15, 1], [8.1, 1], [8.4, 0], [15.3, 0], [15.6, 1], [17.6, 1], [17.95, 0]]),
  open: track([[0, 0], [1, 0], [1.6, 1], [2.9, 1], [3.35, 0]]),
  scatter: track([[15.2, 1], [17, 0]]),
  sel: steps(1.55, 2.95, 10),
  yaw: track([[0, .66], [.4, .7], [1.5, .34], [2.9, .5], [4, .56], [7, .56], [8.3, -.95], [15.2, 1.2], [16.7, 1.9], [17.6, HEAD]]),
  pitch: track([[0, .42], [1.5, .62], [2.9, .46], [4, .2], [7, .2], [8.3, -.1], [15.2, .5], [16.7, .7], [17.6, TOP]]),
  roll: track([[0, .1], [.5, 0]]),
  size: zoom([[0, .62], [1.5, .66], [3, .7], [4.2, 3.5], [7, 3.5], [7.55, 1.2], [8.4, 6.2], [15.2, .5], [16.8, .5], [17.6, .165]]),
  anchor: track([[0, ZERO], [2.9, ZERO], [3.9, NACELLE], [7, NACELLE], [8, GEAR], [15.2, ZERO]]),
  at: track([[0, [8.5, .6]], [1.4, [1, 2.5]], [2.9, [1, 2.5]], [4, [0, 2]], [8.2, [0, 2]], [15.2, [9.6, .2]]]),
  off: track([[16.7, [0, 0]], [17.6, [DOCK[0], DOCK[1]]]]),
};
const E = {
  vis: track([[3.9, 0], [4.2, 1], [6.85, 1], [7.15, 0]]), open: track([[4.2, 0], [4.85, 1], [6.4, 1], [6.95, 0]]), sel: steps(4.75, 6.5, 8),
  yaw: track([[4.2, .56], [5.6, .4], [7, .56]]), size: zoom([[3.9, 1], [4.3, 1.22], [6.8, 1.22], [7.15, 1.1]]), at: track([[4, [0, 2]]]),
};
const W = {
  vis: track([[8.1, 0], [8.4, 1], [11.05, 1], [11.35, 0]]), open: track([[8.4, 0], [9, 1], [10.3, 1], [10.8, 0]]), sel: steps(8.95, 10.4, 7),
  yaw: track([[8.3, .62], [9.6, .5], [10.7, .62], [11.4, 1.25]]), pitch: track([[8.3, -.1], [8.9, .2], [10.6, .2], [11.4, .05]]), size: zoom([[8.1, 1.15], [8.5, 1.3], [10.7, 1.3], [11.4, 8]]),
  anchor: track([[10.5, ZERO], [11.1, [-.5, 1.5, 0]]]), at: track([[8.2, [0, 2]]]),
};
const J = {
  vis: track([[11.1, 0], [11.4, 1], [13.75, 1], [14.05, 0]]), open: track([[11.45, 0], [12.1, 1], [13.5, 1]]), sel: steps(12.05, 13.65, 7),
  yaw: track([[11.1, 1.05], [12.1, .5], [13.6, .34], [14.1, .1]]), size: zoom([[11.1, .16], [11.6, 1.25], [13.6, 1.25], [14.1, .8]]), at: track([[11.1, [0, 2]]]), off: track([[13.6, [0, 0]], [14.1, [-26, 3]]]),
};
const C = { vis: track([[13.8, 0], [14.1, 1], [15.35, 1], [15.65, 0]]), open: track([[14.2, 0], [15, 1]]), rise: track([[13.8, -9], [14.4, 0], [15.3, 0], [15.7, 7]]) };
const M = { draw: track([[16.4, 0], [17.6, 1]]), fill: track([[17.6, 0], [17.95, 1]]), vis: track([[16.4, 0], [16.6, 1]]) };

export function mountJourney({ section, stage, tag, captions, rail, onChapter, hrefOf }) {
  const off = new AbortController(), on = (el, type, fn, o) => el.addEventListener(type, fn, { ...o, signal: off.signal });
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const canvas = document.createElement("canvas"); canvas.style.cssText = "display:block;width:100%;height:100%";
  const r = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" }); stage.append(canvas);
  r.toneMapping = THREE.NoToneMapping; r.setClearColor(0x0b0e14);
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(22, 1, .1, 400);

  const BUILD = { a: aircraft, e: engine, w: wheel, j: joint, c: CARDS.chemicals, g: CARDS.ground }, md = {};
  const ensure = (k) => { if (!md[k]) { md[k] = BUILD[k](); scene.add(md[k].rig); } return md[k]; }; ensure("a");
  const idle = window.requestIdleCallback ? (f) => window.requestIdleCallback(f, { timeout: 1200 }) : (f) => setTimeout(f, 150);
  const later = () => { if (off.signal.aborted) return; const k = Object.keys(BUILD).find((x) => !md[x]); if (k) { ensure(k); idle(later); } }; idle(later);

  /* The mark: outline drawn by scroll, then filled. */
  const mark = new THREE.Group(), mFill = new THREE.MeshBasicMaterial({ color: 0x10b981, transparent: true, opacity: 0, side: THREE.DoubleSide }), mLine = new THREE.LineBasicMaterial({ color: 0x34d399, transparent: true });
  const outlines = MARK.split("Z").map((s) => s.trim()).filter(Boolean).map((d) => {
    const path = document.createElementNS("http://www.w3.org/2000/svg", "path"); path.setAttribute("d", d + "Z"); const len = path.getTotalLength(), N = 420;
    const pts = Array.from({ length: N + 1 }, (_, i) => { const q = path.getPointAtLength(i / N * len); return new THREE.Vector2(mx(q.x), my(q.y)); });
    const g = new THREE.BufferGeometry().setFromPoints(pts.map((q) => new THREE.Vector3(q.x, q.y, 0))); const l = new THREE.Line(g, mLine); l.frustumCulled = false;
    mark.add(l, new THREE.Mesh(new THREE.ShapeGeometry(new THREE.Shape(pts.slice(0, -1))), mFill)); return { g, N };
  }); mark.visible = false; scene.add(mark);

  const air = { t: { value: 0 }, asp: shared.asp, mouse: shared.mouse, eng: { value: new THREE.Vector2(.4, 0) }, size: { value: 1 }, show: { value: 0 }, amp: { value: 1 }, rush: { value: 0 } };
  const sky = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ uniforms: air, depthTest: false, depthWrite: false,
    vertexShader: `varying vec2 u; void main(){ u=position.xy; gl_Position=vec4(position.xy,0.,1.); }`,
    fragmentShader: `uniform float t, asp, size, show, amp, rush; uniform vec2 mouse, eng; varying vec2 u;
      float h(float n){ return fract(sin(n*127.1)*43758.5453); } float g(vec2 p){ return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453); }
      void main(){ vec2 a=vec2(asp,1.), p=u*a, e=(p-eng*a)/size, m=(u-mouse)*a; float c=cos(.16), s=sin(.16); vec2 q=vec2(c*e.x+s*e.y,-s*e.x+c*e.y);
        float body=amp*exp(-pow(abs(q.x)/.95,3.)-pow(q.y/.52,2.)), wake=amp*smoothstep(.5,1.6,q.x)*exp(-q.y*q.y*3.);
        float y=p.y + .05*sin(p.x*1.1+t*.10+p.y*1.3) + wake*.045*sin(q.x*6.-t*1.1+q.y*7.);
        y-=(p.y-eng.y)*body*.62; y-=m.y*exp(-dot(m,m)*11.)*.55;
        float f=y*24., id=floor(f), w=fwidth(f), l=1.-smoothstep(.55,1.35,abs(fract(f)-.5)/w);
        float k=h(id), run=fract(p.x*mix(.22,.1,rush)-t*(.05+.07*k)+k*7.), streak=run*run*run*smoothstep(1.,.96,run);
        float near=exp(-dot(m,m)*7.), edge=smoothstep(1.02,.7,abs(u.y));
        float al=l*edge*(.055+.05*k+(.30+.5*rush)*streak*(.4+.6*k)+.16*near);
        vec3 base=vec3(.0431,.0549,.0784)+vec3(.018,.026,.036)*exp(-dot(e*vec2(.75,1.1),e*vec2(.75,1.1))*1.3)*(.4+.6*amp);
        vec3 line=mix(vec3(.55,.64,.74),vec3(.22,.88,.62),clamp(near*.9+streak*step(.86-.4*rush,k)*.9,0.,1.));
        gl_FragColor=vec4(mix(base,line,al*show)+(g(gl_FragCoord.xy)-.5)*.012,1.); }` }));
  sky.frustumCulled = false; sky.renderOrder = -10; scene.add(sky);

  const m = { x: 0, y: 0, sx: 0, sy: 0, inside: false }, far = new THREE.Vector2(9, 9), v = new THREE.Vector3(), q = new THREE.Vector3();
  const strong = tag.querySelector("strong"), small = tag.querySelector("small"), box = tag.querySelector("span");
  let vw = 1, vh = 1, narrow = false, ratio = 1, drop = 1, raf = 0, last = 0, seen = true, p = -1, speed = 0, clock = 0, grow = 0, chapter = -1, slow = 0, count = 0, top = 0, span = 1;

  function fit() {
    vw = stage.clientWidth || 1; vh = stage.clientHeight || 1; narrow = vw < 820; const a = vw / vh;
    ratio = Math.min(devicePixelRatio, 2, Math.sqrt(3e6 / (vw * vh))) * drop;
    r.setPixelRatio(ratio); r.setSize(vw, vh, false); cam.aspect = a; cam.position.set(0, 0, narrow ? 60 / Math.min(1, a * 1.25) : 60 / clamp(a / 1.75, .72, 1));
    cam.updateProjectionMatrix(); cam.updateMatrixWorld(); shared.asp.value = a; const b = section.getBoundingClientRect(); top = b.top + scrollY; span = Math.max(1, section.offsetHeight - vh);
  }
  /* Phone: the drawing sits above the text; desktop: right of it. */
  const place = (rig, at, off, size, yaw, pitch, roll, anchor) => {
    const n = narrow ? .55 : 1, s = size * n, x = at[0] * (narrow ? .04 : 1) + off[0] * (narrow ? .8 : 1), y = (narrow ? at[1] * .6 + 3.8 : at[1]) + off[1] * (narrow ? .8 : 1);
    rig.rotation.set(pitch - m.sy * .1, yaw + m.sx * .1, roll); rig.scale.setScalar(s);
    v.fromArray(anchor).multiplyScalar(s).applyEuler(rig.rotation); rig.position.set(x - v.x, y - v.y, -v.z); return [x, y];
  };
  const put = (k, tr, extra) => {
    const vis = tr.vis(p); if (vis <= .01) { if (md[k]) md[k].rig.visible = false; return null; }
    const x = ensure(k), sel = tr.sel ? tr.sel(p) : -1, at = tr.at(p), a = tr.anchor ? tr.anchor(p) : ZERO, bob = still || k !== "a" || p > 1 ? 0 : Math.sin(clock * .5) * .12 * (1 - p);
    const base = place(x.rig, [at[0], at[1] + bob], tr.off ? tr.off(p) : ZERO, tr.size(p), tr.yaw(p) + (still ? 0 : Math.sin(clock * .25) * .02), tr.pitch ? tr.pitch(p) : .2, tr.roll ? tr.roll(p) : 0, a);
    x.pose(dt, { vis, open: tr.open(p), sel, still, grow: smooth(clamp(grow)), scatter: tr.scatter ? tr.scatter(p) * extra : 0 }); return { x, sel, vis, base };
  };
  let dt = 0;
  function frame(now) {
    raf = requestAnimationFrame(frame); const gap = now - last; last = now; dt = Math.min(.05, Math.max(0, gap / 1000));
    if (gap < 250) { slow += gap; if (++count === 45) { if (slow / 45 > 21 && ratio > .7) { drop *= .82; fit(); } count = slow = 0; } }
    const goal = clamp((scrollY - top) / span) * END, was = p; p = p < 0 || still ? goal : p + (goal - p) * (1 - Math.exp(-dt * 7)); if (Math.abs(goal - p) < .0004) p = goal;
    speed = lerp(speed, clamp(Math.abs(p - (was < 0 ? p : was)) / Math.max(dt, .001) / 3), 1 - Math.exp(-dt * 5));
    clock += still ? 0 : dt; grow += dt * 1.1; const k = 1 - Math.exp(-dt * 4); m.sx += ((m.inside && !still ? m.x : 0) - m.sx) * k; m.sy += ((m.inside && !still ? m.y : 0) - m.sy) * k;

    const lead = [put("a", A, p > 14 ? 1 : 0), put("e", E), put("w", W), put("j", J)].filter(Boolean).sort((a, b) => b.vis - a.vis)[0];
    const cv = C.vis(p);
    for (const [key, x, y, s] of [["c", -3.5, 1.9, .56], ["g", 9.5, 2.4, .56]]) {
      if (cv <= .01) { if (md[key]) md[key].rig.visible = false; continue; }
      const g = ensure(key), lift = C.rise(p) * (key === "c" ? 1 : 1.25); g.rig.rotation.set(.2 - m.sy * .1, (key === "c" ? -.35 : .4) + m.sx * .1 + (p - 14.6) * .22, 0); g.rig.scale.setScalar(s * (narrow ? .56 : 1));
      g.rig.position.set(narrow ? (key === "c" ? -4.6 : 4.4) : x, (narrow ? 4.6 : y) + lift, 0); g.pose(dt, { vis: cv, open: C.open(p) * .9, sel: -1, still, grow: 1 });
    }
    const mv = M.vis(p); mark.visible = mv > .01;
    if (mark.visible) { const s = narrow ? .8 : 1; mark.scale.setScalar(s); mark.position.set(narrow ? .384 : 9.6, narrow ? 3.92 : .2, 0); mLine.opacity = mv * (1 - M.fill(p)); mFill.opacity = M.fill(p); for (const o of outlines) o.g.setDrawRange(0, Math.floor(M.draw(p) * o.N) + 1); }

    shared.mouse.value.lerp(m.inside ? q.set(m.x, m.y, 0) : far, m.inside ? 1 - Math.exp(-dt * 12) : 1);
    air.t.value += still ? 0 : dt * (1 + speed * 9); air.rush.value = speed; air.show.value = Math.min(1, air.show.value + dt * .6);
    if (lead) { q.set(lead.base[0], lead.base[1], 0).project(cam); air.eng.value.lerp(new THREE.Vector2(q.x, q.y), k); } air.amp.value = lerp(air.amp.value, lead ? 1 : .3, k); air.size.value = narrow ? .5 : 1.05;
    r.render(scene, cam);

    /* Label of the part being shown; one at a time. */
    const show = lead && lead.sel >= 0 && lead.vis > .95; tag.style.opacity = show ? "1" : "0"; tag.style.visibility = show ? "visible" : "hidden";
    if (show) { const l = lead.x.label(lead.sel); if (strong.textContent !== l.title) { strong.textContent = l.title; small.textContent = l.note; tag.setAttribute("href", hrefOf(l.title)); }
      q.copy(l.at).project(cam); const x = clamp((q.x * .5 + .5) * vw, 20, vw - 20), y = clamp((.5 - q.y * .5) * vh, 170, vh - 40); tag.style.transform = `translate(${x}px,${y}px)`; box.style.marginLeft = Math.min(0, vw - 12 - box.offsetWidth - x) + "px"; }
    for (const c of captions) { const [a, b, d, e] = c.at, o = Math.min(a === b ? 1 : clamp((p - a) / (b - a)), d === e ? 1 : clamp((e - p) / (e - d))), dir = p < b ? 1 : -1; c.el.style.opacity = o; c.el.style.visibility = o > .01 ? "visible" : "hidden"; c.el.style.transform = still ? "none" : `translateY(${(1 - smooth(o)) * 46 * dir}px)`; }
    const ch = CHAPTERS.reduce((i, c, j) => (p >= c.from ? j : i), 0); if (ch !== chapter) { chapter = ch; onChapter(ch); }
    if (rail) rail.style.transform = `scaleX(${p / END})`;
  }
  on(section, "pointermove", (e) => { if (e.pointerType !== "mouse") return; m.x = e.clientX / vw * 2 - 1; m.y = 1 - e.clientY / vh * 2; m.inside = true; });
  on(section, "pointerleave", () => { m.inside = false; });
  const run = () => { const want = seen && !document.hidden; if (want && !raf) { last = performance.now(); raf = requestAnimationFrame(frame); } if (!want && raf) { cancelAnimationFrame(raf); raf = 0; } };
  const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; run(); }); io.observe(section); on(document, "visibilitychange", run);
  const ro = new ResizeObserver(fit); ro.observe(stage); ro.observe(section); fit(); run();
  return {
    go: (beat) => window.scrollTo({ top: top + beat / END * span, behavior: still ? "auto" : "smooth" }),
    stop() { off.abort(); cancelAnimationFrame(raf); raf = 0; io.disconnect(); ro.disconnect(); canvas.remove(); scene.traverse((o) => { o.geometry?.dispose(); [o.material].flat().forEach((x) => x?.dispose?.()); }); r.dispose(); r.forceContextLoss(); },
  };
}
