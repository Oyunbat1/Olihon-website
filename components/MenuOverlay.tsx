"use client";

import { useState, type MouseEvent as ReactMouseEvent } from "react";
import { usePathname } from "next/navigation";
import { motion, type Variants } from "framer-motion";
import { site } from "@/lib/site";
import { useCopy } from "@/lib/lang";
import { scrollToAnchor, resolveHref } from "@/lib/scroll";
import { OlihonBadge } from "./Logo";
import { CalendarIcon, GuestsIcon, FacebookIcon } from "./icons";
import LangToggle from "./LangToggle";

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

/* Long enough for the panels to clear before the page starts travelling. */
const CLOSE_THEN_SCROLL_MS = 480;

const left: Variants = {
  hidden: { x: "-100%" },
  visible: {
    x: "0%",
    transition: { duration: 0.8, ease: EASE, when: "beforeChildren" },
  },
  exit: { x: "-100%", transition: { duration: 0.6, ease: EASE } },
};

const right: Variants = {
  hidden: { x: "100%" },
  visible: { x: "0%", transition: { duration: 0.8, ease: EASE, delay: 0.06 } },
  exit: { x: "100%", transition: { duration: 0.6, ease: EASE } },
};

const list: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.05, delayChildren: 0.3 } },
  exit: { transition: { staggerChildren: 0.02, staggerDirection: -1 } },
};

const line: Variants = {
  hidden: { y: "115%" },
  visible: { y: "0%", transition: { duration: 0.75, ease: EASE } },
  exit: { y: "115%", transition: { duration: 0.3, ease: EASE } },
};

const fade: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: EASE, delay: 0.55 + i * 0.07 },
  }),
  exit: { opacity: 0, transition: { duration: 0.2 } },
};

/** Tomorrow, in the yyyy-mm-dd shape a date input expects. */
function isoDay(offset: number) {
  const d = new Date();
  d.setDate(d.getDate() + offset);
  return d.toISOString().slice(0, 10);
}

export default function MenuOverlay({ onClose }: { onClose: () => void }) {
  const { lang, t } = useCopy();
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [form, setForm] = useState({
    checkIn: isoDay(1),
    checkOut: isoDay(2),
    adults: 2,
    children: 0,
    note: "",
  });

  const go = (href: string) => (e: ReactMouseEvent) => {
    onClose();
    if (!isHome) return; // real navigation — resolveHref already points it at "/#section"
    e.preventDefault();
    scrollToAnchor(href, CLOSE_THEN_SCROLL_MS);
  };

  /* No PMS sits behind this, so the form composes an email rather than
     pretending to hold a room. */
  const enquiry = () => {
    const lines = [
      `${t.booking.checkIn}: ${form.checkIn}`,
      `${t.booking.checkOut}: ${form.checkOut}`,
      `${t.booking.adults}: ${form.adults}`,
      `${t.booking.children}: ${form.children}`,
      form.note ? `${t.booking.note}: ${form.note}` : "",
    ].filter(Boolean);
    return `${site.contact.emailHref}?subject=${encodeURIComponent(
      `${site.nameLatin} — ${t.booking.title}`,
    )}&body=${encodeURIComponent(lines.join("\n"))}`;
  };

  const address =
    lang === "mn" ? site.contact.addressLines : site.contact.addressLinesEn;

  const field =
    "w-full border-0 border-b border-ink/15 bg-transparent pb-2 font-sans text-[15px] text-ink transition-colors focus:border-brand focus:outline-none";

  return (
    <div
      className="fixed inset-0 z-[60] flex flex-col lg:flex-row"
      role="dialog"
      aria-modal="true"
      aria-label={t.header.dialogLabel}
    >
      {/* ================= Left: navigation ================= */}
      <motion.div
        variants={left}
        initial="hidden"
        animate="visible"
        exit="exit"
        className="flex min-h-0 flex-1 flex-col overflow-y-auto bg-warm px-6 pt-8 pb-10 md:px-12 lg:w-[58%] lg:flex-none lg:pt-10"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label={t.header.close}
          className="group -ml-1 h-9 w-9 shrink-0 text-accent"
        >
          <svg viewBox="0 0 24 24" fill="none" className="h-full w-full">
            <path
              d="M5 5l14 14M19 5L5 19"
              stroke="currentColor"
              strokeWidth="1.6"
              className="origin-center transition-transform duration-500 ease-out group-hover:rotate-90"
            />
          </svg>
        </button>

        <motion.nav variants={list} className="mt-10 flex flex-col lg:mt-14">
          {site.nav.map((item, i) => (
            <a
              key={item.href}
              href={resolveHref(pathname, item.href)}
              onClick={go(item.href)}
              className="mask-box block py-[0.22em]"
            >
              <motion.span
                variants={line}
                className="block font-heading text-[30px] leading-[1.32] font-normal text-ink transition-colors duration-300 hover:text-brand md:text-[38px]"
              >
                {t.nav[i]}
              </motion.span>
            </a>
          ))}
        </motion.nav>

        <motion.div
          variants={fade}
          custom={0}
          initial="hidden"
          animate="visible"
          exit="exit"
          className="mt-auto pt-14"
        >
          <address className="font-sans text-[15px] leading-[1.75] text-ink not-italic">
            {address.map((row) => (
              <span key={row} className="block">
                {row}
              </span>
            ))}
          </address>
          <a
            href={site.contact.mapHref}
            target="_blank"
            rel="noreferrer"
            className="mt-1 inline-block font-sans text-[15px] font-semibold text-ink underline underline-offset-4 transition-colors hover:text-brand"
          >
            {t.contact.findUs}
          </a>

          <div className="mt-7 flex flex-col gap-1 font-sans text-[15px] text-ink">
            <span>
              <span className="text-muted">{t.contact.phoneLabel} </span>
              <a
                href={site.contact.phoneHref}
                className="tnum font-semibold transition-colors hover:text-brand"
              >
                {site.contact.phone}
              </a>
            </span>
            <a
              href={site.contact.emailHref}
              className="transition-colors hover:text-brand"
            >
              {site.contact.email}
            </a>
          </div>

          <div className="mt-7 flex items-center gap-5">
            <LangToggle tone="dark" />
            {site.socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                aria-label={s.label}
                className="text-muted transition-colors duration-300 hover:text-brand"
              >
                <FacebookIcon className="h-[18px] w-[18px]" />
              </a>
            ))}
          </div>
        </motion.div>
      </motion.div>

      {/* ================= Right: booking ================= */}
      <motion.div
        variants={right}
        initial="hidden"
        animate="visible"
        exit="exit"
        className="flex min-h-0 flex-1 flex-col overflow-y-auto bg-paper px-6 py-10 md:px-12 lg:w-[42%] lg:flex-none lg:py-14"
      >
        <motion.div
          variants={fade}
          custom={0}
          initial="hidden"
          animate="visible"
          exit="exit"
          className="flex items-center justify-between gap-6"
        >
          <h2 className="font-heading text-[27px] font-normal text-brand md:text-[32px]">
            {t.booking.title}
          </h2>
          <OlihonBadge className="h-[46px] w-[46px] shrink-0 text-accent" />
        </motion.div>

        <motion.form
          variants={fade}
          custom={1}
          initial="hidden"
          animate="visible"
          exit="exit"
          id="book"
          onSubmit={(e) => {
            e.preventDefault();
            window.location.href = enquiry();
          }}
          className="mt-10 flex flex-col gap-8"
        >
          <div className="flex items-start gap-4">
            <CalendarIcon className="mt-1 h-5 w-5 shrink-0 text-muted" />
            <div className="grid flex-1 grid-cols-2 gap-5">
              <label className="flex flex-col gap-2">
                <span className="font-sans text-[12px] tracking-[0.06em] text-muted">
                  {t.booking.checkIn}
                </span>
                <input
                  type="date"
                  required
                  value={form.checkIn}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, checkIn: e.target.value }))
                  }
                  className={`${field} tnum`}
                />
              </label>
              <label className="flex flex-col gap-2">
                <span className="font-sans text-[12px] tracking-[0.06em] text-muted">
                  {t.booking.checkOut}
                </span>
                <input
                  type="date"
                  required
                  min={form.checkIn}
                  value={form.checkOut}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, checkOut: e.target.value }))
                  }
                  className={`${field} tnum`}
                />
              </label>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <GuestsIcon className="mt-1 h-5 w-5 shrink-0 text-muted" />
            <div className="grid flex-1 grid-cols-2 gap-5">
              <label className="flex flex-col gap-2">
                <span className="font-sans text-[12px] tracking-[0.06em] text-muted">
                  {t.booking.adults}
                </span>
                <input
                  type="number"
                  min={1}
                  max={8}
                  value={form.adults}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, adults: Number(e.target.value) }))
                  }
                  className={`${field} tnum`}
                />
              </label>
              <label className="flex flex-col gap-2">
                <span className="font-sans text-[12px] tracking-[0.06em] text-muted">
                  {t.booking.children}
                </span>
                <input
                  type="number"
                  min={0}
                  max={8}
                  value={form.children}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, children: Number(e.target.value) }))
                  }
                  className={`${field} tnum`}
                />
              </label>
            </div>
          </div>

          <label className="flex flex-col gap-2 pl-9">
            <span className="font-sans text-[12px] tracking-[0.06em] text-muted">
              {t.booking.note}
            </span>
            <input
              type="text"
              value={form.note}
              onChange={(e) => setForm((f) => ({ ...f, note: e.target.value }))}
              className={field}
            />
          </label>

          <div className="flex flex-col items-end gap-4 pl-9">
            <button
              type="submit"
              className="w-full bg-brand px-8 py-4 font-sans text-[13px] font-semibold tracking-[0.12em] text-paper uppercase transition-colors duration-400 hover:bg-brand-dark sm:w-auto"
            >
              {t.booking.submit}
            </button>
            <p className="font-sans text-[12px] leading-[1.7] text-muted">
              {t.booking.disclaimer}
            </p>
          </div>
        </motion.form>
      </motion.div>
    </div>
  );
}
