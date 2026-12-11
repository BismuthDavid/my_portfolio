"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "motion/react";
import { Menu, X } from "lucide-react";
import type { Dictionary, Locale } from "@/content/types";

const sections = ["work", "data", "principles", "journey", "contact"] as const;

export function SiteHeader({ lang, nav, isHome }: { lang: Locale; nav: Dictionary["nav"]; isHome: boolean }) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30 });

  const otherLang: Locale = lang === "he" ? "en" : "he";
  const switchHref = pathname.replace(/^\/(he|en)(?=\/|$)/, `/${otherLang}`);
  const base = isHome ? "" : `/${lang}`;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Scroll-spy: highlight the nav item of the section currently in the middle of the viewport.
  useEffect(() => {
    if (!isHome) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [isHome]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:start-3 focus:z-[60] focus:rounded-lg focus:bg-signal-500 focus:px-4 focus:py-2 focus:font-semibold focus:text-ink-950"
      >
        {nav.skip}
      </a>
      <header
        className={`fixed inset-x-0 top-0 z-50 h-[var(--header-h)] transition-colors duration-300 ${
          scrolled || open ? "border-b border-white/[0.06] bg-ink-950/75 backdrop-blur-xl" : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex h-full max-w-6xl items-center justify-between px-5 sm:px-8">
          <Link href={`/${lang}`} className="group flex items-center gap-2.5" aria-label={lang === "he" ? "דוד ביסמוט, לדף הבית" : "David Bismuth, home"}>
            <span className="grid size-8 place-items-center rounded-lg border border-signal-500/40 bg-signal-500/10 font-mono text-[13px] font-semibold text-signal-400 transition group-hover:bg-signal-500/20">
              DB
            </span>
            <span className="hidden font-semibold tracking-tight text-ink-100 sm:inline">
              {lang === "he" ? "דוד ביסמוט" : "David Bismuth"}
            </span>
          </Link>

          <nav aria-label={lang === "he" ? "ניווט ראשי" : "Main"} className="hidden md:block">
            <ul className="flex items-center gap-1">
              {sections.map((id) => (
                <li key={id}>
                  <a
                    href={`${base}#${id}`}
                    aria-current={active === id ? "true" : undefined}
                    className={`relative rounded-full px-3.5 py-2 text-sm transition-colors ${
                      active === id ? "text-ink-100" : "text-ink-300 hover:text-ink-100"
                    }`}
                  >
                    {active === id && (
                      <motion.span
                        layoutId="nav-pill"
                        className="absolute inset-0 -z-10 rounded-full bg-white/[0.07]"
                        transition={{ type: "spring", stiffness: 400, damping: 34 }}
                      />
                    )}
                    {nav[id]}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <Link
              href={switchHref}
              hrefLang={otherLang}
              lang={otherLang}
              aria-label={nav.switchLangLabel}
              className="grid h-10 min-w-10 place-items-center rounded-full border border-white/10 px-3 font-mono text-xs font-medium text-ink-200 transition hover:border-signal-500/50 hover:text-signal-300"
            >
              {nav.switchLang}
            </Link>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? (lang === "he" ? "סגירת תפריט" : "Close menu") : lang === "he" ? "פתיחת תפריט" : "Open menu"}
              className="grid size-11 place-items-center rounded-full border border-white/10 text-ink-200 md:hidden"
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
        <motion.div
          aria-hidden
          style={{ scaleX: progress, transformOrigin: lang === "he" ? "100% 50%" : "0% 50%" }}
          className="absolute inset-x-0 bottom-0 h-px bg-linear-to-r from-signal-500/0 via-signal-500 to-signal-500/0"
        />
      </header>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-nav"
            aria-label={lang === "he" ? "ניווט ראשי" : "Main"}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 top-[var(--header-h)] z-40 bg-ink-950/95 backdrop-blur-xl md:hidden"
          >
            <ul className="flex flex-col gap-1 px-5 pt-6 pb-[env(safe-area-inset-bottom)]">
              {sections.map((id, i) => (
                <motion.li key={id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.04 * i }}>
                  <a
                    href={`${base}#${id}`}
                    onClick={() => setOpen(false)}
                    className="flex items-center justify-between border-b border-white/[0.06] py-4 text-2xl font-semibold text-ink-100"
                  >
                    {nav[id]}
                    <span className="font-mono text-xs text-ink-400">0{i + 1}</span>
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}
