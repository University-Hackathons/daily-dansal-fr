import { Footer } from "@/components/landing/Footer";
import { Hero } from "@/components/landing/Hero";
import { HowItWorks } from "@/components/landing/HowItWorks";
import { Navigation } from "@/components/landing/Navigation";
import { RoleCards } from "@/components/landing/RoleCards";
import { landingSectionIds } from "@/components/landing/sections";
import { Stat } from "@/components/landing/Stat";

export default function LandingPage() {
  return (
    <div className="flex min-h-full flex-1 flex-col">
      <Navigation />

      <main id="main" tabIndex={-1} className="flex grow flex-col gap-12 pb-16 lg:gap-16">
        <Hero />

        <section
          id={landingSectionIds.overview}
          className="mx-auto w-full max-w-6xl scroll-mt-28 px-4 sm:px-6 lg:px-8"
        >
          <Stat />
        </section>

        <section id={landingSectionIds.howItWorks} className="w-full scroll-mt-28">
          <HowItWorks />
        </section>

        <section id={landingSectionIds.roles} className="w-full scroll-mt-28">
          <RoleCards />
        </section>
      </main>

      <Footer />
    </div>
  );
}
