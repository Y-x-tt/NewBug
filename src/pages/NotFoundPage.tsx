import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { PageMeta } from '../components/PageMeta';

export const NotFoundPage: React.FC = () => {
  const { tr } = useLanguage();

  return (
    <>
      <PageMeta
        title={{ ar: 'الصفحة غير موجودة — NewBug', en: 'Page Not Found — NewBug' }}
        description={{ ar: 'الصفحة التي تبحث عنها غير موجودة.', en: 'The requested page could not be found.' }}
      />
      <section className="section" style={{ paddingTop: 'calc(var(--nav-height) + 6rem)', minHeight: '72vh', display: 'grid', alignItems: 'center' }}>
        <div className="container" style={{ maxWidth: '640px' }}>
          <div className="mono" style={{ fontSize: '0.9rem', color: 'var(--blue)', marginBottom: '0.8rem' }}>
            ERROR // 404
          </div>
          <h1 className="page-hero-title">
            {tr({ ar: 'المسار ده غير موجود.', en: 'This route does not exist.' })}
          </h1>
          <p className="section-subtitle" style={{ marginBottom: '2rem' }}>
            {tr({
              ar: 'ممكن الرابط يكون اتغيّر أو مكتوب بشكل غير صحيح. ارجع للرئيسية أو استعرض الخدمات.',
              en: 'The link may have moved or been mistyped. Return home or browse our services.',
            })}
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.8rem' }}>
            <Link to="/" className="btn btn-primary">
              <span>{tr({ ar: 'العودة للرئيسية', en: 'Go Home' })}</span>
              <ArrowRight size={16} className="arrow-flip" aria-hidden="true" />
            </Link>
            <Link to="/services" className="btn btn-secondary">
              {tr({ ar: 'الخدمات', en: 'Services' })}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};
