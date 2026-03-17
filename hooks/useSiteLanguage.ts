"use client";

import { useEffect, useState } from "react";

export type SiteLanguage = "pt" | "en";

const STORAGE_KEY = "siteLanguage";
const LANGUAGE_CHANGE_EVENT = "siteLanguageChange";

const isValidLanguage = (value: string | null): value is SiteLanguage =>
  value === "pt" || value === "en";

export function useSiteLanguage(defaultLanguage: SiteLanguage = "pt") {
  // Keep first client render deterministic with SSR to avoid hydration mismatch.
  const [language, setLanguage] = useState<SiteLanguage>(defaultLanguage);

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    const storedLanguage = window.localStorage.getItem(STORAGE_KEY);
    if (isValidLanguage(storedLanguage)) {
      setLanguage(storedLanguage);
      return;
    }

    setLanguage(defaultLanguage);
    window.localStorage.setItem(STORAGE_KEY, defaultLanguage);
  }, [defaultLanguage]);

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    const onStorage = (event: StorageEvent) => {
      if (event.key !== STORAGE_KEY || !isValidLanguage(event.newValue)) {
        return;
      }
      setLanguage(event.newValue);
    };

    const onLanguageChange = (event: Event) => {
      const customEvent = event as CustomEvent<SiteLanguage>;
      if (!isValidLanguage(customEvent.detail)) {
        return;
      }
      setLanguage(customEvent.detail);
    };

    window.addEventListener("storage", onStorage);
    window.addEventListener(LANGUAGE_CHANGE_EVENT, onLanguageChange);

    return () => {
      window.removeEventListener("storage", onStorage);
      window.removeEventListener(LANGUAGE_CHANGE_EVENT, onLanguageChange);
    };
  }, []);

  useEffect(() => {
    if (typeof document === "undefined") {
      return;
    }
    document.documentElement.lang = language === "pt" ? "pt-PT" : "en";
  }, [language]);

  const setSiteLanguage = (nextLanguage: SiteLanguage) => {
    setLanguage(nextLanguage);

    if (typeof window !== "undefined") {
      window.localStorage.setItem(STORAGE_KEY, nextLanguage);
      window.dispatchEvent(
        new CustomEvent<SiteLanguage>(LANGUAGE_CHANGE_EVENT, { detail: nextLanguage }),
      );
    }
  };

  return { language, setSiteLanguage };
}
