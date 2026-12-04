"use client";

import { useT } from "@/lib/i18n/use-t";

/** First focusable element on every page; jumps to <main id="main">. */
export function SkipLink() {
  const t = useT();
  return (
    <a
      href="#main"
      className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] focus:inline-flex focus:min-h-11 focus:items-center focus:rounded-lg focus:bg-background focus:px-4 focus:text-base focus:font-semibold focus:shadow-lg"
    >
      {t("common.skipToContent")}
    </a>
  );
}
