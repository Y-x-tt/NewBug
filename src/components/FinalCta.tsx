import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

export const FinalCta: React.FC = () => {
  const { tr } = useLanguage();

  return (
    <section className="section">
      <div className="container">
        <div className="cta-band">
          <div style={{ maxWidth: '58ch' }}>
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
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem', flexShrink: 0 }}>
            <Link to="/contact" className="btn btn-primary btn-lg">
              <span>{tr({ ar: 'اطلب عرض سعر', en: 'Request a Quote' })}</span>
              <ArrowRight size={17} className="arrow-flip" aria-hidden="true" />
            </Link>
            <Link to="/services" className="btn btn-secondary btn-lg">
              {tr({ ar: 'تصفح الخدمات', en: 'Explore Services' })}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};
