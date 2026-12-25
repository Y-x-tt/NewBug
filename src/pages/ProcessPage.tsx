import React from 'react';
import { Check } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { processSteps } from '../data/content';
import { PageMeta } from '../components/PageMeta';
import { Reveal } from '../components/Reveal';
import { FinalCta } from '../components/FinalCta';

export const ProcessPage: React.FC = () => {
  const { lang, tr } = useLanguage();

  return (
    <>
      <PageMeta
        title={{
          ar: 'منهجية العمل (01–06) — NewBug',
          en: 'Development Process (01–06) — NewBug',
        }}
        description={{
          ar: 'كيف تنفّذ NewBug المشاريع الرقمية في 6 مراحل واضحة: الاستكشاف، التخطيط، التصميم، التطوير، الاختبار، والإطلاق والدعم.',
          en: 'How NewBug plans, designs, engineers, tests, and launches digital products across six disciplined phases.',
        }}
      />

      <section className="page-hero">
        <div className="container">
          <div className="section-eyebrow">
            {tr({ ar: 'كيف نعمل', en: 'Our Methodology' })}
          </div>
          <h1 className="page-hero-title">
            {tr({
              ar: 'ست مراحل تحمي وقتك وجودة المنتج النهائي.',
              en: 'Six disciplined steps from idea to reliable launch.',
            })}
          </h1>
          <p className="section-subtitle">
            {tr({
              ar: 'بنوضح لك مخرجات كل مرحلة قبل ما ننتقل للي بعدها، عشان ما تحصلش مفاجآت عند التسليم.',
              en: 'Clear deliverables and review checkpoints at every stage so nothing gets lost between design and deployment.',
            })}
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="timeline">
            {processSteps.map((step, idx) => (
              <Reveal key={step.num} delay={idx * 0.05} className="timeline-step">
                <span className="timeline-node" aria-hidden="true" />
                <div>
                  <div className="timeline-step-index">{step.num}</div>
                  <div
                    className="mono"
                    style={{ fontSize: '0.74rem', color: 'var(--text-dim)', marginTop: '0.2rem' }}
                  >
                    {step.key.toUpperCase()}
                  </div>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  <h2 style={{ fontSize: '1.45rem' }}>{tr(step.title)}</h2>
                  <p style={{ color: 'var(--text-muted)', lineHeight: 1.75 }}>
                    {tr(step.detail)}
                  </p>
                </div>
                <div
                  style={{
                    background: 'var(--surface)',
                    border: '1px solid var(--border)',
                    borderRadius: 'var(--radius-md)',
                    padding: '1.25rem',
                  }}
                >
                  <div
                    style={{
                      fontSize: '0.78rem',
                      fontWeight: 600,
                      color: 'var(--text-dim)',
                      marginBottom: '0.7rem',
                    }}
                  >
                    {tr({ ar: 'مخرجات المرحلة', en: 'Stage deliverables' })}
                  </div>
                  <ul className="deliverable-list">
                    {step.deliverables[lang].map((d, i) => (
                      <li key={i}>
                        <Check size={15} aria-hidden="true" />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <FinalCta />
    </>
  );
};
