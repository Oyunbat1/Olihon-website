"use client";

import { useEffect, useState, type MouseEvent as ReactMouseEvent } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { site } from "@/lib/site";
import { useCopy } from "@/lib/lang";
import { scrollToAnchor, resolveHref } from "@/lib/scroll";
import { OlihonMark } from "./Logo";
import LangToggle from "./LangToggle";
import MenuOverlay from "./MenuOverlay";

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

/* The bar's own height, in px, matching the h-[...] classes below. The mark
   is absolutely positioned so it contributes nothing to the row's height —
   without an explicit height here the background box is sized by the short
   text row alone and the mark hangs out underneath it. Tallest content is
   the mark plus its tagline: 44+8+10 = 62 on mobile, 56+8+11 = 75 from md. */
const HEADER_H = 88;
const HEADER_H_MD = 108;

/**
 * The reference keeps its header to three things: one word on the left, the
 * mark centred, one word on the right. The burger lives with the left word
 * rather than as a fourth element, so the balance survives.
 */
export default function Header() {
  const { t } = useCopy();
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [open, setOpen] = useState(false);
  const [overHero, setOverHero] = useState(isHome);

  /* White type only works while the photograph is behind it. Only the home
     page has that photograph, so anywhere else the header just stays in its
     solid, dark-on-paper state — there is no hero to scroll out from under. */
  useEffect(() => {
    if (!isHome) {
      setOverHero(false);
      return;
    }
    /* Flip to the light bar just as the hero's foot passes under the header,
       so the switch happens behind the bar rather than in open view. */
    const onScroll = () =>
      setOverHero(window.scrollY < window.innerHeight - HEADER_H_MD);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [isHome]);

  useEffect(() => {
    document.body.dataset.menuOpen = String(open);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      delete document.body.dataset.menuOpen;
    };
  }, [open]);

  /* On the home page this is an in-page scroll. Anywhere else the anchor
     cannot resolve locally, so the link is left to navigate for real —
     resolveHref has already pointed it at "/#section". */
  const go = (href: string) => (e: ReactMouseEvent) => {
    if (!isHome) return;
    e.preventDefault();
    scrollToAnchor(href);
  };

  return (
    <>
      <AnimatePresence mode="wait">
        {open && <MenuOverlay key="menu" onClose={() => setOpen(false)} />}
      </AnimatePresence>

      <motion.header
        initial={{ opacity: 0, y: -14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.1, ease: EASE, delay: 0.7 }}
        className={`pointer-events-none fixed inset-x-0 top-0 z-50 h-[88px] transition-colors duration-500 ease-out md:h-[108px] ${
          overHero ? "bg-transparent" : "bg-paper/95 backdrop-blur-sm"
        }`}
      >
        <div className="relative flex h-full items-center justify-between px-5 md:px-10">
          {/* ---------- Menu ---------- */}
          <div className="pointer-events-auto flex items-center gap-5">
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-expanded={open}
              className={`group flex items-center gap-3 transition-colors duration-500 ${
                overHero ? "text-paper" : "text-ink"
              }`}
            >
              <span className="relative block h-[9px] w-[22px]">
                <span className="absolute left-0 top-0 block h-px w-full bg-current transition-transform duration-500 ease-out group-hover:translate-y-[1px]" />
                <span className="absolute bottom-0 left-0 block h-px w-full bg-current transition-transform duration-500 ease-out group-hover:-translate-y-[1px]" />
              </span>
              <span className="font-heading text-[17px] font-medium md:text-[19px]">
                {t.header.menu}
              </span>
            </button>

            <span
              className={`hidden h-3 w-px transition-colors duration-500 sm:block ${
                overHero ? "bg-paper/30" : "bg-ink/20"
              }`}
            />
            <LangToggle className="hidden sm:flex" tone={overHero ? "light" : "dark"} />
          </div>

          {/* ---------- Mark ---------- */}
          <a
            href={resolveHref(pathname, "#top")}
            aria-label={site.name}
            onClick={go("#top")}
            className={`pointer-events-auto absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center transition-[color,opacity] duration-500 hover:opacity-80 ${
              overHero ? "text-paper" : "text-accent"
            }`}
          >
            <OlihonMark className="h-[44px] w-auto md:h-[56px]" />
            <span className="mt-2 text-[8px] tracking-[0.28em] md:text-[9px]">
              {t.header.tagline}
            </span>
          </a>

          {/* ---------- Book ---------- */}
          <a
            href={site.cta.bookHref}
            onClick={(e) => {
              e.preventDefault();
              setOpen(true);
            }}
            className={`pointer-events-auto font-heading text-[17px] font-medium transition-[color,opacity] duration-500 hover:opacity-75 md:text-[19px] ${
              overHero ? "text-paper" : "text-ink"
            }`}
          >
            {t.header.book}
          </a>
        </div>
      </motion.header>
    </>
  );
}
