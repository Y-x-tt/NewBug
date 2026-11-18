import { Link, useParams } from "react-router-dom";
import { useLanguage } from "@/hooks/useLanguage";
import { useDocumentMeta } from "@/hooks/useDocumentMeta";
import { getService, services } from "@/config/services";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import {
  ServiceIcon,
  CheckIcon,
  ArrowRightIcon,
  AlertIcon,
} from "@/components/ui/Icons";
import { CTA } from "@/sections/CTA";
import styles from "./pages.module.css";

export default function ServiceDetail() {
  const { id } = useParams<{ id: string }>();
  const { t, tArray } = useLanguage();

  const service = getService(id);

  // Fallback meta for unknown service — must call hook unconditionally
  useDocumentMeta({
    title: service
      ? `${t(`services.items.${service.id}.title`)} — NewBug`
      : t("meta.notFound.title"),
    description: service
      ? t(`services.items.${service.id}.description`)
      : t("meta.notFound.description"),
    path: `/services/${id ?? ""}`,
  });

  if (!service) {
    return (
      <div className={styles.notFound}>
        <div className="container">
          <AlertIcon size={48} style={{ color: "var(--color-warning)" }} />
          <h1 className={styles.notFoundTitle}>{t("notFound.title")}</h1>
          <p className={styles.notFoundSubtitle}>{t("notFound.subtitle")}</p>
          <Button
            to="/services"
            variant="primary"
            size="lg"
            icon={<ArrowRightIcon size={18} className="flip-icon" />}
          >
            {t("common.back")}
          </Button>
        </div>
      </div>
    );
  }

  const deliverables = tArray<string>(`services.items.${service.id}.deliverables`);
  const idealFor = tArray<string>(`services.items.${service.id}.idealFor`);
  const otherServices = services.filter((s) => s.id !== service.id);

  return (
    <>
      <div className={styles.pageHero}>
        <div className="container">
          <Reveal>
            <Link
              to="/services"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                marginBottom: "var(--space-4)",
                fontSize: "var(--fs-sm)",
                color: "var(--color-text-muted)",
                textDecoration: "none",
              }}
            >
              ← {t("nav.services")}
            </Link>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                width: 64,
                height: 64,
                borderRadius: "var(--radius-xl)",
                background: "rgba(139, 92, 246, 0.12)",
                color: "var(--color-primary)",
                margin: "0 auto var(--space-4)",
              }}
            >
              <ServiceIcon name={service.icon} size={30} />
            </div>
            <h1 className={styles.heroTitle}>
              {t(`services.items.${service.id}.title`)}
            </h1>
            <p className={styles.heroSubtitle} style={{ maxWidth: 620 }}>
              {t(`services.items.${service.id}.tagline`)}
            </p>
          </Reveal>
        </div>
      </div>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div style={{ maxWidth: 820, margin: "0 auto" }}>
            <Reveal>
              <p
                className={styles.sectionBody}
                style={{ fontSize: "var(--fs-lg)", marginBottom: "var(--space-8)" }}
              >
                {t(`services.items.${service.id}.overview`)}
              </p>
            </Reveal>

            {/* Sub-items */}
            <Reveal>
              <h2 className={styles.sectionTitle} style={{ fontSize: "var(--fs-2xl)" }}>
                {t("services.included")}
              </h2>
            </Reveal>
            <Reveal delay={60}>
              <div
                className={`${styles.grid} ${styles.grid2}`}
                style={{ marginTop: "var(--space-5)", marginBottom: "var(--space-8)" }}
              >
                {service.subItems.map((subId) => (
                  <div
                    key={subId}
                    className={styles.card}
                    style={{ padding: "var(--space-4)" }}
                  >
                    <p
                      style={{
                        margin: 0,
                        fontSize: "var(--fs-sm)",
                        color: "var(--color-text)",
                        fontWeight: "var(--fw-medium)",
                      }}
                    >
                      {t(`services.items.${service.id}.subItems.${subId}`)}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>

            {/* Deliverables */}
            <Reveal>
              <h2 className={styles.sectionTitle} style={{ fontSize: "var(--fs-2xl)" }}>
                {t("services.deliverableTitle")}
              </h2>
              <ul className={styles.checklist} style={{ marginTop: "var(--space-4)", marginBottom: "var(--space-8)" }}>
                {deliverables.map((item) => (
                  <li key={item} className={styles.checklistItem}>
                    <CheckIcon size={18} className={styles.checklistIcon} />
                    <span style={{ fontSize: "var(--fs-base)" }}>{item}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            {/* Ideal for */}
            <Reveal>
              <h2 className={styles.sectionTitle} style={{ fontSize: "var(--fs-2xl)" }}>
                {t("services.idealFor")}
              </h2>
              <ul className={styles.checklist} style={{ marginTop: "var(--space-4)" }}>
                {idealFor.map((item) => (
                  <li key={item} className={styles.checklistItem}>
                    <span className={styles.checklistIcon} aria-hidden="true">
                      ●
                    </span>
                    <span style={{ fontSize: "var(--fs-base)" }}>{item}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Other services */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <h2 className={styles.sectionTitle} style={{ textAlign: "center" }}>
            {t("services.otherServices")}
          </h2>
          <div
            className={`${styles.grid} ${styles.grid3}`}
            style={{ marginTop: "var(--space-6)" }}
          >
            {otherServices.map((s) => (
              <Link
                key={s.id}
                to={`/services/${s.id}`}
                className={styles.card}
                style={{ textDecoration: "none", color: "inherit" }}
              >
                <span className={styles.cardIcon}>
                  <ServiceIcon name={s.icon} size={20} />
                </span>
                <h3 className={styles.cardTitle} style={{ fontSize: "var(--fs-base)" }}>
                  {t(`services.items.${s.id}.title`)}
                </h3>
                <span className={styles.cardLink}>
                  {t("common.learnMore")}
                  <ArrowRightIcon size={14} className="flip-icon" />
                </span>
              </Link>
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