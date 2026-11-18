import { useLanguage } from "@/hooks/useLanguage";
import { Reveal } from "@/components/ui/Reveal";
import { CheckIcon } from "@/components/ui/Icons";
import styles from "./home.module.css";

interface WhyUsItem {
  title: string;
  body: string;
}

export function WhyUs() {
  const { t, tArray } = useLanguage();
  const items = tArray<WhyUsItem>("home.whyUs.items");

  return (
    <section className="section">
      <div className="container">
        <Reveal>
          <div className={styles.whyUsHeader}>
            <p className={styles.eyebrow}>{t("home.whyUs.eyebrow")}</p>
            <h2 className={styles.whyUsTitle}>{t("home.whyUs.title")}</h2>
          </div>
        </Reveal>

        <div className={styles.whyUsGrid}>
          {items.map((item, index) => (
            <Reveal key={item.title} delay={index * 50}>
              <div className={styles.whyUsItem}>
                <span className={styles.whyUsIcon} aria-hidden="true">
                  <CheckIcon size={18} />
                </span>
                <h3 className={styles.whyUsItemTitle}>{item.title}</h3>
                <p className={styles.whyUsItemBody}>{item.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}