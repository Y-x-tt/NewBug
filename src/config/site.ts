export interface SiteConfig {
  brandName: string;
  domain: string;
  siteUrl: string;
  /**
   * Configure real contact channels via Vite env vars before production launch.
   * Empty values gracefully render as "configurable / pending setup" instead of fake info.
   */
  contact: {
    email: string | null;
    whatsappNumber: string | null; // digits only with country code, e.g. "201000000000"
    telegramHandle: string | null; // without @
    linkedinUrl: string | null;
    githubUrl: string | null;
    xUrl: string | null;
    instagramUrl: string | null;
  };
  inquiryEndpoint: string;
}

const clean = (value: string | undefined): string | null => {
  if (!value) return null;
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : null;
};

export const siteConfig: SiteConfig = {
  brandName: 'NewBug',
  domain: 'newbug.pages.dev',
  siteUrl: 'https://newbug.pages.dev',
  contact: {
    email: clean(import.meta.env.VITE_CONTACT_EMAIL),
    whatsappNumber: clean(import.meta.env.VITE_WHATSAPP_NUMBER),
    telegramHandle: clean(import.meta.env.VITE_TELEGRAM_HANDLE),
    linkedinUrl: clean(import.meta.env.VITE_LINKEDIN_URL),
    githubUrl: clean(import.meta.env.VITE_GITHUB_URL),
    xUrl: clean(import.meta.env.VITE_X_URL),
    instagramUrl: clean(import.meta.env.VITE_INSTAGRAM_URL),
  },
  inquiryEndpoint: clean(import.meta.env.VITE_INQUIRY_ENDPOINT) ?? '/api/inquiry',
};

export const getWhatsAppUrl = (message?: string): string | null => {
  const num = siteConfig.contact.whatsappNumber;
  if (!num) return null;
  const digits = num.replace(/\D/g, '');
  if (!digits) return null;
  return message
    ? `https://wa.me/${digits}?text=${encodeURIComponent(message)}`
    : `https://wa.me/${digits}`;
};

export const getTelegramUrl = (): string | null => {
  const handle = siteConfig.contact.telegramHandle;
  if (!handle) return null;
  return `https://t.me/${handle.replace(/^@/, '')}`;
};

export const getMailtoUrl = (subject?: string): string | null => {
  const email = siteConfig.contact.email;
  if (!email) return null;
  return subject
    ? `mailto:${email}?subject=${encodeURIComponent(subject)}`
    : `mailto:${email}`;
};
