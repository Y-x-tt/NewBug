import { useState, type FormEvent } from "react";
import { useLanguage } from "@/hooks/useLanguage";
import { useDocumentMeta } from "@/hooks/useDocumentMeta";
import { siteConfig } from "@/config/site";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import {
  WhatsAppIcon,
  EmailIcon,
  TikTokIcon,
  AlertIcon,
  CheckIcon,
} from "@/components/ui/Icons";
import {
  validateName,
  validateEmail,
  sanitizeMessageInput,
  type ValidationCode,
} from "@/utils/validation";
import { buildWhatsAppUrl, buildMailtoUrl, openExternal } from "@/utils/whatsapp";
import styles from "./pages.module.css";

interface QuickForm {
  name: string;
  email: string;
  message: string;
}

type QuickErrors = Partial<Record<keyof QuickForm, ValidationCode>>;

function validateMessage(value: string): ValidationCode {
  const v = value.trim();
  if (!v) return "required";
  if (v.length < 10) return "tooShort";
  if (v.length > 1000) return "tooLong";
  return null;
}

export default function Contact() {
  const { t } = useLanguage();
  useDocumentMeta({
    title: t("meta.contact.title"),
    description: t("meta.contact.description"),
    path: "/contact",
  });

  const [form, setForm] = useState<QuickForm>({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<QuickErrors>({});
  const [sent, setSent] = useState<"whatsapp" | "email" | null>(null);

  function update<K extends keyof QuickForm>(field: K, value: QuickForm[K]) {
    setForm((p) => ({ ...p, [field]: value }));
    if (errors[field]) {
      setErrors((p) => {
        const n = { ...p };
        delete n[field];
        return n;
      });
    }
  }

  function buildMessage(): string {
    const n = sanitizeMessageInput(form.name);
    const e = sanitizeMessageInput(form.email);
    const m = sanitizeMessageInput(form.message);
    return `*${t("contact.form.title")}*\n\n*${t("contact.form.nameLabel")}:* ${n}\n*${t("contact.form.emailLabel")}:* ${e}\n\n*${t("contact.form.messageLabel")}:*\n${m}`;
  }

  function submit(method: "whatsapp" | "email", e?: FormEvent) {
    e?.preventDefault();
    const next: QuickErrors = {};
    const nameCode = validateName(form.name);
    const emailCode = validateEmail(form.email);
    const msgCode = validateMessage(form.message);
    if (nameCode) next.name = nameCode;
    if (emailCode) next.email = emailCode;
    if (msgCode) next.message = msgCode;
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    const message = buildMessage();
    const url =
      method === "whatsapp"
        ? buildWhatsAppUrl(message)
        : buildMailtoUrl(t("contact.form.title"), message);
    openExternal(url);
    setSent(method);
  }

  function reset() {
    setSent(null);
    setForm({ name: "", email: "", message: "" });
    setErrors({});
  }

  function getErrorMessage(field: keyof QuickForm): string | null {
    const code = errors[field];
    if (!code) return null;
    if (field === "name") {
      if (code === "required") return t("request.form.validation.nameRequired");
      if (code === "tooShort") return t("request.form.validation.nameShort");
      if (code === "tooLong") return t("request.form.validation.nameLong");
    }
    if (field === "email") {
      if (code === "required") return t("request.form.validation.emailRequired");
      if (code === "invalid") return t("request.form.validation.emailInvalid");
    }
    if (field === "message") {
      if (code === "required") return t("request.form.validation.descriptionRequired");
      if (code === "tooShort") return t("request.form.validation.descriptionShort");
      if (code === "tooLong") return t("request.form.validation.descriptionLong");
    }
    return null;
  }

  return (
    <>
      <div className={styles.pageHero}>
        <div className="container">
          <Reveal>
            <h1 className={styles.heroTitle}>{t("contact.hero.title")}</h1>
            <p className={styles.heroSubtitle}>{t("contact.hero.subtitle")}</p>
          </Reveal>
        </div>
      </div>

      {/* Channels */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <Reveal>
            <h2 className={styles.sectionTitle} style={{ textAlign: "center" }}>
              {t("contact.channels.title")}
            </h2>
          </Reveal>
          <div
            className={`${styles.grid} ${styles.grid3}`}
            style={{ marginTop: "var(--space-7)" }}
          >
            <Reveal>
              <a
                href={siteConfig.social.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.channelCard}
              >
                <span className={styles.channelIcon}>
                  <WhatsAppIcon size={22} />
                </span>
                <h3 className={styles.channelTitle}>
                  {t("contact.channels.whatsapp")}
                </h3>
                <p className={styles.channelHint}>
                  {t("contact.channels.whatsappHint")}
                </p>
                <span className={styles.channelValue}>
                  {siteConfig.whatsappDisplay}
                </span>
              </a>
            </Reveal>

            <Reveal delay={60}>
              <a href={siteConfig.social.email} className={styles.channelCard}>
                <span className={styles.channelIcon}>
                  <EmailIcon size={22} />
                </span>
                <h3 className={styles.channelTitle}>
                  {t("contact.channels.email")}
                </h3>
                <p className={styles.channelHint}>
                  {t("contact.channels.emailHint")}
                </p>
                <span className={styles.channelValue}>{siteConfig.email}</span>
              </a>
            </Reveal>

            <Reveal delay={120}>
              <a
                href={siteConfig.social.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.channelCard}
              >
                <span className={styles.channelIcon}>
                  <TikTokIcon size={22} />
                </span>
                <h3 className={styles.channelTitle}>
                  {t("contact.channels.tiktok")}
                </h3>
                <p className={styles.channelHint}>
                  {t("contact.channels.tiktokHint")}
                </p>
                <span className={styles.channelValue}>
                  @newbug.error
                </span>
              </a>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Quick form + hours */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div
            className={`${styles.grid} ${styles.grid2}`}
            style={{ alignItems: "start" }}
          >
            {/* Quick form */}
            <Reveal>
              {sent ? (
                <div
                  className={styles.card}
                  style={{ textAlign: "center", alignItems: "center" }}
                >
                  <span
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      width: 56,
                      height: 56,
                      borderRadius: "50%",
                      background: "rgba(34,197,94,0.15)",
                      color: "var(--color-success)",
                    }}
                  >
                    <CheckIcon size={28} />
                  </span>
                  <h2 className={styles.cardTitle}>
                    {t("request.form.successTitle")}
                  </h2>
                  <p className={styles.cardBody}>
                    {t("request.form.successBody")}
                  </p>
                  <Button variant="ghost" onClick={reset}>
                    {t("request.form.successReset")}
                  </Button>
                </div>
              ) : (
                <form
                  className={styles.quickForm}
                  onSubmit={(e) => submit("whatsapp", e)}
                  noValidate
                >
                  <h2 className={styles.quickFormTitle}>
                    {t("contact.form.title")}
                  </h2>
                  <p className={styles.quickFormSubtitle}>
                    {t("contact.form.subtitle")}
                  </p>

                  <div className={styles.formField}>
                    <label htmlFor="c-name" className={styles.formLabel}>
                      {t("contact.form.nameLabel")}
                    </label>
                    <input
                      id="c-name"
                      type="text"
                      autoComplete="name"
                      className={styles.formInput}
                      placeholder={t("contact.form.namePlaceholder")}
                      value={form.name}
                      onChange={(e) => update("name", e.target.value)}
                      aria-invalid={!!errors.name}
                      maxLength={80}
                    />
                    {errors.name && (
                      <p className={styles.formError}>{getErrorMessage("name")}</p>
                    )}
                  </div>

                  <div className={styles.formField}>
                    <label htmlFor="c-email" className={styles.formLabel}>
                      {t("contact.form.emailLabel")}
                    </label>
                    <input
                      id="c-email"
                      type="email"
                      autoComplete="email"
                      inputMode="email"
                      className={styles.formInput}
                      placeholder={t("contact.form.emailPlaceholder")}
                      value={form.email}
                      onChange={(e) => update("email", e.target.value)}
                      aria-invalid={!!errors.email}
                    />
                    {errors.email && (
                      <p className={styles.formError}>{getErrorMessage("email")}</p>
                    )}
                  </div>

                  <div className={styles.formField}>
                    <label htmlFor="c-message" className={styles.formLabel}>
                      {t("contact.form.messageLabel")}
                    </label>
                    <textarea
                      id="c-message"
                      className={styles.formTextarea}
                      placeholder={t("contact.form.messagePlaceholder")}
                      value={form.message}
                      onChange={(e) => update("message", e.target.value)}
                      aria-invalid={!!errors.message}
                      maxLength={1000}
                    />
                    {errors.message && (
                      <p className={styles.formError}>
                        {getErrorMessage("message")}
                      </p>
                    )}
                  </div>

                  <div className={styles.formActions}>
                    <Button
                      type="submit"
                      variant="primary"
                      icon={<WhatsAppIcon size={16} />}
                      iconPosition="start"
                    >
                      {t("contact.form.submit")}
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      icon={<EmailIcon size={16} />}
                      iconPosition="start"
                      onClick={() => submit("email")}
                    >
                      {t("contact.form.submitEmail")}
                    </Button>
                  </div>
                  <p className={styles.formNote}>{t("contact.form.note")}</p>
                </form>
              )}
            </Reveal>

            {/* Hours */}
            <Reveal delay={80}>
              <div
                className={styles.card}
                style={{ position: "sticky", top: "calc(var(--header-height) + 2rem)" }}
              >
                <span className={styles.cardIcon}>
                  <AlertIcon size={22} />
                </span>
                <h2 className={styles.cardTitle}>{t("contact.hours.title")}</h2>
                <p className={styles.cardBody}>{t("contact.hours.body")}</p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}