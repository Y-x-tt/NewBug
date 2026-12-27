import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Check, ArrowUpRight, Globe2, Shield, Sparkles } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { servicesData } from '../data/services';
import { caseStudies } from '../data/portfolio';
import { processSteps, whyNewBug, faqItems } from '../data/content';
import { PageMeta } from '../components/PageMeta';
import { Reveal } from '../components/Reveal';
import { HeroArchitectureVisual } from '../components/HeroArchitectureVisual';
import { ServiceIcon } from '../components/ServiceIcon';
import { FaqAccordion } from '../components/FaqAccordion';
import { FinalCta } from '../components/FinalCta';
import { HeroConstellation } from '../components/motion/HeroConstellation';
import { MagneticButton } from '../components/motion/MagneticButton';
import { TiltCard } from '../components/motion/TiltCard';

const MotionLab = lazy(() =>
  import('../components/motion/MotionLab').then((m) => ({ default: m.MotionLab }))
);

const MOBILE_TOUCH_QUERY = '(max-width: 767px) and (hover: none) and (pointer: coarse)';

const MotionLabDeferred: React.FC = () => {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const isMobileTouch =
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia(MOBILE_TOUCH_QUERY).matches;
  const [shouldLoad, setShouldLoad] = useState(() => !isMobileTouch);

  useEffect(() => {
    if (shouldLoad) return;

    const host = hostRef.current;
    if (!host || typeof IntersectionObserver === 'undefined') {
      setShouldLoad(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          observer.disconnect();
          setShouldLoad(true);
        }
      },
      { rootMargin: '900px 0px' }
    );

    observer.observe(host);
    return () => observer.disconnect();
  }, [shouldLoad]);

  return (
    <div ref={hostRef} className="motion-lab-deferred">
      {shouldLoad ? (
        <Suspense fallback={<div className="route-loader" role="status" />}>
          <MotionLab compact />
        </Suspense>
      ) : (
        <div className="motion-lab-deferred-placeholder" aria-hidden="true" />
      )}
    </div>
  );
};

const capabilities = [
  { ar: 'تطوير المواقع والتطبيقات', en: 'Web Development' },
  { ar: 'تصميم واجهات وتجربة المستخدم', en: 'UI & UX Design' },
  { ar: 'المتاجر الإلكترونية', en: 'E-commerce' },
  { ar: 'حلول المطاعم وQR Menu', en: 'Restaurant Systems' },
  { ar: 'مواقع العيادات والحجز', en: 'Clinic Platforms' },
  { ar: 'لوحات التحكم والأنظمة', en: 'Custom Dashboards' },
  { ar: 'أتمتة الأعمال والربط', en: 'Automation & APIs' },
  { ar: 'الـ SEO التقني والأداء', en: 'Technical SEO & Speed' },
  { ar: 'الأمان والاستقرار', en: 'Security & Reliability' },
];

export const HomePage: React.FC = () => {
  const { lang, tr } = useLanguage();
  const coreServices = servicesData.slice(0, 6);
  const [activeServiceId, setActiveServiceId] = useState<string>(coreServices[0].id);
  const activeService =
    coreServices.find((s) => s.id === activeServiceId) ?? coreServices[0];

  const featuredProjects = caseStudies.slice(0, 3);

  return (
    <>
      <PageMeta
        title={{
          ar: 'NewBug — بنحوّل أفكارك لحلول رقمية تصنع فرق حقيقي',
          en: 'NewBug — Digital Experiences Engineered to Move Your Business Forward',
        }}
        description={{
          ar: 'NewBug وكالة تطوير برمجيات وحلول رقمية تقدم تصميم المواقع، المتاجر الإلكترونية، تطبيقات الويب، الأتمتة، وتحسين الأداء للشركات في مصر والسعودية والعالم.',
          en: 'NewBug is a digital agency specializing in custom websites, e-commerce, web applications, automation, UI/UX, and technical optimization.',
        }}
      />

      {/* HERO SECTION */}
      <section className="hero">
        <HeroConstellation />
        <div className="container">
          <div className="hero-grid">
            <div>
              <motion.div
                className="hero-kicker"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45 }}
              >
                <span className="hero-kicker-rule" aria-hidden="true" />
                <span>
                  {tr({
                    ar: 'استوديو هندسة رقمية وتطوير برمجيات',
                    en: 'Digital Engineering & Software Studio',
                  })}
                </span>
              </motion.div>

              <motion.h1
                className="hero-title"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              >
                {lang === 'ar' ? (
                  <>
                    بنحوّل أفكارك لحلول رقمية{' '}
                    <span className="hero-title-gradient">تصنع فرق حقيقي</span> في شغلك.
                  </>
                ) : (
                  <>
                    Digital experiences{' '}
                    <span className="hero-title-gradient">engineered to move</span> your business forward.
                  </>
                )}
              </motion.h1>

              <motion.p
                className="hero-subtitle"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
              >
                {tr({
                  ar: 'بنصمم ونطور مواقع وحلول برمجية احترافية تساعد مشروعك يكبر ويظهر بالشكل اللي يستحقه — من الواجهة الأولى لحد الأداء والأمان والرفع السحابي.',
                  en: 'We design and develop powerful digital experiences, websites, and software solutions that help businesses grow — from art direction to security and cloud deployment.',
                })}
              </motion.p>

              <motion.div
                className="hero-ctas"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.24 }}
              >
                <MagneticButton>
                  <Link to="/contact" className="btn btn-primary btn-lg">
                    <span>{tr({ ar: 'ابدأ مشروعك', en: 'Start a Project' })}</span>
                    <ArrowRight size={18} className="arrow-flip" aria-hidden="true" />
                  </Link>
                </MagneticButton>
                <MagneticButton>
                  <Link to="/portfolio#motion-lab" className="btn btn-secondary btn-lg">
                    <Sparkles size={17} aria-hidden="true" />
                    <span>{tr({ ar: 'جرّب مختبر الحركة', en: 'Explore Motion Lab' })}</span>
                  </Link>
                </MagneticButton>
              </motion.div>

              <motion.div
                className="hero-meta-row"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.34 }}
              >
                <span className="hero-meta-item">
                  <Globe2 size={16} aria-hidden="true" />
                  {tr({ ar: 'عربي (RTL) وإنجليزي (LTR)', en: 'Bilingual RTL & LTR' })}
                </span>
                <span className="hero-meta-item">
                  <Shield size={16} aria-hidden="true" />
                  {tr({ ar: 'ممارسات أمان وأداء نظيفة', en: 'Security & Speed Focused' })}
                </span>
                <span className="hero-meta-item">
                  <Sparkles size={16} aria-hidden="true" />
                  {tr({ ar: 'مصر · السعودية · عالميًا', en: 'Egypt · KSA · Global' })}
                </span>
              </motion.div>

              <a href="#capabilities" className="scroll-indicator">
                <span className="scroll-line" aria-hidden="true" />
                <span>{tr({ ar: 'مرّر لاكتشاف القدرات', en: 'Scroll to explore' })}</span>
              </a>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.65, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            >
              <TiltCard maxTilt={4.5} glare={false}>
                <HeroArchitectureVisual />
              </TiltCard>
            </motion.div>
          </div>
        </div>
      </section>

      {/* TRUST & CAPABILITIES STRIP (No fake logos) */}
      <section
        id="capabilities"
        className="marquee-band"
        aria-label={tr({ ar: 'القدرات والتخصصات', en: 'Capabilities' })}
      >
        <div className="marquee-track">
          {[...capabilities, ...capabilities].map((cap, idx) => (
            <span key={idx} className="marquee-item">
              <span className="marquee-sep" aria-hidden="true" />
              <span>{tr(cap)}</span>
            </span>
          ))}
        </div>
      </section>

      {/* SERVICES OVERVIEW — Editorial Index + Live Preview */}
      <section className="section">
        <div className="container">
          <div className="section-head-split">
            <Reveal>
              <div className="section-eyebrow">
                {tr({ ar: 'الخدمات الأساسية', en: 'Core Services' })}
              </div>
              <h2 className="section-title">
                {tr({
                  ar: 'حلول مصممة لحل مشاكل العمل الحقيقية.',
                  en: 'Engineering built around real business needs.',
                })}
              </h2>
            </Reveal>
            <Reveal delay={0.08}>
              <Link to="/services" className="btn btn-secondary">
                <span>
                  {tr({
                    ar: 'عرض كل الخدمات (15 خدمة)',
                    en: 'View All 15 Services',
                  })}
                </span>
                <ArrowRight size={16} className="arrow-flip" aria-hidden="true" />
              </Link>
            </Reveal>
          </div>

          <div className="services-editorial">
            <div className="service-index-list" role="tablist" aria-label={tr({ ar: 'استعراض الخدمات', en: 'Services selector' })}>
              {coreServices.map((svc) => {
                const isActive = svc.id === activeServiceId;
                return (
                  <button
                    key={svc.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`service-index-row ${isActive ? 'active' : ''}`}
                    onMouseEnter={() => setActiveServiceId(svc.id)}
                    onClick={() => setActiveServiceId(svc.id)}
                  >
                    <span className="service-index-num">{svc.index}</span>
                    <span className="service-index-name">{tr(svc.name)}</span>
                    <ArrowUpRight size={19} aria-hidden="true" />
                  </button>
                );
              })}
            </div>

            <div className="service-preview-panel">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeService.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                  style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem' }}>
                    <div className="service-preview-icon">
                      <ServiceIcon name={activeService.icon} size={23} />
                    </div>
                    <span className="mono" style={{ fontSize: '0.82rem', color: 'var(--text-dim)' }}>
                      {activeService.index} / 15
                    </span>
                  </div>

                  <div>
                    <h3 style={{ fontSize: '1.45rem', marginBottom: '0.6rem' }}>
                      {tr(activeService.name)}
                    </h3>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.96rem', lineHeight: 1.7 }}>
                      {tr(activeService.businessValue)}
                    </p>
                  </div>

                  <ul className="deliverable-list">
                    {activeService.deliverables[lang]
                      .slice(0, 4)
                      .map((item, i) => (
                        <li key={i}>
                          <Check size={16} aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                  </ul>

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.7rem', paddingTop: '0.5rem' }}>
                    <Link
                      to={`/contact?service=${activeService.id}`}
                      className="btn btn-primary btn-sm"
                    >
                      <span>{tr({ ar: 'اطلب عرض سعر', en: 'Request a Quote' })}</span>
                      <ArrowRight size={15} className="arrow-flip" aria-hidden="true" />
                    </Link>
                    <Link
                      to={`/services#${activeService.id}`}
                      className="btn btn-ghost btn-sm"
                    >
                      {tr({ ar: 'تفاصيل الخدمة', en: 'Service details' })}
                    </Link>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED CONCEPT PROJECTS */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-head-split">
            <Reveal>
              <div className="section-eyebrow">
                {tr({ ar: 'نماذج العرض المفاهيمية', en: 'Selected Concept Demos' })}
              </div>
              <h2 className="section-title">
                {tr({
                  ar: 'أفكار وتصورات توضح معيار التنفيذ في NewBug.',
                  en: 'Visual & technical concepts built to showcase craft.',
                })}
              </h2>
              <p className="section-subtitle">
                {tr({
                  ar: 'بكل شفافية: هذه المشاريع نماذج عرض داخلية (Concept Demos) وليست أعمال عملاء سابقين أو نتائج تشغيلية مختلقة.',
                  en: 'Full transparency: these are internal Concept Demos built to demonstrate our standards — never disguised as commissioned clients or fake results.',
                })}
              </p>
            </Reveal>
            <Reveal delay={0.08}>
              <Link to="/portfolio" className="btn btn-secondary">
                <span>{tr({ ar: 'استكشف المعرض كاملًا', en: 'View All Concepts' })}</span>
                <ArrowRight size={16} className="arrow-flip" aria-hidden="true" />
              </Link>
            </Reveal>
          </div>

          <div className="portfolio-showcase">
            {featuredProjects.map((project, idx) => (
              <Reveal
                key={project.slug}
                delay={idx * 0.07}
                className={project.featuredWide ? 'portfolio-card featured-wide' : 'portfolio-card'}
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
                    <h3 className="portfolio-title">
                      <Link to={`/portfolio/${project.slug}`}>{tr(project.title)}</Link>
                    </h3>
                    <p className="portfolio-desc">{tr(project.shortDesc)}</p>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <div className="portfolio-tags">
                      {project.technologies.slice(0, 4).map((tech) => (
                        <span key={tech} className="tech-tag">
                          {tech}
                        </span>
                      ))}
                    </div>
                    <div>
                      <Link
                        to={`/portfolio/${project.slug}`}
                        className="btn btn-ghost btn-sm"
                        style={{ paddingInlineStart: 0 }}
                      >
                        <span>{tr({ ar: 'اقرأ دراسة الحالة', en: 'Read Case Study' })}</span>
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

      {/* INTERACTIVE MOTION LAB TEASER */}
      <section className="section">
        <div className="container">
          <div className="section-head-split">
            <Reveal>
              <div className="section-eyebrow">
                {tr({ ar: 'مختبر الحركة والتفاعل', en: 'Interactive Motion Lab' })}
              </div>
              <h2 className="section-title">
                {tr({
                  ar: 'حركات شغّالة قدامك — وتقدر تطلبها في موقعك.',
                  en: 'Live animations you can test — and add to your site.',
                })}
              </h2>
              <p className="section-subtitle">
                {tr({
                  ar: 'جرّب خزنة الـ OTP بعجلتها الدوّارة، كارت الـ 3D Flip الزجاجي، والرسوم البيانية الحية. على الكمبيوتر هتشوف كل التأثيرات الكاملة، وعلى الموبايل نسخة خفيفة وسريعة.',
                  en: 'Test our Vault OTP dial, 3D glass flip card, and living exact-ratio charts. Rich pointer & 3D effects run on desktop; lighter smooth motion runs on mobile.',
                })}
              </p>
            </Reveal>
            <Reveal delay={0.08}>
              <Link to="/portfolio#motion-lab" className="btn btn-secondary">
                <span>{tr({ ar: 'افتح المختبر كاملًا (6 تجارب)', en: 'Open Full Lab (6 Demos)' })}</span>
                <ArrowRight size={16} className="arrow-flip" aria-hidden="true" />
              </Link>
            </Reveal>
          </div>
          <MotionLabDeferred />
        </div>
      </section>

      {/* WHY NEWBUG */}
      <section className="section section-alt">
        <div className="container">
          <Reveal>
            <div style={{ maxWidth: '64ch', marginBottom: 'clamp(2.2rem, 4.5vw, 3.5rem)' }}>
              <div className="section-eyebrow">
                {tr({ ar: 'ليه NewBug؟', en: 'Why NewBug' })}
              </div>
              <h2 className="section-title">
                {tr({
                  ar: 'هندسة واضحة من غير ضوضاء أو وعود مبالغ فيها.',
                  en: 'Focused execution without fluff or inflated claims.',
                })}
              </h2>
            </div>
          </Reveal>

          <div className="why-grid">
            {whyNewBug.map((item, idx) => (
              <Reveal key={item.num} delay={idx * 0.05} className="why-cell">
                <span className="why-num">{item.num}</span>
                <h3 style={{ fontSize: '1.22rem' }}>{tr(item.title)}</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.94rem', lineHeight: 1.7 }}>
                  {tr(item.desc)}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS TIMELINE (01 — 06) */}
      <section className="section">
        <div className="container">
          <div className="section-head-split">
            <Reveal>
              <div className="section-eyebrow">
                {tr({ ar: 'منهجية العمل', en: 'Development Process' })}
              </div>
              <h2 className="section-title">
                {tr({
                  ar: 'من أول فكرة لحد الإطلاق والدعم في 6 مراحل واضحة.',
                  en: 'Six disciplined stages from discovery to launch.',
                })}
              </h2>
            </Reveal>
            <Reveal delay={0.08}>
              <Link to="/process" className="btn btn-secondary">
                <span>{tr({ ar: 'تفاصيل كل مرحلة', en: 'Explore Full Process' })}</span>
                <ArrowRight size={16} className="arrow-flip" aria-hidden="true" />
              </Link>
            </Reveal>
          </div>

          <div className="timeline">
            {processSteps.map((step, idx) => (
              <Reveal key={step.num} delay={idx * 0.04} className="timeline-step">
                <span className="timeline-node" aria-hidden="true" />
                <div className="timeline-step-index">{step.num} — {step.key.toUpperCase()}</div>
                <h3 style={{ fontSize: '1.28rem' }}>{tr(step.title)}</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', lineHeight: 1.7 }}>
                  {tr(step.shortDesc)}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ PREVIEW */}
      <section className="section section-alt">
        <div className="container" style={{ maxWidth: '900px' }}>
          <Reveal>
            <div style={{ marginBottom: '2.5rem' }}>
              <div className="section-eyebrow">
                {tr({ ar: 'أسئلة شائعة', en: 'Frequently Asked Questions' })}
              </div>
              <h2 className="section-title">
                {tr({
                  ar: 'إجابات مباشرة قبل ما نبدأ.',
                  en: 'Straight answers before we start.',
                })}
              </h2>
            </div>
          </Reveal>
          <FaqAccordion items={faqItems} />
        </div>
      </section>

      <FinalCta />
    </>
  );
};
