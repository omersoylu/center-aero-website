"use client";

import { useState, type ReactNode } from "react";
import { useLang } from "@/lib/i18n";
import type { Group } from "@/lib/content";
import { Line, type Balloon } from "./line/line";
import { SectionHeading } from "./ui/section-heading";
import { cn } from "@/lib/utils";

type Key = Group["key"];
type FocusProps = { focus: Key | null; onFocus: (key: Key | null) => void };

/* Where each group lives on the aircraft: part index in the exploded model and the balloon's place on it. */
const ON_AIRCRAFT: Record<Key, { part: number; at: [number, number, number] }> = {
  rotables: { part: 6, at: [1.2, -5.6, 4.6] },
  engine: { part: 5, at: [-7.4, -2.4, 5.6] },
  chemicals: { part: 3, at: [1, .9, 9] },
  expendables: { part: 2, at: [0, 3.2, 0] },
  gse: { part: 0, at: [-19.8, -.6, 0] },
};

/** "ATA 57 · 28 · Wing box" → "ATA 57 · 28" */
const ataCodes = (label: string) => label.split(" · ").filter((p, i, all) => all.slice(0, i + 1).every((x) => /^(ATA\s)?\d{2}$/.test(x))).join(" · ");

export function ProductGroups() {
  const { t } = useLang();
  const [focus, onFocus] = useState<Key | null>(null);
  const by = Object.fromEntries(t.groups.items.map((g) => [g.key, g])) as Record<Key, Group>;
  const f = { focus, onFocus };
  return (
    <section id="groups" className="bg-white">
      <div className="container-x py-24 md:py-32">
        <SectionHeading kicker={t.groups.kicker} title={t.groups.title} lead={t.groups.lead} />
        <div className="mt-14 grid gap-4 md:grid-cols-6">
          <Plate {...f} />
          <Card group={by.rotables} {...f} className="md:col-span-6 lg:col-span-3 lg:row-span-2" figure={<Loop labels={t.groups.rotableLoop} />} />
          <Card group={by.engine} {...f} className="md:col-span-3" figure={<Line scene="fan" className="h-[250px]" />} />
          <Card group={by.chemicals} {...f} className="md:col-span-3" legend={t.groups.sealLegend} figure={<Line scene="seal" className="h-[250px]" balloons={[{ n: 1, part: 1, at: [-6.6, .4, 4] }, { n: 2, part: 2, at: [0, 0, 5.2] }, { n: 3, part: 3, at: [1.2, 2.2, -2.7] }]} />} />
          <Card group={by.expendables} {...f} className="md:col-span-3" legend={t.groups.fastenerLegend} figure={<Line scene="stack" className="h-[270px]" balloons={[{ n: 1, part: 1, at: [.6, -3, 0] }, { n: 2, part: 2, at: [0, -3, 0] }, { n: 3, part: 3, at: [0, -3, 0] }]} />} />
          <Card group={by.gse} {...f} className="md:col-span-3" legend={t.groups.towLegend} figure={<Line scene="tow" className="h-[270px]" balloons={[{ n: 1, part: 1, at: [-8.8, 2, 0] }, { n: 2, part: 2, at: [2.4, 0, 0] }, { n: 3, part: 3, at: [0, -2.8, 0] }]} />} />
        </div>
      </div>
    </section>
  );
}

function Plate({ focus, onFocus }: FocusProps) {
  const { t } = useLang();
  const balloons: Balloon[] = t.groups.items.map((g, i) => ({ n: i + 1, ...ON_AIRCRAFT[g.key] }));
  return (
    <article className="grid overflow-hidden rounded-2xl bg-[#0b0e14] text-white md:col-span-6 lg:grid-cols-[1fr_330px]">
      <Line scene="plate" select={focus ? ON_AIRCRAFT[focus].part : -1} balloons={balloons} className="h-[280px] md:h-[460px]" />
      <ol className="m-0 list-none self-center p-6 lg:py-10 lg:pr-9 lg:pl-0">
        {t.groups.items.map((g, i) => (
          <li key={g.key} onPointerEnter={() => onFocus(g.key)} onPointerLeave={() => onFocus(null)} className="flex items-center gap-4 border-t border-white/12 py-4 first:border-t-0">
            <span className={cn("grid size-7 shrink-0 place-items-center rounded-full border text-[13px] font-bold tabular-nums transition-colors", focus === g.key ? "border-emerald-400 bg-emerald-400 text-graphite-950" : "border-graphite-500 text-graphite-300")}>{i + 1}</span>
            <span className="text-lg font-bold tracking-[-0.01em]">{g.title}</span>
            <span lang="en" className="ml-auto text-[13px] tabular-nums text-graphite-400">{ataCodes(t.hero.drawing.callouts[i])}</span>
          </li>
        ))}
      </ol>
    </article>
  );
}

function Card({ group, focus, onFocus, className, legend, figure }: FocusProps & { group: Group; className?: string; legend?: string; figure: ReactNode }) {
  const { t } = useLang();
  return (
    <article onPointerEnter={() => onFocus(group.key)} onPointerLeave={() => onFocus(null)}
      className={cn("flex flex-col overflow-hidden rounded-2xl bg-[#0b0e14] text-white", focus === group.key && "ring-1 ring-emerald-400/60", className)}>
      <div className="flex-1">{figure}{legend ? <p className="m-0 px-7 text-[13px] text-graphite-400">{legend}</p> : null}</div>
      <div className="p-7">
        <div className="flex items-baseline justify-between gap-4"><h3 className="m-0 text-2xl font-bold tracking-[-0.02em]">{group.title}</h3><abbr lang="en" title={t.groups.ataTitles[group.key]} className="text-right text-[13px] tabular-nums text-graphite-400 no-underline">{group.ata}</abbr></div>
        <p className="mt-2.5 mb-0 leading-relaxed text-graphite-300">{group.body}</p>
        <p className="mt-4 mb-0 text-[15px] font-semibold text-emerald-400">{group.examples}</p>
      </div>
    </article>
  );
}

/* On wing → removed → overhaul → serviceable, around the landing gear. */
function Loop({ labels }: { labels: string[] }) {
  const spots = ["left-1/2 top-[3%] -translate-x-1/2", "right-[2%] top-1/2 -translate-y-1/2", "left-1/2 bottom-[3%] -translate-x-1/2", "left-[2%] top-1/2 -translate-y-1/2"];
  return (
    <Line scene="gear" className="h-[400px] lg:h-full lg:min-h-[560px]">
      <svg viewBox="-100 -100 200 200" fill="none" className="pointer-events-none absolute left-1/2 top-1/2 size-[290px] -translate-x-1/2 -translate-y-1/2 sm:size-[340px] lg:size-[430px]">
        <circle r="88" stroke="#2b3949" />
        <circle r="88" stroke="#34d399" strokeWidth="1.6" pathLength={1} strokeDasharray="0.22 0.78" strokeLinecap="round" className="ca-orbit" />
      </svg>
      {labels.map((l, i) => <span key={l} className={cn("absolute whitespace-nowrap bg-[#0b0e14] px-2 py-1 text-[13px] font-semibold text-graphite-200 sm:text-[15px]", spots[i])}>{l}</span>)}
    </Line>
  );
}
