import { useLanguage } from "@/hooks/useLanguage";
import { useDocumentMeta } from "@/hooks/useDocumentMeta";
import { Hero } from "@/sections/Hero";
import { QuickAbout } from "@/sections/QuickAbout";
import { ServicesPreview } from "@/sections/ServicesPreview";
import { WhyUs } from "@/sections/WhyUs";
import { ProcessPreview } from "@/sections/ProcessPreview";
import { CTA } from "@/sections/CTA";

export default function Home() {
  const { t } = useLanguage();
  useDocumentMeta({
    title: t("meta.home.title"),
    description: t("meta.home.description"),
    path: "/",
  });

  return (
    <>
      <Hero />
      <QuickAbout />
      <ServicesPreview />
      <WhyUs />
      <ProcessPreview />
      <CTA
        title={t("home.cta.title")}
        body={t("home.cta.body")}
        primaryLabel={t("home.cta.primary")}
        secondaryLabel={t("home.cta.secondary")}
      />
    </>
  );
}