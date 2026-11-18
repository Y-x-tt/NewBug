import { useState } from "react";
import { useLanguage } from "@/hooks/useLanguage";
import { useDocumentMeta } from "@/hooks/useDocumentMeta";
import { Reveal } from "@/components/ui/Reveal";
import { ChevronDownIcon } from "@/components/ui/Icons";
import { CTA } from "@/sections/CTA";
import styles from "./pages.module.css";

interface FaqItem {
  q: string;
  a: string;
}

export default function FAQ() {
  const { t, tArray } = useLanguage();
  useDocumentMeta({
    title: t("meta.faq.title"),
    description: t("meta.faq.description"),
    path: "/faq",
  });

  const items = tArray<FaqItem>("faq.items");
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  function toggle(index: number) {
    setOpenIndex(openIndex === index ? null : index);
  }

  return (
    <>
      <div className={styles.pageHero}>
        <div className="container">
          <Reveal>
            <h1 className={styles.heroTitle}>{t("faq.hero.title")}</h1>
            <p className={styles.heroSubtitle}>{t("faq.hero.subtitle")}</p>
          </Reveal>
        </div>
      </div>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className={styles.accordion}>
            {items.map((item, i) => {
              const isOpen = openIndex === i;
              return (
                <Reveal key={item.q} delay={i * 30}>
                  <div className={styles.accordionItem}>
                    <button
                      type="button"
                      className={styles.accordionBtn}
                      onClick={() => toggle(i)}
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${i}`}
                      id={`faq-btn-${i}`}
                    >
                      <span>{item.q}</span>
                      <ChevronDownIcon
                        size={18}
                        className={`${styles.accordionIcon} ${isOpen ? styles.accordionIconOpen : ""}`.trim()}
                      />
                    </button>
                    {isOpen && (
                      <div
                        id={`faq-panel-${i}`}
                        role="region"
                        aria-labelledby={`faq-btn-${i}`}
                        className={styles.accordionPanel}
                      >
                        {item.a}
                      </div>
                    )}
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <CTA
        title={t("faq.cta.title")}
        body={t("faq.cta.body")}
        primaryLabel={t("common.talkOnWhatsApp")}
        primaryTo="/contact"
        secondaryLabel={t("common.contactUs")}
        secondaryTo="/contact"
      />
    </>
  );
}