import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, ArrowRight, MessageCircle, Send, Mail } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { useLanguage, type BiText } from '../i18n/LanguageContext';
import { getMailtoUrl, getTelegramUrl, getWhatsAppUrl } from '../config/site';

const navItems: { to: string; label: BiText }[] = [
  { to: '/', label: { ar: 'الرئيسية', en: 'Home' } },
  { to: '/services', label: { ar: 'الخدمات', en: 'Services' } },
  { to: '/solutions', label: { ar: 'الحلول', en: 'Solutions' } },
  { to: '/portfolio', label: { ar: 'الأعمال', en: 'Portfolio' } },
  { to: '/process', label: { ar: 'المنهجية', en: 'Process' } },
  { to: '/about', label: { ar: 'عن NewBug', en: 'About' } },
  { to: '/contact', label: { ar: 'تواصل معنا', en: 'Contact' } },
];

export const Navbar: React.FC = () => {
  const { lang, setLang, tr } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();
  const waUrl = getWhatsAppUrl(tr({ ar: 'مرحبًا NewBug، أرغب في مناقشة مشروع.', en: 'Hello NewBug, I would like to discuss a project.' }));
  const tgUrl = getTelegramUrl();
  const mailUrl = getMailtoUrl(tr({ ar: 'طلب مشروع جديد — NewBug', en: 'New Project Inquiry — NewBug' }));

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  return (
    <>
      <header className={`site-header ${scrolled ? 'scrolled' : ''}`}>
        <div className="container nav-inner">
          <Link to="/" aria-label="NewBug Home" className="nav-brand-link">
            <BrandLogo size={32} />
          </Link>

          <nav aria-label={tr({ ar: 'التنقل الرئيسي', en: 'Primary navigation' })}>
            <ul className="nav-links">
              {navItems.map((item) => {
                const isActive =
                  item.to === '/' ? pathname === '/' : pathname.startsWith(item.to);
                return (
                  <li key={item.to}>
                    <NavLink
                      to={item.to}
                      className={`nav-link ${isActive ? 'active' : ''}`}
                    >
                      <span>{tr(item.label)}</span>
                      {isActive && (
                        <motion.span
                          layoutId="nb-nav-underline"
                          className="nav-active-pill"
                          transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        />
                      )}
                    </NavLink>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="nav-actions">
            <div className="lang-toggle" role="group" aria-label={tr({ ar: 'تغيير اللغة', en: 'Language switcher' })}>
              {(['ar', 'en'] as const).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setLang(code)}
                  className={`lang-btn ${lang === code ? 'active' : ''}`}
                  aria-pressed={lang === code}
                >
                  {lang === code && (
                    <motion.span
                      layoutId="nb-lang-bg"
                      className="lang-btn-bg"
                      transition={{ type: 'spring', stiffness: 460, damping: 34 }}
                    />
                  )}
                  {code === 'ar' ? 'عربي' : 'EN'}
                </button>
              ))}
            </div>

            <Link to="/contact" className="btn btn-primary btn-sm nav-cta-desktop">
              <span>{tr({ ar: 'ابدأ مشروعك', en: 'Start a Project' })}</span>
              <ArrowRight size={15} className="arrow-flip" aria-hidden="true" />
            </Link>

            <button
              type="button"
              className="menu-toggle"
              aria-label={
                menuOpen
                  ? tr({ ar: 'إغلاق القائمة', en: 'Close menu' })
                  : tr({ ar: 'فتح القائمة', en: 'Open menu' })
              }
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              onClick={() => setMenuOpen((o) => !o)}
            >
              {menuOpen ? <X size={19} /> : <Menu size={19} />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              className="mobile-drawer-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              onClick={() => setMenuOpen(false)}
            />
            <motion.aside
              id="mobile-nav-drawer"
              className="mobile-drawer"
              role="dialog"
              aria-modal="true"
              aria-label={tr({ ar: 'قائمة التنقل للموبايل', en: 'Mobile navigation' })}
              initial={{ x: lang === 'ar' ? '-100%' : '100%' }}
              animate={{ x: 0 }}
              exit={{ x: lang === 'ar' ? '-100%' : '100%' }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.75rem' }}>
                <Link to="/" onClick={() => setMenuOpen(false)}>
                  <BrandLogo size={30} />
                </Link>
                <button
                  type="button"
                  className="menu-toggle"
                  onClick={() => setMenuOpen(false)}
                  aria-label={tr({ ar: 'إغلاق القائمة', en: 'Close menu' })}
                >
                  <X size={19} />
                </button>
              </div>

              <ul className="mobile-nav-list">
                {navItems.map((item) => {
                  const isActive =
                    item.to === '/' ? pathname === '/' : pathname.startsWith(item.to);
                  return (
                    <li key={item.to}>
                      <Link
                        to={item.to}
                        onClick={() => setMenuOpen(false)}
                        className={`mobile-nav-link ${isActive ? 'active' : ''}`}
                      >
                        <span>{tr(item.label)}</span>
                        <ArrowRight size={17} className="arrow-flip" aria-hidden="true" />
                      </Link>
                    </li>
                  );
                })}
                <li>
                  <Link
                    to="/pricing"
                    onClick={() => setMenuOpen(false)}
                    className={`mobile-nav-link ${pathname === '/pricing' ? 'active' : ''}`}
                  >
                    <span>{tr({ ar: 'الباقات والأسعار', en: 'Pricing' })}</span>
                    <ArrowRight size={17} className="arrow-flip" aria-hidden="true" />
                  </Link>
                </li>
              </ul>

              <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                <Link
                  to="/contact"
                  onClick={() => setMenuOpen(false)}
                  className="btn btn-primary btn-lg"
                  style={{ width: '100%' }}
                >
                  <span>{tr({ ar: 'ابدأ مشروعك الآن', en: 'Start a Project' })}</span>
                  <ArrowRight size={17} className="arrow-flip" aria-hidden="true" />
                </Link>
                <div className="drawer-contact-row" aria-label={tr({ ar: 'تواصل سريع', en: 'Quick contact' })}>
                  {waUrl && (
                    <a href={waUrl} target="_blank" rel="noopener noreferrer" className="btn btn-secondary btn-sm">
                      <MessageCircle size={15} color="var(--success)" />
                      <span>WhatsApp</span>
                    </a>
                  )}
                  {tgUrl && (
                    <a href={tgUrl} target="_blank" rel="noopener noreferrer" className="btn btn-secondary btn-sm">
                      <Send size={15} color="var(--blue)" />
                      <span>Telegram</span>
                    </a>
                  )}
                  {mailUrl && (
                    <a href={mailUrl} className="btn btn-secondary btn-sm">
                      <Mail size={15} color="#b79eff" />
                      <span>{tr({ ar: 'إيميل', en: 'Email' })}</span>
                    </a>
                  )}
                </div>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-dim)', textAlign: 'center' }}>
                  {tr({ ar: 'مصر · السعودية · عملاء دوليون', en: 'Egypt · Saudi Arabia · International' })}
                </p>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
};
