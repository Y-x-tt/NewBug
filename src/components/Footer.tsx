import React from 'react';
import { Link } from 'react-router-dom';
import { BrandLogo } from './BrandLogo';
import { SocialIcon } from './SocialIcon';
import { useLanguage } from '../i18n/LanguageContext';
import { servicesData } from '../data/services';
import {
  siteConfig,
  getMailtoUrl,
  getSocialLinks,
  getTelegramUrl,
  getWhatsAppUrl,
} from '../config/site';

const CURRENT_YEAR = new Date().getFullYear();

export const Footer: React.FC = () => {
  const { lang, setLang, tr } = useLanguage();
  const mailUrl = getMailtoUrl(tr({ ar: 'تواصل مع NewBug', en: 'Contact NewBug' }));
  const waUrl = getWhatsAppUrl(tr({ ar: 'مرحبًا NewBug، أرغب في الاستفسار عن مشروع.', en: 'Hello NewBug, I would like to ask about a project.' }));
  const tgUrl = getTelegramUrl();
  const socialLinks = getSocialLinks();
  const year = CURRENT_YEAR;

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem', maxWidth: '38ch', minWidth: 0 }}>
            <Link to="/" aria-label="NewBug">
              <BrandLogo size={34} />
            </Link>
            <p style={{ fontSize: '0.92rem', color: 'var(--text-muted)', lineHeight: 1.75 }}>
              {tr({
                ar: 'وكالة خدمات رقمية وتطوير برمجيات بتساعد الأفراد والشركات الناشئة والمؤسسات في مصر والسعودية والعالم على بناء منتجات رقمية دقيقة وقابلة للتوسع.',
                en: 'A digital agency and software studio helping individuals, startups, and businesses across Egypt, Saudi Arabia, and global markets ship reliable digital products.',
              })}
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.75rem' }}>
              <div className="lang-toggle" style={{ width: 'fit-content' }}>
                <button
                  type="button"
                  className={`lang-btn ${lang === 'ar' ? 'active' : ''}`}
                  onClick={() => setLang('ar')}
                  style={lang === 'ar' ? { background: 'var(--accent-grad)' } : undefined}
                >
                  العربية
                </button>
                <button
                  type="button"
                  className={`lang-btn ${lang === 'en' ? 'active' : ''}`}
                  onClick={() => setLang('en')}
                  style={lang === 'en' ? { background: 'var(--accent-grad)' } : undefined}
                >
                  English
                </button>
              </div>
              {socialLinks.length > 0 && (
                <div className="footer-social-row" aria-label={tr({ ar: 'حسابات التواصل الاجتماعي', en: 'Social links' })}>
                  {socialLinks.map((item) => (
                    <a
                      key={item.id}
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="footer-social-btn"
                      aria-label={item.label}
                      title={item.label}
                    >
                      <SocialIcon id={item.id} size={17} />
                    </a>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div style={{ minWidth: 0 }}>
            <h3 className="footer-heading">{tr({ ar: 'التنقل', en: 'Navigation' })}</h3>
            <ul className="footer-links">
              <li><Link to="/">{tr({ ar: 'الرئيسية', en: 'Home' })}</Link></li>
              <li><Link to="/services">{tr({ ar: 'كل الخدمات (15)', en: 'All Services (15)' })}</Link></li>
              <li><Link to="/solutions">{tr({ ar: 'الحلول والقطاعات', en: 'Solutions' })}</Link></li>
              <li><Link to="/portfolio">{tr({ ar: 'نماذج الأعمال', en: 'Portfolio Concepts' })}</Link></li>
              <li><Link to="/pricing">{tr({ ar: 'الباقات والأسعار', en: 'Pricing' })}</Link></li>
              <li><Link to="/process">{tr({ ar: 'منهجية العمل', en: 'Process' })}</Link></li>
              <li><Link to="/about">{tr({ ar: 'عن NewBug', en: 'About' })}</Link></li>
            </ul>
          </div>

          <div style={{ minWidth: 0 }}>
            <h3 className="footer-heading">{tr({ ar: 'خدمات رئيسية', en: 'Key Services' })}</h3>
            <ul className="footer-links">
              {servicesData.slice(0, 6).map((svc) => (
                <li key={svc.id}>
                  <Link to={`/services#${svc.id}`}>{tr(svc.name)}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div style={{ minWidth: 0 }}>
            <h3 className="footer-heading">{tr({ ar: 'التواصل والخصوصية', en: 'Contact & Legal' })}</h3>
            <ul className="footer-links">
              <li><Link to="/contact">{tr({ ar: 'نموذج طلب مشروع', en: 'Project Request Form' })}</Link></li>
              {waUrl && (
                <li>
                  <a href={waUrl} target="_blank" rel="noopener noreferrer">
                    WhatsApp (<span className="ltr-inline mono">{siteConfig.contact.whatsappNumber}</span>)
                  </a>
                </li>
              )}
              {tgUrl && (
                <li>
                  <a href={tgUrl} target="_blank" rel="noopener noreferrer">
                    Telegram (<span className="ltr-inline mono">{siteConfig.contact.telegramHandle}</span>)
                  </a>
                </li>
              )}
              {mailUrl && (
                <li>
                  <a href={mailUrl} className="wrap-anywhere ltr-inline">
                    {siteConfig.contact.email}
                  </a>
                </li>
              )}
              {socialLinks.map((item) => (
                <li key={item.id}>
                  <a href={item.url} target="_blank" rel="noopener noreferrer">
                    {item.label}
                  </a>
                </li>
              ))}
              <li><Link to="/privacy">{tr({ ar: 'سياسة الخصوصية', en: 'Privacy Policy' })}</Link></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            © {year} <strong style={{ color: 'var(--text-secondary)' }}>NewBug</strong> (
            <span className="ltr-inline mono">{siteConfig.domain}</span>).{' '}
            {tr({ ar: 'جميع الحقوق محفوظة.', en: 'All rights reserved.' })}
          </span>
          <span>
            {tr({
              ar: 'مصر · السعودية · مشاريع دولية',
              en: 'Egypt · Saudi Arabia · Worldwide',
            })}
          </span>
        </div>
      </div>
    </footer>
  );
};
