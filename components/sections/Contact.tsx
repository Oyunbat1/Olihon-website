"use client";

import { motion } from "framer-motion";
import { site } from "@/lib/site";
import { useCopy } from "@/lib/lang";
import { RevealLines, Rise, RiseItem } from "@/components/Reveal";

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

/**
 * Mirror of Location: statement and CTAs on the left this time, frame on the
 * right — the reference's "sister property" pairing, repointed at how to
 * actually reach the front desk. The closing rule is the reference's own
 * hand-off point into its footer; real footer chrome (logo, socials,
 * copyright) is deliberately not built yet — Oyunbat is deciding that
 * separately.
 */
export default function Contact() {
  const { lang, t } = useCopy();

  return (
    <section
      id="contact"
      className="relative z-10 w-full scroll-mt-[104px] border-t border-ink/10 bg-warm md:scroll-mt-[128px]"
    >
      <div className="mx-auto grid w-full max-w-[1400px] grid-cols-1 gap-12 px-5 pt-[16vh] pb-[10vh] md:grid-cols-12 md:gap-10 md:px-10">
        {/* ---------- Statement ---------- */}
        <div className="flex flex-col justify-center md:col-span-6">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.8, ease: EASE }}
            className="block font-sans text-[12px] tracking-[0.2em] text-muted"
          >
            {t.contact.eyebrow}
          </motion.span>

          <h2 className="mt-6">
            <RevealLines
              key={lang}
              lines={[t.contact.heading]}
              className="font-heading text-[8vw] leading-[1.2] font-light text-ink md:text-[3vw]"
            />
          </h2>

          <Rise key={`${lang}-contact-body`} className="mt-8 max-w-[48ch]">
            <RiseItem className="font-sans text-[16px] leading-[1.85] text-muted md:text-[17px]">
              {t.contact.body}
            </RiseItem>

            <RiseItem className="mt-10 flex flex-wrap items-center gap-x-10 gap-y-4">
              <a
                href={site.contact.phoneHref}
                className="group inline-flex items-center gap-4 font-sans text-[13px] tracking-[0.14em] text-ink uppercase"
              >
                {t.contact.callCta}
                <span className="tnum text-muted normal-case tracking-normal">
                  {site.contact.phone}
                </span>
              </a>

              <a
                href={site.contact.emailHref}
                className="group inline-flex items-center gap-4 font-sans text-[13px] tracking-[0.14em] text-ink uppercase"
              >
                {t.contact.emailCta}
                <span className="block h-px w-[36px] bg-brand transition-[width] duration-500 ease-out group-hover:w-[58px]" />
              </a>
            </RiseItem>

            {/* Verified reservations line only. The other three numbers in
                circulation are backups, not for the headline CTA. */}
            <RiseItem className="mt-8 flex flex-wrap gap-x-3 gap-y-1 font-sans text-[13px] text-muted">
              <span>{t.contact.altLabel}:</span>
              {site.contact.phoneAlt.map((num, i) => (
                <span key={num}>
                  {num}
                  {i < site.contact.phoneAlt.length - 1 ? "," : ""}
                </span>
              ))}
            </RiseItem>
          </Rise>
        </div>

        {/* ---------- Frame ---------- */}
        <motion.figure
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1.1, ease: EASE }}
          className="relative aspect-square overflow-hidden bg-warm-deep md:col-span-5 md:col-start-8"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={site.media.contact}
            alt={t.contact.imageAlt}
            loading="lazy"
            className="h-full w-full object-cover"
          />
        </motion.figure>
      </div>

      {/* Hand-off line — where the reference drops into its footer. */}
      <div className="mx-auto w-full max-w-[1400px] border-t border-ink/10 px-5 md:px-10" />
    </section>
  );
}
