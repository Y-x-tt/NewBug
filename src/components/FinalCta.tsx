import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { getWhatsAppUrl } from '../config/site';

export const FinalCta: React.FC = () => {
  const { tr } = useLanguage();
  const waUrl = getWhatsAppUrl(
    tr({
      ar: 'مرحبًا NewBug، أرغب في الاستفسار عن مشروع جديد.',
      en: 'Hello NewBug, I would like to discuss a new project.',
    })
  );

  return (
    <section className="section">
      <div className="container">
        <div className="cta-band">
          <div style={{ maxWidth: '58ch', minWidth: 0 }}>
            <div className="section-eyebrow">
              {tr({ ar: 'جاهز نبدأ؟', en: 'Ready to build?' })}
            </div>
            <h2 className="section-title">
              {tr({
                ar: 'احكيلنا عن فكرة مشروعك ونبني لك خطة واضحة من البداية.',
                en: 'Tell us what you are building and let us shape a clear technical plan.',
              })}
            </h2>
            <p className="section-subtitle">
              {tr({
                ar: 'سواء كنت محتاج موقع تعريفي قوي، متجر إلكتروني، منيو لمطعم، موقع عيادة، أو لوحة تحكم مخصصة — بنرد بنطاق واضح وتوصيات عملية.',
                en: 'Whether you need a sharp website, e-commerce store, restaurant menu, clinic platform, or custom internal system, we start with clear scope.',
              })}
            </p>
          </div>
          <div className="cta-band-actions">
            <Link to="/contact" className="btn btn-primary btn-lg">
              <span>{tr({ ar: 'اطلب عرض سعر', en: 'Request a Quote' })}</span>
              <ArrowRight size={17} className="arrow-flip" aria-hidden="true" />
            </Link>
            {waUrl ? (
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary btn-lg"
              >
                <MessageCircle size={17} color="var(--success)" aria-hidden="true" />
                <span>{tr({ ar: 'تواصل واتساب', en: 'Chat on WhatsApp' })}</span>
              </a>
            ) : (
              <Link to="/services" className="btn btn-secondary btn-lg">
                {tr({ ar: 'تصفح الخدمات', en: 'Explore Services' })}
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
