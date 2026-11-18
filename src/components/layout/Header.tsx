import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { useLanguage } from "@/hooks/useLanguage";
import { useLockBodyScroll } from "@/hooks/useLockBodyScroll";
import { Logo } from "@/components/ui/Logo";
import { LanguageSwitch } from "@/components/ui/LanguageSwitch";
import { Button } from "@/components/ui/Button";
import { MenuIcon, CloseIcon, ArrowRightIcon } from "@/components/ui/Icons";
import styles from "./Header.module.css";

interface NavItem {
  to: string;
  labelKey: string;
  end?: boolean;
}

const NAV_ITEMS: NavItem[] = [
  { to: "/", labelKey: "nav.home", end: true },
  { to: "/services", labelKey: "nav.services" },
  { to: "/portfolio", labelKey: "nav.portfolio" },
  { to: "/pricing", labelKey: "nav.pricing" },
  { to: "/about", labelKey: "nav.about" },
  { to: "/contact", labelKey: "nav.contact" },
];

export function Header() {
  const { t } = useLanguage();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useLockBodyScroll(menuOpen);

  // Close menu on route change
  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  // Detect scroll for header backdrop
  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    handler();
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  // Close menu on Escape
  useEffect(() => {
    if (!menuOpen) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [menuOpen]);

  return (
    <header
      className={`${styles.header} ${scrolled ? styles.scrolled : ""}`.trim()}
    >
      <div className={`container ${styles.inner}`}>
        <Link to="/" className={styles.logoLink} aria-label="NewBug — Home">
          <Logo size={32} />
          <span>NewBug</span>
        </Link>

        <nav className={styles.nav} aria-label="Primary">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `${styles.navLink} ${isActive ? styles.navLinkActive : ""}`.trim()
              }
            >
              {t(item.labelKey)}
            </NavLink>
          ))}
        </nav>

        <div className={styles.actions}>
          <LanguageSwitch className={styles.langSwitch} compact />
          <div className={styles.desktopCta}>
            <Button
              to="/request"
              variant="primary"
              size="sm"
              icon={<ArrowRightIcon size={14} className="flip-icon" />}
            >
              {t("nav.request")}
            </Button>
          </div>
          <button
            type="button"
            className={styles.menuBtn}
            onClick={() => setMenuOpen(true)}
            aria-label={t("nav.openMenu")}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
          >
            <MenuIcon size={22} />
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        className={`${styles.mobileOverlay} ${menuOpen ? styles.mobileOverlayOpen : ""}`.trim()}
        aria-hidden={!menuOpen}
      >
        <div className={styles.mobileHeader}>
          <Link to="/" className={styles.logoLink} onClick={() => setMenuOpen(false)}>
            <Logo size={28} />
            <span>NewBug</span>
          </Link>
          <button
            type="button"
            className={styles.menuBtn}
            onClick={() => setMenuOpen(false)}
            aria-label={t("nav.closeMenu")}
          >
            <CloseIcon size={22} />
          </button>
        </div>

        <nav className={styles.mobileNav} aria-label="Mobile">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) =>
                `${styles.mobileNavLink} ${isActive ? styles.mobileNavLinkActive : ""}`.trim()
              }
            >
              {t(item.labelKey)}
            </NavLink>
          ))}
          <NavLink
            to="/how-we-work"
            onClick={() => setMenuOpen(false)}
            className={({ isActive }) =>
              `${styles.mobileNavLink} ${isActive ? styles.mobileNavLinkActive : ""}`.trim()
            }
          >
            {t("nav.howWeWork")}
          </NavLink>
          <NavLink
            to="/faq"
            onClick={() => setMenuOpen(false)}
            className={({ isActive }) =>
              `${styles.mobileNavLink} ${isActive ? styles.mobileNavLinkActive : ""}`.trim()
            }
          >
            {t("nav.faq")}
          </NavLink>
        </nav>

        <div className={styles.mobileFooter}>
          <Button
            to="/request"
            variant="primary"
            fullWidth
            icon={<ArrowRightIcon size={16} className="flip-icon" />}
            onClick={() => setMenuOpen(false)}
          >
            {t("nav.request")}
          </Button>
        </div>
      </div>
    </header>
  );
}