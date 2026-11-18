import { useState } from "react";
import { useLanguage } from "@/hooks/useLanguage";
import { useDocumentMeta } from "@/hooks/useDocumentMeta";
import { Reveal } from "@/components/ui/Reveal";
import { AlertIcon } from "@/components/ui/Icons";
import { CTA } from "@/sections/CTA";
import styles from "./pages.module.css";

interface PortfolioItem {
  title: string;
  category: string;
  summary: string;
  tags: string[];
  demo: boolean;
}

export default function Portfolio() {
  const { t, tArray } = useLanguage();
  useDocumentMeta({
    title: t("meta.portfolio.title"),
    description: t("meta.portfolio.description"),
    path: "/portfolio",
  });

  const items = tArray<PortfolioItem>("portfolio.items");
  const categories = Array.from(new Set(items.map((i) => i.category)));
  const [activeFilter, setActiveFilter] = useState<string>("__all__");

  const filtered =
    activeFilter === "__all__"
      ? items
      : items.filter((i) => i.category === activeFilter);

  return (
    <>
      <div className={styles.pageHero}>
        <div className="container">
          <Reveal>
            <h1 className={styles.heroTitle}>{t("portfolio.hero.title")}</h1>
            <p className={styles.heroSubtitle}>{t("portfolio.hero.subtitle")}</p>
          </Reveal>
        </div>
      </div>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <Reveal>
            <div className={styles.infoBanner}>
              <AlertIcon size={20} className={styles.infoBannerIcon} />
              <div>
                <strong>{t("portfolio.demoNotice.title")}</strong>
                {t("portfolio.demoNotice.body")}
              </div>
            </div>
          </Reveal>

          {/* Filters */}
          <div className={styles.chipRow}>
            <button
              type="button"
              className={`${styles.chip} ${activeFilter === "__all__" ? styles.chipActive : ""}`.trim()}
              onClick={() => setActiveFilter("__all__")}
            >
              {t("portfolio.filters.all")}
            </button>
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`${styles.chip} ${activeFilter === cat ? styles.chipActive : ""}`.trim()}
                onClick={() => setActiveFilter(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Grid */}
          {filtered.length === 0 ? (
            <p style={{ textAlign: "center", color: "var(--color-text-muted)" }}>
              {t("portfolio.empty")}
            </p>
          ) : (
            <div className={`${styles.grid} ${styles.grid2}`}>
              {filtered.map((item, i) => (
                <Reveal key={item.title} delay={i * 60}>
                  <article className={styles.card}>
                    {item.demo && (
                      <span className={styles.demoBadge}>Demo / Concept</span>
                    )}
                    <h2 className={styles.cardTitle}>{item.title}</h2>
                    <p
                      style={{
                        margin: 0,
                        fontSize: "var(--fs-xs)",
                        textTransform: "uppercase",
                        letterSpacing: "0.05em",
                        color: "var(--color-accent)",
                        fontWeight: "var(--fw-semibold)",
                      }}
                    >
                      {item.category}
                    </p>
                    <p className={styles.cardBody}>{item.summary}</p>
                    <div className={styles.tagRow}>
                      {item.tags.map((tag) => (
                        <span key={tag} className={styles.tag}>
                          {tag}
                        </span>
                      ))}
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>

      <CTA
        title={t("home.cta.title")}
        body={t("home.cta.body")}
        primaryLabel={t("common.requestProject")}
        secondaryLabel={t("common.contactUs")}
      />
    </>
  );
}