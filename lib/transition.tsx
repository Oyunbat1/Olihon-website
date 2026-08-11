"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { usePathname, useRouter } from "next/navigation";
import gsap from "gsap";

type TransitionContext = {
  /** Cover the screen, navigate to `href` once covered, then peel away. */
  go: (href: string, label: string) => void;
};

const Ctx = createContext<TransitionContext>({ go: () => {} });

const DURATION = 0.7;
/* Once the curve has fully covered the screen, it holds there — label
   centred, nothing moving — before the route actually swaps underneath it.
   Without this the cover and reveal blend together and the label barely
   registers; ~1–2s total (cover + hold) is long enough to read as a real
   loading beat rather than a flash. */
const HOLD = 0.9;
const EASE = "power3.inOut";

const reduceMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Full-screen route transition, after olivierlarose/svg-curve-loading.
 *
 * The loader is a fixed box the height of the viewport; a single SVG path
 * draws its bottom edge as a quadratic curve `Q(w/2, h - curve) 0 h` — the
 * control point pulls the belly up into a "smile" as `curve` rises, and
 * flattens it as `curve` falls to 0. Covering and revealing tween the exact
 * same `curve` and `yPercent` values, just in opposite directions, so the
 * two halves read as one continuous wipe rather than two different effects.
 * No viewBox: with none declared, one SVG user unit equals one CSS pixel,
 * so `d` can be written straight from window.innerWidth/innerHeight.
 */
export function RouteTransitionProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const overlay = useRef<HTMLDivElement>(null);
  const path = useRef<SVGPathElement>(null);
  const label = useRef<HTMLSpanElement>(null);
  const pending = useRef<string | null>(null);
  const isFirstPaint = useRef(true);
  const [text, setText] = useState("");

  const setCurve = useCallback((curve: number) => {
    const el = path.current;
    if (!el) return;
    const w = window.innerWidth;
    const h = window.innerHeight + 2;
    el.setAttribute(
      "d",
      `M0 0 L${w} 0 L${w} ${h} Q${w / 2} ${h - curve} 0 ${h} L0 0`,
    );
  }, []);

  const go = useCallback(
    (href: string, nextLabel: string) => {
      if (pending.current || href === pathname) return;

      if (reduceMotion()) {
        router.push(href);
        return;
      }

      pending.current = href;
      setText(nextLabel);

      /* `yPercent: -100` normalises the transform before the tween — the
         resting state lives in CSS as `-translate-y-full`, and GSAP has to
         read from a known numeric baseline rather than parsing that matrix
         itself. Same load-bearing reason as the hero's mask lines. */
      gsap.set(overlay.current, { yPercent: -100 });
      setCurve(0);

      const curve = { v: 0 };
      const tl = gsap.timeline({
        defaults: { duration: DURATION, ease: EASE },
        onComplete: () => {
          if (pending.current) router.push(pending.current);
        },
      });
      tl.to(overlay.current, { yPercent: 0 }, 0)
        .to(curve, { v: 200, onUpdate: () => setCurve(curve.v) }, 0)
        .to(label.current, { opacity: 1, duration: 0.3 }, DURATION - 0.35)
        /* The hold beat — label stays put, fully covered, before onComplete
           fires the actual navigation. */
        .to({}, { duration: HOLD });
    },
    [pathname, router, setCurve],
  );

  /* The new route has mounted underneath the still-covering overlay — peel
     it away. Skipped on first paint (nothing was covered) and whenever the
     route changed without going through `go` (a typed URL, a back button). */
  useEffect(() => {
    if (isFirstPaint.current) {
      isFirstPaint.current = false;
      return;
    }
    if (!pending.current) return;
    pending.current = null;
    if (reduceMotion()) {
      gsap.set(overlay.current, { yPercent: -100 });
      return;
    }

    const curve = { v: 200 };
    const tl = gsap.timeline({ defaults: { duration: DURATION, ease: EASE } });
    tl.to(label.current, { opacity: 0, duration: 0.25 }, 0)
      .to(curve, { v: 0, onUpdate: () => setCurve(curve.v) }, 0.08)
      .to(overlay.current, { yPercent: -100 }, 0.08);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  return (
    <Ctx.Provider value={{ go }}>
      {children}

      <div
        ref={overlay}
        aria-hidden
        className="pointer-events-none fixed inset-x-0 top-0 z-[100] h-[100vh] w-full -translate-y-full"
      >
        <svg className="absolute inset-0 h-full w-full">
          <path ref={path} style={{ fill: "var(--color-brand)" }} />
        </svg>
        <span
          ref={label}
          className="absolute inset-0 flex items-center justify-center font-heading text-[13vw] font-light tracking-[0.02em] text-paper opacity-0 md:text-[4.5vw]"
        >
          {text}
        </span>
      </div>
    </Ctx.Provider>
  );
}

export const useRouteTransition = () => useContext(Ctx);
