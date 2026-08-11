"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import { site } from "@/lib/site";
import { useCopy } from "@/lib/lang";

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

/**
 * Big frame on the left, copy held to a narrow column on the right, with a
 * great deal of air around both — the proportions the reference uses.
 */
export default function Rooms() {
  const { lang, t } = useCopy();
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      /* The frame is a fixed box and the photograph inside it is oversized,
         so it can travel without the layout moving at all. */
      gsap.fromTo(
        "[data-inner]",
        { yPercent: -8 },
        {
          yPercent: 8,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        },
      );
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={root}
      id="rooms"
      className="relative z-10 w-full scroll-mt-[104px] bg-paper md:scroll-mt-[128px]"
    >
      <div className="mx-auto grid w-full max-w-[1400px] grid-cols-1 gap-12 px-5 py-[14vh] md:grid-cols-12 md:gap-14 md:px-10">
        {/* ---------- Frame ---------- */}
        <motion.figure
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1.2, ease: EASE }}
          className="relative aspect-[4/3] overflow-hidden bg-warm md:col-span-7"
        >
          <div data-inner className="absolute -inset-[9%] will-change-transform">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={site.media.room}
              alt={t.rooms.imageAlt}
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>
        </motion.figure>

        {/* ---------- Copy ---------- */}
        <div className="flex flex-col justify-start md:col-span-4 md:col-start-9 md:pt-4">
          <motion.h2
            key={lang}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.4 }}
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.016 } },
            }}
            className="font-heading text-[7vw] leading-[1.28] font-light text-ink md:text-[2.05vw]"
          >
            {t.rooms.heading.split(" ").map((word, i) => (
              <motion.span
                key={`${word}-${i}`}
                variants={{
                  hidden: { opacity: 0, y: "0.3em" },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.75, ease: EASE },
                  },
                }}
                className="inline-block"
              >
                {word}&nbsp;
              </motion.span>
            ))}
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.9, ease: EASE, delay: 0.2 }}
            className="mt-8 font-sans text-[16px] leading-[1.85] text-muted md:text-[17px]"
          >
            {t.rooms.body}
          </motion.p>

          {/* ---------- Fittings ---------- */}
          <motion.ul
            key={`${lang}-amenities`}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.07, delayChildren: 0.3 } },
            }}
            className="mt-10 flex flex-col"
          >
            {t.rooms.amenities.map((item) => (
              <motion.li
                key={item}
                variants={{
                  hidden: { opacity: 0, x: -10 },
                  visible: {
                    opacity: 1,
                    x: 0,
                    transition: { duration: 0.6, ease: EASE },
                  },
                }}
                className="flex items-center gap-4 border-b border-ink/10 py-3.5 font-sans text-[15px] text-ink last:border-b-0"
              >
                <span className="block h-1 w-1 shrink-0 rounded-full bg-brand" />
                {item}
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </div>
    </section>
  );
}
