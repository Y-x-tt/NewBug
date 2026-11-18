import { useEffect, useRef } from "react";

export interface ScrollRevealOptions {
  /** 0..1 — visibility ratio to trigger */
  threshold?: number;
  /** CSS-style root margin */
  rootMargin?: string;
  /** When false, the element can reveal more than once. Default true. */
  once?: boolean;
}

/**
 * Attaches an IntersectionObserver to the returned ref, adding the class
 * `is-visible` when the element enters the viewport.
 *
 * Respects `prefers-reduced-motion` by adding `is-visible` immediately.
 */
export function useScrollReveal<T extends HTMLElement = HTMLDivElement>(
  options: ScrollRevealOptions = {}
) {
  const { threshold = 0.12, rootMargin = "0px 0px -40px 0px", once = true } =
    options;
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Accessibility: respect reduced motion
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      el.classList.add("is-visible");
      return;
    }

    if (typeof IntersectionObserver === "undefined") {
      el.classList.add("is-visible");
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            if (once) observer.unobserve(entry.target);
          } else if (!once) {
            entry.target.classList.remove("is-visible");
          }
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold, rootMargin, once]);

  return ref;
}