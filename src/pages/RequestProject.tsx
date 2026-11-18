import { useLanguage } from "@/hooks/useLanguage";
import { useDocumentMeta } from "@/hooks/useDocumentMeta";
import { ProjectRequestForm } from "@/components/forms/ProjectRequestForm";
import { Reveal } from "@/components/ui/Reveal";
import styles from "./pages.module.css";

export default function RequestProject() {
  const { t } = useLanguage();
  useDocumentMeta({
    title: t("meta.request.title"),
    description: t("meta.request.description"),
    path: "/request",
  });

  return (
    <>
      <div className={styles.pageHero}>
        <div className="container">
          <Reveal>
            <h1 className={styles.heroTitle}>{t("request.hero.title")}</h1>
            <p className={styles.heroSubtitle}>{t("request.hero.subtitle")}</p>
          </Reveal>
        </div>
      </div>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div style={{ maxWidth: 820, margin: "0 auto" }}>
            <ProjectRequestForm />
          </div>
        </div>
      </section>
    </>
  );
}