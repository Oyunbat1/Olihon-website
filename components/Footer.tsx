"use client";

import type { MouseEvent as ReactMouseEvent } from "react";
import { usePathname } from "next/navigation";
import { site } from "@/lib/site";
import { useCopy } from "@/lib/lang";
import { scrollToAnchor, resolveHref } from "@/lib/scroll";
import { useRouteTransition } from "@/lib/transition";

const label = "font-sans text-[11px] tracking-[0.18em] text-muted uppercase";
const link =
  "font-sans text-[15px] text-ink transition-colors duration-300 hover:text-brand";

/**
 * Minimal four-column footer over an oversized wordmark.
 *
 * Light rather than dark: the whole site is paper-on-ink, and a black slab
 * at the foot would read as a different site. The wordmark carries the
 * weight instead, set just far enough above the background to be felt
 * rather than read, and cropped by the footer's own overflow.
 *
 * ⚠️ No newsletter field, unlike the reference. There is no mailing list to
 * sign anyone up to — the column offers the phone and the inbox, which are
 * the two things the venue actually answers.
 */
export default function Footer() {
  const { lang, t } = useCopy();
  const pathname = usePathname();
  const isHome = pathname === "/";
  const { go } = useRouteTransition();

  const address =
    lang === "mn" ? site.contact.addressLines : site.contact.addressLinesEn;

  const onAnchor = (href: string) => (e: ReactMouseEvent) => {
    if (!isHome) return; // resolveHref already points it at "/#section"
    e.preventDefault();
    scrollToAnchor(href);
  };

  const rooms = site.footerRooms.map((slug) => {
    const i = site.rooms.findIndex((r) => r.slug === slug);
    return { slug, name: t.roomsPage.items[i].name };
  });

  return (
    <footer
      /* Carries the #contact anchor: the standalone Contact section was
         removed once this footer covered the same ground, and the nav item
         still has to land somewhere. */
      id="contact"
      className="relative isolate scroll-mt-[104px] overflow-hidden border-t border-ink/10 bg-warm md:scroll-mt-[128px]"
    >
      {/* ---------- Columns ---------- */}
      <div className="relative z-10 mx-auto grid w-full max-w-[1400px] grid-cols-2 gap-x-8 gap-y-12 px-5 pt-[12vh] md:grid-cols-4 md:gap-10 md:px-10">
        {/* Sitemap */}
        <div className="flex flex-col gap-5">
          <span className={label}>{t.footer.navLabel}</span>
          <nav className="flex flex-col gap-2.5">
            {site.nav.map((item, i) => (
              <a
                key={item.href}
                href={resolveHref(pathname, item.href)}
                onClick={onAnchor(item.href)}
                className={link}
              >
                {t.nav[i]}
              </a>
            ))}
          </nav>
        </div>

        {/* Rooms */}
        <div className="flex flex-col gap-5">
          <span className={label}>{t.footer.roomsLabel}</span>
          <nav className="flex flex-col items-start gap-2.5">
            {rooms.map((room) => (
              <button
                key={room.slug}
                type="button"
                onClick={() => go(`/rooms/${room.slug}`, room.name)}
                className={`${link} text-left`}
              >
                {room.name}
              </button>
            ))}
            <button
              type="button"
              onClick={() => go("/rooms", t.nav[1])}
              className="group mt-1 inline-flex items-center gap-2.5 font-sans text-[15px] text-ink"
            >
              {t.footer.allRooms}
              <span className="block h-px w-[18px] bg-brand transition-[width] duration-500 ease-out group-hover:w-[30px]" />
            </button>
          </nav>
        </div>

        {/* Contact */}
        <div className="flex flex-col gap-5">
          <span className={label}>{t.footer.contactLabel}</span>
          <div className="flex flex-col gap-2.5">
            <a href={site.contact.phoneHref} className={`${link} tnum`}>
              {site.contact.phone}
            </a>
            <a href={site.contact.emailHref} className={link}>
              {site.contact.email}
            </a>
            <a
              href={site.contact.mapHref}
              target="_blank"
              rel="noreferrer"
              className="mt-1 font-sans text-[14px] leading-[1.7] text-muted transition-colors duration-300 hover:text-brand"
            >
              {address.map((row) => (
                <span key={row} className="block">
                  {row}
                </span>
              ))}
            </a>
          </div>
        </div>

        {/* Booking */}
        <div className="col-span-2 flex flex-col gap-5 md:col-span-1">
          <span className={label}>{t.footer.bookLabel}</span>
          <p className="max-w-[34ch] font-sans text-[16px] leading-[1.7] text-ink">
            {t.footer.bookLine}
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={site.contact.phoneHref}
              className="bg-brand px-6 py-3 font-sans text-[12px] font-semibold tracking-[0.12em] text-paper uppercase transition-colors duration-400 hover:bg-brand-dark"
            >
              {t.contact.callCta}
            </a>
            <a
              href={site.contact.emailHref}
              className="border border-ink/20 px-6 py-3 font-sans text-[12px] tracking-[0.12em] text-ink uppercase transition-colors duration-400 hover:border-brand hover:text-brand"
            >
              {t.contact.emailCta}
            </a>
          </div>
        </div>
      </div>

      {/* ---------- Wordmark ----------
          Shorter than the line box on purpose, so the footer's overflow
          crops the foot of the letters exactly as the reference does. */}
      <div
        aria-hidden
        className="pointer-events-none relative mt-[7vh] h-[15vw] select-none overflow-hidden"
      >
        <span className="absolute inset-x-0 top-0 block text-center font-heading text-[21vw] leading-[0.82] font-light tracking-[-0.01em] whitespace-nowrap text-ink/[0.07]">
          {site.name}
        </span>
      </div>

      {/* ---------- Bottom bar ---------- */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1400px] flex-col gap-3 px-5 pb-8 font-sans text-[11px] tracking-[0.16em] text-muted uppercase md:flex-row md:items-center md:justify-between md:px-10">
        <span>
          © {new Date().getFullYear()} {site.name}. {t.footer.rights}
        </span>

        <div className="flex items-center gap-4">
          {site.socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noreferrer"
              className="transition-colors duration-300 hover:text-brand"
            >
              {s.label}
            </a>
          ))}
        </div>

        <span>{t.footer.place}</span>
      </div>
    </footer>
  );
}
