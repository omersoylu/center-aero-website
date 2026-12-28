import * as THREE from "three";
export const { PI, sin, cos, abs, pow, sqrt, min, max } = Math, TAU = PI * 2;
export const lerp = (a, b, t) => a + (b - a) * t, clamp = (x, a = 0, b = 1) => min(b, max(a, x)), smooth = (t) => t * t * (3 - 2 * t), v3 = (x, y, z) => new THREE.Vector3(x, y, z);
export const prof = (x0, x1, n, f) => Array.from({ length: n + 1 }, (_, i) => [lerp(x0, x1, i / n), f(i / n)]);
export const shared = { mouse: { value: new THREE.Vector2(9, 9) }, asp: { value: 1 } };
const fillMat = () => new THREE.MeshBasicMaterial({ color: 0x0b0e14, side: 2, polygonOffset: true, polygonOffsetFactor: 2, polygonOffsetUnits: 2 });
const lineMat = (u) => new THREE.ShaderMaterial({ uniforms: { ...shared, ...u }, transparent: true, depthWrite: false,
  vertexShader: `attribute vec3 nrm; uniform vec2 mouse; uniform float asp, lift; varying float v; varying float d;
    void main(){ vec4 c=projectionMatrix*modelViewMatrix*vec4(position,1.); vec2 q=(c.xy/c.w-mouse)*vec2(asp,1.); float k=exp(-dot(q,q)*26.); c=projectionMatrix*modelViewMatrix*vec4(position+nrm*k*lift,1.); v=k; d=1.-.5*smoothstep(-9.,9.,-(modelViewMatrix*vec4(position,1.)).z-60.); gl_Position=c; }`,
  fragmentShader: `uniform float on, grow, fade; varying float v, d; void main(){ vec3 c=mix(vec3(.60,.68,.77),vec3(.22,.90,.63),clamp(on+v*.8,0.,1.)); gl_FragColor=vec4(c, fade*grow*d*(.55+.4*v+.45*on)); }` });

export function model(name, o, define) {
  const fill = fillMat(), rig = new THREE.Group(), parts = [], fade = { value: 0 }, lift = { value: o.lift ?? .22 }; rig.visible = false;
  function part(pn, note, closed, open, opt, build) {
    const g = new THREE.Group(), rot = new THREE.Group(), u = { on: { value: 0 }, grow: { value: 0 }, fade, lift }, mat = lineMat(u), bag = { still: [[], []], spin: [[], []] }, to = { still: g, spin: rot }, i = parts.length, solids = []; if (opt.turn) g.rotation.set(...opt.turn); g.add(rot); rig.add(g);
    const seg = (w, a, b, na = v3(0, 0, 0), nb = na) => { bag[w][0].push(a.x, a.y, a.z, b.x, b.y, b.z); bag[w][1].push(na.x, na.y, na.z, nb.x, nb.y, nb.z); };
    const mesh = (w, geo) => { const m = new THREE.Mesh(geo, fill); m.userData.i = i; to[w].add(m); solids.push(m); };
    const raw = (w, pos, idx) => { const q = new THREE.BufferGeometry(); q.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); q.setIndex(idx); mesh(w, q); };
    const surf = (w, grid, { rings = true, longs = 0, solid = true } = {}) => { const n = grid.length, m = grid[0].length, pos = [], idx = [], mid = grid.map((r) => r.reduce((s, p) => s.add(p), v3(0, 0, 0)).multiplyScalar(1 / m)), nr = (r, j) => grid[r][j].clone().sub(mid[r]).normalize();
      for (let r = 0; r < n; r++) for (let j = 0; j < m; j++) { const p = grid[r][j]; pos.push(p.x, p.y, p.z); if (j < m - 1 && (rings === true || (rings && r % rings === 0))) seg(w, p, grid[r][j + 1], nr(r, j), nr(r, j + 1)); if (r < n - 1) { if (longs && j < m - 1 && j % longs === 0) seg(w, p, grid[r + 1][j], nr(r, j)); if (j < m - 1) { const a = r * m + j, b = a + m; idx.push(a, a + 1, b, b, a + 1, b + 1); } } }
      if (solid) raw(w, pos, idx); };
    const rev = (w, pr, { seg: S = 72, shape, ...x } = {}) => surf(w, pr.map(([px, r]) => Array.from({ length: S + 1 }, (_, j) => { const a = j / S * TAU, q = shape ? shape(a, r) : r; return v3(px, q * cos(a), q * sin(a)); })), x);
    const row = (w, x, n, r0, r1, ch0, ch1, tw0, tw1, { cuts = 3, sweep = 0, camber = .12, K = 5 } = {}) => { const pos = [], idx = []; let k0 = 0;
      for (let b = 0; b < n; b++) { const th = b / n * TAU, R = v3(0, cos(th), sin(th)), T = v3(0, -sin(th), cos(th)), pt = [];
        for (let c = 0; c <= cuts; c++) { const q = c / cuts, rr = lerp(r0, r1, q), ch = lerp(ch0, ch1, q), tw = lerp(tw0, tw1, q), l = []; for (let k = 0; k <= K; k++) { const s = k / K - .5, cv = camber * ch * (1 - 4 * s * s), t = s * ch * sin(tw) + cv * cos(tw) + sweep * sin(q * PI) * .35 - sweep * q * q, ph = t / rr; l.push(R.clone().multiplyScalar(rr * cos(ph)).addScaledVector(T, rr * sin(ph)).setX(x + s * ch * cos(tw) - cv * sin(tw))); } pt.push(l); }
        pt.forEach((l, c) => l.forEach((p, k) => { pos.push(p.x, p.y, p.z); if (k < K) seg(w, p, l[k + 1], R); if (c < cuts && (k === 0 || k === K)) seg(w, p, pt[c + 1][k], R); if (c < cuts && k < K) { const a = k0 + c * (K + 1) + k, z = a + K + 1; idx.push(a, a + 1, z, z, a + 1, z + 1); } })); k0 += (cuts + 1) * (K + 1); }
      raw(w, pos, idx); };
    const circle = (w, c, A, B, r, S = 14) => { let p = null; for (let k = 0; k <= S; k++) { const a = k / S * TAU, q = c.clone().addScaledVector(A, r * cos(a)).addScaledVector(B, r * sin(a)); if (p) seg(w, p, q); p = q; } };
    const ball = (w, c, r) => { mesh(w, new THREE.SphereGeometry(r * .97, 20, 14).translate(c.x, c.y, c.z)); for (const h of [-.6, -.2, .2, .6]) circle(w, v3(c.x + h * r, c.y, c.z), v3(0, 1, 0), v3(0, 0, 1), r * sqrt(1 - h * h), 18); circle(w, c, v3(1, 0, 0), v3(0, 1, 0), r, 18); };
    const tube = (w, pts, r, n = 60, S = 10) => { const c = new THREE.CatmullRomCurve3(pts), f = c.computeFrenetFrames(n), g2 = []; for (let k = 0; k <= n; k++) { const p = c.getPointAt(k / n); g2.push(Array.from({ length: S + 1 }, (_, j) => { const a = j / S * TAU; return p.clone().addScaledVector(f.normals[k], r * cos(a)).addScaledVector(f.binormals[k], r * sin(a)); })); } surf(w, g2, { longs: 5 }); };
    build({ rev, row, surf, seg, circle, ball, tube });
    for (const w of ["still", "spin"]) if (bag[w][0].length) { const q = new THREE.BufferGeometry(); q.setAttribute("position", new THREE.Float32BufferAttribute(bag[w][0], 3)); q.setAttribute("nrm", new THREE.Float32BufferAttribute(bag[w][1], 3)); const l = new THREE.LineSegments(q, mat); l.frustumCulled = false; to[w].add(l); }
    let hits = solids; if (opt.r) { const h = new THREE.Mesh(new THREE.CylinderGeometry(opt.r, opt.r, opt.len, 20).rotateZ(PI / 2), new THREE.MeshBasicMaterial({ visible: false })); h.position.x = opt.cx || 0; h.userData.i = i; g.add(h); hits = [h]; }
    const V = (p) => (typeof p === "number" ? v3(p, 0, 0) : p);
    parts.push({ pn, note, closed: V(closed), open: V(open), at: opt.at || v3(opt.cx || 0, opt.r + .15, 0), g, rot, u, hits, k: 0, push: 0, spin: 0, max: opt.spin ?? 2.2, dir: opt.dir || 1 });
  }
  define(part);
  let axis; if (o.shaft) { const u = { on: { value: 0 }, grow: { value: 0 }, fade, lift }, P = [], N = [], r = o.shaft; for (let j = 0; j < 8; j++) { const a = j / 8 * TAU; P.push(-.5, r * cos(a), r * sin(a), .5, r * cos(a), r * sin(a)); N.push(0, 0, 0, 0, 0, 0); } const q = new THREE.BufferGeometry(); q.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); q.setAttribute("nrm", new THREE.Float32BufferAttribute(N, 3)); const l = new THREE.LineSegments(q, lineMat(u)); l.frustumCulled = false; axis = new THREE.Group(); axis.add(l, new THREE.Mesh(new THREE.CylinderGeometry(r * .96, r * .96, 1, 20).rotateZ(PI / 2), fill)); axis.u = u; rig.add(axis); }
  const hits = parts.flatMap((p) => p.hits), n = parts.length;
  let e = 0, sel = 0, t0 = 0, seen = 0;
  /* Parts fly in from all around: one fixed direction and tumble per part. */
  const rnd = (i, k) => { const x = sin(i * 91.7 + k * 47.3) * 43758.5; return x - Math.floor(x); };
  parts.forEach((p, i) => { const a = i / n * TAU + rnd(i, 1); p.far = v3(cos(a) * 34, sin(a) * 20, (rnd(i, 2) - .3) * 40); p.tumble = [(rnd(i, 3) - .5) * 5, (rnd(i, 4) - .5) * 5, (rnd(i, 5) - .5) * 5]; });
  const spinAll = (dt, on) => parts.forEach((p, i) => { p.spin = on === null ? 0 : lerp(p.spin, .22 + (i === on ? p.max : 0), 1 - Math.exp(-dt * 2)); p.rot.rotation.x += p.dir * p.spin * dt; });
  const axisTo = (grow) => { if (!axis) return; const a = parts[0].g.position.x, b = parts[n - 1].g.position.x; axis.position.x = (a + b) / 2; axis.scale.x = max(.01, b - a); axis.u.grow.value = grow; };
  return { name, rig, o, parts, n,
    pick(ray) { const h = ray.intersectObjects(hits, false)[0]; if (h) sel = h.object.userData.i; return !!h; },
    label(i = sel) { const p = parts[i]; return { at: p.g.localToWorld(p.at.clone()), title: p.pn, note: p.note }; },
    open: () => e,
    /* Scroll-driven pose: vis 0-1, open 0-1, sel part index or -1, scatter 0-1, grow 0-1. */
    pose(dt, s) {
      fade.value = s.vis; rig.visible = s.vis > .01; fill.visible = s.vis > .55; if (!rig.visible) return; e = s.open;
      const q = s.still ? 1 : 1 - Math.exp(-dt * 7);
      parts.forEach((p, i) => { const on = i === s.sel ? 1 : 0; p.k = lerp(p.k, on, q); p.u.on.value = p.k; p.u.grow.value = s.grow ?? 1;
        if (o.axial !== false) { p.push = lerp(p.push, s.sel < 0 || i === s.sel ? 0 : i < s.sel ? -o.gap : o.gap, q); p.g.position.lerpVectors(p.closed, p.open, e); p.g.position.x += p.push * e - (o.mid || 0); }
        else { p.g.position.lerpVectors(p.closed, p.open, e * (1 + .35 * p.k)); p.g.position.x -= o.mid || 0; }
        const f = s.scatter || 0; p.base ??= p.g.rotation.toArray(); p.g.position.addScaledVector(p.far, f); p.g.rotation.set(p.base[0] + p.tumble[0] * f, p.base[1] + p.tumble[1] * f, p.base[2] + p.tumble[2] * f); });
      spinAll(dt, s.still ? null : s.sel); axisTo((s.grow ?? 1) * .8); },
    tick(dt, t, m, vis, active) {
      fade.value = vis; rig.visible = vis > .01; fill.visible = vis > .6; if (!rig.visible) { t0 = 0; e = 0; return; }
      seen += dt; t0 = active ? t0 + dt : max(0, min(t0, 1.2)); if (active && !m.inside && !m.still && t0 > 3.2) sel = Math.floor(t0 / 2.4) % n;
      const calm = m.still; const live = active && t0 > (o.wait ?? (seen < 3 ? 1.2 : .45)), q = 1 - Math.exp(-dt * 3.4); e = lerp(e, !live ? 0 : m.inside ? lerp(.72, 1, clamp(m.x * .9 + .5)) : .9, q);
      parts.forEach((p, i) => { const on = i === sel && live ? 1 : 0; p.k = lerp(p.k, on, 1 - Math.exp(-dt * 8)); p.u.on.value = p.k; p.u.grow.value = smooth(clamp(seen * 1.8 - i * 1.1 / n));
        if (o.axial !== false) { p.push = lerp(p.push, !live || i === sel ? 0 : i < sel ? -o.gap : o.gap, q); p.g.position.lerpVectors(p.closed, p.open, e); p.g.position.x += p.push * e - (o.mid || 0); }
        else { p.g.position.lerpVectors(p.closed, p.open, e * (1 + .35 * p.k)); p.g.position.x -= o.mid || 0; }
        p.spin = calm ? 0 : lerp(p.spin, live ? .22 + on * p.max : .1, 1 - Math.exp(-dt * 2)); p.rot.rotation.x += p.dir * p.spin * dt; });
      if (axis) { const a = parts[0].g.position.x, b = parts[n - 1].g.position.x; axis.position.x = (a + b) / 2; axis.scale.x = max(.01, b - a); axis.u.grow.value = smooth(clamp(seen - 1)) * .8; }
      rig.rotation.set((o.pitch ?? .2) - m.sy * .16, (o.yaw ?? .56) + m.sx * .16 + sin(t * .25) * .03, 0); } };
}
