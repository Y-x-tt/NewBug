import { Link } from "react-router-dom";
import { useLanguage } from "@/hooks/useLanguage";
import { useDocumentMeta } from "@/hooks/useDocumentMeta";
import { services } from "@/config/services";
import { ServiceIcon, ArrowRightIcon } from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Reveal";
import { CTA } from "@/sections/CTA";
import styles from "./pages.module.css";

export default function Services() {
  const { t } = useLanguage();
  useDocumentMeta({
    title: t("meta.services.title"),
    description: t("meta.services.description"),
    path: "/services",
  });

  return (
    <>
      <div className={styles.pageHero}>
        <div className="container">
          <Reveal>
            <h1 className={styles.heroTitle}>{t("services.hero.title")}</h1>
            <p className={styles.heroSubtitle}>{t("services.hero.subtitle")}</p>
          </Reveal>
        </div>
      </div>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className={`${styles.grid} ${styles.grid2}`}>
            {services.map((service, i) => (
              <Reveal key={service.id} delay={i * 60}>
                <Link
                  to={`/services/${service.id}`}
                  className={styles.card}
                  style={{ textDecoration: "none", color: "inherit" }}
                >
                  <span className={styles.cardIcon}>
                    <ServiceIcon name={service.icon} size={22} />
                  </span>
                  <h2 className={styles.cardTitle}>
                    {t(`services.items.${service.id}.title`)}
                  </h2>
                  <p className={styles.cardBody} style={{ marginBottom: "var(--space-3)" }}>
                    {t(`services.items.${service.id}.description`)}
                  </p>
                  <span className={styles.cardLink}>
                    {t("services.viewDetail")}
                    <ArrowRightIcon size={14} className="flip-icon" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTA
        title={t("services.ctaTitle")}
        body={t("services.ctaBody")}
        primaryLabel={t("common.requestProject")}
        secondaryLabel={t("common.contactUs")}
      />
    </>
  );
}