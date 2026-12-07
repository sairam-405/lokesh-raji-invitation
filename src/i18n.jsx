import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { content, contentTe } from "./content.js";

// English is the default. The choice is remembered on this device, and a link
// ending in ?lang=te opens straight in Telugu.
const LANGS = { en: "English", te: "తెలుగు" };
const KEY = "invite-lang";

// Telugu text on top of the English content (dates, links, photos stay shared)
function merge(base, over) {
  if (!over || typeof over !== "object" || Array.isArray(over)) return over ?? base;
  const out = { ...base };
  for (const k of Object.keys(over)) out[k] = merge(base?.[k], over[k]);
  return out;
}
const BY_LANG = { en: content, te: merge(content, contentTe) };

function initialLang() {
  try {
    const q = new URLSearchParams(window.location.search).get("lang");
    if (q && BY_LANG[q]) return q;
    const saved = localStorage.getItem(KEY);
    if (saved && BY_LANG[saved]) return saved;
  } catch { /* private mode etc. */ }
  return "en";
}

const LangContext = createContext({ lang: "en", setLang: () => {}, c: content });

export function LangProvider({ children }) {
  const [lang, setLang] = useState(initialLang);
  const c = BY_LANG[lang];

  useEffect(() => {
    try { localStorage.setItem(KEY, lang); } catch { /* ignore */ }
    const html = document.documentElement;
    html.lang = lang;
    html.classList.toggle("lang-te", lang === "te");
    document.title = c.thanks.share.title;
  }, [lang, c]);

  const value = useMemo(() => ({ lang, setLang, c }), [lang, c]);
  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export const useLang = () => useContext(LangContext);
export const useContent = () => useContext(LangContext).c;

// English / తెలుగు tabs at the top of every page
export function LangTabs() {
  const { lang, setLang } = useLang();
  return (
    <div className="lang" role="tablist" aria-label="Language" onClick={(e) => e.stopPropagation()}>
      {Object.entries(LANGS).map(([code, label]) => (
        <button key={code} role="tab" aria-selected={lang === code} lang={code}
          className={lang === code ? "on" : ""} onClick={() => setLang(code)}>
          {label}
        </button>
      ))}
    </div>
  );
}
