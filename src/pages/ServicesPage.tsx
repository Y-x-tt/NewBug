import React, { useEffect, useMemo, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, Check, Search } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { servicesData, serviceCategories, type ServiceCategory } from '../data/services';
import { PageMeta } from '../components/PageMeta';
import { ServiceIcon } from '../components/ServiceIcon';
import { SpotlightCard } from '../components/SpotlightCard';
import { Reveal } from '../components/Reveal';
import { FinalCta } from '../components/FinalCta';

export const ServicesPage: React.FC = () => {
  const { lang, tr } = useLanguage();
  const { hash } = useLocation();
  const [selectedCategory, setSelectedCategory] = useState<'all' | ServiceCategory>('all');
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.replace('#', ''));
      if (target) {
        setTimeout(() => target.scrollIntoView({ behavior: 'smooth', block: 'center' }), 120);
      }
    }
  }, [hash]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return servicesData.filter((svc) => {
      const matchesCat = selectedCategory === 'all' || svc.category === selectedCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        svc.name.ar.toLowerCase().includes(q) ||
        svc.name.en.toLowerCase().includes(q) ||
        svc.summary.ar.toLowerCase().includes(q) ||
        svc.summary.en.toLowerCase().includes(q) ||
        svc.deliverables.ar.some((d) => d.toLowerCase().includes(q)) ||
        svc.deliverables.en.some((d) => d.toLowerCase().includes(q))
      );
    });
  }, [selectedCategory, query]);

  return (
    <>
      <PageMeta
        title={{
          ar: 'الخدمات (15 خدمة رقمية وبرمجية) — NewBug',
          en: 'Services (15 Digital & Software Capabilities) — NewBug',
        }}
        description={{
          ar: 'استكشف دليل خدمات NewBug الكامل: تصميم وتطوير المواقع، المتاجر الإلكترونية، المطاعم، العيادات، UI/UX، لوحات التحكم، الأتمتة، الـ SEO التقني، الأداء والأمان.',
          en: 'Browse all 15 NewBug services: websites, e-commerce, restaurants, clinics, UI/UX, custom web apps, branding, maintenance, technical SEO, automation, speed, migration, dashboards, PWA, and security.',
        }}
      />

      <section className="page-hero">
        <div className="container">
          <div className="section-eyebrow">
            {tr({ ar: 'دليل الخدمات الكامل', en: 'Full Service Directory' })}
          </div>
          <h1 className="page-hero-title">
            {tr({
              ar: '15 خدمة رقمية وهندسية مبنية على وضوح المخرجات.',
              en: '15 digital & engineering services with clear deliverables.',
            })}
          </h1>
          <p className="section-subtitle">
            {tr({
              ar: 'مش كلام تسويقي عام — كل خدمة هنا لها قيمة عملية واضحة، قائمة مخرجات محددة، ورابط مباشر لطلب عرض سعر حسب نطاق مشروعك.',
              en: 'Every capability lists its exact business value, deliverables, and related services so you know precisely what you receive.',
            })}
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {/* Search + Category Filters */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '1.25rem',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '2rem',
            }}
          >
            <div className="filter-bar" style={{ marginBottom: 0 }}>
              {serviceCategories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  className={`filter-pill ${selectedCategory === cat.id ? 'active' : ''}`}
                  onClick={() => setSelectedCategory(cat.id)}
                >
                  {tr(cat.label)}
                </button>
              ))}
            </div>

            <div style={{ position: 'relative', minWidth: 'min(100%, 300px)' }}>
              <Search
                size={16}
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  insetInlineStart: '0.9rem',
                  color: 'var(--text-dim)',
                  pointerEvents: 'none',
                }}
              />
              <input
                type="search"
                className="field-input"
                style={{ paddingInlineStart: '2.5rem' }}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={tr({ ar: 'ابحث عن خدمة أو ميزة...', en: 'Search services or deliverables...' })}
                aria-label={tr({ ar: 'البحث في الخدمات', en: 'Search services' })}
              />
            </div>
          </div>

          {filtered.length === 0 ? (
            <div
              style={{
                padding: '3.5rem 2rem',
                textAlign: 'center',
                border: '1px solid var(--border)',
                borderRadius: 'var(--radius-md)',
                background: 'var(--surface)',
              }}
            >
              <p style={{ color: 'var(--text-muted)', marginBottom: '1rem' }}>
                {tr({
                  ar: 'مفيش خدمات مطابقة لبحثك حاليًا.',
                  en: 'No services match your current search filter.',
                })}
              </p>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => {
                  setQuery('');
                  setSelectedCategory('all');
                }}
              >
                {tr({ ar: 'إعادة ضبط الفلاتر', en: 'Reset filters' })}
              </button>
            </div>
          ) : (
            <div className="grid-2" style={{ gap: '1.5rem' }}>
              {filtered.map((svc, idx) => {
                const related = svc.relatedIds
                  .map((rid) => servicesData.find((s) => s.id === rid))
                  .filter(Boolean);

                return (
                  <Reveal key={svc.id} delay={Math.min(idx * 0.03, 0.2)}>
                    <SpotlightCard
                      id={svc.id}
                      style={{
                        padding: 'clamp(1.4rem, 2.6vw, 2rem)',
                        height: '100%',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '1.15rem',
                      }}
                    >
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          gap: '1rem',
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                          <div className="service-preview-icon">
                            <ServiceIcon name={svc.icon} size={21} />
                          </div>
                          <div>
                            <span
                              className="mono"
                              style={{ fontSize: '0.72rem', color: 'var(--blue)' }}
                            >
                              {svc.index} ·{' '}
                              {svc.tier === 'core'
                                ? tr({ ar: 'أساسية', en: 'CORE' })
                                : tr({ ar: 'متخصصة', en: 'SPECIALIZED' })}
                            </span>
                            <h2 style={{ fontSize: '1.28rem', marginTop: '0.15rem' }}>
                              {tr(svc.name)}
                            </h2>
                          </div>
                        </div>
                      </div>

                      <p style={{ color: 'var(--text-secondary)', fontSize: '0.94rem', lineHeight: 1.68 }}>
                        {tr(svc.summary)}
                      </p>

                      <div
                        style={{
                          padding: '0.85rem 1rem',
                          borderRadius: 'var(--radius-xs)',
                          background: 'rgba(8, 10, 18, 0.55)',
                          border: '1px solid var(--border)',
                          fontSize: '0.88rem',
                          color: 'var(--text-muted)',
                          lineHeight: 1.6,
                        }}
                      >
                        <strong style={{ color: 'var(--text)' }}>
                          {tr({ ar: 'القيمة العملية: ', en: 'Business value: ' })}
                        </strong>
                        {tr(svc.businessValue)}
                      </div>

                      <div>
                        <div
                          style={{
                            fontSize: '0.8rem',
                            fontWeight: 600,
                            color: 'var(--text-dim)',
                            marginBottom: '0.6rem',
                          }}
                        >
                          {tr({ ar: 'أهم المخرجات:', en: 'Included deliverables:' })}
                        </div>
                        <ul className="deliverable-list">
                          {svc.deliverables[lang].map((d, i) => (
                            <li key={i}>
                              <Check size={15} aria-hidden="true" />
                              <span>{d}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {related.length > 0 && (
                        <div
                          style={{
                            display: 'flex',
                            flexWrap: 'wrap',
                            gap: '0.4rem',
                            paddingTop: '0.4rem',
                          }}
                        >
                          {related.map((r) =>
                            r ? (
                              <a
                                key={r.id}
                                href={`#${r.id}`}
                                className="tech-tag"
                                style={{ fontFamily: 'inherit', fontSize: '0.75rem' }}
                              >
                                {tr(r.name)}
                              </a>
                            ) : null
                          )}
                        </div>
                      )}

                      <div style={{ marginTop: 'auto', paddingTop: '0.6rem' }}>
                        <Link
                          to={`/contact?service=${svc.id}`}
                          className="btn btn-primary btn-sm"
                        >
                          <span>{tr({ ar: 'اطلب عرض سعر للخدمة', en: 'Request a Quote' })}</span>
                          <ArrowRight size={15} className="arrow-flip" aria-hidden="true" />
                        </Link>
                      </div>
                    </SpotlightCard>
                  </Reveal>
                );
              })}
            </div>
          )}
        </div>
      </section>

      <FinalCta />
    </>
  );
};
