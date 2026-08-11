"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import { site } from "@/lib/site";
import { useCopy } from "@/lib/lang";

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

/**
 * Two overlapping frames, offset from each other and travelling at different
 * rates as the section passes. This is where the parallax belongs: the pair
 * already sits at different depths, so giving them different speeds is what
 * makes the depth read rather than being decoration laid on top.
 *
 * Each frame is a fixed box with an oversized photograph inside it, so the
 * travel never touches the layout.
 *
 * ⚠️ The reference sets a guest quote here. Nothing is invented in its place —
 * once a real one is collected, it belongs in copy.place as an extra field
 * with the speaker's name.
 */
export default function Place() {
  const { lang, t } = useCopy();
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      /* The back frame moves further than the front one — the gap between
         the two rates is the whole effect. Matching them would flatten it. */
      const speeds: Record<string, number> = { back: 15, front: -7 };

      gsap.utils.toArray<HTMLElement>("[data-depth]").forEach((frame) => {
        const travel = speeds[frame.dataset.depth ?? "back"] ?? 10;
        gsap.fromTo(
          frame,
          { yPercent: -travel },
          {
            yPercent: travel,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.8,
            },
          },
        );
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={root}
      id="place"
      className="relative z-10 w-full scroll-mt-[104px] overflow-hidden border-t border-ink/10 bg-paper md:scroll-mt-[128px]"
    >
      <div className="mx-auto grid w-full max-w-[1400px] grid-cols-1 items-center gap-16 px-5 py-[16vh] md:grid-cols-12 md:gap-10 md:px-10">
        {/* ---------- Statement ---------- */}
        <div className="md:col-span-5">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.8, ease: EASE }}
            className="block font-sans text-[12px] tracking-[0.2em] text-muted"
          >
            {t.place.eyebrow}
          </motion.span>

          <motion.h2
            key={lang}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.4 }}
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.018 } },
            }}
            className="mt-6 font-heading text-[7.4vw] leading-[1.24] font-light text-ink md:text-[2.5vw]"
          >
            {t.place.heading.split(" ").map((word, i) => (
              <motion.span
                key={`${word}-${i}`}
                variants={{
                  hidden: { opacity: 0, y: "0.3em" },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.8, ease: EASE },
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
            className="mt-8 max-w-[52ch] font-sans text-[16px] leading-[1.85] text-muted md:text-[17px]"
          >
            {t.place.body}
          </motion.p>

          <motion.a
            href="#location"
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.9, ease: EASE, delay: 0.32 }}
            className="group mt-10 inline-flex items-center gap-4 font-sans text-[13px] tracking-[0.14em] text-ink uppercase"
          >
            {t.place.link}
            <span className="block h-px w-[36px] bg-brand transition-[width] duration-500 ease-out group-hover:w-[58px]" />
          </motion.a>
        </div>

        {/* ---------- Frames ---------- */}
        <div className="relative md:col-span-6 md:col-start-7">
          {/* Back frame, set high and to the right */}
          <motion.figure
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 1.2, ease: EASE }}
            className="ml-auto w-[86%] md:w-[80%]"
          >
            <div
              data-depth="back"
              className="aspect-[16/11] w-full overflow-hidden rounded-[3px] bg-warm will-change-transform"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={site.media.place[0]}
                alt={t.place.imageAlts[0]}
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
          </motion.figure>

          {/* Front frame, dropped over the corner of the one behind */}
          <motion.figure
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 1.2, ease: EASE, delay: 0.15 }}
            className="-mt-[22%] w-[56%] md:-mt-[18%] md:w-[46%]"
          >
            <div
              data-depth="front"
              className="aspect-square w-full overflow-hidden rounded-[3px] bg-warm shadow-[0_30px_70px_-40px_rgba(20,26,18,0.5)] will-change-transform"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={site.media.place[1]}
                alt={t.place.imageAlts[1]}
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
          </motion.figure>
        </div>
      </div>
    </section>
  );
}
