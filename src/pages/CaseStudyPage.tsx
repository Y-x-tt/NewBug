import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { caseStudies } from '../data/portfolio';
import { PageMeta } from '../components/PageMeta';
import { FinalCta } from '../components/FinalCta';
import { NotFoundPage } from './NotFoundPage';

export const CaseStudyPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { lang, tr } = useLanguage();
  const idx = caseStudies.findIndex((c) => c.slug === slug);

  if (idx === -1) return <NotFoundPage />;

  const project = caseStudies[idx];
  const nextProject = caseStudies[(idx + 1) % caseStudies.length];

  return (
    <>
      <PageMeta
        title={{
          ar: `${project.title.ar} — NewBug`,
          en: `${project.title.en} — NewBug`,
        }}
        description={project.shortDesc}
      />

      <section className="page-hero">
        <div className="container">
          <Link
            to="/portfolio"
            className="btn btn-ghost btn-sm"
            style={{ marginBottom: '1.25rem', paddingInlineStart: 0 }}
          >
            <ArrowLeft size={16} className="arrow-flip" aria-hidden="true" />
            <span>{tr({ ar: 'العودة لكل النماذج', en: 'Back to Portfolio' })}</span>
          </Link>

          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.8rem', marginBottom: '1rem' }}>
            <span className="concept-tag">
              <span className="concept-tag-dot" />
              {tr({ ar: 'نموذج عرض داخلي — Concept Demo', en: 'Internal Concept Demo' })}
            </span>
            <span className="portfolio-cat">{tr(project.categoryLabel)}</span>
          </div>

          <h1 className="page-hero-title" style={{ maxWidth: '22ch' }}>
            {tr(project.title)}
          </h1>
          <p className="section-subtitle">{tr(project.tagline)}</p>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: '3rem' }}>
          <div
            style={{
              borderRadius: 'var(--radius-lg)',
              overflow: 'hidden',
              border: '1px solid var(--border-strong)',
              background: 'var(--bg-secondary)',
            }}
          >
            <img
              src={project.image}
              alt={tr(project.imageAlt)}
              style={{ width: '100%', height: 'auto', display: 'block' }}
            />
          </div>

          <div className="grid-3">
            <div className="spotlight-card" style={{ padding: '1.6rem' }}>
              <div className="why-num" style={{ marginBottom: '0.5rem' }}>01</div>
              <h2 style={{ fontSize: '1.2rem', marginBottom: '0.65rem' }}>
                {tr({ ar: 'الهدف من المفهوم', en: 'Objective' })}
              </h2>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.94rem', lineHeight: 1.72 }}>
                {tr(project.objective)}
              </p>
            </div>
            <div className="spotlight-card" style={{ padding: '1.6rem' }}>
              <div className="why-num" style={{ marginBottom: '0.5rem' }}>02</div>
              <h2 style={{ fontSize: '1.2rem', marginBottom: '0.65rem' }}>
                {tr({ ar: 'التحدي التصميمي والتقني', en: 'Challenge' })}
              </h2>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.94rem', lineHeight: 1.72 }}>
                {tr(project.challenge)}
              </p>
            </div>
            <div className="spotlight-card" style={{ padding: '1.6rem' }}>
              <div className="why-num" style={{ marginBottom: '0.5rem' }}>03</div>
              <h2 style={{ fontSize: '1.2rem', marginBottom: '0.65rem' }}>
                {tr({ ar: 'الحل المقترح', en: 'Solution' })}
              </h2>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.94rem', lineHeight: 1.72 }}>
                {tr(project.solution)}
              </p>
            </div>
          </div>

          <div className="grid-2" style={{ gap: '2rem', alignItems: 'start' }}>
            <div
              style={{
                background: 'var(--surface)',
                border: '1px solid var(--border)',
                borderRadius: 'var(--radius-md)',
                padding: 'clamp(1.4rem, 2.8vw, 2rem)',
              }}
            >
              <h2 style={{ fontSize: '1.3rem', marginBottom: '1rem' }}>
                {tr({ ar: 'أبرز تفاصيل التجربة', en: 'Key UX & UI highlights' })}
              </h2>
              <ul className="deliverable-list" style={{ gap: '0.8rem' }}>
                {project.highlights[lang].map((h, i) => (
                  <li key={i}>
                    <Check size={16} aria-hidden="true" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.4rem' }}>
              <div
                style={{
                  background: 'var(--surface)',
                  border: '1px solid var(--border)',
                  borderRadius: 'var(--radius-md)',
                  padding: 'clamp(1.4rem, 2.8vw, 2rem)',
                }}
              >
                <h2 style={{ fontSize: '1.15rem', marginBottom: '0.85rem' }}>
                  {tr({ ar: 'التقنيات والمفاهيم المستخدمة', en: 'Technologies & focus' })}
                </h2>
                <div className="portfolio-tags">
                  {project.technologies.map((tech) => (
                    <span key={tech} className="tech-tag">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="status-banner warning">
                <div>
                  <strong style={{ display: 'block', marginBottom: '0.25rem' }}>
                    {tr({ ar: 'النتيجة والشفافية', en: 'Outcome & disclosure' })}
                  </strong>
                  <span>{tr(project.outcome)}</span>
                </div>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.8rem' }}>
                <Link
                  to={`/contact?service=${project.relatedServiceId}`}
                  className="btn btn-primary"
                >
                  <span>{tr({ ar: 'اطلب مشروع مشابه', en: 'Build Something Similar' })}</span>
                  <ArrowRight size={16} className="arrow-flip" aria-hidden="true" />
                </Link>
                <Link
                  to={`/portfolio/${nextProject.slug}`}
                  className="btn btn-secondary"
                >
                  {tr({ ar: `النموذج التالي: ${nextProject.index}`, en: `Next Concept: ${nextProject.index}` })}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <FinalCta />
    </>
  );
};
