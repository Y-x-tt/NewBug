import { siteConfig } from "@/config/site";

/**
 * Builds a `wa.me` URL with a pre-filled message.
 * Uses the site's configured WhatsApp number.
 */
export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  const number = siteConfig.whatsappNumber.replace(/\D/g, "");
  return `https://wa.me/${number}?text=${encoded}`;
}

/**
 * Builds a `mailto:` URL with subject and body.
 */
export function buildMailtoUrl(
  subject: string,
  body: string,
  to: string = siteConfig.email
): string {
  const params = new URLSearchParams();
  params.set("subject", subject);
  params.set("body", body);
  return `mailto:${to}?${params.toString()}`;
}

/**
 * Opens a URL safely. Returns true if the call was attempted.
 * Note: cannot detect popup blockers — caller should display fallback UI.
 */
export function openExternal(url: string): boolean {
  try {
    const win = window.open(url, "_blank", "noopener,noreferrer");
    if (win) {
      win.opener = null;
      return true;
    }
    // Fallback: same-tab navigation if popup blocked
    window.location.href = url;
    return true;
  } catch {
    return false;
  }
}