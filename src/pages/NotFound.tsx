import { useLanguage } from "@/hooks/useLanguage";
import { useDocumentMeta } from "@/hooks/useDocumentMeta";
import { Button } from "@/components/ui/Button";
import { ArrowRightIcon } from "@/components/ui/Icons";
import styles from "./pages.module.css";

export default function NotFound() {
  const { t } = useLanguage();
  useDocumentMeta({
    title: t("meta.notFound.title"),
    description: t("meta.notFound.description"),
    path: "/404",
  });

  return (
    <div className={styles.notFound}>
      <div className="container">
        <p className={styles.notFoundCode} aria-hidden="true">
          404
        </p>
        <h1 className={styles.notFoundTitle}>{t("notFound.title")}</h1>
        <p className={styles.notFoundSubtitle}>{t("notFound.subtitle")}</p>
        <Button
          to="/"
          variant="primary"
          size="lg"
          icon={<ArrowRightIcon size={18} className="flip-icon" />}
        >
          {t("notFound.cta")}
        </Button>
      </div>
    </div>
  );
}