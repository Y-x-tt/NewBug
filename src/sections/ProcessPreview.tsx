import { Link } from "react-router-dom";
import { useLanguage } from "@/hooks/useLanguage";
import { Reveal } from "@/components/ui/Reveal";
import { ArrowRightIcon } from "@/components/ui/Icons";
import styles from "./home.module.css";

interface ProcessStep {
  title: string;
  description: string;
}

export function ProcessPreview() {
  const { t, tArray } = useLanguage();
  const steps = tArray<ProcessStep>("process.steps").slice(0, 4);

  return (
    <section className="section">
      <div className="container">
        <Reveal>
          <div className={styles.processHeader}>
            <div className={styles.processHeaderText}>
              <p className={styles.eyebrow}>{t("home.process.eyebrow")}</p>
              <h2 className={styles.processTitle}>{t("home.process.title")}</h2>
            </div>
            <Link to="/how-we-work" className={styles.processCta}>
              {t("home.process.cta")}
              <ArrowRightIcon size={16} className="flip-icon" />
            </Link>
          </div>
        </Reveal>

        <div className={styles.timeline}>
          {steps.map((step, index) => (
            <Reveal key={step.title} delay={index * 60}>
              <div className={styles.step}>
                <span className={styles.stepNumber} aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className={styles.stepTitle}>{step.title}</h3>
                <p className={styles.stepBody}>{step.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}