import { useLanguage } from "@/hooks/useLanguage";
import { useDocumentMeta } from "@/hooks/useDocumentMeta";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { CheckIcon, ArrowRightIcon } from "@/components/ui/Icons";
import styles from "./pages.module.css";

interface PhilosophyItem {
  title: string;
  body: string;
}

export default function About() {
  const { t, tArray } = useLanguage();
  useDocumentMeta({
    title: t("meta.about.title"),
    description: t("meta.about.description"),
    path: "/about",
  });

  const philosophy = tArray<PhilosophyItem>("about.philosophy.items");
  const whyUsItems = tArray<string>("about.whyUs.items");

  return (
    <>
      <div className={styles.pageHero}>
        <div className="container">
          <Reveal>
            <h1 className={styles.heroTitle}>{t("about.hero.title")}</h1>
            <p className={styles.heroSubtitle}>{t("about.hero.subtitle")}</p>
          </Reveal>
        </div>
      </div>

      {/* Who we are */}
      <section className="section">
        <div className="container">
          <Reveal>
            <div style={{ maxWidth: 780, margin: "0 auto", textAlign: "center" }}>
              <h2 className={styles.sectionTitle}>{t("about.whoWeAre.title")}</h2>
              <p className={styles.sectionBody} style={{ fontSize: "var(--fs-lg)" }}>
                {t("about.whoWeAre.body")}
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Vision + Mission */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className={`${styles.grid} ${styles.grid2}`}>
            <Reveal>
              <div className={styles.card}>
                <h3 className={styles.cardTitle}>{t("about.vision.title")}</h3>
                <p className={styles.cardBody}>{t("about.vision.body")}</p>
              </div>
            </Reveal>
            <Reveal delay={80}>
              <div className={styles.card}>
                <h3 className={styles.cardTitle}>{t("about.mission.title")}</h3>
                <p className={styles.cardBody}>{t("about.mission.body")}</p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <Reveal>
            <h2 className={styles.sectionTitle} style={{ textAlign: "center" }}>
              {t("about.philosophy.title")}
            </h2>
          </Reveal>
          <div className={`${styles.grid} ${styles.grid2}`} style={{ marginTop: "var(--space-7)" }}>
            {philosophy.map((item, i) => (
              <Reveal key={item.title} delay={i * 60}>
                <div className={styles.card}>
                  <h3 className={styles.cardTitle}>{item.title}</h3>
                  <p className={styles.cardBody}>{item.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Why us */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div style={{ maxWidth: 780, margin: "0 auto" }}>
            <Reveal>
              <h2 className={styles.sectionTitle}>{t("about.whyUs.title")}</h2>
            </Reveal>
            <Reveal delay={60}>
              <ul className={styles.checklist} style={{ marginTop: "var(--space-5)" }}>
                {whyUsItems.map((item) => (
                  <li key={item} className={styles.checklistItem}>
                    <CheckIcon size={18} className={styles.checklistIcon} />
                    <span style={{ fontSize: "var(--fs-base)" }}>{item}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Markets */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <Reveal>
            <div
              style={{
                maxWidth: 720,
                margin: "0 auto",
                textAlign: "center",
              }}
            >
              <h2 className={styles.sectionTitle}>{t("about.markets.title")}</h2>
              <p className={styles.sectionBody}>{t("about.markets.body")}</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* CTA */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <Reveal>
            <div
              className={styles.card}
              style={{
                maxWidth: 720,
                margin: "0 auto",
                textAlign: "center",
                alignItems: "center",
                padding: "var(--space-8) var(--space-5)",
              }}
            >
              <h2 className={styles.sectionTitle} style={{ margin: 0 }}>
                {t("about.cta.title")}
              </h2>
              <p className={styles.sectionBody} style={{ margin: 0 }}>
                {t("about.cta.body")}
              </p>
              <div style={{ marginTop: "var(--space-4)" }}>
                <Button
                  to="/request"
                  variant="primary"
                  size="lg"
                  icon={<ArrowRightIcon size={18} className="flip-icon" />}
                >
                  {t("common.requestProject")}
                </Button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}