import { useLanguage } from "@/hooks/useLanguage";
import { useDocumentMeta } from "@/hooks/useDocumentMeta";
import { Reveal } from "@/components/ui/Reveal";
import { AlertIcon } from "@/components/ui/Icons";
import styles from "./pages.module.css";

interface Section {
  title: string;
  body: string;
}

export default function Privacy() {
  const { t, tArray } = useLanguage();
  useDocumentMeta({
    title: t("meta.privacy.title"),
    description: t("meta.privacy.description"),
    path: "/privacy",
  });

  const sections = tArray<Section>("privacy.sections");

  return (
    <>
      <div className={styles.pageHero}>
        <div className="container">
          <Reveal>
            <h1 className={styles.heroTitle}>{t("privacy.title")}</h1>
            <p className={styles.heroSubtitle}>{t("privacy.subtitle")}</p>
          </Reveal>
        </div>
      </div>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className={styles.prose}>
            <div className={styles.metaNote}>
              <AlertIcon size={18} />
              <span>{t("privacy.lastUpdated")}</span>
            </div>

            {sections.map((s, i) => (
              <Reveal key={s.title} delay={i * 20}>
                <div className={styles.proseSection}>
                  <h2 className={styles.proseTitle}>{s.title}</h2>
                  <p className={styles.proseBody}>{s.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}