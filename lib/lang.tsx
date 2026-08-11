"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { copy, type Copy, type Lang } from "./copy";

const STORAGE_KEY = "olihon-lang";
const DEFAULT_LANG: Lang = "mn";

type LangContext = {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: Copy;
};

const Ctx = createContext<LangContext>({
  lang: DEFAULT_LANG,
  setLang: () => {},
  t: copy[DEFAULT_LANG],
});

export function LanguageProvider({ children }: { children: ReactNode }) {
  /* Server and first client render always agree on DEFAULT_LANG; the stored
     preference is applied in an effect so hydration never mismatches. */
  const [lang, setLangState] = useState<Lang>(DEFAULT_LANG);

  useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === "mn" || stored === "en") setLangState(stored);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  /* The two languages run to different lengths, so every scroll position the
     page had measured is now wrong. */
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const id = window.setTimeout(() => ScrollTrigger.refresh(), 120);
    return () => window.clearTimeout(id);
  }, [lang]);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* private mode — the choice just will not persist */
    }
  }, []);

  return (
    <Ctx.Provider value={{ lang, setLang, t: copy[lang] }}>
      {children}
    </Ctx.Provider>
  );
}

export const useCopy = () => useContext(Ctx);
