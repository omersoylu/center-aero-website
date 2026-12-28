"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { useLang } from "@/lib/i18n";
import { CATALOG, EMAIL, PHONE, REQUEST, groupHref, stockMail } from "@/lib/links";
import { Arrow, btnPrimary, h2, wrap } from "./ui";

/* Words turn from grey to ink as the sentence crosses the screen. */
export function Statement() {
  const { t } = useLang(), root = useRef<HTMLParagraphElement>(null);
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    let raf = 0;
    const draw = () => { raf = 0; const b = el.getBoundingClientRect(), words = el.children, p = (innerHeight * .82 - b.top) / (b.height + innerHeight * .34); for (let i = 0; i < words.length; i++) (words[i] as HTMLElement).style.opacity = String(.16 + .84 * Math.min(1, Math.max(0, (p * (words.length + 5) - i) / 5))); };
    const on = () => { raf ||= requestAnimationFrame(draw); };
    draw(); window.addEventListener("scroll", on, { passive: true }); window.addEventListener("resize", on);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("scroll", on); window.removeEventListener("resize", on); };
  }, [t.statement]);
  return (
    <section id="after" className={`${wrap} py-28 sm:py-44`}>
      <p ref={root} className="m-0 max-w-[21em] text-[32px] sm:text-[clamp(40px,4.6vw,64px)] leading-[1.14] font-extrabold tracking-[-0.03em] text-graphite-900">
        {t.statement.split(" ").map((w, i) => <span key={`${i}${w}`}>{w} </span>)}
      </p>
    </section>
  );
}

export function Groups() {
  const { t } = useLang(), grid = useRef<HTMLDivElement>(null);
  /* Hover turns the photo into the line drawing; phones keep the photo. */
  useEffect(() => {
    const el = grid.current;
    if (!el || !window.matchMedia("(hover: hover)").matches) return;
    let gone = false, stop: (() => void) | undefined;
    const io = new IntersectionObserver(([e]) => { if (!e.isIntersecting) return; io.disconnect(); import("./journey/cards").then(({ mountCards }) => { if (!gone) stop = mountCards(el.querySelectorAll<HTMLElement>("[data-card]")); }).catch(() => {}); }, { rootMargin: "200px" });
    io.observe(el);
    return () => { gone = true; io.disconnect(); stop?.(); };
  }, []);
  return (
    <section id="groups" className={`${wrap} pb-24 sm:pb-32`}>
      <div className="flex flex-wrap items-end justify-between gap-6">
        <h2 className={h2}>{t.groups.title}</h2>
        <a href={`${CATALOG}/parts`} className="inline-flex items-center gap-2 font-semibold text-emerald-700 hover:text-graphite-800">{t.groups.all}<Arrow /></a>
      </div>
      <div ref={grid} className="mt-10 grid grid-cols-2 lg:grid-cols-6 gap-4">
        {t.groups.items.map((g, i) => (
          <a key={g.key} href={groupHref(g.key)} className={`block border border-graphite-200 rounded-xl overflow-hidden hover:border-graphite-800 transition-colors ${i < 2 ? "col-span-2 sm:col-span-1 lg:col-span-3" : "lg:col-span-2"} ${i === 4 ? "max-lg:col-span-2" : ""}`}>
            <div data-card={g.key} className={`relative bg-[#0b0e14] ${i < 2 ? "aspect-[2/1]" : "aspect-[3/2]"}`}><Image src={`/photos/${g.key}.webp`} alt="" fill sizes="(max-width: 1024px) 100vw, 620px" className="object-cover" /></div>
            <div className="px-5 pt-[18px] pb-5"><h3 className="m-0 text-xl font-bold tracking-[-0.02em] text-graphite-900">{g.label}</h3><p className="mt-1 mb-0 text-[15px] text-graphite-500">{g.note}</p></div>
          </a>
        ))}
      </div>
    </section>
  );
}

export function Sell() {
  const { t } = useLang();
  return (
    <section id="sell" className="bg-graphite-50 border-y border-graphite-200">
      <div className={`${wrap} py-24 sm:py-32 grid gap-14 lg:grid-cols-[1.1fr_1fr]`}>
        <div><h2 className={`${h2} max-w-[8em]`}>{t.sell.title}</h2><a href={stockMail(t.sell.subject, t.sell.body)} className={`${btnPrimary} mt-9`}>{t.sell.cta}<Arrow /></a></div>
        <dl className="m-0">
          {t.sell.points.map(([a, b]) => <div key={a} className="py-6 border-t border-graphite-300 last:border-b"><dt className="text-xl font-bold tracking-[-0.02em] text-graphite-900">{a}</dt><dd className="mt-1.5 ml-0 text-[17px] text-graphite-500">{b}</dd></div>)}
        </dl>
      </div>
    </section>
  );
}

export function How() {
  const { t } = useLang();
  return (
    <section id="how" className={`${wrap} py-24 sm:py-32`}>
      <h2 className={h2}>{t.how.title}</h2>
      <ol className="mt-14 p-0 list-none grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
        {t.how.steps.map(([a, b], i) => <li key={a}><div className="tabular-nums text-[30px] leading-none font-extrabold tracking-[-0.02em] text-emerald-700">{`0${i + 1}`}</div><h3 className="mt-3.5 mb-0 text-xl leading-snug font-bold tracking-[-0.02em] text-graphite-900">{a}</h3><p className="mt-2 mb-0 leading-relaxed text-graphite-500">{b}</p></li>)}
      </ol>
    </section>
  );
}

export function Platforms() {
  const { t } = useLang();
  return (
    <section id="platforms" className={`${wrap} pb-24 sm:pb-32`}>
      <div aria-hidden="true" className="rule-centreline" />
      <h2 className={`${h2} pt-24 sm:pt-32`}>{t.platforms.title}</h2>
      <div className="mt-12">
        {t.platforms.items.map(([name, makers]) => (
          <div key={name} className="grid gap-6 lg:grid-cols-[1fr_3fr] py-9 border-t border-graphite-200">
            <h3 className="m-0 text-2xl font-extrabold tracking-[-0.02em] text-graphite-900">{name}</h3>
            <dl className="m-0 grid gap-5">{makers.map(([maker, models]) => <div key={maker} className="grid sm:grid-cols-[180px_1fr] gap-x-6"><dt className="font-bold text-graphite-900">{maker}</dt><dd className="m-0 leading-relaxed text-graphite-600 tabular-nums">{models}</dd></div>)}</dl>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Contact() {
  const { t } = useLang(), c = t.contact;
  return (
    <section id="contact" className="bg-[#0b0e14] text-white">
      <div className={`${wrap} py-24 sm:py-32`}>
        <h2 className="m-0 text-[clamp(40px,6.4vw,96px)] leading-[0.98] font-extrabold tracking-[-0.04em]">{c.title}</h2>
        <div className="mt-14 grid gap-14 lg:grid-cols-2">
          <div className="min-w-0">
            <h3 className="m-0 text-2xl font-bold tracking-[-0.02em]">{c.need}</h3>
            <form action={`${CATALOG}/parts`} role="search" className="mt-6 flex items-center max-w-[540px] h-[60px] p-1.5 pl-6 bg-white rounded-full focus-within:shadow-[0_0_0_3px_#34d399]">
              <label htmlFor="q" className="sr-only">{c.needLabel}</label>
              <input id="q" name="q" type="search" required placeholder={c.needPlaceholder} className="flex-1 min-w-0 border-0 bg-transparent outline-none text-base font-medium text-graphite-950 placeholder:text-graphite-500" />
              <button type="submit" className={`${btnPrimary} !px-5 cursor-pointer`}>{c.needCta}</button>
            </form>
            <a href={REQUEST} className="mt-6 inline-flex items-center gap-2 font-semibold text-emerald-400 hover:text-white">{c.needAlt}<Arrow /></a>
          </div>
          <div className="min-w-0">
            <h3 className="m-0 text-2xl font-bold tracking-[-0.02em]">{c.sell}</h3>
            <a href={stockMail(t.sell.subject, t.sell.body)} className="mt-6 block w-fit text-[clamp(22px,2.6vw,34px)] font-extrabold tracking-[-0.02em] text-emerald-400 hover:text-white">{EMAIL}</a>
            <a href={`tel:${PHONE.replaceAll(" ", "")}`} className="mt-3 block w-fit text-xl font-semibold tabular-nums hover:text-emerald-400">{PHONE}</a>
            <p className="mt-3 mb-0 text-graphite-400">{c.office}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
