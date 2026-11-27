import type { Lang } from "../i18n/translations.ts";

export const STORAGE_KEY = "portfolio-lang";
export const SITE_ORIGIN = "https://aoe-dev.vercel.app";
export const LANGS: readonly Lang[] = ["en", "es"];

const ES_PREFIX = /^\/es(?=\/|$)/;

export function langFromPath(pathname: string): Lang {
  return ES_PREFIX.test(pathname) ? "es" : "en";
}

/** Path without the language prefix: "/es/projects" -> "/projects", "/es" -> "/". */
export function stripLangPrefix(pathname: string): string {
  return pathname.replace(ES_PREFIX, "") || "/";
}

/** Localizes an app path (optionally with ?search and #hash) to the given language. */
export function localizePath(to: string, lang: Lang): string {
  const cut = to.search(/[?#]/);
  const path = cut === -1 ? to : to.slice(0, cut);
  const rest = cut === -1 ? "" : to.slice(cut);
  const bare = stripLangPrefix(path);
  if (lang === "en") return bare + rest;
  return (bare === "/" ? "/es" : `/es${bare}`) + rest;
}

export function readStoredLang(): Lang | null {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored === "en" || stored === "es" ? stored : null;
  } catch {
    return null;
  }
}

export function storeLang(lang: Lang): void {
  try {
    localStorage.setItem(STORAGE_KEY, lang);
  } catch {
    /* Private mode or blocked storage: the choice just won't persist. */
  }
}

/** First browser language we support wins; anything else falls back to English. */
export function detectLang(languages: readonly string[] | undefined): Lang {
  for (const tag of languages ?? []) {
    const primary = tag.toLowerCase().split("-")[0];
    if (primary === "es") return "es";
    if (primary === "en") return "en";
  }
  return "en";
}

export function browserLanguages(): readonly string[] {
  const nav = (globalThis as { navigator?: { languages?: readonly string[]; language?: string } }).navigator;
  if (nav?.languages?.length) return nav.languages;
  return nav?.language ? [nav.language] : [];
}

/**
 * Entry-only redirect: an English-path URL opened by a visitor who prefers
 * Spanish (saved choice first, then browser language) lands on /es/…
 * Returns null when no redirect is needed. Never applied to in-app navigation.
 */
export function resolveEntryPath(location: { pathname: string; search: string; hash: string }, stored: Lang | null, languages: readonly string[]): string | null {
  if (ES_PREFIX.test(location.pathname)) return null;
  const preferred = stored ?? detectLang(languages);
  if (preferred !== "es") return null;
  return localizePath(location.pathname, "es") + location.search + location.hash;
}
