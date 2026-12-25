import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Layout, Server, Database, ShieldCheck, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../i18n/LanguageContext';

interface LayerDef {
  id: 'ui' | 'api' | 'data' | 'deploy';
  label: { ar: string; en: string };
  icon: React.ReactNode;
  status: { ar: string; en: string };
  nodes: { key: string; value: { ar: string; en: string }; active?: boolean }[];
  code: string[];
  summary: { ar: string; en: string };
}

const layers: LayerDef[] = [
  {
    id: 'ui',
    label: { ar: 'الواجهة', en: 'Interface' },
    icon: <Layout size={15} aria-hidden="true" />,
    status: { ar: 'RTL / LTR متزامن', en: 'RTL / LTR Synced' },
    nodes: [
      { key: 'SYSTEM', value: { ar: 'تصميم مخصص', en: 'Design System' }, active: true },
      { key: 'VIEWPORT', value: { ar: 'موبايل أولًا', en: 'Mobile-First' } },
      { key: 'MOTION', value: { ar: 'حركة خفيفة', en: 'Lean Motion' } },
    ],
    code: [
      '<span class="c-purple">const</span> layout = <span class="c-blue">createShell</span>({',
      '  direction: <span class="c-green">"rtl" | "ltr"</span>,',
      '  accessibility: <span class="c-green">"semantic-wcag"</span>,',
      '  reducedMotion: <span class="c-purple">true</span>',
      '});',
    ],
    summary: {
      ar: 'واجهات عربية وإنجليزية متناسقة بدون مشاكل اتجاه أو قوالب مكررة.',
      en: 'Bilingual interfaces crafted with crisp typography and zero direction bugs.',
    },
  },
  {
    id: 'api',
    label: { ar: 'الربط والـ API', en: 'API & Logic' },
    icon: <Server size={15} aria-hidden="true" />,
    status: { ar: 'تحقق + حماية', en: 'Validated Endpoints' },
    nodes: [
      { key: 'FORMS', value: { ar: 'طلب مشاريع', en: 'Inquiry Flow' } },
      { key: 'ALERTS', value: { ar: 'بريد وتليجرام', en: 'Mail & Telegram' }, active: true },
      { key: 'GUARDS', value: { ar: 'فلترة سبام', en: 'Spam Protection' } },
    ],
    code: [
      '<span class="c-purple">export async function</span> <span class="c-blue">onRequestPost</span>(ctx) {',
      '  <span class="c-purple">const</span> data = <span class="c-blue">validatePayload</span>(ctx.body);',
      '  <span class="c-purple">await</span> <span class="c-blue">dispatchNotifications</span>(data);',
      '  <span class="c-purple">return</span> <span class="c-blue">json</span>({ ok: <span class="c-green">true</span> });',
      '}',
    ],
    summary: {
      ar: 'أتمتة استقبال الاستفسارات وربطها بأدوات العمل بدون فقدان بيانات.',
      en: 'Automated inquiry pipelines wired straight into email, Telegram, or CRM.',
    },
  },
  {
    id: 'data',
    label: { ar: 'البيانات', en: 'Data Layer' },
    icon: <Database size={15} aria-hidden="true" />,
    status: { ar: 'هيكلة قابلة للتوسع', en: 'Structured Models' },
    nodes: [
      { key: 'CATALOG', value: { ar: 'منتجات وخدمات', en: 'Catalog & CMS' } },
      { key: 'ORDERS', value: { ar: 'حجوزات وطلبات', en: 'Orders & Bookings' } },
      { key: 'ROLES', value: { ar: 'صلاحيات آمنة', en: 'Access Control' }, active: true },
    ],
    code: [
      '<span class="c-muted">-- Modular schema foundation</span>',
      '<span class="c-purple">model</span> <span class="c-blue">Inquiry</span> { id, scope, currency, status }',
      '<span class="c-purple">model</span> <span class="c-blue">Service</span> { slug, locale, deliverables }',
      '<span class="c-purple">model</span> <span class="c-blue">Booking</span> { slot, branch, verified }',
    ],
    summary: {
      ar: 'تنظيم واضح لقواعد البيانات والكتالوجات والطلبات يسمح بالنمو السلس.',
      en: 'Clean schemas for catalogs, bookings, and operational dashboards built to grow.',
    },
  },
  {
    id: 'deploy',
    label: { ar: 'الإطلاق والأمان', en: 'Edge & Security' },
    icon: <ShieldCheck size={15} aria-hidden="true" />,
    status: { ar: 'HTTPS + Headers', en: 'HTTPS + Headers' },
    nodes: [
      { key: 'CDN', value: { ar: 'رفع سحابي', en: 'Cloudflare Edge' }, active: true },
      { key: 'SEO', value: { ar: 'خريطة موقع', en: 'Sitemap & Meta' } },
      { key: 'HEADERS', value: { ar: 'حماية المتصفح', en: 'Security Policy' } },
    ],
    code: [
      '<span class="c-muted"># Production edge configuration</span>',
      '<span class="c-blue">X-Content-Type-Options</span>: <span class="c-green">nosniff</span>',
      '<span class="c-blue">Referrer-Policy</span>: <span class="c-green">strict-origin</span>',
      '<span class="c-blue">Cache-Control</span>: <span class="c-green">immutable assets</span>',
    ],
    summary: {
      ar: 'نشر جاهز للإنتاج مع رؤوس أمان وتهيئة SEO تقني وأداء سريع.',
      en: 'Production edge deployment with security headers, HTTPS, and SEO readiness.',
    },
  },
];

export const HeroArchitectureVisual: React.FC = () => {
  const { tr } = useLanguage();
  const [activeId, setActiveId] = useState<LayerDef['id']>('ui');
  const current = layers.find((l) => l.id === activeId) ?? layers[0];

  return (
    <div className="arch-stage" aria-label={tr({ ar: 'عرض تفاعلي لطبقات الهندسة في NewBug', en: 'Interactive NewBug engineering architecture preview' })}>
      <div className="arch-stage-bar">
        <div className="arch-dots" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <span className="arch-stage-label">newbug.architecture // v2</span>
      </div>

      <div className="arch-layer-tabs" role="tablist" aria-label={tr({ ar: 'طبقات النظام', en: 'System layers' })}>
        {layers.map((layer) => (
          <button
            key={layer.id}
            type="button"
            role="tab"
            aria-selected={activeId === layer.id}
            className={`arch-tab ${activeId === layer.id ? 'active' : ''}`}
            onClick={() => setActiveId(layer.id)}
          >
            {layer.icon}
            <span>{tr(layer.label)}</span>
          </button>
        ))}
      </div>

      <div className="arch-canvas">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}
          >
            <div className="arch-node-grid">
              {current.nodes.map((node) => (
                <div key={node.key} className={`arch-node ${node.active ? 'highlight' : ''}`}>
                  <span className="arch-node-k">{node.key}</span>
                  <span className="arch-node-v">{tr(node.value)}</span>
                </div>
              ))}
            </div>

            <pre className="arch-code-strip" aria-hidden="true">
              {current.code.map((line, i) => (
                <div key={i} dangerouslySetInnerHTML={{ __html: line }} />
              ))}
            </pre>

            <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)', lineHeight: 1.55 }}>
              {tr(current.summary)}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="arch-footer">
        <span className="concept-tag">
          <span className="concept-tag-dot" />
          {tr(current.status)}
        </span>
        <Link
          to="/services"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.3rem',
            color: 'var(--blue)',
            fontWeight: 600,
          }}
        >
          {tr({ ar: 'استكشف الـ 15 خدمة', en: 'Explore 15 services' })}
          <ArrowUpRight size={15} aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
};
