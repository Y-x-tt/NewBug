import { useLanguage } from "@/hooks/useLanguage";
import { useDocumentMeta } from "@/hooks/useDocumentMeta";
import { Reveal } from "@/components/ui/Reveal";
import { CTA } from "@/sections/CTA";
import styles from "./pages.module.css";

interface Step {
  title: string;
  description: string;
}

export default function HowWeWork() {
  const { t, tArray } = useLanguage();
  useDocumentMeta({
    title: t("meta.howWeWork.title"),
    description: t("meta.howWeWork.description"),
    path: "/how-we-work",
  });

  const steps = tArray<Step>("process.steps");

  return (
    <>
      <div className={styles.pageHero}>
        <div className="container">
          <Reveal>
            <h1 className={styles.heroTitle}>{t("process.hero.title")}</h1>
            <p className={styles.heroSubtitle}>{t("process.hero.subtitle")}</p>
          </Reveal>
        </div>
      </div>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className={`${styles.grid} ${styles.grid3}`}>
            {steps.map((step, i) => (
              <Reveal key={step.title} delay={i * 50}>
                <div className={styles.stepCard}>
                  <span className={styles.stepNumber}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h2
                    style={{
                      fontSize: "var(--fs-lg)",
                      fontWeight: "var(--fw-semibold)",
                      margin: 0,
                    }}
                  >
                    {step.title}
                  </h2>
                  <p className={styles.cardBody}>{step.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTA
        title={t("process.cta.title")}
        body={t("process.cta.body")}
        primaryLabel={t("common.requestProject")}
        secondaryLabel={t("common.contactUs")}
      />
    </>
  );
}