"use client";

import { motion } from "framer-motion";
import { site } from "@/lib/site";
import { useCopy } from "@/lib/lang";
import { useRouteTransition } from "@/lib/transition";
import { RevealLines, Rise, RiseItem } from "@/components/Reveal";

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

/**
 * The full rate sheet — every category the venue itself publishes, priced
 * and counted exactly as far as the sources agree. Where they don't,
 * `t.roomsPage.pending` says so rather than a guessed number; see the
 * reconciliation note on `site.rooms`.
 */
export default function RoomsPage() {
  const { lang, t } = useCopy();
  const { go } = useRouteTransition();

  return (
    <main className="min-h-screen bg-paper pt-[120px] pb-[14vh] md:pt-[150px]">
      <div className="mx-auto w-full max-w-[1400px] px-5 md:px-10">
        {/* ---------- Back ---------- */}
        <motion.button
          type="button"
          onClick={() => go("/", t.nav[0])}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, ease: EASE }}
          className="group inline-flex items-center gap-3 font-sans text-[13px] tracking-[0.14em] text-muted uppercase transition-colors hover:text-ink"
        >
          <span className="block h-px w-[24px] bg-current transition-[width] duration-500 ease-out group-hover:w-[36px]" />
          {t.roomsPage.back}
        </motion.button>

        {/* ---------- Heading ---------- */}
        <div className="mt-10 max-w-[68ch] md:mt-14">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.1 }}
            className="block font-sans text-[12px] tracking-[0.2em] text-muted"
          >
            {t.roomsPage.eyebrow}
          </motion.span>

          <h1 className="mt-6">
            <RevealLines
              key={lang}
              lines={[t.roomsPage.heading]}
              delay={0.15}
              className="font-heading text-[9vw] leading-[1.16] font-light text-ink md:text-[3.6vw]"
            />
          </h1>

          <Rise key={`${lang}-intro`} delay={0.3} className="mt-8">
            <RiseItem className="font-sans text-[16px] leading-[1.9] text-muted md:text-[17px]">
              {t.roomsPage.intro}
            </RiseItem>
          </Rise>
        </div>

        {/* ---------- Rate sheet ---------- */}
        <Rise
          key={`${lang}-rooms`}
          stagger={0.07}
          delay={0.1}
          amount={0.15}
          className="mt-[10vh] grid grid-cols-1 gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-4"
        >
          {site.rooms.map((room, i) => {
            const item = t.roomsPage.items[i];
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
              <RiseItem key={room.slug} className="group flex flex-col">
                <button
                  type="button"
                  onClick={() => go(`/rooms/${room.slug}`, item.name)}
                  className="flex flex-col text-left"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-warm">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={room.image}
                      alt={item.name}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-[1.045]"
                    />
                  </div>

                  <h2 className="mt-6 font-heading text-[19px] font-light text-ink transition-colors duration-300 group-hover:text-brand md:text-[21px]">
                    {item.name}
                  </h2>

                  <div className="mt-2 flex items-baseline gap-3 font-sans text-[13px] text-muted">
                    <span>{item.capacity}</span>
                    <span className="block h-3 w-px bg-ink/20" />
                    <span className="tnum">{countText}</span>
                  </div>
                </button>

                <div className="mt-4 flex items-baseline gap-2 border-t border-ink/10 pt-4">
                  <span className="font-sans text-[11px] tracking-[0.14em] text-muted uppercase">
                    {t.roomsPage.priceLabel}
                  </span>
                  <span
                    className={`tnum font-sans text-[16px] ${
                      room.price ? "text-ink" : "text-muted italic"
                    }`}
                  >
                    {priceText}
                  </span>
                </div>

                <a
                  href={`${site.contact.emailHref}?subject=${subject}&body=${body}`}
                  className="group/link mt-4 inline-flex items-center gap-3 font-sans text-[13px] tracking-[0.1em] text-ink uppercase"
                >
                  {t.roomsPage.enquire}
                  <span className="block h-px w-[22px] bg-brand transition-[width] duration-500 ease-out group-hover/link:w-[36px]" />
                </a>
              </RiseItem>
            );
          })}
        </Rise>
      </div>
    </main>
  );
}
