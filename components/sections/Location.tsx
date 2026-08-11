"use client";

import { motion } from "framer-motion";
import { site } from "@/lib/site";
import { useCopy } from "@/lib/lang";
import { RevealLines, Rise, RiseItem } from "@/components/Reveal";

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

/**
 * Small fixed frame on the left, the statement and a map link held to a
 * narrow column on the right — the "About us" pairing from the reference,
 * repointed at the one fact a guest actually needs here: where the building
 * is. The heading uses the mask-line reveal everywhere else reserves for
 * headings; the body stays a plain fade-rise.
 */
export default function Location() {
  const { lang, t } = useCopy();
  const address =
    lang === "en" ? site.contact.addressLinesEn : site.contact.addressLines;

  return (
    <section
      id="location"
      className="relative z-10 w-full scroll-mt-[104px] border-t border-ink/10 bg-paper md:scroll-mt-[128px]"
    >
      <div className="mx-auto grid w-full max-w-[1400px] grid-cols-1 gap-12 px-5 py-[16vh] md:grid-cols-12 md:gap-10 md:px-10">
        {/* ---------- Frame ---------- */}
        <motion.figure
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1.1, ease: EASE }}
          className="relative aspect-[4/5] overflow-hidden bg-warm md:col-span-4"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={site.media.location}
            alt={t.location.imageAlt}
            loading="lazy"
            className="h-full w-full object-cover"
          />
        </motion.figure>

        {/* ---------- Statement ---------- */}
        <div className="flex flex-col justify-center md:col-span-7 md:col-start-6">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.8, ease: EASE }}
            className="block font-sans text-[12px] tracking-[0.2em] text-muted"
          >
            {t.location.eyebrow}
          </motion.span>

          <h2 className="mt-6">
            <RevealLines
              key={lang}
              lines={[t.location.heading]}
              className="font-heading text-[8vw] leading-[1.2] font-light text-ink md:text-[3vw]"
            />
          </h2>

          <Rise key={`${lang}-location-body`} className="mt-8 max-w-[52ch]">
            <RiseItem className="font-sans text-[16px] leading-[1.85] text-muted md:text-[17px]">
              {t.location.body}
            </RiseItem>

            <RiseItem className="mt-6 flex flex-wrap items-baseline gap-x-3 gap-y-1 font-sans text-[15px] text-ink">
              <span>{address[0]},</span>
              <span>{address[1]},</span>
              <span>{address[2]}</span>
            </RiseItem>

            <RiseItem className="mt-10">
              <a
                href={site.contact.mapHref}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-4 font-sans text-[13px] tracking-[0.14em] text-ink uppercase"
              >
                {t.location.cta}
                <span className="block h-px w-[36px] bg-brand transition-[width] duration-500 ease-out group-hover:w-[58px]" />
              </a>
            </RiseItem>
          </Rise>
        </div>
      </div>
    </section>
  );
}
