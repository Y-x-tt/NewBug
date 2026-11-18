import { useState, type FormEvent } from "react";
import { useLanguage } from "@/hooks/useLanguage";
import { Button } from "@/components/ui/Button";
import {
  WhatsAppIcon,
  EmailIcon,
  AlertIcon,
  CheckIcon,
} from "@/components/ui/Icons";
import {
  countryOptions,
  projectTypeOptions,
  budgetOptions,
  deadlineOptions,
  preferredLanguageOptions,
} from "@/config/requestOptions";
import type { Language } from "@/translations";
import {
  validateName,
  validateEmail,
  validateWhatsApp,
  validateCountry,
  validateProjectType,
  validateDescription,
  validateRequiredFeatures,
  validateAdditionalNotes,
  type ValidationCode,
} from "@/utils/validation";
import { openExternal } from "@/utils/whatsapp";
import {
  buildRequest,
  type RequestData,
  type BuiltRequest,
} from "@/services/requestService";
import styles from "./ProjectRequestForm.module.css";

interface FormState {
  clientName: string;
  email: string;
  whatsapp: string;
  country: string;
  preferredLanguage: Language;
  projectType: string;
  projectDescription: string;
  requiredFeatures: string;
  estimatedBudget: string;
  expectedDeadline: string;
  additionalNotes: string;
}

type FormErrors = Partial<Record<keyof FormState, ValidationCode>>;

type SubmitMethod = "whatsapp" | "email";

const FIELD_ERROR_KEYS: Record<
  keyof FormState,
  Partial<Record<Exclude<ValidationCode, null>, string>>
> = {
  clientName: {
    required: "request.form.validation.nameRequired",
    tooShort: "request.form.validation.nameShort",
    tooLong: "request.form.validation.nameLong",
  },
  email: {
    required: "request.form.validation.emailRequired",
    invalid: "request.form.validation.emailInvalid",
  },
  whatsapp: {
    required: "request.form.validation.whatsappRequired",
    invalid: "request.form.validation.whatsappInvalid",
  },
  country: { required: "request.form.validation.countryRequired" },
  preferredLanguage: {},
  projectType: { required: "request.form.validation.projectTypeRequired" },
  projectDescription: {
    required: "request.form.validation.descriptionRequired",
    tooShort: "request.form.validation.descriptionShort",
    tooLong: "request.form.validation.descriptionLong",
  },
  requiredFeatures: { tooLong: "request.form.validation.featuresLong" },
  estimatedBudget: {},
  expectedDeadline: {},
  additionalNotes: { tooLong: "request.form.validation.notesLong" },
};

function getErrorKey(
  field: keyof FormState,
  code: ValidationCode
): string | null {
  if (!code) return null;
  return FIELD_ERROR_KEYS[field][code] ?? null;
}

export function ProjectRequestForm() {
  const { t, lang } = useLanguage();

  const [form, setForm] = useState<FormState>(() => ({
    clientName: "",
    email: "",
    whatsapp: "",
    country: "",
    preferredLanguage: lang,
    projectType: "",
    projectDescription: "",
    requiredFeatures: "",
    estimatedBudget: "",
    expectedDeadline: "",
    additionalNotes: "",
  }));

  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [lastBuilt, setLastBuilt] = useState<BuiltRequest | null>(null);
  const [formError, setFormError] = useState<string | null>(null);

  function update<K extends keyof FormState>(field: K, value: FormState[K]) {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
    if (formError) setFormError(null);
  }

  function validateForm(): boolean {
    const next: FormErrors = {};
    const put = (field: keyof FormState, code: ValidationCode) => {
      if (code) next[field] = code;
    };

    put("clientName", validateName(form.clientName));
    put("email", validateEmail(form.email));
    put("whatsapp", validateWhatsApp(form.whatsapp));
    put("country", validateCountry(form.country));
    put("projectType", validateProjectType(form.projectType));
    put("projectDescription", validateDescription(form.projectDescription));
    put("requiredFeatures", validateRequiredFeatures(form.requiredFeatures));
    put("additionalNotes", validateAdditionalNotes(form.additionalNotes));

    setErrors(next);

    if (Object.keys(next).length > 0) {
      setFormError(t("request.form.errorTitle"));
      // Focus first invalid field
      const firstKey = Object.keys(next)[0] as keyof FormState;
      const el = document.getElementById(firstKey);
      el?.focus();
      el?.scrollIntoView({ behavior: "smooth", block: "center" });
      return false;
    }

    setFormError(null);
    return true;
  }

  function handleSubmit(method: SubmitMethod, e?: FormEvent) {
    e?.preventDefault();
    if (!validateForm()) return;

    const payload: RequestData = { ...form };
    const built = buildRequest(payload, t, lang);

    setLastBuilt(built);
    openExternal(method === "whatsapp" ? built.whatsappUrl : built.mailtoUrl);
    setSubmitted(true);
  }

  function resetForm() {
    setSubmitted(false);
    setLastBuilt(null);
    setFormError(null);
    setErrors({});
    setForm({
      clientName: "",
      email: "",
      whatsapp: "",
      country: "",
      preferredLanguage: lang,
      projectType: "",
      projectDescription: "",
      requiredFeatures: "",
      estimatedBudget: "",
      expectedDeadline: "",
      additionalNotes: "",
    });
  }

  function renderError(field: keyof FormState) {
    const code = errors[field];
    if (!code) return null;
    const key = getErrorKey(field, code);
    if (!key) return null;
    return (
      <p id={`${field}-error`} className={styles.error} role="alert">
        <AlertIcon size={14} aria-hidden="true" />
        <span>{t(key)}</span>
      </p>
    );
  }

  if (submitted) {
    return (
      <div className={styles.success} role="status" aria-live="polite">
        <span className={styles.successIcon}>
          <CheckIcon size={32} aria-hidden="true" />
        </span>
        <h3 className={styles.successTitle}>
          {t("request.form.successTitle")}
        </h3>
        <p className={styles.successBody}>
          {t("request.form.successBody")}
        </p>
        <div className={styles.successActions}>
          {lastBuilt && (
            <>
              <Button
                href={lastBuilt.whatsappUrl}
                variant="primary"
                icon={<WhatsAppIcon size={16} />}
                iconPosition="start"
              >
                {t("request.form.successOpenWhatsApp")}
              </Button>
              <Button
                href={lastBuilt.mailtoUrl}
                variant="outline"
                icon={<EmailIcon size={16} />}
                iconPosition="start"
              >
                {t("request.form.successOpenEmail")}
              </Button>
            </>
          )}
          <Button variant="ghost" onClick={resetForm}>
            {t("request.form.successReset")}
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={(e) => handleSubmit("whatsapp", e)} noValidate>
      <div className={styles.wrapper}>
        {/* Disclaimer */}
        <div className={styles.disclaimer}>
          <AlertIcon size={18} className={styles.disclaimerIcon} />
          <div>
            <strong>{t("request.form.disclaimerTitle")}</strong>
            {t("request.form.disclaimerBody")}
          </div>
        </div>

        {formError && (
          <div className={styles.alert} role="alert">
            <AlertIcon size={16} aria-hidden="true" />
            <span>{formError}</span>
          </div>
        )}

        {/* Client info */}
        <fieldset className={styles.section} style={{ border: "none", margin: 0 }}>
          <legend className={styles.sectionTitle}>
            {t("request.form.sectionClient")}
          </legend>
          <div className={styles.grid}>
            <div className={styles.field}>
              <label htmlFor="clientName" className={styles.label}>
                {t("request.form.nameLabel")}
                <span className={styles.required} aria-hidden="true">*</span>
              </label>
              <input
                id="clientName"
                name="clientName"
                type="text"
                autoComplete="name"
                className={`${styles.input} ${errors.clientName ? styles.inputError : ""}`.trim()}
                placeholder={t("request.form.namePlaceholder")}
                value={form.clientName}
                onChange={(e) => update("clientName", e.target.value)}
                aria-invalid={!!errors.clientName}
                aria-describedby={errors.clientName ? "clientName-error" : undefined}
                required
                maxLength={80}
              />
              {renderError("clientName")}
            </div>

            <div className={styles.field}>
              <label htmlFor="email" className={styles.label}>
                {t("request.form.emailLabel")}
                <span className={styles.required} aria-hidden="true">*</span>
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                inputMode="email"
                className={`${styles.input} ${errors.email ? styles.inputError : ""}`.trim()}
                placeholder={t("request.form.emailPlaceholder")}
                value={form.email}
                onChange={(e) => update("email", e.target.value)}
                aria-invalid={!!errors.email}
                aria-describedby={errors.email ? "email-error" : undefined}
                required
              />
              {renderError("email")}
            </div>

            <div className={styles.field}>
              <label htmlFor="whatsapp" className={styles.label}>
                {t("request.form.whatsappLabel")}
                <span className={styles.required} aria-hidden="true">*</span>
              </label>
              <input
                id="whatsapp"
                name="whatsapp"
                type="tel"
                autoComplete="tel"
                inputMode="tel"
                className={`${styles.input} ${errors.whatsapp ? styles.inputError : ""}`.trim()}
                placeholder={t("request.form.whatsappPlaceholder")}
                value={form.whatsapp}
                onChange={(e) => update("whatsapp", e.target.value)}
                aria-invalid={!!errors.whatsapp}
                aria-describedby={errors.whatsapp ? "whatsapp-error" : undefined}
                required
              />
              {renderError("whatsapp")}
            </div>

            <div className={styles.field}>
              <label htmlFor="country" className={styles.label}>
                {t("request.form.countryLabel")}
                <span className={styles.required} aria-hidden="true">*</span>
              </label>
              <select
                id="country"
                name="country"
                className={`${styles.select} ${errors.country ? styles.selectError : ""}`.trim()}
                value={form.country}
                onChange={(e) => update("country", e.target.value)}
                aria-invalid={!!errors.country}
                aria-describedby={errors.country ? "country-error" : undefined}
                required
              >
                <option value="" disabled>
                  —
                </option>
                {countryOptions.map((opt) => (
                  <option key={opt} value={opt}>
                    {t(`request.options.countries.${opt}`)}
                  </option>
                ))}
              </select>
              {renderError("country")}
            </div>

            <div className={styles.field}>
              <label htmlFor="preferredLanguage" className={styles.label}>
                {t("request.form.preferredLanguageLabel")}
              </label>
              <select
                id="preferredLanguage"
                name="preferredLanguage"
                className={styles.select}
                value={form.preferredLanguage}
                onChange={(e) =>
                  update("preferredLanguage", e.target.value as Language)
                }
              >
                {preferredLanguageOptions.map((opt) => (
                  <option key={opt} value={opt}>
                    {t(`request.options.languages.${opt}`)}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </fieldset>

        {/* Project details */}
        <fieldset className={styles.section} style={{ border: "none", margin: 0 }}>
          <legend className={styles.sectionTitle}>
            {t("request.form.sectionProject")}
          </legend>
          <div className={styles.grid}>
            <div className={`${styles.field} ${styles.fieldFull}`}>
              <label htmlFor="projectType" className={styles.label}>
                {t("request.form.projectTypeLabel")}
                <span className={styles.required} aria-hidden="true">*</span>
              </label>
              <select
                id="projectType"
                name="projectType"
                className={`${styles.select} ${errors.projectType ? styles.selectError : ""}`.trim()}
                value={form.projectType}
                onChange={(e) => update("projectType", e.target.value)}
                aria-invalid={!!errors.projectType}
                aria-describedby={errors.projectType ? "projectType-error" : undefined}
                required
              >
                <option value="" disabled>
                  —
                </option>
                {projectTypeOptions.map((opt) => (
                  <option key={opt} value={opt}>
                    {t(`request.options.projectTypes.${opt}`)}
                  </option>
                ))}
              </select>
              {renderError("projectType")}
            </div>

            <div className={`${styles.field} ${styles.fieldFull}`}>
              <label htmlFor="projectDescription" className={styles.label}>
                {t("request.form.projectDescriptionLabel")}
                <span className={styles.required} aria-hidden="true">*</span>
              </label>
              <textarea
                id="projectDescription"
                name="projectDescription"
                className={`${styles.textarea} ${errors.projectDescription ? styles.textareaError : ""}`.trim()}
                placeholder={t("request.form.projectDescriptionPlaceholder")}
                value={form.projectDescription}
                onChange={(e) => update("projectDescription", e.target.value)}
                aria-invalid={!!errors.projectDescription}
                aria-describedby={
                  errors.projectDescription ? "projectDescription-error" : undefined
                }
                required
                maxLength={2000}
                rows={5}
              />
              {renderError("projectDescription")}
            </div>

            <div className={`${styles.field} ${styles.fieldFull}`}>
              <label htmlFor="requiredFeatures" className={styles.label}>
                {t("request.form.requiredFeaturesLabel")}
              </label>
              <textarea
                id="requiredFeatures"
                name="requiredFeatures"
                className={`${styles.textarea} ${errors.requiredFeatures ? styles.textareaError : ""}`.trim()}
                placeholder={t("request.form.requiredFeaturesPlaceholder")}
                value={form.requiredFeatures}
                onChange={(e) => update("requiredFeatures", e.target.value)}
                aria-invalid={!!errors.requiredFeatures}
                aria-describedby={
                  errors.requiredFeatures ? "requiredFeatures-error" : undefined
                }
                maxLength={1000}
                rows={3}
              />
              {renderError("requiredFeatures")}
            </div>
          </div>
        </fieldset>

        {/* Budget & timeline */}
        <fieldset className={styles.section} style={{ border: "none", margin: 0 }}>
          <legend className={styles.sectionTitle}>
            {t("request.form.sectionBudget")}
          </legend>
          <div className={styles.grid}>
            <div className={styles.field}>
              <label htmlFor="estimatedBudget" className={styles.label}>
                {t("request.form.estimatedBudgetLabel")}
              </label>
              <select
                id="estimatedBudget"
                name="estimatedBudget"
                className={styles.select}
                value={form.estimatedBudget}
                onChange={(e) => update("estimatedBudget", e.target.value)}
              >
                <option value="">—</option>
                {budgetOptions.map((opt) => (
                  <option key={opt} value={opt}>
                    {t(`request.options.budgets.${opt}`)}
                  </option>
                ))}
              </select>
            </div>

            <div className={styles.field}>
              <label htmlFor="expectedDeadline" className={styles.label}>
                {t("request.form.expectedDeadlineLabel")}
              </label>
              <select
                id="expectedDeadline"
                name="expectedDeadline"
                className={styles.select}
                value={form.expectedDeadline}
                onChange={(e) => update("expectedDeadline", e.target.value)}
              >
                <option value="">—</option>
                {deadlineOptions.map((opt) => (
                  <option key={opt} value={opt}>
                    {t(`request.options.deadlines.${opt}`)}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </fieldset>

        {/* Additional notes */}
        <fieldset className={styles.section} style={{ border: "none", margin: 0 }}>
          <legend className={styles.sectionTitle}>
            {t("request.form.sectionNotes")}
          </legend>
          <div className={styles.field}>
            <label htmlFor="additionalNotes" className={styles.label}>
              {t("request.form.additionalNotesLabel")}
            </label>
            <textarea
              id="additionalNotes"
              name="additionalNotes"
              className={`${styles.textarea} ${errors.additionalNotes ? styles.textareaError : ""}`.trim()}
              placeholder={t("request.form.additionalNotesPlaceholder")}
              value={form.additionalNotes}
              onChange={(e) => update("additionalNotes", e.target.value)}
              aria-invalid={!!errors.additionalNotes}
              aria-describedby={
                errors.additionalNotes ? "additionalNotes-error" : undefined
              }
              maxLength={1000}
              rows={3}
            />
            {renderError("additionalNotes")}
          </div>
        </fieldset>

        {/* Actions */}
        <div className={styles.actions}>
          <Button
            type="button"
            variant="outline"
            size="lg"
            icon={<EmailIcon size={16} />}
            iconPosition="start"
            onClick={() => handleSubmit("email")}
          >
            {t("request.form.sendViaEmail")}
          </Button>
          <Button
            type="submit"
            variant="primary"
            size="lg"
            icon={<WhatsAppIcon size={16} />}
            iconPosition="start"
          >
            {t("request.form.sendViaWhatsApp")}
          </Button>
        </div>
      </div>
    </form>
  );
}