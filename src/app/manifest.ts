import type { MetadataRoute } from "next";

/**
 * Lets reviewers add the prototype to a phone's home screen. No service worker:
 * the app needs no offline caching beyond what the browser already does, and
 * all its data lives in localStorage.
 */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Daily Dansal · Prototype",
    short_name: "Daily Dansal",
    description:
      "Safe surplus cooked food, handed to volunteers already on the way, served at open community Dansal Points.",
    start_url: "/",
    scope: "/",
    display: "standalone",
    orientation: "any",
    background_color: "#ffffff",
    // Matches --primary (oklch 0.508 0.118 165.6); manifests can't read CSS variables.
    theme_color: "#007a55",
    lang: "en",
    categories: ["food", "social"],
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icons/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
