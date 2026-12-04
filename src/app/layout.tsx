import type { Metadata, Viewport } from "next";
import { Inter, Noto_Sans_Sinhala, Noto_Sans_Tamil } from "next/font/google";
import Script from "next/script";
import { PrototypeRibbon } from "@/components/shared/prototype-ribbon";
import { Providers } from "@/components/shared/providers";
import { SkipLink } from "@/components/shared/skip-link";
import { Toaster } from "@/components/ui/sonner";
import { PREFERENCES_STORAGE_KEY } from "@/lib/store/preferences";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

// Sinhala/Tamil faces are only fetched when those glyphs appear (unicode-range),
// so they are not preloaded.
const notoSinhala = Noto_Sans_Sinhala({
  variable: "--font-noto-sinhala",
  subsets: ["sinhala"],
  display: "swap",
  preload: false,
});

const notoTamil = Noto_Sans_Tamil({
  variable: "--font-noto-tamil",
  subsets: ["tamil"],
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  title: "Daily Dansal · Prototype",
  description:
    "Interactive prototype: safe surplus cooked food, handed to volunteers already on the way, served at open community Dansal Points.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  // Browser chrome colour. Metadata can't read CSS variables; these match --background.
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0a" },
  ],
};

// Applies saved display preferences before first paint, so large text,
// high contrast and dark mode don't flash. <PreferencesSync> takes over after.
const noFlashScript = `(function(){try{var s=(JSON.parse(localStorage.getItem(${JSON.stringify(
  PREFERENCES_STORAGE_KEY,
)})||"{}").state)||{};var d=document.documentElement;if(s.textSize==="large")d.setAttribute("data-text","large");if(s.contrast==="high")d.setAttribute("data-contrast","high");if(s.locale)d.lang=s.locale;if(s.theme==="dark"){d.classList.add("dark");d.style.colorScheme="dark";}}catch(e){}})();`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${notoSinhala.variable} ${notoTamil.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <Script id="dd-preferences" strategy="beforeInteractive">
          {noFlashScript}
        </Script>
        <Providers>
          <SkipLink />
          <PrototypeRibbon />
          {children}
          <Toaster />
        </Providers>
      </body>
    </html>
  );
}
