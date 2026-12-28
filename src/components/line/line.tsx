"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";

export type Balloon = { n: number; part: number; at: [number, number, number] };
type Mounted = { select: (i: number) => void; stop: () => void };

/** A 3D line figure on the dark ground. `select` lights one part; balloons follow their part. */
export function Line({ scene, select = -1, balloons = [], className, children }: { scene: string; select?: number; balloons?: Balloon[]; className?: string; children?: ReactNode }) {
  const box = useRef<HTMLDivElement>(null), fig = useRef<Mounted | null>(null), sel = useRef(select);
  useEffect(() => { sel.current = select; fig.current?.select(select); }, [select]);
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    let gone = false;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      import("./stage").then(({ mountLine }) => {
        if (gone) return;
        const points = [...el.querySelectorAll<HTMLElement>("[data-part]")].map((b) => ({ el: b, part: Number(b.dataset.part), at: b.dataset.at!.split(",").map(Number) }));
        fig.current = mountLine(el, scene, points); fig.current.select(sel.current);
      }).catch(() => {});
    }, { rootMargin: "500px" });
    io.observe(el);
    return () => { gone = true; io.disconnect(); fig.current?.stop(); fig.current = null; };
  }, [scene]);
  return (
    <div ref={box} aria-hidden="true" className={cn("relative overflow-hidden bg-[#0b0e14]", className)}>
      {balloons.map((b) => (
        <span key={b.n} data-part={b.part} data-at={b.at.join(",")} style={{ left: "-20%" }}
          className="pointer-events-none absolute z-10 grid size-6 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-graphite-500 bg-[#0b0e14] text-xs font-bold tabular-nums text-graphite-200 transition-colors data-[on='1']:border-emerald-400 data-[on='1']:bg-emerald-400 data-[on='1']:text-graphite-950">{b.n}</span>
      ))}
      {children}
    </div>
  );
}
