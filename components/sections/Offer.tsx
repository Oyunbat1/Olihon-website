"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import { site } from "@/lib/site";
import { useCopy } from "@/lib/lang";

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

/* One narrow frame, one wide one, each with its heading and copy beneath —
   the uneven pair the reference sets. */
const CARDS = [
  { image: site.media.garage, span: "md:col-span-4", ratio: "aspect-[3/4]" },
  { image: site.media.restaurant, span: "md:col-span-8", ratio: "aspect-[16/10]" },
];

export default function Offer() {
  const { lang, t } = useCopy();
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      /* The two frames travel at different rates, which is what keeps an
         uneven pair from reading as one flat block sliding past. */
      gsap.utils.toArray<HTMLElement>("[data-inner]").forEach((inner, i) => {
        const drift = i === 0 ? 9 : 5;
        gsap.fromTo(
          inner,
          { yPercent: -drift },
          {
            yPercent: drift,
            ease: "none",
            scrollTrigger: {
              trigger: inner.closest("figure"),
              start: "top bottom",
              end: "bottom top",
              scrub: true,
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
      id="amenities"
      className="relative z-10 w-full scroll-mt-[104px] bg-paper md:scroll-mt-[128px]"
    >
      <div className="mx-auto grid w-full max-w-[1400px] grid-cols-1 gap-x-10 gap-y-20 px-5 pb-[16vh] md:grid-cols-12 md:px-10">
        {t.offer.cards.map((card, i) => (
          <div key={card.heading} className={`flex flex-col ${CARDS[i].span}`}>
            <motion.figure
              initial={{ opacity: 0, scale: 0.97 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 1.2, ease: EASE }}
              className={`relative w-full overflow-hidden bg-warm ${CARDS[i].ratio}`}
            >
              <div
                data-inner
                className="absolute -inset-[10%] will-change-transform"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={CARDS[i].image}
                  alt={card.imageAlt}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
            </motion.figure>

            <motion.h3
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.9, ease: EASE }}
              className="mt-8 font-heading text-[6.4vw] leading-[1.26] font-light text-ink md:text-[1.9vw]"
            >
              {card.heading}
            </motion.h3>

            <motion.p
              key={`${lang}-${i}`}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.9, ease: EASE, delay: 0.12 }}
              className="mt-5 max-w-[62ch] font-sans text-[16px] leading-[1.85] text-muted md:text-[17px]"
            >
              {card.body}
            </motion.p>
          </div>
        ))}
      </div>
    </section>
  );
}
