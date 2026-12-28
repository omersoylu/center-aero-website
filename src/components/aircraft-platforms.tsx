"use client";

import { useState } from "react";
import { useLang } from "@/lib/i18n";
import type { Segment } from "@/lib/content";
import { ASPECT, SPANS } from "./line/fleet-data";
import { Line } from "./line/line";
import { SectionHeading } from "./ui/section-heading";
import { cn } from "@/lib/utils";

type Key = Segment["key"];

/* Three types per segment, drawn to one scale. The dimension lines sit exactly on the spans. */
function Lineup({ segKey }: { segKey: Key }) {
  const { t, lang } = useLang(), { wide, types, bar } = SPANS[segKey];
  const m = (v: number) => new Intl.NumberFormat(lang, { minimumFractionDigits: 1, maximumFractionDigits: 1 }).format(v);
  const pc = (v: number) => `${(v / wide) * 100}%`;
  return (
    <div className="overflow-x-auto [scrollbar-width:none]">
      <div className="min-w-[760px]">
        <div style={{ aspectRatio: ASPECT }} className="relative"><Line key={segKey} scene={segKey} className="absolute inset-0" /></div>
        <div className="relative h-16 text-graphite-300">
          {types.map((a) => (
            <div key={a.name} className="absolute top-0" style={{ left: pc(wide / 2 + a.x - a.span / 2), width: pc(a.span) }}>
              <div aria-hidden="true" className="h-2.5 border-x border-graphite-500 relative before:absolute before:inset-x-0 before:top-1/2 before:border-t before:border-graphite-500" />
              <p className="mt-2 mb-0 whitespace-nowrap text-center text-sm font-semibold text-white">{a.name} <span className="ml-1 font-medium tabular-nums text-graphite-400">{m(a.span)} m</span></p>
            </div>
          ))}
        </div>
        <div className="flex items-end justify-between gap-6 text-[13px] text-graphite-400">
          <div style={{ width: pc(bar) }} className="shrink-0"><p className="m-0 mb-1.5 whitespace-nowrap tabular-nums">{bar} m</p><div aria-hidden="true" className="h-2 border-x border-b border-graphite-500" /></div>
          <p className="m-0">{segKey === "rotary" ? t.aircraft.lineup.rotor : t.aircraft.lineup.span}</p>
        </div>
      </div>
    </div>
  );
}

export function AircraftPlatforms() {
  const { t } = useLang();
  const [active, setActive] = useState<Key>("commercial");
  const seg = t.aircraft.segments.find((s) => s.key === active) ?? t.aircraft.segments[0];
  return (
    <section id="aircraft" className="bg-[#0b0e14] text-white">
      <div className="container-x py-24 md:py-32">
        <SectionHeading dark kicker={t.aircraft.kicker} title={t.aircraft.title} lead={t.aircraft.lead} />
        <div role="tablist" aria-label={t.aircraft.kicker} className="mt-12 flex gap-8 border-b border-white/12">
          {t.aircraft.segments.map((s) => (
            <button key={s.key} id={`seg-${s.key}`} role="tab" type="button" aria-selected={s.key === active} aria-controls="seg-panel" onClick={() => setActive(s.key)}
              className="-mb-px min-h-12 cursor-pointer border-b-2 border-transparent text-base font-semibold text-graphite-400 transition-colors hover:text-white aria-selected:border-emerald-400 aria-selected:text-white sm:text-lg">{s.label}</button>
          ))}
        </div>
        <div id="seg-panel" role="tabpanel" aria-labelledby={`seg-${seg.key}`}>
          <Lineup segKey={seg.key} />
          <div className={cn("mt-14 grid gap-10", seg.families.length === 3 ? "md:grid-cols-3" : "md:grid-cols-2")}>
            {seg.families.map((f) => (
              <div key={f.maker} className="border-t border-white/12 pt-5">
                <h3 className="m-0 text-xl font-bold tracking-[-0.02em]" lang="en">{f.maker}</h3>
                <ul className="mt-4 mb-0 flex list-none flex-wrap gap-x-5 gap-y-2 p-0 text-[15px] tabular-nums text-graphite-300">{f.models.map((x) => <li key={x}>{x}</li>)}</ul>
              </div>
            ))}
          </div>
        </div>
        <p className="mt-14 mb-0 max-w-2xl text-graphite-400">{t.aircraft.more}</p>
      </div>
    </section>
  );
}
