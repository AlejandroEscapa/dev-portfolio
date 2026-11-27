import React, { createContext, useContext, useState, useEffect, useCallback, useMemo } from "react";
import { useInRouterContext, useLocation, useNavigate } from "react-router-dom";
import { translations, Lang, Translations } from "@/i18n/translations";
import { browserLanguages, detectLang, langFromPath, localizePath, readStoredLang, storeLang } from "@/lib/locale";

type LanguageContextType = {
  lang: Lang;
  toggleLang: () => void;
  t: (key: string) => string;
  /** Localizes an internal path ("/projects", "/#contact") to the current language. */
  path: (to: string) => string;
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

function useValue(lang: Lang, toggleLang: () => void): LanguageContextType {
  useEffect(() => {
    // El documento debe anunciar su idioma real: lectores de pantalla y
    // crawlers leen <html lang>, no el estado de React.
    document.documentElement.lang = lang;
  }, [lang]);
  const t = useCallback((key: string): string => (translations[lang] as Translations)[key] ?? key, [lang]);
  const path = useCallback((to: string) => localizePath(to, lang), [lang]);
  return useMemo(() => ({ lang, toggleLang, t, path }), [lang, toggleLang, t, path]);
}

/** In the app the URL decides the language (/es/… is Spanish) and switching keeps the page. */
const RoutedProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const lang = langFromPath(location.pathname);
  const toggleLang = useCallback(() => {
    const next: Lang = lang === "en" ? "es" : "en";
    storeLang(next);
    navigate(localizePath(location.pathname, next) + location.search + location.hash, { replace: true, state: location.state });
  }, [lang, location, navigate]);
  return <LanguageContext.Provider value={useValue(lang, toggleLang)}>{children}</LanguageContext.Provider>;
};

/** Without a router (isolated component tests) the language is plain state. */
const StandaloneProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLang] = useState<Lang>(() => readStoredLang() ?? detectLang(browserLanguages()));
  const toggleLang = useCallback(() => setLang((prev) => {
    const next: Lang = prev === "en" ? "es" : "en";
    storeLang(next);
    return next;
  }), []);
  return <LanguageContext.Provider value={useValue(lang, toggleLang)}>{children}</LanguageContext.Provider>;
};

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) =>
  useInRouterContext() ? <RoutedProvider>{children}</RoutedProvider> : <StandaloneProvider>{children}</StandaloneProvider>;

export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
};
