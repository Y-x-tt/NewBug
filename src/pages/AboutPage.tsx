import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { PageMeta } from '../components/PageMeta';
import { Reveal } from '../components/Reveal';
import { FinalCta } from '../components/FinalCta';

const pillars = [
  {
    num: '01',
    title: { ar: 'فهم المشكلة قبل الكود', en: 'Understand the problem first' },
    desc: {
      ar: 'نبدأ بتحليل أهداف عملك وجمهورك ومسار المستخدم الحقيقي بدل القفز لقالب جاهز.',
      en: 'We start with the underlying business need, audience context, and user journey before choosing tools.',
    },
  },
  {
    num: '02',
    title: { ar: 'تخطيط الحل التقني المناسب', en: 'Plan the right architecture' },
    desc: {
      ar: 'نختار تقنيات خفيفة، واضحة، وقابلة للصيانة متوافقة مع حجم المشروع وإمكانيات التوسع.',
      en: 'Lean, maintainable engineering choices sized honestly to your product and future growth.',
    },
  },
  {
    num: '03',
    title: { ar: 'التصميم لخدمة المستخدم', en: 'Design for real people' },
    desc: {
      ar: 'جمال بصري واضح يخدم القراءة بالعربية والإنجليزية، ويسهّل الوصول للمعلومة واتخاذ القرار.',
      en: 'Art direction that supports clarity, Arabic and English legibility, and effortless mobile action.',
    },
  },
  {
    num: '04',
    title: { ar: 'بناء برمجيات يُعتمد عليها', en: 'Build dependable software' },
    desc: {
      ar: 'التزام بالتفاصيل: تحقق من البيانات، أمان عملي، كود منظم، وأداء سريع على الأجهزة المتوسطة.',
      en: 'Careful validation, clean modular TypeScript, practical security defaults, and responsive speed.',
    },
  },
  {
    num: '05',
    title: { ar: 'اختبار فعلي قبل التسليم', en: 'Test deliberately' },
    desc: {
      ar: 'نراجع كل صفحة وكل نموذج وكل تبديل لغة وحالة خطأ على الديسكتوب والموبايل قبل الإطلاق.',
      en: 'Every route, form state, language switch, and responsive breakpoint is checked before launch.',
    },
  },
  {
    num: '06',
    title: { ar: 'دعم مستمر وشفافية كاملة', en: 'Support beyond launch' },
    desc: {
      ar: 'نسلمك توثيق واضح لكل خطوة وإعداد، ونبقى متاحين للتحديثات والتحسينات بعد النشر.',
      en: 'Clear handover docs for every integration and optional ongoing maintenance once you are live.',
    },
  },
];

export const AboutPage: React.FC = () => {
  const { tr } = useLanguage();

  return (
    <>
      <PageMeta
        title={{
          ar: 'عن NewBug — منهجية الاستوديو وقيم العمل',
          en: 'About NewBug — Philosophy & Engineering Approach',
        }}
        description={{
          ar: 'تعرف على أسلوب عمل NewBug في تصميم وتطوير المواقع والحلول البرمجية بالتركيز على الجودة والشفافية وخدمة أسواق مصر والسعودية والعالم.',
          en: 'Learn how NewBug approaches digital engineering through problem clarity, clean design, careful testing, and honest communication.',
        }}
      />

      <section className="page-hero">
        <div className="container">
          <div className="section-eyebrow">
            {tr({ ar: 'عن NewBug', en: 'About NewBug' })}
          </div>
          <h1 className="page-hero-title">
            {tr({
              ar: 'نبني برمجيات وحلول رقمية بهدوء ودقة واحتراف.',
              en: 'Building digital products with discipline, craft, and honesty.',
            })}
          </h1>
          <p className="section-subtitle">
            {tr({
              ar: 'NewBug وكالة رقمية وتطوير برمجيات تركز على حل مشكلات الأعمال الفعلية عبر التكنولوجيا — بدون مبالغات تسويقية، وبدون ادعاء فرق عمل أو مقار أو أرقام عملاء غير موثقة.',
              en: 'NewBug is a digital agency focused on solving real business problems through thoughtful engineering — judged by the quality of the work, not invented logos, offices, or inflated metrics.',
            })}
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="why-grid">
            {pillars.map((p, idx) => (
              <Reveal key={p.num} delay={idx * 0.05} className="why-cell">
                <span className="why-num">{p.num}</span>
                <h2 style={{ fontSize: '1.25rem' }}>{tr(p.title)}</h2>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', lineHeight: 1.72 }}>
                  {tr(p.desc)}
                </p>
              </Reveal>
            ))}
          </div>

          <div style={{ marginTop: '3rem', display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
            <Link to="/portfolio" className="btn btn-primary">
              <span>{tr({ ar: 'تصفح نماذج العرض', en: 'View Concept Demos' })}</span>
              <ArrowRight size={16} className="arrow-flip" aria-hidden="true" />
            </Link>
            <Link to="/process" className="btn btn-secondary">
              {tr({ ar: 'استكشف خطوات العمل', en: 'Explore Process' })}
            </Link>
          </div>
        </div>
      </section>

      <FinalCta />
    </>
  );
};
