"use client";

import { motion } from "framer-motion";
import { useCopy } from "@/lib/lang";
import CurveSeam from "@/components/CurveSeam";

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

/**
 * The panel that climbs over the pinned hero.
 *
 * The whole effect is two rules working together: the hero is
 * `sticky top-0`, and this section has its own opaque background plus a
 * higher stacking order. No scroll listener is involved, so it stays smooth
 * on a phone and costs nothing on the main thread.
 *
 * The top edge is a paper-coloured arc rather than a ruled line: it sits
 * level with the panel at the left and right and sags in the middle, so the
 * photograph above bulges down into it. Deliberately no shadow — the edge
 * reads as a clean cut, and a shadow along it just looked like the straight
 * rule it replaced. The arc deepens as this section scrolls into view.
 */
export default function Intro() {
  const { lang, t } = useCopy();

  const words = t.intro.body.split(" ");

  return (
    <section
      id="about"
      className="relative z-10 w-full scroll-mt-[104px] bg-paper md:scroll-mt-[128px]"
    >
      <CurveSeam
        animate="scrub"
        className="absolute inset-x-0 top-0 -translate-y-[calc(100%-1px)] text-paper"
      />

      <div className="mx-auto w-full max-w-[1180px] px-5 py-[16vh] md:px-10">
        {/* Word-by-word fade as the paragraph comes up — slow enough to read
            as the text settling rather than as an effect. */}
        <motion.p
          key={lang}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.012, delayChildren: 0.1 } },
          }}
          className="font-heading text-[6.4vw] leading-[1.36] font-light text-ink md:text-[2.5vw]"
        >
          {words.map((word, i) => (
            <motion.span
              key={`${word}-${i}`}
              variants={{
                hidden: { opacity: 0.12 },
                visible: {
                  opacity: 1,
                  transition: { duration: 0.7, ease: EASE },
                },
              }}
              className="inline-block"
            >
              {word}
              {i < words.length - 1 ? " " : ""}
            </motion.span>
          ))}
        </motion.p>

        {/* ---------- Figures ---------- */}
        <motion.dl
          key={`${lang}-facts`}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.09, delayChildren: 0.15 } },
          }}
          className="mt-[12vh] grid grid-cols-2 gap-x-8 gap-y-10 border-t border-ink/12 pt-12 md:grid-cols-4"
        >
          {t.intro.facts.map((fact) => (
            <motion.div
              key={fact.label}
              variants={{
                hidden: { opacity: 0, y: 18 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.8, ease: EASE },
                },
              }}
              className="flex flex-col gap-2"
            >
              <dd className="tnum font-heading text-[42px] leading-none font-light text-brand md:text-[56px]">
                {fact.value}
              </dd>
              <dt className="font-sans text-[12px] leading-[1.5] tracking-[0.12em] text-muted">
                {fact.label}
              </dt>
            </motion.div>
          ))}
        </motion.dl>
      </div>
    </section>
  );
}
