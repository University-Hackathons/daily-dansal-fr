"use client";

import { PageContainer } from "@/components/shared/layout";
import { SectionHeader } from "@/components/shared/section-header";
import { useT } from "@/lib/i18n/use-t";
import { ColourSwatches } from "./colour-swatches";
import { LayoutSection } from "./layout-section";
import {
  BadgesSection,
  ButtonsSection,
  CardsSection,
  DocSection,
  FormsSection,
  ModesSection,
  SECTIONS,
  ToastsSection,
  TypographySection,
} from "./sections";

export function DesignSystemView() {
  const t = useT();

  return (
    <PageContainer className="block py-8 lg:py-12">
      <header className="space-y-6 border-b pb-8">
        <SectionHeader as="h1" title={t("designSystem.title")} description={t("designSystem.intro")} />
        <nav aria-label={t("designSystem.nav")}>
          <ul className="flex flex-wrap gap-2">
            {SECTIONS.map((section) => (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  className="inline-flex min-h-11 items-center rounded-lg border px-3 text-sm font-medium hover:bg-muted"
                >
                  {t(section.title)}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <main id="main" tabIndex={-1} className="space-y-16 pt-10">
        <DocSection
          id="colour"
          title="designSystem.colours.title"
          description="designSystem.colours.description"
        >
          <ColourSwatches />
        </DocSection>
        <TypographySection />
        <ButtonsSection />
        <FormsSection />
        <BadgesSection />
        <ToastsSection />
        <CardsSection />
        <LayoutSection />
        <ModesSection />
      </main>
    </PageContainer>
  );
}
