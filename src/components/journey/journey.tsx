"use client";

import { useEffect, useRef, useState } from "react";
import { useLang } from "@/lib/i18n";
import { CATALOG, partHref } from "@/lib/links";
import { Arrow, btnPrimary, wrap } from "../ui";
import { BEAT_VH, CAPTIONS, CHAPTERS, END } from "./timeline";

type Flight = { go: (beat: number) => void; stop: () => void };
const KEYS = ["aircraft", "engine", "rotables", "expendables", "center"] as const;

/* The scroll flight. All text is in the HTML; without WebGL the captions simply stack. */
export function Journey() {
  const { t } = useLang();
  const section = useRef<HTMLElement>(null), stage = useRef<HTMLDivElement>(null), tag = useRef<HTMLAnchorElement>(null), rail = useRef<HTMLDivElement>(null), flight = useRef<Flight | null>(null);
  const [state, setState] = useState<"wait" | "on" | "flat">("wait"), [at, setAt] = useState(0);

  useEffect(() => {
    let gone = false;
    import("./journey-scene").then(({ mountJourney }) => {
      if (gone || !section.current || !stage.current || !tag.current) return;
      const captions = [...section.current.querySelectorAll<HTMLElement>("[data-caption]")].map((el) => ({ el, at: CAPTIONS[el.dataset.caption as keyof typeof CAPTIONS] }));
      flight.current = mountJourney({ section: section.current, stage: stage.current, tag: tag.current, captions, rail: rail.current, onChapter: setAt, hrefOf: partHref });
      setState("on");
    }).catch(() => { if (!gone) setState("flat"); });
    return () => { gone = true; flight.current?.stop(); flight.current = null; };
  }, []);

  const flat = state === "flat";
  const low = flat ? "py-14" : "absolute inset-x-0 bottom-[92px] sm:bottom-[104px]";
  const spot = flat ? "py-14" : "absolute inset-x-0 bottom-[92px] min-[820px]:bottom-auto min-[820px]:top-1/2 min-[820px]:-translate-y-1/2";
  return (
    <section ref={section} id="top" className="relative bg-[#0b0e14] text-white" style={flat ? undefined : { height: `${END * BEAT_VH + 100}vh` }}>
      <div className={flat ? "pt-24" : "sticky top-0 h-dvh overflow-hidden"}>
        <div ref={stage} aria-hidden="true" className={`absolute inset-0 transition-opacity duration-1000 ${state === "on" ? "opacity-100" : "opacity-0"}`} />

        <div className={`${spot} pointer-events-none`}>
          <div data-caption="hero" className={wrap}>
            <h1 className="m-0 max-w-[7.6em] text-[clamp(44px,6.4vw,96px)] leading-[0.98] font-extrabold tracking-[-0.04em]">{t.hero.title.split(t.hero.em)[0]}<span className="text-emerald-400">{t.hero.em}</span>{t.hero.title.split(t.hero.em)[1]}</h1>
            <p className="mt-6 mb-0 max-w-[440px] text-[17px] sm:text-lg leading-relaxed text-graphite-300">{t.hero.lead}</p>
            <div className="mt-8 flex flex-wrap items-center gap-6 pointer-events-auto">
              <a href="#contact" className={btnPrimary}>{t.nav.cta}<Arrow /></a>
              <a href="#after" onClick={(e) => { const el = document.getElementById("after"); if (!el) return; e.preventDefault(); window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 71, behavior: "instant" }); }} className="text-[15px] font-semibold text-graphite-300 hover:text-white">{t.flight.skip}</a>
            </div>
          </div>
        </div>
        {KEYS.map((k) => (
          <div key={k} className={`${k === "center" ? spot : low} pointer-events-none`}>
            <div data-caption={k} className={wrap} style={flat ? undefined : { opacity: 0, visibility: "hidden" }}>
              <h2 className={`m-0 font-extrabold tracking-[-0.04em] leading-[0.98] ${k === "center" ? "max-w-[9.5em] text-[clamp(36px,4.6vw,72px)]" : "text-[clamp(44px,5.4vw,84px)]"}`}>{t.flight[k].title}</h2>
              {t.flight[k].body ? <p className="mt-4 mb-0 max-w-[560px] text-[17px] sm:text-lg leading-relaxed text-graphite-300">{t.flight[k].body}</p> : null}
              {k === "center" ? <p className="mt-8 mb-0 pointer-events-auto"><a href="#contact" className={btnPrimary}>{t.nav.cta}<Arrow /></a></p> : null}
            </div>
          </div>
        ))}

        {flat ? null : (
          <div className={`absolute inset-x-0 bottom-0 pb-4 sm:pb-6 transition-opacity duration-700 ${state === "on" ? "" : "opacity-0"}`}>
            <div className={wrap}>
              <div role="group" aria-label={t.flight.chapters.label} className="flex justify-between sm:justify-start sm:gap-8 overflow-x-auto [scrollbar-width:none]">
                {CHAPTERS.map((c, i) => (
                  <button key={c.key} type="button" aria-current={i === at} onClick={() => flight.current?.go(c.go)}
                    className="min-h-11 shrink-0 px-1 sm:px-0 text-[13px] sm:text-[15px] font-semibold text-graphite-400 hover:text-white aria-[current=true]:text-white transition-colors cursor-pointer max-sm:[&:not([aria-current=true])]:hidden">{t.flight.chapters.names[i]}</button>
                ))}
              </div>
              <div className="h-0.5 bg-white/12"><div ref={rail} className="h-full origin-left bg-emerald-400" style={{ transform: "scaleX(0)" }} /></div>
            </div>
          </div>
        )}

        <a ref={tag} href={CATALOG} tabIndex={-1} className="absolute left-0 top-0 w-0 h-0 whitespace-nowrap transition-opacity duration-200" style={{ opacity: 0, visibility: "hidden" }}>
          <i aria-hidden="true" className="absolute left-0 bottom-0 w-px h-[54px] bg-emerald-400 after:content-[''] after:absolute after:-left-[3px] after:-bottom-[3px] after:size-[7px] after:rounded-full after:bg-emerald-400" />
          <span className="absolute -left-px bottom-[54px] px-4 pt-2.5 pb-3 bg-white text-graphite-900 rounded-xl rounded-tl leading-[1.3]">
            <strong className="block text-[19px] font-extrabold tracking-[-0.01em] tabular-nums" /><small className="text-sm font-semibold text-graphite-500" />
          </span>
        </a>
      </div>
    </section>
  );
}
