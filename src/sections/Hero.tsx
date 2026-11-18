import { useLanguage } from "@/hooks/useLanguage";
import { Button } from "@/components/ui/Button";
import { ArrowRightIcon } from "@/components/ui/Icons";
import styles from "./Hero.module.css";

export function Hero() {
  const { t } = useLanguage();

  return (
    <section className={styles.hero}>
      <div className={styles.backgrounds} aria-hidden="true">
        <div className="bg-glow" />
        <div className={styles.gridOverlay} />
      </div>

      <div className="container">
        <div className={styles.inner}>
          <span className={styles.badge}>
            <span className={styles.dot} aria-hidden="true" />
            {t("home.hero.badge")}
          </span>

          <h1 className={styles.title}>
            {t("home.hero.title")}
          </h1>

          <p className={styles.subtitle}>{t("home.hero.subtitle")}</p>

          <div className={styles.actions}>
            <Button
              to="/request"
              variant="primary"
              size="lg"
              icon={<ArrowRightIcon size={18} className="flip-icon" />}
            >
              {t("home.hero.primaryCta")}
            </Button>
            <Button to="/services" variant="outline" size="lg">
              {t("home.hero.secondaryCta")}
            </Button>
          </div>

          <div className={styles.stats}>
            <div className={styles.stat}>
              <span className={styles.statLabel}>
                {t("home.hero.stats.markets")}
              </span>
              <span className={styles.statValue}>
                {t("home.hero.stats.marketsValue")}
              </span>
            </div>
            <div className={styles.stat}>
              <span className={styles.statLabel}>
                {t("home.hero.stats.response")}
              </span>
              <span className={styles.statValue}>
                {t("home.hero.stats.responseValue")}
              </span>
            </div>
            <div className={styles.stat}>
              <span className={styles.statLabel}>
                {t("home.hero.stats.stack")}
              </span>
              <span className={styles.statValue}>
                {t("home.hero.stats.stackValue")}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}