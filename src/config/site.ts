export interface SocialLinkItem {
  id: 'instagram' | 'facebook' | 'linkedin' | 'x' | 'github';
  label: string;
  url: string;
}

export interface SiteConfig {
  brandName: string;
  domain: string;
  siteUrl: string;
  /**
   * Centralized contact & social configuration.
   * Values can be overridden via Vite env vars at build time without editing UI components.
   * Leave optional platforms as null until the official account is created.
   */
  contact: {
    email: string | null;
    whatsappNumber: string | null; // e.g. "+201063216696"
    telegramHandle: string | null; // username (without @) or phone number with country code (e.g. "+201063216696")
    instagramUrl: string | null;
    facebookUrl: string | null;
    linkedinUrl: string | null;
    xUrl: string | null;
    githubUrl: string | null;
  };
  inquiryEndpoint: string;
  turnstileSiteKey: string | null;
}

const clean = (value: string | undefined): string | null => {
  if (!value) return null;
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : null;
};

export const siteConfig: SiteConfig = {
  brandName: 'NewBug',
  domain: 'newbug-production.pages.dev',
  siteUrl: 'https://newbug-production.pages.dev',
  contact: {
    email: clean(import.meta.env.VITE_CONTACT_EMAIL) ?? 'Azdgh271208azdgh@gmail.com',
    whatsappNumber: clean(import.meta.env.VITE_WHATSAPP_NUMBER) ?? '+201063216696',
    telegramHandle: clean(import.meta.env.VITE_TELEGRAM_HANDLE) ?? '+201063216696',
    instagramUrl: clean(import.meta.env.VITE_INSTAGRAM_URL) ?? 'https://www.instagram.com/newbug.error',
    // Ready to activate by setting the URL here or via Cloudflare Pages VITE_* env vars:
    facebookUrl: clean(import.meta.env.VITE_FACEBOOK_URL),
    linkedinUrl: clean(import.meta.env.VITE_LINKEDIN_URL),
    xUrl: clean(import.meta.env.VITE_X_URL),
    githubUrl: clean(import.meta.env.VITE_GITHUB_URL),
  },
  inquiryEndpoint: clean(import.meta.env.VITE_INQUIRY_ENDPOINT) ?? '/api/inquiry',
  turnstileSiteKey: clean(import.meta.env.VITE_TURNSTILE_SITE_KEY),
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
  const raw = siteConfig.contact.telegramHandle;
  if (!raw) return null;
  const trimmed = raw.trim();
  // Phone numbers on Telegram require the leading "+" (e.g. https://t.me/+201063216696)
  if (/^\+[\d\s()-]+$/.test(trimmed)) {
    const digits = trimmed.replace(/\D/g, '');
    return digits ? `https://t.me/+${digits}` : null;
  }
  const username = trimmed.replace(/^@/, '').replace(/^https?:\/\/t\.me\//i, '');
  return username ? `https://t.me/${username}` : null;
};

export const getMailtoUrl = (subject?: string): string | null => {
  const email = siteConfig.contact.email;
  if (!email) return null;
  return subject
    ? `mailto:${email}?subject=${encodeURIComponent(subject)}`
    : `mailto:${email}`;
};

export const getSocialLinks = (): SocialLinkItem[] => {
  const items: SocialLinkItem[] = [];
  if (siteConfig.contact.instagramUrl) {
    items.push({ id: 'instagram', label: 'Instagram', url: siteConfig.contact.instagramUrl });
  }
  if (siteConfig.contact.facebookUrl) {
    items.push({ id: 'facebook', label: 'Facebook', url: siteConfig.contact.facebookUrl });
  }
  if (siteConfig.contact.linkedinUrl) {
    items.push({ id: 'linkedin', label: 'LinkedIn', url: siteConfig.contact.linkedinUrl });
  }
  if (siteConfig.contact.xUrl) {
    items.push({ id: 'x', label: 'X', url: siteConfig.contact.xUrl });
  }
  if (siteConfig.contact.githubUrl) {
    items.push({ id: 'github', label: 'GitHub', url: siteConfig.contact.githubUrl });
  }
  return items;
};
