"use client";

import { createContext, useContext } from "react";

/**
 * The level of a page's own title. AppShell sets "h2" when its TopBar already
 * shows the page name as the h1; detail pages (no nav match) and public pages
 * keep the default "h1", so every page has exactly one h1.
 */
export const PageHeadingLevel = createContext<"h1" | "h2">("h1");

export const usePageHeadingLevel = () => useContext(PageHeadingLevel);
