"use client";

import { motion } from "framer-motion";
import { site } from "@/lib/site";
import { useCopy } from "@/lib/lang";
import { useRouteTransition } from "@/lib/transition";

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

/**
 * Three portrait frames in a row, each with a rule and a label beneath.
 *
 * Deliberately no scroll parallax: the row reads as an index, and giving the
 * frames independent travel would break the alignment that makes it one.
 * The movement here is on entrance and on hover instead.
 */
export default function RoomTypes() {
  const { lang, t } = useCopy();
  const { go } = useRouteTransition();

  return (
    <section
      id="roomtypes"
      className="relative z-10 w-full scroll-mt-[104px] border-t border-ink/10 bg-paper md:scroll-mt-[128px]"
    >
      <div className="mx-auto w-full max-w-[1400px] px-5 py-[14vh] md:px-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 0.8, ease: EASE }}
              className="block font-sans text-[12px] tracking-[0.2em] text-muted"
            >
              {t.roomTypes.eyebrow}
            </motion.span>

            <motion.h2
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.9, ease: EASE, delay: 0.1 }}
              className="mt-5 font-heading text-[7vw] leading-[1.24] font-light text-ink md:text-[2.4vw]"
            >
              {t.roomTypes.heading}
            </motion.h2>
          </div>

          <motion.p
            key={lang}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.9, ease: EASE, delay: 0.25 }}
            className="max-w-[42ch] font-sans text-[13px] leading-[1.8] text-muted"
          >
            {t.roomTypes.note}
          </motion.p>
        </div>

        {/* ---------- Index ---------- */}
        <motion.ul
          key={`${lang}-cards`}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.13, delayChildren: 0.1 } },
          }}
          className="mt-[9vh] grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-3"
        >
          {t.roomTypes.items.map((item, i) => (
            <motion.li
              key={item.name}
              variants={{
                hidden: { opacity: 0, y: 40 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 1.1, ease: EASE },
                },
              }}
              className="group flex flex-col"
            >
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-warm">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={site.media.roomTypes[i]}
                  alt={item.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-[1.045]"
                />
              </div>

              <div className="mt-6 flex items-baseline gap-5">
                <span className="block h-px w-[42px] shrink-0 bg-ink transition-[width] duration-500 ease-out group-hover:w-[62px]" />
                <span className="font-heading text-[22px] font-light text-ink md:text-[26px]">
                  {item.name}
                </span>
              </div>

              <div className="mt-2 flex items-baseline gap-3 pl-[62px] font-sans text-[13px] text-muted">
                <span className="tnum">
                  {site.roomTypes[i].count} {t.roomTypes.countLabel}
                </span>
                <span className="block h-3 w-px bg-ink/20" />
                <span>{item.capacity}</span>
              </div>
            </motion.li>
          ))}
        </motion.ul>

        {/* ---------- View all ---------- */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.8, ease: EASE, delay: 0.2 }}
          className="mt-[9vh] flex justify-center"
        >
          <button
            type="button"
            onClick={() => go("/rooms", t.nav[1])}
            className="group inline-flex items-center gap-4 border border-ink/20 px-9 py-4 font-sans text-[13px] tracking-[0.16em] text-ink uppercase transition-colors duration-400 hover:border-brand hover:bg-brand hover:text-paper"
          >
            {t.roomTypes.viewAll}
          </button>
        </motion.div>
      </div>
    </section>
  );
}
