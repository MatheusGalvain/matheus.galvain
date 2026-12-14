"use client";
import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import { EN } from "./en";

/** Portuguese is written in the components; English comes from EN, keyed by the Portuguese text. */
export type Lang = "pt" | "en";
type Ctx = { lang: Lang; setLang: (l: Lang) => void; t: (pt: string) => string };
const LangCtx = createContext<Ctx>({ lang: "pt", setLang: () => {}, t: (k) => k });

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setL] = useState<Lang>("pt");
  useEffect(() => {
    let saved: Lang = "pt";
    try {
      saved = (localStorage.getItem("mg-lang") as Lang) || (navigator.language.toLowerCase().startsWith("pt") ? "pt" : "en");
    } catch {}
    setL(saved);
  }, []);
  useEffect(() => {
    document.documentElement.lang = lang === "en" ? "en" : "pt-BR";
  }, [lang]);
  const setLang = useCallback((l: Lang) => {
    setL(l);
    try { localStorage.setItem("mg-lang", l); } catch {}
  }, []);
  const t = useCallback((k: string) => (lang === "en" && EN[k] ? EN[k] : k), [lang]);
  return <LangCtx.Provider value={{ lang, setLang, t }}>{children}</LangCtx.Provider>;
}

export const useLang = () => useContext(LangCtx);
