import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, Info } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { pricingPackages, type CurrencyCode } from '../data/content';
import { PageMeta } from '../components/PageMeta';
import { FinalCta } from '../components/FinalCta';

const currencies: { code: CurrencyCode; label: { ar: string; en: string } }[] = [
  { code: 'EGP', label: { ar: 'جنيه مصري (EGP)', en: 'EGP' } },
  { code: 'SAR', label: { ar: 'ريال سعودي (SAR)', en: 'SAR' } },
  { code: 'USD', label: { ar: 'دولار أمريكي (USD)', en: 'USD' } },
];

export const PricingPage: React.FC = () => {
  const { lang, tr } = useLanguage();
  const [currency, setCurrency] = useState<CurrencyCode>('EGP');

  return (
    <>
      <PageMeta
        title={{
          ar: 'الباقات ونماذج التسعير — NewBug',
          en: 'Pricing & Packages — NewBug',
        }}
        description={{
          ar: 'باقات مرنة قابلة للتخصيص بالجنيه المصري أو الريال السعودي أو الدولار مع طلب عرض سعر واضح حسب نطاق مشروعك.',
          en: 'Configurable packages for Starter, Business, Professional, E-commerce, and Custom Web Applications with quoting in EGP, SAR, or USD.',
        }}
      />

      <section className="page-hero">
        <div className="container">
          <div className="section-eyebrow">
            {tr({ ar: 'الباقات والتسعير', en: 'Pricing & Packages' })}
          </div>
          <h1 className="page-hero-title">
            {tr({
              ar: 'باقات واضحة، والتسعير النهائي حسب نطاق شغلك.',
              en: 'Clear packages, quoted honestly against your scope.',
            })}
          </h1>
          <p className="section-subtitle">
            {tr({
              ar: 'لا نضع أسعارًا ثابتة عشوائية بدون دراسة المتطلبات. اختر العملة المفضلة لعرض السعر واضغط على الباقة الأنسب لتفاصيل مشروعك.',
              en: 'We avoid arbitrary fixed prices before reviewing project requirements. Select your preferred quote currency and request a tailored proposal.',
            })}
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '1rem',
              marginBottom: '2rem',
            }}
          >
            <div className="filter-bar" style={{ marginBottom: 0 }} role="group" aria-label={tr({ ar: 'العملة المفضلة', en: 'Preferred quote currency' })}>
              {currencies.map((c) => (
                <button
                  key={c.code}
                  type="button"
                  className={`filter-pill ${currency === c.code ? 'active' : ''}`}
                  aria-pressed={currency === c.code}
                  onClick={() => setCurrency(c.code)}
                >
                  {tr(c.label)}
                </button>
              ))}
            </div>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.84rem', color: 'var(--text-muted)' }}>
              <Info size={15} color="var(--blue)" aria-hidden="true" />
              <span>
                {tr({
                  ar: 'العملة تُستخدم لإعداد عرض السعر فقط — لا يوجد تحويل صرف تلقائي.',
                  en: 'Currency sets your quote preference only — no automatic live exchange rates.',
                })}
              </span>
            </div>
          </div>

          <div className="pricing-grid">
            {pricingPackages.map((pkg) => (
              <div
                key={pkg.id}
                className={`pricing-card ${pkg.highlighted ? 'highlighted' : ''}`}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.6rem' }}>
                  <h2 style={{ fontSize: '1.35rem' }}>{tr(pkg.name)}</h2>
                  {pkg.highlighted && (
                    <span className="concept-tag">
                      <span className="concept-tag-dot" />
                      {tr({ ar: 'الأكثر طلبًا للشركات', en: 'Balanced Choice' })}
                    </span>
                  )}
                </div>

                <p style={{ fontSize: '0.92rem', color: 'var(--text-muted)', lineHeight: 1.65 }}>
                  {tr(pkg.audience)}
                </p>

                <div
                  style={{
                    paddingBlock: '1rem',
                    borderBlock: '1px solid var(--border)',
                  }}
                >
                  <div className="pricing-price-label">
                    {tr(pkg.pricingModeLabel)}{' '}
                    <span className="mono" style={{ fontSize: '0.86rem', color: 'var(--blue)' }}>
                      · {currency}
                    </span>
                  </div>
                  <p style={{ fontSize: '0.83rem', color: 'var(--text-dim)', marginTop: '0.35rem' }}>
                    {tr(pkg.scopeNote)}
                  </p>
                </div>

                <div>
                  <div style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '0.65rem' }}>
                    {tr({ ar: 'المخرجات الأساسية:', en: 'Included deliverables:' })}
                  </div>
                  <ul className="deliverable-list">
                    {pkg.deliverables[lang].map((d, i) => (
                      <li key={i}>
                        <Check size={15} aria-hidden="true" />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <div style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--text-dim)', marginBottom: '0.5rem' }}>
                    {tr({ ar: 'إضافات اختيارية:', en: 'Optional add-ons:' })}
                  </div>
                  <div className="portfolio-tags">
                    {pkg.addOns[lang].map((a, i) => (
                      <span key={i} className="tech-tag" style={{ fontFamily: 'inherit' }}>
                        + {a}
                      </span>
                    ))}
                  </div>
                </div>

                <div style={{ marginTop: 'auto', paddingTop: '0.7rem' }}>
                  <Link
                    to={`/contact?service=${pkg.relatedService}&package=${pkg.id}&currency=${currency}`}
                    className={pkg.highlighted ? 'btn btn-primary' : 'btn btn-secondary'}
                    style={{ width: '100%' }}
                  >
                    <span>{tr({ ar: 'اطلب عرض سعر', en: 'Request a Quote' })}</span>
                    <ArrowRight size={16} className="arrow-flip" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FinalCta />
    </>
  );
};
