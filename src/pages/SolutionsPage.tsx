import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Check } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { solutionVerticals } from '../data/content';
import { PageMeta } from '../components/PageMeta';
import { FinalCta } from '../components/FinalCta';

export const SolutionsPage: React.FC = () => {
  const { lang, tr } = useLanguage();
  const [activeId, setActiveId] = useState(solutionVerticals[0].id);
  const current =
    solutionVerticals.find((v) => v.id === activeId) ?? solutionVerticals[0];

  return (
    <>
      <PageMeta
        title={{
          ar: 'الحلول حسب القطاع — NewBug',
          en: 'Industry Solutions — NewBug',
        }}
        description={{
          ar: 'حلول رقمية مصممة لاحتياجات الشركات الناشئة، المطاعم، العيادات الطبية، المتاجر الإلكترونية، والشركات.',
          en: 'Tailored digital solutions for startups, restaurants, medical clinics, e-commerce brands, and growing companies.',
        }}
      />

      <section className="page-hero">
        <div className="container">
          <div className="section-eyebrow">
            {tr({ ar: 'الحلول حسب نوع مشروعك', en: 'Solutions by Sector' })}
          </div>
          <h1 className="page-hero-title">
            {tr({
              ar: 'مش كل نشاط محتاج نفس الموقع أو نفس النظام.',
              en: 'Different businesses demand different digital architecture.',
            })}
          </h1>
          <p className="section-subtitle">
            {tr({
              ar: 'اختر قطاعك عشان تشوف المشكلة الأساسية اللي بنحلها والوحدات المقترحة لنجاح مشروعك رقميًا.',
              en: 'Select your business category to explore the real operational problems we solve and recommended modules.',
            })}
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="filter-bar" role="tablist" aria-label={tr({ ar: 'اختيار القطاع', en: 'Sector selector' })}>
            {solutionVerticals.map((v) => (
              <button
                key={v.id}
                type="button"
                role="tab"
                aria-selected={activeId === v.id}
                className={`filter-pill ${activeId === v.id ? 'active' : ''}`}
                onClick={() => setActiveId(v.id)}
              >
                {tr(v.label)}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              style={{
                background: 'var(--surface)',
                border: '1px solid var(--border-strong)',
                borderRadius: 'var(--radius-lg)',
                padding: 'clamp(1.6rem, 3.5vw, 3rem)',
                display: 'grid',
                gap: '2.2rem',
              }}
              className="grid-2"
            >
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.35rem' }}>
                <span className="section-eyebrow" style={{ marginBottom: 0 }}>
                  {tr(current.label)}
                </span>
                <h2 style={{ fontSize: 'clamp(1.6rem, 2.8vw, 2.25rem)' }}>
                  {tr(current.title)}
                </h2>
                <div>
                  <h3 style={{ fontSize: '0.9rem', color: 'var(--blue)', marginBottom: '0.4rem' }}>
                    {tr({ ar: 'التحدي المعتاد', en: 'Common challenge' })}
                  </h3>
                  <p style={{ color: 'var(--text-muted)', lineHeight: 1.7 }}>
                    {tr(current.pain)}
                  </p>
                </div>
                <div>
                  <h3 style={{ fontSize: '0.9rem', color: '#b79eff', marginBottom: '0.4rem' }}>
                    {tr({ ar: 'منهجية NewBug', en: 'Our approach' })}
                  </h3>
                  <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7 }}>
                    {tr(current.approach)}
                  </p>
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.8rem', paddingTop: '0.5rem' }}>
                  <Link
                    to={`/contact?service=${current.serviceId}`}
                    className="btn btn-primary"
                  >
                    <span>{tr({ ar: 'ناقش مشروعك معنا', en: 'Discuss Your Project' })}</span>
                    <ArrowRight size={16} className="arrow-flip" aria-hidden="true" />
                  </Link>
                  <Link to="/pricing" className="btn btn-secondary">
                    {tr({ ar: 'استعرض الباقات', en: 'Compare Packages' })}
                  </Link>
                </div>
              </div>

              <div
                style={{
                  background: 'var(--bg-secondary)',
                  border: '1px solid var(--border)',
                  borderRadius: 'var(--radius-md)',
                  padding: 'clamp(1.3rem, 2.5vw, 2rem)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'center',
                  gap: '1.25rem',
                }}
              >
                <h3 style={{ fontSize: '1.15rem' }}>
                  {tr({ ar: 'الوحدات والمكونات الأساسية', en: 'Recommended modules' })}
                </h3>
                <ul className="deliverable-list" style={{ gap: '0.9rem' }}>
                  {current.modules[lang].map((m, i) => (
                    <li key={i} style={{ fontSize: '0.98rem' }}>
                      <Check size={17} aria-hidden="true" />
                      <span>{m}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      <FinalCta />
    </>
  );
};
