"use client";

import { useParams } from "next/navigation";
import { motion } from "framer-motion";
import { site } from "@/lib/site";
import { useCopy } from "@/lib/lang";
import { useRouteTransition } from "@/lib/transition";
import { RevealLines, Rise, RiseItem } from "@/components/Reveal";

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

function BackLink({
  href,
  label,
  className = "",
}: {
  href: string;
  label: string;
  className?: string;
}) {
  const { go } = useRouteTransition();
  const { t } = useCopy();
  return (
    <button
      type="button"
      onClick={() => go(href, label)}
      className={`group inline-flex items-center gap-3 font-sans text-[13px] tracking-[0.14em] text-muted uppercase transition-colors hover:text-ink ${className}`}
    >
      <span className="block h-px w-[24px] bg-current transition-[width] duration-500 ease-out group-hover:w-[36px]" />
      {label}
    </button>
  );
}

/**
 * One rate, one page. The slug comes straight from site.rooms — anything
 * that doesn't match falls through to the not-found panel rather than a
 * blank layout, since a stale or mistyped link is the likeliest way here.
 */
export default function RoomDetailPage() {
  const params = useParams<{ slug: string }>();
  const { lang, t } = useCopy();

  const index = site.rooms.findIndex((r) => r.slug === params.slug);
  const room = index >= 0 ? site.rooms[index] : null;
  const item = index >= 0 ? t.roomsPage.items[index] : null;

  if (!room || !item) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center bg-paper px-5 text-center">
        <h1 className="font-heading text-[8vw] font-light text-ink md:text-[3vw]">
          {t.roomDetail.notFoundTitle}
        </h1>
        <p className="mt-4 max-w-[42ch] font-sans text-[15px] leading-[1.8] text-muted">
          {t.roomDetail.notFoundBody}
        </p>
        <BackLink href="/rooms" label={t.roomDetail.notFoundCta} className="mt-8" />
      </main>
    );
  }

  const priceText = room.price
    ? `${room.price.toLocaleString("en-US")}₮`
    : t.roomsPage.pending;
  const countText = room.count
    ? `${room.count} ${t.roomTypes.countLabel}`
    : t.roomsPage.pending;
  const subject = encodeURIComponent(`${site.nameLatin} — ${item.name}`);
  const body = encodeURIComponent(
    `${item.name} (${item.capacity})\n${t.roomsPage.priceLabel}: ${priceText}`,
  );

  return (
    <main className="min-h-screen bg-paper pt-[120px] pb-[14vh] md:pt-[150px]">
      <div className="mx-auto w-full max-w-[1200px] px-5 md:px-10">
        <BackLink href="/rooms" label={t.roomDetail.back} />

        <div className="mt-10 grid grid-cols-1 gap-12 md:mt-14 md:grid-cols-12 md:gap-14">
          {/* ---------- Frame ---------- */}
          <motion.figure
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.1, ease: EASE, delay: 0.1 }}
            className="relative aspect-[4/3] w-full overflow-hidden bg-warm md:col-span-7"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={room.image}
              alt={item.name}
              className="h-full w-full object-cover"
            />
          </motion.figure>

          {/* ---------- Details ---------- */}
          <div className="flex flex-col justify-center md:col-span-5">
            <h1>
              <RevealLines
                key={`${lang}-${room.slug}`}
                lines={[item.name]}
                delay={0.2}
                className="font-heading text-[9vw] leading-[1.16] font-light text-ink md:text-[3vw]"
              />
            </h1>

            <Rise key={`${lang}-${room.slug}-meta`} delay={0.35} className="mt-6">
              <RiseItem className="flex items-baseline gap-3 font-sans text-[14px] text-muted">
                <span>{item.capacity}</span>
                <span className="block h-3 w-px bg-ink/20" />
                <span className="tnum">{countText}</span>
              </RiseItem>

              <RiseItem className="mt-6 flex items-baseline gap-2 border-t border-ink/10 pt-5">
                <span className="font-sans text-[11px] tracking-[0.14em] text-muted uppercase">
                  {t.roomsPage.priceLabel}
                </span>
                <span
                  className={`tnum font-heading text-[22px] ${
                    room.price ? "text-ink" : "text-muted italic"
                  }`}
                >
                  {priceText}
                </span>
              </RiseItem>

              <RiseItem className="mt-8">
                <span className="block font-sans text-[11px] tracking-[0.14em] text-muted uppercase">
                  {t.roomDetail.amenitiesLabel}
                </span>
                <ul className="mt-3 flex flex-col">
                  {t.rooms.amenities.map((a) => (
                    <li
                      key={a}
                      className="flex items-center gap-4 border-b border-ink/10 py-3 font-sans text-[15px] text-ink last:border-b-0"
                    >
                      <span className="block h-1 w-1 shrink-0 rounded-full bg-brand" />
                      {a}
                    </li>
                  ))}
                </ul>
              </RiseItem>

              <RiseItem className="mt-8">
                <a
                  href={`${site.contact.emailHref}?subject=${subject}&body=${body}`}
                  className="inline-block bg-brand px-8 py-4 font-sans text-[13px] font-semibold tracking-[0.12em] text-paper uppercase transition-colors duration-400 hover:bg-brand-dark"
                >
                  {t.roomsPage.enquire}
                </a>
              </RiseItem>
            </Rise>
          </div>
        </div>
      </div>
    </main>
  );
}
