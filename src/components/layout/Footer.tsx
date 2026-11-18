import { Link } from "react-router-dom";
import { useLanguage } from "@/hooks/useLanguage";
import { siteConfig, getActiveSocials } from "@/config/site";
import { services } from "@/config/services";
import { Logo } from "@/components/ui/Logo";
import {
  WhatsAppIcon,
  EmailIcon,
  TikTokIcon,
  InstagramIcon,
  FacebookIcon,
  TelegramIcon,
  LinkedInIcon,
} from "@/components/ui/Icons";
import styles from "./Footer.module.css";

const QUICK_LINKS = [
  { to: "/", labelKey: "nav.home" },
  { to: "/about", labelKey: "nav.about" },
  { to: "/portfolio", labelKey: "nav.portfolio" },
  { to: "/pricing", labelKey: "nav.pricing" },
  { to: "/how-we-work", labelKey: "nav.howWeWork" },
  { to: "/faq", labelKey: "nav.faq" },
  { to: "/contact", labelKey: "nav.contact" },
  { to: "/request", labelKey: "nav.request" },
];

function SocialIcon({ name, size = 18 }: { name: string; size?: number }) {
  switch (name) {
    case "whatsapp":
      return <WhatsAppIcon size={size} />;
    case "tiktok":
      return <TikTokIcon size={size} />;
    case "email":
      return <EmailIcon size={size} />;
    case "instagram":
      return <InstagramIcon size={size} />;
    case "facebook":
      return <FacebookIcon size={size} />;
    case "telegram":
      return <TelegramIcon size={size} />;
    case "linkedin":
      return <LinkedInIcon size={size} />;
    default:
      return null;
  }
}

export function Footer() {
  const { t } = useLanguage();
  const year = new Date().getFullYear();
  const socials = getActiveSocials();

  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.grid}>
          {/* Brand */}
          <div className={styles.brand}>
            <Link to="/" className={styles.brandTop}>
              <Logo size={32} />
              <span>NewBug</span>
            </Link>
            <p className={styles.tagline}>{t("footer.aboutShort")}</p>
            {socials.length > 0 && (
              <div className={styles.socials}>
                {socials.map(({ key, url }) => (
                  <a
                    key={key}
                    href={url}
                    className={styles.socialLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={key}
                    title={key}
                  >
                    <SocialIcon name={key} />
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Quick links */}
          <div className={styles.column}>
            <h3 className={styles.columnTitle}>{t("footer.quickLinks")}</h3>
            <ul className={styles.linkList}>
              {QUICK_LINKS.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className={styles.link}>
                    {t(item.labelKey)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className={styles.column}>
            <h3 className={styles.columnTitle}>{t("footer.servicesTitle")}</h3>
            <ul className={styles.linkList}>
              {services.map((s) => (
                <li key={s.id}>
                  <Link
                    to={`/services/${s.id}`}
                    className={styles.link}
                  >
                    {t(`services.items.${s.id}.title`)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className={styles.column}>
            <h3 className={styles.columnTitle}>{t("footer.contactTitle")}</h3>
            <a
              href={siteConfig.social.email}
              className={styles.contactItem}
            >
              <EmailIcon size={16} className={styles.contactIcon} />
              <span>{siteConfig.email}</span>
            </a>
            <a
              href={siteConfig.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.contactItem}
            >
              <WhatsAppIcon size={16} className={styles.contactIcon} />
              <span>{siteConfig.whatsappDisplay}</span>
            </a>
            <p className={styles.contactItem} style={{ marginTop: "0.5rem" }}>
              {t("footer.madeWith")}
            </p>
          </div>
        </div>

        {/* Bottom */}
        <div className={styles.bottom}>
          <p className={styles.copyright}>
            © {year} {siteConfig.name}. {t("footer.rights")}
          </p>
          <div className={styles.legalLinks}>
            <Link to="/privacy" className={styles.legalLink}>
              {t("footer.privacy")}
            </Link>
            <Link to="/terms" className={styles.legalLink}>
              {t("footer.terms")}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}