import { useEffect, useState } from "react";
import type { Lang } from "./content";

const KEY = "jumeirah-lang";

export function getStoredLang(): Lang | null {
  if (typeof window === "undefined") return null;
  const v = window.localStorage.getItem(KEY);
  if (v === "fr" || v === "en" || v === "ar" || v === "nl" || v === "es") return v;
  return null;
}

export function setStoredLang(lang: Lang) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(KEY, lang);
  applyDir(lang);
}

export function applyDir(lang: Lang) {
  if (typeof document === "undefined") return;
  const isRtl = lang === "ar";
  document.documentElement.dir = isRtl ? "rtl" : "ltr";
  document.documentElement.lang = lang;
  document.documentElement.classList.toggle("font-arabic", isRtl);
}

export function useLang(): [Lang, (l: Lang) => void] {
  const [lang, setLang] = useState<Lang>("fr");
  useEffect(() => {
    const s = getStoredLang();
    if (s) {
      setLang(s);
      applyDir(s);
    } else {
      applyDir("fr");
    }
  }, []);
  const update = (l: Lang) => {
    setLang(l);
    setStoredLang(l);
  };
  return [lang, update];
}
