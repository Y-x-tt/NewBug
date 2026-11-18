/* ============================================================
   Site-wide configuration — single source of truth.
   Edit this file to update contact info, social links, markets.
   ============================================================ */

export interface SiteConfig {
  name: string;
  shortName: string;
  slogan: string;
  tagline: string;
  description: string;
  email: string;
  whatsappNumber: string;      // digits only, international format
  whatsappDisplay: string;     // human-readable
  whatsappUsername: string;
  whatsappUrl: string;
  siteUrl: string;
  markets: ("egypt" | "saudi-arabia" | "international")[];
  /**
   * Social URLs.
   * Leave any entry as an empty string to hide its icon.
   * NEVER put placeholder URLs here.
   */
  social: {
    whatsapp: string;
    tiktok: string;
    email: string;
    instagram: string;
    facebook: string;
    telegram: string;
    linkedin: string;
  };
}

const SITE_URL =
  (import.meta.env?.VITE_SITE_URL as string | undefined) ?? "https://newbug.dev";

export const siteConfig: SiteConfig = {
  name: "NewBug",
  shortName: "NewBug",
  slogan: "Develop • Automate • Grow",
  tagline: "Turning Ideas Into Digital Solutions.",
  description:
    "NewBug is a digital solutions agency providing web development, Telegram bot development, automation, and software solutions for individuals, SMEs, and businesses.",
  email: "newbug.Error@gmail.com",
  whatsappNumber: "966539165978",
  whatsappDisplay: "+966 53 916 5978",
  whatsappUsername: "Newbug.er",
  whatsappUrl: "https://wa.me/966539165978",
  siteUrl: SITE_URL,
  markets: ["egypt", "saudi-arabia", "international"],
  social: {
    whatsapp: "https://wa.me/966539165978",
    tiktok: "https://www.tiktok.com/@newbug.error",
    email: "mailto:newbug.Error@gmail.com",
    instagram: "",
    facebook: "",
    telegram: "",
    linkedin: "",
  },
};

/**
 * Returns only social entries that have a real URL.
 * The footer uses this to hide empty icons automatically.
 */
export function getActiveSocials(): Array<{
  key: keyof SiteConfig["social"];
  url: string;
}> {
  const entries = Object.entries(siteConfig.social) as Array<
    [keyof SiteConfig["social"], string]
  >;
  return entries
    .filter(([, url]) => typeof url === "string" && url.trim().length > 0)
    .map(([key, url]) => ({ key, url }));
}