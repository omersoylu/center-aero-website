import * as THREE from "three";
import { shared, lerp } from "./kit.js";
import { CARDS, OFFSET } from "./card-models.js";

export function mountCards(boxes) {
  const off = new AbortController(), still = matchMedia("(prefers-reduced-motion: reduce)").matches, far = new THREE.Vector2(9, 9);
  const r = new THREE.WebGLRenderer({ antialias: true }); r.toneMapping = THREE.NoToneMapping; r.setClearColor(0x0b0e14);
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(22, 1.5, .1, 400); cam.position.z = 60; cam.updateMatrixWorld();
  const ray = new THREE.Raycaster(); let raf = 0, last = 0, t = 0, W = 0, asp = 0;
  const cards = [...boxes].map((box) => { const key = box.dataset.card, canvas = document.createElement("canvas"); canvas.className = "ca-card"; canvas.setAttribute("aria-hidden", "true"); box.append(canvas);
    return { key, box, canvas, ctx: canvas.getContext("2d"), m: { x: 0, y: 0, sx: 0, sy: 0, inside: false, still }, glow: far.clone(), hover: false, left: 1, md: null }; });
  const ensure = (c) => { if (!c.md) { c.md = CARDS[c.key](); const [x, y] = OFFSET[c.key] || [0, 0]; c.md.rig.position.set(x, y, 0); scene.add(c.md.rig); } return c.md; };
  const idle = window.requestIdleCallback ? (f) => window.requestIdleCallback(f, { timeout: 1500 }) : (f) => setTimeout(f, 200);
  const later = () => { if (off.signal.aborted) return; const c = cards.find((x) => !x.md); if (c) { ensure(c); idle(later); } }; idle(later);
  function size(box) { const w = Math.round(box.clientWidth * Math.min(devicePixelRatio, 2)), a = box.clientWidth / (box.clientHeight || 1); if (w === W && a === asp) return; W = w; asp = a; r.setSize(W, Math.round(W / asp), false); cam.aspect = asp; cam.fov = Math.atan(Math.tan(11 * Math.PI / 180) * 1.5 / asp) * 360 / Math.PI; cam.updateProjectionMatrix(); }
  function frame(now) {
    const dt = Math.min(.05, Math.max(0, (now - last) / 1000)); last = now; t += still ? 0 : dt; let busy = false;
    const mouse = shared.mouse.value.clone(), a0 = shared.asp.value;
    for (const c of cards) { if (!c.hover && c.left > .45) continue; busy = true; c.left = c.hover ? 0 : c.left + dt;
      const m = c.m, q = 1 - Math.exp(-dt * 4), md = ensure(c); size(c.box); shared.asp.value = asp; m.sx += ((m.inside ? m.x : 0) - m.sx) * q; m.sy += ((m.inside ? m.y : 0) - m.sy) * q;
      if (m.inside) { ray.setFromCamera(m, cam); md.pick(ray); }
      md.tick(dt, t, m, 1, c.hover); md.rig.scale.setScalar(lerp(1, md.o.zoom * Math.min(1, 1.5 / asp), md.open()));
      if (m.inside) c.glow.lerp(m, 1 - Math.exp(-dt * 12)); else c.glow.copy(far); shared.mouse.value.copy(c.glow);
      r.render(scene, cam); if (c.canvas.width !== r.domElement.width) { c.canvas.width = r.domElement.width; c.canvas.height = r.domElement.height; } c.ctx.drawImage(r.domElement, 0, 0);
      c.canvas.style.opacity = c.hover ? "1" : "0"; md.rig.visible = false; if (!c.hover && c.left > .45) md.tick(0, t, m, 0, false); }
    shared.mouse.value.copy(mouse); shared.asp.value = a0; raf = busy ? requestAnimationFrame(frame) : 0;
  }
  const wake = () => { if (!raf) { last = performance.now(); raf = requestAnimationFrame(frame); } };
  for (const c of cards) { const link = c.box.closest("a") || c.box, on = (type, fn) => link.addEventListener(type, fn, { signal: off.signal });
    const aim = (e) => { const b = c.box.getBoundingClientRect(); c.m.x = (e.clientX - b.left) / b.width * 2 - 1; c.m.y = 1 - (e.clientY - b.top) / b.height * 2; c.m.inside = c.m.y > -1; };
    const enter = (e) => { if (e.pointerType !== "mouse") return; aim(e); if (c.hover) return; c.hover = true; c.glow.set(c.m.x, c.m.y); wake(); };
    on("pointerenter", enter); on("pointermove", enter);
    on("pointerleave", () => { c.hover = false; c.m.inside = false; });
    on("focus", () => { if (link.matches(":focus-visible")) { c.hover = true; wake(); } }); on("blur", () => { c.hover = false; }); }
  return () => { off.abort(); cancelAnimationFrame(raf); raf = 1; cards.forEach((c) => c.canvas.remove()); scene.traverse((o) => { o.geometry?.dispose(); [o.material].flat().forEach((x) => x?.dispose?.()); }); r.dispose(); r.forceContextLoss(); };
}
