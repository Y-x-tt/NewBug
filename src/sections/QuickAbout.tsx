import { Link } from "react-router-dom";
import { useLanguage } from "@/hooks/useLanguage";
import { Reveal } from "@/components/ui/Reveal";
import { ArrowRightIcon } from "@/components/ui/Icons";
import styles from "./home.module.css";

export function QuickAbout() {
  const { t } = useLanguage();

  return (
    <section className="section">
      <div className="container">
        <div className={styles.about}>
          <Reveal className={styles.aboutText}>
            <p className={styles.eyebrow}>{t("home.about.eyebrow")}</p>
            <h2 className={styles.aboutTitle}>{t("home.about.title")}</h2>
            <p className={styles.aboutBody}>{t("home.about.body")}</p>
            <Link to="/about" className={styles.aboutCta}>
              {t("home.about.cta")}
              <ArrowRightIcon size={16} className="flip-icon" />
            </Link>
          </Reveal>

          <Reveal className={styles.aboutVisual} delay={100}>
            <div className={styles.visualCard}>
              <span className={styles.visualValue}>3</span>
              <span className={styles.visualLabel}>Markets · Egypt · KSA · Global</span>
            </div>
            <div className={styles.visualCard}>
              <span className={styles.visualValue}>2</span>
              <span className={styles.visualLabel}>Languages by default</span>
            </div>
            <div className={styles.visualCard}>
              <span className={styles.visualValue}>24h</span>
              <span className={styles.visualLabel}>Typical response</span>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}