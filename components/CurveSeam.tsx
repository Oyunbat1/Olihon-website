"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/* Shallow arc → deep arc. Identical command letters and an identical count of
   numeric values in each segment, just different coordinates — that's what
   lets GSAP tween the `d` string directly with no morph plugin: it walks both
   strings token by token and interpolates the numbers in place.
 *
 * The fill sits along the BOTTOM of the box and its top edge is a bowl —
 * level with the top of the box at the left and right, sagging to `depth` in
 * the middle. Read against the section above, that makes the photograph bulge
 * downward at the centre, which is the shape the reference uses. `flip`
 * inverts it into a dome for a seam at the foot of a section. */
const PATH_SHALLOW = "M0 72V0c200 16 400 25 720 25s520-9 720-25V72H0Z";
const PATH_DEEP = "M0 72V0c200 30 400 46 720 46s520-16 720-46V72H0Z";

type Animate = "none" | "scrub" | "enter";

/**
 * A wavy seam for a section boundary, in place of a hard edge. Ported from
 * a Vue/GSAP source: the shape is a shallow hill that deepens on scroll —
 * `scrub` tracks the seam's own entry into view, `enter` tracks the whole
 * parent section (the pinned-hero climb, where the seam should keep
 * deepening for as long as the panel is still rising over the photograph).
 *
 * Expects to be a direct child of the section it decorates — it reads
 * `parentElement` as the ScrollTrigger, exactly like the source did with
 * Vue's `$parent`.
 */
export default function CurveSeam({
  flip = false,
  animate = "none",
  className = "",
}: {
  flip?: boolean;
  animate?: Animate;
  className?: string;
}) {
  const root = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  const pathEl = useRef<SVGPathElement>(null);

  useEffect(() => {
    const el = inner.current;
    const path = pathEl.current;
    const section = root.current?.parentElement;
    if (!el || !path || !section || animate === "none") return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      path.setAttribute("d", PATH_DEEP);
      return;
    }

    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      const scroll =
        animate === "scrub"
          ? { trigger: section, start: "top 85%", end: "top 30%", scrub: 0.45 }
          : /* Hero / leave-section: deepen while scrolling through the parent. */
            { trigger: section, start: "top top", end: "bottom top", scrub: 0.55 };

      gsap.fromTo(
        path,
        { attr: { d: PATH_SHALLOW } },
        { attr: { d: PATH_DEEP }, ease: "none", scrollTrigger: scroll },
      );

      gsap.fromTo(
        el,
        { y: animate === "enter" ? 20 : 14 },
        { y: 0, ease: "none", scrollTrigger: scroll },
      );
    }, root.current ?? undefined);

    return () => ctx.revert();
  }, [animate]);

  const initialPath = animate === "none" ? PATH_DEEP : PATH_SHALLOW;

  return (
    <div
      ref={root}
      aria-hidden
      className={`pointer-events-none h-12 w-full md:h-16 lg:h-20 ${flip ? "rotate-180" : ""} ${className}`}
    >
      <div ref={inner} className="size-full will-change-transform">
        <svg
          className="block size-full"
          viewBox="0 0 1440 72"
          preserveAspectRatio="none"
          focusable="false"
        >
          <path ref={pathEl} d={initialPath} fill="currentColor" />
        </svg>
      </div>
    </div>
  );
}
