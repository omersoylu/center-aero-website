"use client";

import { useEffect, useState } from "react";
import type { Lang } from "@/lib/content";
import { useLang } from "@/lib/i18n";
import { CATALOG, EMAIL, PHONE, REQUEST, groupHref } from "@/lib/links";
import { Logo } from "./logo";
import { btnPrimary, wrap } from "./ui";

function LangToggle({ dark }: { dark: boolean }) {
  const { lang, setLang, t } = useLang();
  return (
    <div role="group" aria-label={t.nav.language} className="flex gap-1 text-[15px] font-semibold">
      {(["en", "tr"] as Lang[]).map((l) => (
        <button key={l} type="button" onClick={() => setLang(l)} aria-pressed={lang === l}
          className={`min-h-11 px-1.5 cursor-pointer transition-colors ${dark ? "text-graphite-400 hover:text-white aria-pressed:text-white" : "text-graphite-400 hover:text-graphite-800 aria-pressed:text-graphite-900"}`}>{l.toUpperCase()}</button>
      ))}
    </div>
  );
}

export function Header() {
  const { t } = useLang();
  const [dark, setDark] = useState(true), [open, setOpen] = useState(false);
  useEffect(() => {
    const el = document.getElementById("after");
    if (!el) return;
    const read = () => setDark(el.getBoundingClientRect().top > 72);
    read(); window.addEventListener("scroll", read, { passive: true }); window.addEventListener("resize", read);
    return () => { window.removeEventListener("scroll", read); window.removeEventListener("resize", read); };
  }, []);
  const links = [["#groups", t.nav.groups], ["#sell", t.nav.sell], ["#how", t.nav.how], ["#platforms", t.nav.platforms], ["#contact", t.nav.contact]];
  const on = dark && !open, link = on ? "text-graphite-300 hover:text-white" : "text-graphite-800 hover:text-emerald-700";
  return (
    <header className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${on ? "border-transparent text-white" : "border-graphite-200 bg-white text-graphite-800"}`}>
      <div className={`${wrap} h-[72px] flex items-center gap-10`}>
        <a href="#top" aria-label="Center Aero" className="shrink-0"><Logo className="h-6 w-auto" /></a>
        <nav aria-label="Main" className="hidden xl:flex gap-7 text-[15px] font-semibold whitespace-nowrap grow">
          {links.map(([href, label]) => <a key={href} href={href} className={`transition-colors ${link}`}>{label}</a>)}
        </nav>
        <div className="hidden xl:flex items-center gap-5"><LangToggle dark={on} /><a href={REQUEST} className={`${btnPrimary} !h-10 !px-5`}>{t.nav.cta}</a></div>
        <button type="button" aria-expanded={open} onClick={() => setOpen(!open)} className="ml-auto xl:hidden min-h-11 text-[15px] font-semibold cursor-pointer">{t.nav.menu}</button>
      </div>
      {open ? (
        <div className={`${wrap} xl:hidden pb-6`}>
          {links.map(([href, label]) => <a key={href} href={href} onClick={() => setOpen(false)} className="block py-3 border-b border-graphite-200 text-lg font-semibold">{label}</a>)}
          <div className="mt-5 flex items-center justify-between"><LangToggle dark={false} /><a href={REQUEST} className={btnPrimary}>{t.nav.cta}</a></div>
        </div>
      ) : null}
    </header>
  );
}

export function Footer({ year }: { year: number }) {
  const { t } = useLang(), a = "text-graphite-300 hover:text-white transition-colors";
  const col = (title: string, items: [string, string][]) => (
    <nav aria-label={title} className="flex-[1_1_160px]">
      <div className="text-[15px] font-bold text-white">{title}</div>
      <ul className="mt-4 p-0 list-none leading-[2.1] text-[15px]">{items.map(([href, label]) => <li key={href + label}><a href={href} className={a}>{label}</a></li>)}</ul>
    </nav>
  );
  return (
    <footer className="bg-graphite-950 text-graphite-300">
      <div aria-hidden="true" className="threshold-lights" />
      <div className={`${wrap} pt-16 pb-10 flex flex-wrap gap-12`}>
        <div className="flex-[2_1_280px]">
          <Logo className="h-6 w-auto text-white" />
          <p className="mt-5 text-[15px] leading-relaxed">{t.footer.tagline}</p>
          <p className="mt-5 text-sm leading-[1.8] text-graphite-400 tabular-nums"><a href={`tel:${PHONE.replaceAll(" ", "")}`} className="hover:text-white">{PHONE}</a><br /><a href={`mailto:${EMAIL}`} className="hover:text-white">{EMAIL}</a><br />Üniversiteler Mah. 1597. Cad. 3/87 · Ankara</p>
        </div>
        {col(t.footer.catalog, [[`${CATALOG}/parts`, t.footer.allParts], ...t.groups.items.map((g): [string, string] => [groupHref(g.key), g.label])])}
        {col(t.footer.company, [["#sell", t.nav.sell], ["#how", t.nav.how], ["#platforms", t.nav.platforms], ["#contact", t.nav.contact], [REQUEST, t.footer.request]])}
      </div>
      <div className={`${wrap} pt-5 pb-8 border-t border-white/10 text-[13px] text-graphite-400`}>© {year} Center Havacılık A.Ş. {t.footer.rights}</div>
    </footer>
  );
}
