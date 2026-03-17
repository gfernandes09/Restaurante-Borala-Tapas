"use client";

import { useEffect } from "react";

export default function ScrollResetOnReload() {
  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    const previousMode = window.history.scrollRestoration;
    window.history.scrollRestoration = "manual";

    const isReloadNavigation = () => {
      const navEntry = performance.getEntriesByType("navigation")[0] as
        | PerformanceNavigationTiming
        | undefined;
      return navEntry?.type === "reload";
    };

    const resetScroll = () => {
      if (!isReloadNavigation()) {
        return;
      }

      if (window.location.hash) {
        window.history.replaceState(
          null,
          "",
          `${window.location.pathname}${window.location.search}`,
        );
      }
      window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    };

    resetScroll();
    window.addEventListener("load", resetScroll);
    window.addEventListener("pageshow", resetScroll);

    return () => {
      window.removeEventListener("load", resetScroll);
      window.removeEventListener("pageshow", resetScroll);
      window.history.scrollRestoration = previousMode;
    };
  }, []);

  return null;
}
