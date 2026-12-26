import React, { Suspense, lazy, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { caseStudies, portfolioCategories, type PortfolioCategory } from '../data/portfolio';
import { PageMeta } from '../components/PageMeta';
import { Reveal } from '../components/Reveal';
import { FinalCta } from '../components/FinalCta';
import { TiltCard } from '../components/motion/TiltCard';

const MotionLab = lazy(() =>
  import('../components/motion/MotionLab').then((m) => ({ default: m.MotionLab }))
);

export const PortfolioPage: React.FC = () => {
  const { tr } = useLanguage();
  const [category, setCategory] = useState<'all' | PortfolioCategory>('all');

  const items = caseStudies.filter(
    (c) => category === 'all' || c.category === category
  );

  return (
    <>
      <PageMeta
        title={{
          ar: 'معرض الأعمال والنماذج المفاهيمية — NewBug',
          en: 'Portfolio & Concept Case Studies — NewBug',
        }}
        description={{
          ar: 'استكشف نماذج العرض الداخلية (Concept Demos) من NewBug: مطاعم، متاجر إلكترونية، عيادات طبية، نوادي رياضية، ولوحات تحكم أعمال.',
          en: 'Explore NewBug concept demos covering fine dining, e-commerce, medical clinics, athletic clubs, and operations dashboards.',
        }}
      />

      <section className="page-hero">
        <div className="container">
          <div className="section-eyebrow">
            {tr({ ar: 'معرض الأعمال والمفاهيم', en: 'Portfolio & Concepts' })}
          </div>
          <h1 className="page-hero-title">
            {tr({
              ar: 'نماذج عرض توضّح دقة الإخراج البصري والهندسي.',
              en: 'Concept demonstrations showcasing our visual & engineering bar.',
            })}
          </h1>
          <p className="section-subtitle">
            {tr({
              ar: 'تنويه شفاف: جميع المشاريع المعروضة أدناه هي نماذج عرض داخلية (Concept Demos) وليست مواقع عملاء فعليين، ولا تتضمن إحصائيات أو تقييمات أو عوائد مختلقة.',
              en: 'Transparency note: every project below is an internal Concept Demo rather than commissioned client work, with zero fabricated metrics, revenue, or testimonials.',
            })}
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal>
            <div style={{ marginBottom: 'clamp(2rem, 4vw, 3rem)', maxWidth: '64ch' }}>
              <div className="section-eyebrow">
                {tr({ ar: 'مختبر الحركة التفاعلي — 6 نماذج حية', en: 'Interactive Motion Lab — 6 Live Demos' })}
              </div>
              <h2 className="section-title">
                {tr({
                  ar: 'جرّب الأنيميشن بنفسك وشوف نقدر نبني لك إيه.',
                  en: 'Try the animations live — ready to ship inside your website.',
                })}
              </h2>
              <p className="section-subtitle">
                {tr({
                  ar: 'كل تجربة هنا متاحة للتنفيذ المخصص بهوية وألوان مشروعك (مواقع شركات، متاجر، لوحات تحكم، وصفحات تسجيل دخول).',
                  en: 'Every interaction below can be customized with your brand palette and embedded into your website, store, or SaaS dashboard.',
                })}
              </p>
            </div>
          </Reveal>

          <Suspense fallback={<div className="route-loader" />}>
            <MotionLab />
          </Suspense>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="filter-bar" role="tablist" aria-label={tr({ ar: 'تصفية الأعمال', en: 'Filter portfolio' })}>
            {portfolioCategories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={category === cat.id}
                className={`filter-pill ${category === cat.id ? 'active' : ''}`}
                onClick={() => setCategory(cat.id)}
              >
                {tr(cat.label)}
              </button>
            ))}
          </div>

          <div className="portfolio-showcase">
            {items.map((project, idx) => (
              <Reveal
                key={project.slug}
                delay={idx * 0.05}
                className={
                  category === 'all' && project.featuredWide
                    ? 'portfolio-card featured-wide'
                    : 'portfolio-card'
                }
              >
                <TiltCard maxTilt={4} className="portfolio-tilt-inner">
                <Link
                  to={`/portfolio/${project.slug}`}
                  className="portfolio-media"
                  aria-label={tr(project.title)}
                >
                  <span className="concept-tag portfolio-media-badge">
                    <span className="concept-tag-dot" />
                    {tr({ ar: 'نموذج عرض (Concept)', en: 'Concept Demo' })}
                  </span>
                  <img
                    src={project.image}
                    alt={tr(project.imageAlt)}
                    loading="lazy"
                    width={1280}
                    height={720}
                  />
                </Link>

                <div className="portfolio-body">
                  <div>
                    <div className="portfolio-cat">{tr(project.categoryLabel)}</div>
                    <h2 className="portfolio-title">
                      <Link to={`/portfolio/${project.slug}`}>{tr(project.title)}</Link>
                    </h2>
                    <p className="portfolio-desc">{tr(project.shortDesc)}</p>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <div className="portfolio-tags">
                      {project.technologies.map((tech) => (
                        <span key={tech} className="tech-tag">
                          {tech}
                        </span>
                      ))}
                    </div>
                    <div>
                      <Link
                        to={`/portfolio/${project.slug}`}
                        className="btn btn-primary btn-sm"
                      >
                        <span>{tr({ ar: 'افتح دراسة الحالة', en: 'Open Case Study' })}</span>
                        <ArrowRight size={15} className="arrow-flip" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </div>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <FinalCta />
    </>
  );
};
