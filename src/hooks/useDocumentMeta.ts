import { useEffect } from "react";
import { siteConfig } from "@/config/site";

export interface DocumentMeta {
  title: string;
  description: string;
  /** Path like "/services" or "/" — used to build the canonical URL */
  path?: string;
  /** Optional image URL (relative or absolute) */
  image?: string;
}

function setMetaTag(
  selector: string,
  attr: "name" | "property",
  key: string,
  content: string
) {
  let el = document.head.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function setCanonical(href: string) {
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement("link");
    link.rel = "canonical";
    document.head.appendChild(link);
  }
  link.href = href;
}

/**
 * Updates document title, description, Open Graph tags, and canonical URL.
 * Must be called on every page render (via a component or hook at page level).
 */
export function useDocumentMeta({
  title,
  description,
  path,
  image,
}: DocumentMeta) {
  useEffect(() => {
    const baseUrl = siteConfig.siteUrl.replace(/\/$/, "");
    const canonical = `${baseUrl}${path ?? window.location.pathname}`;
    const ogImage = image
      ? image.startsWith("http")
        ? image
        : `${baseUrl}${image.startsWith("/") ? image : `/${image}`}`
      : `${baseUrl}/og-image.svg`;

    document.title = title;

    setMetaTag('meta[name="description"]', "name", "description", description);

    setMetaTag('meta[property="og:title"]', "property", "og:title", title);
    setMetaTag(
      'meta[property="og:description"]',
      "property",
      "og:description",
      description
    );
    setMetaTag('meta[property="og:url"]', "property", "og:url", canonical);
    setMetaTag('meta[property="og:image"]', "property", "og:image", ogImage);
    setMetaTag(
      'meta[property="og:locale"]',
      "property",
      "og:locale",
      document.documentElement.lang === "ar" ? "ar_SA" : "en_US"
    );

    setMetaTag(
      'meta[name="twitter:title"]',
      "name",
      "twitter:title",
      title
    );
    setMetaTag(
      'meta[name="twitter:description"]',
      "name",
      "twitter:description",
      description
    );
    setMetaTag(
      'meta[name="twitter:image"]',
      "name",
      "twitter:image",
      ogImage
    );

    setCanonical(canonical);
  }, [title, description, path, image]);
}