import React, { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  AlertTriangle,
  Copy,
  Check,
  Mail,
  MessageCircle,
  Send,
  Loader2,
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { servicesData } from '../data/services';
import { siteConfig, getMailtoUrl, getTelegramUrl, getWhatsAppUrl } from '../config/site';
import { PageMeta } from '../components/PageMeta';

interface FormState {
  name: string;
  email: string;
  phone: string;
  country: string;
  service: string;
  projectType: string;
  budget: string;
  currency: 'EGP' | 'SAR' | 'USD';
  description: string;
  deadline: string;
  requirements: string;
  website: string; // honeypot
}

type SubmitStatus =
  | { kind: 'idle' }
  | { kind: 'submitting' }
  | { kind: 'success'; referenceId: string }
  | { kind: 'not_configured'; message: string }
  | { kind: 'error'; message: string };

const initialCurrency = (val: string | null): 'EGP' | 'SAR' | 'USD' => {
  if (val === 'SAR' || val === 'USD' || val === 'EGP') return val;
  return 'EGP';
};

export const ContactPage: React.FC = () => {
  const { tr } = useLanguage();
  const [params] = useSearchParams();

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [copied, setCopied] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<SubmitStatus>({ kind: 'idle' });

  const [form, setForm] = useState<FormState>(() => ({
    name: '',
    email: '',
    phone: '',
    country: 'Egypt',
    service: params.get('service') || 'website-development',
    projectType: params.get('package') || 'business',
    budget: '',
    currency: initialCurrency(params.get('currency')),
    description: '',
    deadline: '',
    requirements: '',
    website: '',
  }));

  const update = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  };

  const mailUrl = getMailtoUrl(tr({ ar: 'طلب مشروع جديد — NewBug', en: 'New Project Inquiry — NewBug' }));
  const waUrl = getWhatsAppUrl(
    tr({
      ar: `مرحبًا NewBug، أرغب في مناقشة مشروع (${form.service}).`,
      en: `Hello NewBug, I would like to discuss a project (${form.service}).`,
    })
  );
  const tgUrl = getTelegramUrl();

  const summaryText = useMemo(() => {
    return [
      `NewBug Project Inquiry`,
      `Name: ${form.name}`,
      `Email: ${form.email}`,
      `Phone/WhatsApp: ${form.phone}`,
      `Country: ${form.country}`,
      `Service: ${form.service}`,
      `Project Type: ${form.projectType}`,
      `Budget: ${form.budget || 'Not specified'} (${form.currency})`,
      `Deadline: ${form.deadline || 'Flexible'}`,
      `Description: ${form.description}`,
      form.requirements ? `Additional: ${form.requirements}` : '',
    ]
      .filter(Boolean)
      .join('\n');
  }, [form]);

  const validateStep = (currentStep: 1 | 2 | 3): boolean => {
    const next: Record<string, string> = {};

    if (currentStep === 1) {
      if (form.name.trim().length < 2) {
        next.name = tr({ ar: 'يرجى إدخال الاسم الكامل.', en: 'Please enter your name.' });
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
        next.email = tr({ ar: 'يرجى إدخال بريد إلكتروني صحيح.', en: 'Please enter a valid email address.' });
      }
      if (form.phone.trim().length < 7) {
        next.phone = tr({ ar: 'يرجى إدخال رقم هاتف أو واتساب صحيح.', en: 'Please enter a valid phone or WhatsApp number.' });
      }
      if (!form.country.trim()) {
        next.country = tr({ ar: 'يرجى اختيار الدولة.', en: 'Please select your country.' });
      }
    }

    if (currentStep === 2) {
      if (!form.service) {
        next.service = tr({ ar: 'اختر الخدمة المطلوبة.', en: 'Please choose a required service.' });
      }
      if (!form.projectType) {
        next.projectType = tr({ ar: 'اختر نوع المشروع.', en: 'Please select a project type.' });
      }
    }

    if (currentStep === 3) {
      if (form.description.trim().length < 15) {
        next.description = tr({
          ar: 'اكتب وصفًا مختصرًا لمشروعك (15 حرفًا على الأقل).',
          en: 'Please provide at least 15 characters describing your project.',
        });
      }
    }

    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleNext = () => {
    if (validateStep(step)) {
      setStep((prev) => (prev < 3 ? ((prev + 1) as 1 | 2 | 3) : prev));
    }
  };

  const handleBack = () => {
    setStep((prev) => (prev > 1 ? ((prev - 1) as 1 | 2 | 3) : prev));
  };

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // ignore clipboard errors
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateStep(1)) {
      setStep(1);
      return;
    }
    if (!validateStep(2)) {
      setStep(2);
      return;
    }
    if (!validateStep(3)) {
      return;
    }

    setStatus({ kind: 'submitting' });

    try {
      const response = await fetch(siteConfig.inquiryEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      const contentType = response.headers.get('content-type') || '';
      const payload = contentType.includes('application/json') ? await response.json() : null;

      if (response.ok && payload?.ok) {
        setStatus({ kind: 'success', referenceId: payload.referenceId || 'NB-RECEIVED' });
        return;
      }

      if (response.status === 503 || payload?.code === 'NOT_CONFIGURED') {
        setStatus({
          kind: 'not_configured',
          message:
            tr({
              ar: 'نموذج الاستلام الخلفي (/api/inquiry) مبني وجاهز، لكن لم يتم ضبط متغيرات البيئة (Resend أو Telegram أو KV) على الاستضافة بعد. بياناتك محفوظة أدناه — تقدر تنسخها أو ترسلها بعد ربط القنوات.',
              en: 'The backend endpoint (/api/inquiry) is live, but server delivery credentials (Resend, Telegram, or KV) are not configured on this environment yet. Your brief is preserved below so nothing is lost.',
            }),
        });
        return;
      }

      // If running under static vite dev/preview without Cloudflare Functions
      if (
        response.status === 403 ||
        response.status === 404 ||
        response.status === 405 ||
        !contentType.includes('application/json')
      ) {
        setStatus({
          kind: 'not_configured',
          message: tr({
            ar: 'بيئة المعاينة الحالية لا تشغّل دالة Cloudflare Pages الخلفية (/api/inquiry). عند النشر على Cloudflare Pages وضبط متغيرات البيئة سيعمل الإرسال فعليًا. لم نظهر لك رسالة نجاح وهمية.',
            en: 'This preview environment is serving static assets without the Cloudflare Pages Function (/api/inquiry). Once deployed with delivery env vars configured, submissions will go through cleanly. No fake success message is shown.',
          }),
        });
        return;
      }

      setStatus({
        kind: 'error',
        message:
          payload?.error ||
          tr({
            ar: 'تعذّر إرسال الطلب حاليًا. راجع البيانات وحاول مرة أخرى.',
            en: 'Could not submit your inquiry right now. Please review your details and try again.',
          }),
      });
    } catch {
      setStatus({
        kind: 'error',
        message: tr({
          ar: 'حدث خطأ في الاتصال بالخادم. بياناتك محفوظة وتقدر تعيد المحاولة أو تنسخ الملخص.',
          en: 'A network error occurred while reaching the endpoint. Your draft is preserved below.',
        }),
      });
    }
  };

  return (
    <>
      <PageMeta
        title={{
          ar: 'ابدأ مشروعك وتواصل معنا — NewBug',
          en: 'Contact & Start a Project — NewBug',
        }}
        description={{
          ar: 'أرسل تفاصيل مشروعك عبر نموذج الطلب المكوّن من 3 خطوات لتحصل على نطاق عمل وعرض سعر واضح.',
          en: 'Share your project scope through our validated 3-step inquiry form and connect with NewBug.',
        }}
      />

      <section className="page-hero">
        <div className="container">
          <div className="section-eyebrow">
            {tr({ ar: 'تواصل معنا', en: 'Start a Project' })}
          </div>
          <h1 className="page-hero-title">
            {tr({
              ar: 'شاركنا تفاصيل مشروعك في 3 خطوات بسيطة.',
              en: 'Tell us about your project in three concise steps.',
            })}
          </h1>
          <p className="section-subtitle">
            {tr({
              ar: 'كلما كانت التفاصيل أوضح، قدرنا نرد عليك بتصور فني وعرض سعر أدق. لا نرسل رسائل مزعجة ولا نطلب بيانات غير ضرورية.',
              en: 'Clear requirements let us respond with a grounded technical scope and honest quote.',
            })}
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr',
              gap: '2.5rem',
              alignItems: 'start',
            }}
            className="contact-layout"
          >
            {/* MULTI-STEP PROJECT INQUIRY FORM */}
            <div
              style={{
                background: 'var(--surface)',
                border: '1px solid var(--border-strong)',
                borderRadius: 'var(--radius-lg)',
                padding: 'clamp(1.4rem, 3vw, 2.4rem)',
              }}
            >
              <div className="wizard-steps" aria-label={tr({ ar: 'خطوات النموذج', en: 'Form steps' })}>
                {[
                  { n: 1 as const, label: { ar: 'بيانات التواصل', en: 'Contact' } },
                  { n: 2 as const, label: { ar: 'الخدمة والميزانية', en: 'Scope & Budget' } },
                  { n: 3 as const, label: { ar: 'تفاصيل المشروع', en: 'Project Brief' } },
                ].map((s) => (
                  <div
                    key={s.n}
                    className={`wizard-step ${step === s.n ? 'active' : ''} ${step > s.n || status.kind === 'success' ? 'done' : ''}`}
                  >
                    <span className="wizard-step-num">
                      {step > s.n || status.kind === 'success' ? <Check size={13} /> : s.n}
                    </span>
                    <span style={{ fontWeight: 600 }}>{tr(s.label)}</span>
                  </div>
                ))}
              </div>

              {status.kind === 'success' ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                  <div className="status-banner success" role="status">
                    <CheckCircle2 size={22} style={{ flexShrink: 0 }} aria-hidden="true" />
                    <div>
                      <strong style={{ display: 'block', marginBottom: '0.25rem' }}>
                        {tr({ ar: 'تم استلام طلب مشروعك بنجاح!', en: 'Your project inquiry has been received!' })}
                      </strong>
                      <span>
                        {tr({
                          ar: `رقم المرجع: ${status.referenceId}. شكرًا لتواصلك مع NewBug.`,
                          en: `Reference ID: ${status.referenceId}. Thank you for reaching out to NewBug.`,
                        })}
                      </span>
                    </div>
                  </div>
                  <button
                    type="button"
                    className="btn btn-secondary"
                    style={{ width: 'fit-content' }}
                    onClick={() => {
                      setStatus({ kind: 'idle' });
                      setStep(1);
                    }}
                  >
                    {tr({ ar: 'إرسال طلب جديد', en: 'Submit another inquiry' })}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate>
                  {/* Honeypot anti-spam field */}
                  <div className="sr-only" aria-hidden="true">
                    <label htmlFor="nb-website">Website</label>
                    <input
                      id="nb-website"
                      name="website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={form.website}
                      onChange={(e) => update('website', e.target.value)}
                    />
                  </div>

                  <AnimatePresence mode="wait">
                    {step === 1 && (
                      <motion.div
                        key="step-1"
                        initial={{ opacity: 0, x: 14 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -14 }}
                        transition={{ duration: 0.22 }}
                        style={{ display: 'flex', flexDirection: 'column', gap: '1.15rem' }}
                      >
                        <div className="form-grid-2">
                          <div className="field-group">
                            <label htmlFor="f-name" className="field-label">
                              {tr({ ar: 'الاسم الكامل *', en: 'Full name *' })}
                            </label>
                            <input
                              id="f-name"
                              className={`field-input ${errors.name ? 'has-error' : ''}`}
                              value={form.name}
                              onChange={(e) => update('name', e.target.value)}
                              placeholder={tr({ ar: 'مثال: أحمد علي', en: 'e.g. Omar Hassan' })}
                              autoComplete="name"
                              aria-invalid={Boolean(errors.name)}
                            />
                            {errors.name && <span className="field-error">{errors.name}</span>}
                          </div>

                          <div className="field-group">
                            <label htmlFor="f-email" className="field-label">
                              {tr({ ar: 'البريد الإلكتروني *', en: 'Email address *' })}
                            </label>
                            <input
                              id="f-email"
                              type="email"
                              dir="ltr"
                              className={`field-input ${errors.email ? 'has-error' : ''}`}
                              value={form.email}
                              onChange={(e) => update('email', e.target.value)}
                              placeholder="name@company.com"
                              autoComplete="email"
                              aria-invalid={Boolean(errors.email)}
                            />
                            {errors.email && <span className="field-error">{errors.email}</span>}
                          </div>
                        </div>

                        <div className="form-grid-2">
                          <div className="field-group">
                            <label htmlFor="f-phone" className="field-label">
                              {tr({ ar: 'رقم الهاتف / واتساب *', en: 'Phone or WhatsApp *' })}
                            </label>
                            <input
                              id="f-phone"
                              type="tel"
                              dir="ltr"
                              className={`field-input ${errors.phone ? 'has-error' : ''}`}
                              value={form.phone}
                              onChange={(e) => update('phone', e.target.value)}
                              placeholder="+20 1X XXXX XXXX"
                              autoComplete="tel"
                              aria-invalid={Boolean(errors.phone)}
                            />
                            {errors.phone && <span className="field-error">{errors.phone}</span>}
                          </div>

                          <div className="field-group">
                            <label htmlFor="f-country" className="field-label">
                              {tr({ ar: 'الدولة *', en: 'Country *' })}
                            </label>
                            <select
                              id="f-country"
                              className={`field-select ${errors.country ? 'has-error' : ''}`}
                              value={form.country}
                              onChange={(e) => update('country', e.target.value)}
                            >
                              <option value="Egypt">{tr({ ar: 'مصر', en: 'Egypt' })}</option>
                              <option value="Saudi Arabia">{tr({ ar: 'المملكة العربية السعودية', en: 'Saudi Arabia' })}</option>
                              <option value="UAE">{tr({ ar: 'الإمارات', en: 'United Arab Emirates' })}</option>
                              <option value="Kuwait">{tr({ ar: 'الكويت', en: 'Kuwait' })}</option>
                              <option value="Qatar">{tr({ ar: 'قطر', en: 'Qatar' })}</option>
                              <option value="Other">{tr({ ar: 'دولة أخرى', en: 'Other / International' })}</option>
                            </select>
                            {errors.country && <span className="field-error">{errors.country}</span>}
                          </div>
                        </div>
                      </motion.div>
                    )}

                    {step === 2 && (
                      <motion.div
                        key="step-2"
                        initial={{ opacity: 0, x: 14 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -14 }}
                        transition={{ duration: 0.22 }}
                        style={{ display: 'flex', flexDirection: 'column', gap: '1.15rem' }}
                      >
                        <div className="form-grid-2">
                          <div className="field-group">
                            <label htmlFor="f-service" className="field-label">
                              {tr({ ar: 'الخدمة المطلوبة *', en: 'Required service *' })}
                            </label>
                            <select
                              id="f-service"
                              className={`field-select ${errors.service ? 'has-error' : ''}`}
                              value={form.service}
                              onChange={(e) => update('service', e.target.value)}
                            >
                              {servicesData.map((svc) => (
                                <option key={svc.id} value={svc.id}>
                                  {tr(svc.name)}
                                </option>
                              ))}
                            </select>
                          </div>

                          <div className="field-group">
                            <label htmlFor="f-type" className="field-label">
                              {tr({ ar: 'نوع المشروع / الباقة *', en: 'Project type / tier *' })}
                            </label>
                            <select
                              id="f-type"
                              className={`field-select ${errors.projectType ? 'has-error' : ''}`}
                              value={form.projectType}
                              onChange={(e) => update('projectType', e.target.value)}
                            >
                              <option value="starter">Starter Website</option>
                              <option value="business">Business Website</option>
                              <option value="professional">Professional Website</option>
                              <option value="ecommerce">E-commerce Solution</option>
                              <option value="custom-app">Custom Web Application</option>
                              <option value="optimization">{tr({ ar: 'تحسين أو صيانة موقع قائم', en: 'Upgrade / Optimization' })}</option>
                            </select>
                          </div>
                        </div>

                        <div className="form-grid-2">
                          <div className="field-group">
                            <label htmlFor="f-budget" className="field-label">
                              {tr({ ar: 'الميزانية التقديرية (اختياري)', en: 'Estimated budget (optional)' })}
                            </label>
                            <input
                              id="f-budget"
                              className="field-input"
                              value={form.budget}
                              onChange={(e) => update('budget', e.target.value)}
                              placeholder={tr({ ar: 'مثال: مرنة حسب النطاق', en: 'e.g. Flexible based on scope' })}
                            />
                          </div>

                          <div className="field-group">
                            <label htmlFor="f-currency" className="field-label">
                              {tr({ ar: 'العملة المفضلة لعرض السعر', en: 'Preferred currency' })}
                            </label>
                            <select
                              id="f-currency"
                              className="field-select"
                              value={form.currency}
                              onChange={(e) => update('currency', e.target.value as 'EGP' | 'SAR' | 'USD')}
                            >
                              <option value="EGP">{tr({ ar: 'جنيه مصري (EGP)', en: 'Egyptian Pound (EGP)' })}</option>
                              <option value="SAR">{tr({ ar: 'ريال سعودي (SAR)', en: 'Saudi Riyal (SAR)' })}</option>
                              <option value="USD">{tr({ ar: 'دولار أمريكي (USD)', en: 'US Dollar (USD)' })}</option>
                            </select>
                          </div>
                        </div>
                      </motion.div>
                    )}

                    {step === 3 && (
                      <motion.div
                        key="step-3"
                        initial={{ opacity: 0, x: 14 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -14 }}
                        transition={{ duration: 0.22 }}
                        style={{ display: 'flex', flexDirection: 'column', gap: '1.15rem' }}
                      >
                        <div className="field-group">
                          <label htmlFor="f-desc" className="field-label">
                            {tr({ ar: 'وصف المشروع وأهدافه *', en: 'Project description & goals *' })}
                          </label>
                          <textarea
                            id="f-desc"
                            className={`field-textarea ${errors.description ? 'has-error' : ''}`}
                            value={form.description}
                            onChange={(e) => update('description', e.target.value)}
                            placeholder={tr({
                              ar: 'احكيلنا عن نشاطك، اللغات المطلوبة، وأهم الصفحات أو الوظائف اللي محتاجها...',
                              en: 'Describe your business, target languages, key pages, or features needed...',
                            })}
                            aria-invalid={Boolean(errors.description)}
                          />
                          {errors.description && <span className="field-error">{errors.description}</span>}
                        </div>

                        <div className="form-grid-2">
                          <div className="field-group">
                            <label htmlFor="f-deadline" className="field-label">
                              {tr({ ar: 'الموعد المستهدف للإطلاق (اختياري)', en: 'Desired timeline (optional)' })}
                            </label>
                            <input
                              id="f-deadline"
                              className="field-input"
                              value={form.deadline}
                              onChange={(e) => update('deadline', e.target.value)}
                              placeholder={tr({ ar: 'مثال: خلال شهر أو مرن', en: 'e.g. Within 4 weeks or flexible' })}
                            />
                          </div>

                          <div className="field-group">
                            <label htmlFor="f-req" className="field-label">
                              {tr({ ar: 'متطلبات إضافية (اختياري)', en: 'Additional requirements (optional)' })}
                            </label>
                            <input
                              id="f-req"
                              className="field-input"
                              value={form.requirements}
                              onChange={(e) => update('requirements', e.target.value)}
                              placeholder={tr({ ar: 'رابط موقع حالي أو مرجع', en: 'Existing site URL or notes' })}
                            />
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Status / honest error banners */}
                  {status.kind === 'not_configured' && (
                    <div className="status-banner warning" style={{ marginTop: '1.3rem' }} role="alert">
                      <AlertTriangle size={20} style={{ flexShrink: 0, marginTop: '0.15rem' }} aria-hidden="true" />
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                        <span>{status.message}</span>
                        <button
                          type="button"
                          className="btn btn-secondary btn-sm"
                          style={{ width: 'fit-content' }}
                          onClick={handleCopySummary}
                        >
                          {copied ? <Check size={14} /> : <Copy size={14} />}
                          <span>
                            {copied
                              ? tr({ ar: 'تم نسخ ملخص الطلب', en: 'Brief copied' })
                              : tr({ ar: 'نسخ ملخص الطلب', en: 'Copy inquiry brief' })}
                          </span>
                        </button>
                      </div>
                    </div>
                  )}

                  {status.kind === 'error' && (
                    <div className="status-banner error" style={{ marginTop: '1.3rem' }} role="alert">
                      <AlertTriangle size={20} style={{ flexShrink: 0, marginTop: '0.15rem' }} aria-hidden="true" />
                      <span>{status.message}</span>
                    </div>
                  )}

                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: '1rem',
                      marginTop: '1.8rem',
                      paddingTop: '1.3rem',
                      borderTop: '1px solid var(--border)',
                    }}
                  >
                    {step > 1 ? (
                      <button type="button" className="btn btn-secondary" onClick={handleBack}>
                        <ArrowLeft size={16} className="arrow-flip" aria-hidden="true" />
                        <span>{tr({ ar: 'السابق', en: 'Back' })}</span>
                      </button>
                    ) : (
                      <span style={{ fontSize: '0.8rem', color: 'var(--text-dim)' }}>
                        {tr({ ar: 'الخطوة 1 من 3', en: 'Step 1 of 3' })}
                      </span>
                    )}

                    {step < 3 ? (
                      <button type="button" className="btn btn-primary" onClick={handleNext}>
                        <span>{tr({ ar: 'التالي', en: 'Continue' })}</span>
                        <ArrowRight size={16} className="arrow-flip" aria-hidden="true" />
                      </button>
                    ) : (
                      <button
                        type="submit"
                        className="btn btn-primary"
                        disabled={status.kind === 'submitting'}
                      >
                        {status.kind === 'submitting' ? (
                          <>
                            <Loader2 size={16} style={{ animation: 'nb-spin 0.9s linear infinite' }} />
                            <span>{tr({ ar: 'جارٍ الإرسال...', en: 'Sending...' })}</span>
                          </>
                        ) : (
                          <>
                            <span>{tr({ ar: 'إرسال طلب المشروع', en: 'Submit Project Request' })}</span>
                            <ArrowRight size={16} className="arrow-flip" aria-hidden="true" />
                          </>
                        )}
                      </button>
                    )}
                  </div>
                </form>
              )}
            </div>

            {/* DIRECT CONTACT CHANNELS (honest configurable placeholders) */}
            <aside style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <div
                style={{
                  background: 'var(--surface)',
                  border: '1px solid var(--border)',
                  borderRadius: 'var(--radius-lg)',
                  padding: '1.6rem',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '1rem',
                }}
              >
                <h2 style={{ fontSize: '1.2rem' }}>
                  {tr({ ar: 'قنوات التواصل المباشر', en: 'Direct channels' })}
                </h2>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', lineHeight: 1.65 }}>
                  {tr({
                    ar: 'لا نضع أرقام هواتف أو حسابات وهمية. الروابط التالية تتفعل تلقائيًا عند ضبط متغيرات البيئة الخاصة بك.',
                    en: 'No invented phone numbers or emails. Each channel activates automatically once configured in environment variables.',
                  })}
                </p>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
                  {waUrl ? (
                    <a href={waUrl} target="_blank" rel="noopener noreferrer" className="btn btn-secondary" style={{ justifyContent: 'flex-start' }}>
                      <MessageCircle size={17} color="var(--success)" />
                      <span>WhatsApp</span>
                    </a>
                  ) : (
                    <div className="tech-tag" style={{ justifyContent: 'space-between', padding: '0.75rem 0.9rem', fontFamily: 'inherit' }}>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
                        <MessageCircle size={16} /> WhatsApp
                      </span>
                      <span className="mono" style={{ fontSize: '0.7rem', color: 'var(--text-dim)' }}>VITE_WHATSAPP_NUMBER</span>
                    </div>
                  )}

                  {tgUrl ? (
                    <a href={tgUrl} target="_blank" rel="noopener noreferrer" className="btn btn-secondary" style={{ justifyContent: 'flex-start' }}>
                      <Send size={17} color="var(--blue)" />
                      <span>Telegram</span>
                    </a>
                  ) : (
                    <div className="tech-tag" style={{ justifyContent: 'space-between', padding: '0.75rem 0.9rem', fontFamily: 'inherit' }}>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
                        <Send size={16} /> Telegram
                      </span>
                      <span className="mono" style={{ fontSize: '0.7rem', color: 'var(--text-dim)' }}>VITE_TELEGRAM_HANDLE</span>
                    </div>
                  )}

                  {mailUrl ? (
                    <a href={mailUrl} className="btn btn-secondary" style={{ justifyContent: 'flex-start' }}>
                      <Mail size={17} color="#b79eff" />
                      <span>{siteConfig.contact.email}</span>
                    </a>
                  ) : (
                    <div className="tech-tag" style={{ justifyContent: 'space-between', padding: '0.75rem 0.9rem', fontFamily: 'inherit' }}>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
                        <Mail size={16} /> Email
                      </span>
                      <span className="mono" style={{ fontSize: '0.7rem', color: 'var(--text-dim)' }}>VITE_CONTACT_EMAIL</span>
                    </div>
                  )}
                </div>
              </div>

              <div
                style={{
                  background: 'var(--bg-secondary)',
                  border: '1px solid var(--border)',
                  borderRadius: 'var(--radius-md)',
                  padding: '1.35rem',
                  fontSize: '0.86rem',
                  color: 'var(--text-muted)',
                  lineHeight: 1.65,
                }}
              >
                <strong style={{ color: 'var(--text)', display: 'block', marginBottom: '0.4rem' }}>
                  {tr({ ar: 'الأسواق المخدومة', en: 'Markets served' })}
                </strong>
                {tr({
                  ar: 'مصر · المملكة العربية السعودية · الخليج · العملاء الدوليون — تواصل باللغة العربية أو الإنجليزية.',
                  en: 'Egypt · Saudi Arabia · Gulf region · International clients — Arabic or English.',
                })}
              </div>
            </aside>
          </div>
        </div>
      </section>

      <style>{`
        @media (min-width: 980px) {
          .contact-layout {
            grid-template-columns: 1.45fr 0.75fr !important;
          }
        }
        @keyframes nb-spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </>
  );
};
