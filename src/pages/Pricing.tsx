import { useLanguage } from "@/hooks/useLanguage";
import { useDocumentMeta } from "@/hooks/useDocumentMeta";
import { Reveal } from "@/components/ui/Reveal";
import { AlertIcon } from "@/components/ui/Icons";
import { CTA } from "@/sections/CTA";
import styles from "./pages.module.css";

interface PricingFactor {
  title: string;
  body: string;
}

interface MarketItem {
  key: string;
  label: string;
  currency: string;
}

export default function Pricing() {
  const { t, tArray } = useLanguage();
  useDocumentMeta({
    title: t("meta.pricing.title"),
    description: t("meta.pricing.description"),
    path: "/pricing",
  });

  const factors = tArray<PricingFactor>("pricing.factors.items");
  const markets = tArray<MarketItem>("pricing.markets.items");
  const steps = tArray<string>("pricing.process.steps");

  return (
    <>
      <div className={styles.pageHero}>
        <div className="container">
          <Reveal>
            <h1 className={styles.heroTitle}>{t("pricing.hero.title")}</h1>
            <p className={styles.heroSubtitle}>{t("pricing.hero.subtitle")}</p>
          </Reveal>
        </div>
      </div>

      {/* Notice */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <Reveal>
            <div className={styles.infoBanner} style={{ maxWidth: 820, margin: "0 auto var(--space-8)" }}>
              <AlertIcon size={20} className={styles.infoBannerIcon} />
              <div>
                <strong>{t("pricing.notice.title")}</strong>
                {t("pricing.notice.body")}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Factors */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <Reveal>
            <h2 className={styles.sectionTitle} style={{ textAlign: "center" }}>
              {t("pricing.factors.title")}
            </h2>
          </Reveal>
          <div
            className={`${styles.grid} ${styles.grid3}`}
            style={{ marginTop: "var(--space-7)" }}
          >
            {factors.map((factor, i) => (
              <Reveal key={factor.title} delay={i * 50}>
                <div className={styles.card}>
                  <h3 className={styles.cardTitle}>{factor.title}</h3>
                  <p className={styles.cardBody}>{factor.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Markets */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <Reveal>
            <h2 className={styles.sectionTitle} style={{ textAlign: "center" }}>
              {t("pricing.markets.title")}
            </h2>
          </Reveal>
          <div
            className={`${styles.grid} ${styles.grid3}`}
            style={{ marginTop: "var(--space-7)" }}
          >
            {markets.map((m, i) => (
              <Reveal key={m.key} delay={i * 60}>
                <div className={styles.marketCard}>
                  <p className={styles.marketLabel}>{m.label}</p>
                  <p className={styles.marketCurrency}>{m.currency}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={120}>
            <p
              style={{
                textAlign: "center",
                marginTop: "var(--space-5)",
                color: "var(--color-text-subtle)",
                fontSize: "var(--fs-sm)",
              }}
            >
              {t("pricing.markets.note")}
            </p>
          </Reveal>
        </div>
      </section>

      {/* Process */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div style={{ maxWidth: 680, margin: "0 auto" }}>
            <Reveal>
              <h2 className={styles.sectionTitle}>{t("pricing.process.title")}</h2>
              <ol
                style={{
                  paddingInlineStart: "1.5rem",
                  marginTop: "var(--space-4)",
                  display: "flex",
                  flexDirection: "column",
                  gap: "var(--space-3)",
                }}
              >
                {steps.map((step) => (
                  <li
                    key={step}
                    style={{
                      fontSize: "var(--fs-base)",
                      color: "var(--color-text-muted)",
                      lineHeight: "var(--lh-relaxed)",
                    }}
                  >
                    {step}
                  </li>
                ))}
              </ol>
            </Reveal>
          </div>
        </div>
      </section>

      <CTA
        title={t("pricing.cta.title")}
        body={t("pricing.cta.body")}
        primaryLabel={t("common.requestProject")}
        secondaryLabel={t("common.contactUs")}
      />
    </>
  );
}