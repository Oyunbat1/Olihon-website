"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { site } from "@/lib/site";
import { useCopy } from "@/lib/lang";
import { ArrowDownIcon } from "./icons";

/**
 * Full-viewport photograph with the line set low on the left, as the
 * reference does. The photograph carries the whole section, so the entrance
 * is a slow scale-out rather than anything showy.
 */
export default function Hero() {
  const { lang, t } = useCopy();
  const root = useRef<HTMLElement>(null);
  const media = useRef<HTMLDivElement>(null);
  const headline = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const el = root.current;
    const mediaEl = media.current;
    if (!el || !mediaEl) return;

    gsap.registerPlugin(ScrollTrigger);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const ctx = gsap.context(() => {
      const lines = headline.current?.querySelectorAll<HTMLElement>(
        ".line-mask > span",
      );

      if (reduce) {
        gsap.set(lines ?? [], { yPercent: 0, y: 0 });
        gsap.set("[data-fade]", { opacity: 1, y: 0 });
        return;
      }

      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.fromTo(
        mediaEl,
        { scale: 1.18 },
        { scale: 1, duration: 2.4, ease: "power2.out" },
      )
        /* `y: 0` is load-bearing. The pre-animation state lives in CSS as
           translateY(115%); getComputedStyle resolves that to a pixel
           matrix, so GSAP would keep that parsed `y` and add yPercent on top
           of it, leaving the headline parked off screen. */
        .fromTo(
          lines ?? [],
          { yPercent: 115, y: 0 },
          { yPercent: 0, y: 0, duration: 1.4, stagger: 0.12, ease: "power4.out" },
          "-=1.7",
        )
        .fromTo(
          "[data-fade]",
          { opacity: 0, y: 14 },
          { opacity: 1, y: 0, duration: 1, stagger: 0.09 },
          "-=1",
        );

      /* The hero is pinned while the panel below climbs over it, so instead
         of drifting it settles back and dims — it should read as a layer
         being covered, not as something still moving under its own steam. */
      gsap.to(mediaEl, {
        scale: 1.07,
        ease: "none",
        scrollTrigger: {
          trigger: el,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      gsap.fromTo(
        "[data-hero-dim]",
        { opacity: 0 },
        {
          opacity: 0.55,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        },
      );

      gsap.to("[data-hero-copy]", {
        yPercent: -30,
        opacity: 0,
        ease: "none",
        scrollTrigger: {
          trigger: el,
          start: "top top",
          end: "70% top",
          scrub: true,
        },
      });
    }, el);

    return () => ctx.revert();
    /* Switching language replaces the headline nodes, so the timeline has to
       be rebuilt against the new elements. */
  }, [lang]);

  return (
    <section
      ref={root}
      id="top"
      /* Pinned to the top of the viewport. The section that follows carries
         its own background and a higher stacking order, so it slides up
         over this one as you scroll. */
      className="sticky top-0 h-[100svh] min-h-[560px] w-full overflow-hidden bg-ink"
    >
      {/* ---------- Photograph ---------- */}
      <div ref={media} className="absolute -inset-[4%] will-change-transform">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={site.hero.image}
          alt={t.hero.imageAlt}
          className="h-full w-full object-cover object-[50%_60%]"
        />
      </div>

      {/* Enough shading at top and foot to hold white type, without
          flattening the green facade in the middle. */}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(20,26,18,0.5)_0%,rgba(20,26,18,0.08)_26%,rgba(20,26,18,0.12)_52%,rgba(20,26,18,0.68)_100%)]" />

      {/* Deepens as the panel above it rises */}
      <div
        data-hero-dim
        className="pointer-events-none absolute inset-0 bg-ink opacity-0"
      />

      {/* ---------- Line ---------- */}
      <div
        data-hero-copy
        className="absolute inset-x-0 bottom-0 px-5 pb-16 md:px-10 md:pb-20"
      >
        <h1 ref={headline} className="max-w-[16ch] text-paper md:max-w-none">
          {t.hero.headline.map((line) => (
            <span
              key={line}
              className="line-mask font-heading text-[9vw] leading-[1.14] font-normal tracking-[-0.01em] md:text-[4.6vw]"
            >
              <span>{line}</span>
            </span>
          ))}
        </h1>

        <p
          data-fade
          className="mt-6 font-sans text-[14px] tracking-[0.02em] text-paper/85 italic md:mt-7 md:text-[16px]"
        >
          {t.hero.caption}
        </p>
      </div>

      {/* ---------- Scroll cue ---------- */}
      <span
        data-fade
        className="absolute bottom-8 right-5 flex flex-col items-center gap-2 text-[10px] tracking-[0.2em] text-paper/60 uppercase md:right-10"
      >
        {t.hero.scroll}
        <ArrowDownIcon className="h-4 w-4 animate-bounce" />
      </span>
    </section>
  );
}
