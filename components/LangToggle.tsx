"use client";

import { LANGS, type Lang } from "@/lib/copy";
import { useCopy } from "@/lib/lang";

/**
 * MN / EN switch. Set as a plain pair with a divider rather than a pill, so
 * it sits quietly in a header that is otherwise two words and a mark.
 */
export default function LangToggle({
  className = "",
  tone = "light",
}: {
  className?: string;
  /** `light` for white type over the hero, `dark` for the overlay. */
  tone?: "light" | "dark";
}) {
  const { lang, setLang } = useCopy();

  const idle = tone === "light" ? "text-paper/55" : "text-muted";
  const active = tone === "light" ? "text-paper" : "text-ink";
  const rule = tone === "light" ? "bg-paper/30" : "bg-ink/20";

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      {LANGS.map((code: Lang, i) => (
        <span key={code} className="flex items-center gap-2">
          {i > 0 && <span className={`block h-3 w-px ${rule}`} />}
          <button
            type="button"
            onClick={() => setLang(code)}
            aria-pressed={code === lang}
            className={`text-[12px] tracking-[0.08em] uppercase transition-opacity duration-300 hover:opacity-100 ${
              code === lang ? active : `${idle} opacity-80`
            }`}
          >
            {code}
          </button>
        </span>
      ))}
    </div>
  );
}
