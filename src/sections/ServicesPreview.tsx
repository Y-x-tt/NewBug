import { Link } from "react-router-dom";
import { useLanguage } from "@/hooks/useLanguage";
import { services } from "@/config/services";
import { ServiceIcon, ArrowRightIcon } from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Reveal";
import styles from "./ServicesPreview.module.css";

export function ServicesPreview() {
  const { t } = useLanguage();

  return (
    <section className="section">
      <div className="container">
        <Reveal>
          <div className={styles.header}>
            <div className={styles.headerText}>
              <p className={styles.eyebrow}>{t("home.services.eyebrow")}</p>
              <h2 className={styles.title}>{t("home.services.title")}</h2>
              <p className={styles.body}>{t("home.services.body")}</p>
            </div>
            <Link to="/services" className={styles.seeAll}>
              {t("home.services.cta")}
              <ArrowRightIcon size={16} className="flip-icon" />
            </Link>
          </div>
        </Reveal>

        <div className={styles.grid}>
          {services.map((service, index) => (
            <Reveal key={service.id} delay={index * 60}>
              <article className={styles.card} data-accent={service.accent}>
                <div className={styles.iconWrap}>
                  <ServiceIcon name={service.icon} size={24} />
                </div>
                <h3 className={styles.cardTitle}>
                  {t(`services.items.${service.id}.title`)}
                </h3>
                <p className={styles.cardTagline}>
                  {t(`services.items.${service.id}.tagline`)}
                </p>
                <ul className={styles.subList}>
                  {service.subItems.slice(0, 4).map((subId) => (
                    <li key={subId} className={styles.subItem}>
                      <span className={styles.bullet} aria-hidden="true" />
                      {t(`services.items.${service.id}.subItems.${subId}`)}
                    </li>
                  ))}
                </ul>
                <Link
                  to={`/services/${service.id}`}
                  className={styles.cardCta}
                >
                  {t("services.viewDetail")}
                  <ArrowRightIcon size={14} className="flip-icon" />
                </Link>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}