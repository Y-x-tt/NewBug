import { useLanguage } from "@/hooks/useLanguage";
import { GlobeIcon } from "./Icons";

interface LanguageSwitchProps {
  className?: string;
  /** When true, uses compact label ("AR"/"EN") instead of full name */
  compact?: boolean;
}

export function LanguageSwitch({
  className = "",
  compact = false,
}: LanguageSwitchProps) {
  const { lang, toggleLang, t } = useLanguage();
  const nextLabel = lang === "en" ? t("common.arabic") : t("common.english");
  const shortLabel = lang === "en" ? "ع" : "EN";

  return (
    <button
      type="button"
      onClick={toggleLang}
      aria-label={nextLabel}
      title={nextLabel}
      className={className}
    >
      <GlobeIcon size={14} aria-hidden="true" />
      <span>{compact ? shortLabel : lang === "en" ? "العربية" : "English"}</span>
    </button>
  );
}