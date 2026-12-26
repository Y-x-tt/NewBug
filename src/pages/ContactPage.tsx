import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  AlertTriangle,
  Copy,
  Check,
  Mail,
  MessageCircle,
  Send,
  RotateCcw,
  Sparkles,
  ExternalLink,
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { servicesData } from '../data/services';
import {
  siteConfig,
  getMailtoUrl,
  getSocialLinks,
  getTelegramUrl,
  getWhatsAppUrl,
} from '../config/site';
import { PageMeta } from '../components/PageMeta';
import { SocialIcon } from '../components/SocialIcon';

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
  turnstileToken: string;
}

type SubmitPhase = 'idle' | 'submitting' | 'success_tick' | 'flipped' | 'not_configured' | 'error';

interface SubmittedReceipt {
  referenceId: string;
  submittedAt: string;
  firstName: string;
  serviceLabel: string;
  projectType: string;
  currency: string;
  country: string;
}

declare global {
  interface Window {
    turnstile?: {
      render: (
        container: HTMLElement,
        options: {
          sitekey: string;
          theme?: 'dark' | 'light' | 'auto';
          callback?: (token: string) => void;
          'expired-callback'?: () => void;
          'error-callback'?: () => void;
        }
      ) => string;
      reset?: (widgetId?: string) => void;
      remove?: (widgetId: string) => void;
    };
  }
}

const initialCurrency = (val: string | null): 'EGP' | 'SAR' | 'USD' => {
  if (val === 'SAR' || val === 'USD' || val === 'EGP') return val;
  return 'EGP';
};

const formatSocialSubtitle = (url: string): string => {
  try {
    const parsed = new URL(url);
    const path = parsed.pathname.replace(/^\/+|\/+$/g, '');
    if (!path) return parsed.hostname.replace(/^www\./, '');
    const seg = path.split('/')[0];
    if (parsed.hostname.includes('instagram') || parsed.hostname.includes('x.com') || parsed.hostname.includes('twitter')) {
      return `@${seg.replace(/^@/, '')}`;
    }
    return path.length > 26 ? `${parsed.hostname.replace(/^www\./, '')}/${seg}` : path;
  } catch {
    return url;
  }
};

const VALID_SERVICES = new Set(servicesData.map((s) => s.id));
const VALID_PACKAGES = new Set([
  'starter',
  'business',
  'professional',
  'ecommerce',
  'custom-app',
  'optimization',
]);

const EFFECT_LABELS: Record<string, string> = {
  'vault-otp': 'Bank Vault OTP Dial',
  'glass-flip': 'Glassmorphic Card Flip & Morph Button',
  'living-charts': 'Living Animated Charts',
  'glass-tabs': 'Glassy Navigation Tabs V5',
  'bento-tilt': '3D Spotlight Bento Cards',
  'kinetic-lab': 'Kinetic Cipher Text & Magnetic Dock',
};

export const ContactPage: React.FC = () => {
  const { tr } = useLanguage();
  const [params] = useSearchParams();

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [copiedBrief, setCopiedBrief] = useState(false);
  const [copiedRef, setCopiedRef] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [phase, setPhase] = useState<SubmitPhase>('idle');
  const [statusMessage, setStatusMessage] = useState('');
  const [receipt, setReceipt] = useState<SubmittedReceipt | null>(null);
  const flipTimerRef = useRef<number | null>(null);
  const turnstileBoxRef = useRef<HTMLDivElement | null>(null);
  const turnstileWidgetRef = useRef<string | null>(null);

  const [form, setForm] = useState<FormState>(() => {
    const svc = params.get('service') || '';
    const pkg = params.get('package') || '';
    const effect = params.get('effect') || '';
    const effectLabel = EFFECT_LABELS[effect];
    return {
      name: '',
      email: '',
      phone: '',
      country: 'Egypt',
      service: VALID_SERVICES.has(svc) ? svc : 'website-development',
      projectType: VALID_PACKAGES.has(pkg) ? pkg : 'business',
      budget: '',
      currency: initialCurrency(params.get('currency')),
      description: '',
      deadline: '',
      requirements: effectLabel ? `Requested animation: ${effectLabel}` : '',
      website: '',
      turnstileToken: '',
    };
  });

  const paramsKey = params.toString();
  const [syncedParamsKey, setSyncedParamsKey] = useState(paramsKey);
  if (paramsKey !== syncedParamsKey) {
    setSyncedParamsKey(paramsKey);
    const svc = params.get('service');
    const pkg = params.get('package');
    const cur = params.get('currency');
    const effect = params.get('effect') || '';
    const effectLabel = EFFECT_LABELS[effect];
    if (svc || pkg || cur || effectLabel) {
      setForm((prev) => ({
        ...prev,
        service: svc && VALID_SERVICES.has(svc) ? svc : prev.service,
        projectType: pkg && VALID_PACKAGES.has(pkg) ? pkg : prev.projectType,
        currency: cur ? initialCurrency(cur) : prev.currency,
        requirements:
          effectLabel && !prev.requirements.includes(effectLabel)
            ? [prev.requirements, `Requested animation: ${effectLabel}`].filter(Boolean).join('\n')
            : prev.requirements,
      }));
    }
  }

  useEffect(() => {
    return () => {
      if (flipTimerRef.current) window.clearTimeout(flipTimerRef.current);
    };
  }, []);

  // Optional Cloudflare Turnstile widget (renders only when VITE_TURNSTILE_SITE_KEY is provided)
  useEffect(() => {
    const siteKey = siteConfig.turnstileSiteKey;
    if (!siteKey || step !== 3 || phase === 'flipped' || !turnstileBoxRef.current) return;

    const mount = () => {
      if (!window.turnstile || !turnstileBoxRef.current || turnstileWidgetRef.current) return;
      turnstileWidgetRef.current = window.turnstile.render(turnstileBoxRef.current, {
        sitekey: siteKey,
        theme: 'dark',
        callback: (token) => setForm((prev) => ({ ...prev, turnstileToken: token })),
        'expired-callback': () => setForm((prev) => ({ ...prev, turnstileToken: '' })),
        'error-callback': () => setForm((prev) => ({ ...prev, turnstileToken: '' })),
      });
    };

    if (window.turnstile) {
      mount();
    } else {
      const existing = document.querySelector('script[data-nb-turnstile="1"]');
      if (!existing) {
        const script = document.createElement('script');
        script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
        script.async = true;
        script.defer = true;
        script.dataset.nbTurnstile = '1';
        script.onload = mount;
        document.head.appendChild(script);
      } else {
        existing.addEventListener('load', mount);
      }
    }

    return () => {
      if (turnstileWidgetRef.current && window.turnstile?.remove) {
        window.turnstile.remove(turnstileWidgetRef.current);
        turnstileWidgetRef.current = null;
      }
    };
  }, [step, phase]);

  const update = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
    if (phase === 'error' || phase === 'not_configured') {
      setPhase('idle');
      setStatusMessage('');
    }
  };

  const selectedServiceObj = useMemo(
    () => servicesData.find((s) => s.id === form.service) ?? servicesData[0],
    [form.service]
  );

  // Live brief readiness meter (0–100) inspired by the glassmorphic reel bar
  const completion = useMemo(() => {
    let score = 0;
    if (form.name.trim().length >= 2) score += 20;
    if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) score += 20;
    if (form.phone.trim().length >= 7) score += 15;
    if (form.service && form.projectType) score += 15;
    if (form.description.trim().length >= 15) score += 20;
    if (form.budget.trim().length > 0 || form.deadline.trim().length > 0 || form.requirements.trim().length > 0) {
      score += 10;
    }
    return score;
  }, [form]);

  const readinessTone =
    completion >= 90 ? 'emerald' : completion >= 55 ? 'blue' : completion >= 25 ? 'violet' : 'idle';

  const readinessLabel = useMemo(() => {
    if (completion >= 90) {
      return tr({ ar: 'جاهز للإرسال', en: 'Ready to launch' });
    }
    if (completion >= 55) {
      return tr({ ar: 'قربنا نخلّص', en: 'Almost there' });
    }
    if (completion >= 20) {
      return tr({ ar: 'اكتمال الطلب', en: 'Brief progress' });
    }
    return tr({ ar: 'ابدأ بإدخال بياناتك', en: 'Start filling your brief' });
  }, [completion, tr]);

  const mailUrl = getMailtoUrl(tr({ ar: 'طلب مشروع جديد — NewBug', en: 'New Project Inquiry — NewBug' }));
  const waUrl = getWhatsAppUrl(
    tr({
      ar: `مرحبًا NewBug، أرغب في مناقشة مشروع (${tr(selectedServiceObj.name)}).`,
      en: `Hello NewBug, I would like to discuss a project (${tr(selectedServiceObj.name)}).`,
    })
  );
  const tgUrl = getTelegramUrl();
  const socialLinks = getSocialLinks();

  const summaryText = useMemo(() => {
    return [
      `NewBug Project Inquiry`,
      `Name: ${form.name}`,
      `Email: ${form.email}`,
      `Phone/WhatsApp: ${form.phone}`,
      `Country: ${form.country}`,
      `Service: ${selectedServiceObj.id} (${selectedServiceObj.name.en})`,
      `Project Type: ${form.projectType}`,
      `Budget: ${form.budget || 'Not specified'} (${form.currency})`,
      `Deadline: ${form.deadline || 'Flexible'}`,
      `Description: ${form.description}`,
      form.requirements ? `Additional: ${form.requirements}` : '',
    ]
      .filter(Boolean)
      .join('\n');
  }, [form, selectedServiceObj]);

  const waWithBriefUrl = useMemo(() => {
    if (form.name.trim() && form.description.trim()) {
      return getWhatsAppUrl(summaryText);
    }
    return waUrl;
  }, [form.name, form.description, summaryText, waUrl]);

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

  const handleCopyBrief = async () => {
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopiedBrief(true);
      window.setTimeout(() => setCopiedBrief(false), 2200);
    } catch {
      // ignore clipboard errors
    }
  };

  const handleCopyRef = async (refId: string) => {
    try {
      await navigator.clipboard.writeText(refId);
      setCopiedRef(true);
      window.setTimeout(() => setCopiedRef(false), 2200);
    } catch {
      // ignore clipboard errors
    }
  };

  const handleReset = () => {
    if (flipTimerRef.current) window.clearTimeout(flipTimerRef.current);
    setPhase('idle');
    setStatusMessage('');
    setReceipt(null);
    setErrors({});
    setStep(1);
    setForm((prev) => ({
      ...prev,
      name: '',
      email: '',
      phone: '',
      budget: '',
      description: '',
      deadline: '',
      requirements: '',
      website: '',
      turnstileToken: '',
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (phase === 'submitting' || phase === 'success_tick') return;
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

    setPhase('submitting');
    setStatusMessage('');

    try {
      const response = await fetch(siteConfig.inquiryEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      const contentType = response.headers.get('content-type') || '';
      const payload = contentType.includes('application/json') ? await response.json() : null;

      if (response.ok && payload?.ok) {
        const refId = String(payload.referenceId || 'NB-RECEIVED');
        const firstName = form.name.trim().split(/\s+/)[0] || form.name.trim();
        setReceipt({
          referenceId: refId,
          submittedAt: payload.submittedAt || new Date().toISOString(),
          firstName,
          serviceLabel: tr(selectedServiceObj.name),
          projectType: form.projectType,
          currency: form.currency,
          country: form.country,
        });
        setPhase('success_tick');
        // Pause briefly on the emerald tick before flipping the card in 3D
        flipTimerRef.current = window.setTimeout(() => {
          setPhase('flipped');
        }, 720);
        return;
      }

      if (response.status === 503 || payload?.code === 'NOT_CONFIGURED') {
        setPhase('not_configured');
        setStatusMessage(
          tr({
            ar: 'استقبال الطلبات عبر الموقع لم يكتمل تفعيله على الاستضافة بعد (يلزم ضبط Resend أو Telegram أو KV). بياناتك محفوظة كما هي — تقدر تنسخ الملخص أو ترسله فورًا عبر واتساب أو الإيميل.',
            en: 'Direct form delivery is not fully configured on this environment yet (requires Resend, Telegram, or KV credentials). Your brief is preserved — copy it or send it right away via WhatsApp or email.',
          })
        );
        return;
      }

      if (
        response.status === 404 ||
        response.status === 405 ||
        !contentType.includes('application/json')
      ) {
        setPhase('not_configured');
        setStatusMessage(
          tr({
            ar: 'بيئة المعاينة الحالية تعرض ملفات ثابتة فقط بدون خادم الإرسال (/api/inquiry). تقدر تنسخ ملخص طلبك أو ترسله مباشرة عبر واتساب أو تليجرام أو البريد الإلكتروني.',
            en: 'This preview is serving static assets without the /api/inquiry endpoint. Copy your brief or send it directly via WhatsApp, Telegram, or email.',
          })
        );
        return;
      }

      setPhase('error');
      setStatusMessage(
        payload?.error ||
          tr({
            ar: 'تعذّر إرسال الطلب حاليًا. راجع البيانات وحاول مرة أخرى.',
            en: 'Could not submit your inquiry right now. Please review your details and try again.',
          })
      );
    } catch {
      setPhase('error');
      setStatusMessage(
        tr({
          ar: 'حدث خطأ في الاتصال بالخادم. بياناتك محفوظة وتقدر تعيد المحاولة أو تتواصل مباشرة.',
          en: 'A network error occurred while reaching the endpoint. Your draft is preserved below.',
        })
      );
    }
  };

  const isFlipped = phase === 'flipped';
  const isBusy = phase === 'submitting' || phase === 'success_tick';
  const selectedEffectLabel = EFFECT_LABELS[params.get('effect') || ''];

  const packageLabels: Record<string, string> = {
    starter: 'Starter Website',
    business: 'Business Website',
    professional: 'Professional Website',
    ecommerce: 'E-commerce Solution',
    'custom-app': 'Custom Web Application',
    optimization: tr({ ar: 'تحسين أو صيانة', en: 'Upgrade / Optimization' }),
  };

  return (
    <>
      <PageMeta
        title={{
          ar: 'ابدأ مشروعك وتواصل معنا — NewBug',
          en: 'Contact & Start a Project — NewBug',
        }}
        description={{
          ar: 'أرسل تفاصيل مشروعك عبر نموذج الطلب التفاعلي أو تواصل مباشرة مع NewBug عبر واتساب وتليجرام والبريد الإلكتروني.',
          en: 'Share your project scope through our interactive inquiry card or reach NewBug directly on WhatsApp, Telegram, and email.',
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
              ar: 'كلما كانت التفاصيل أوضح، قدرنا نرد عليك بتصور فني وعرض سعر أدق. أو كلمنا مباشرة على واتساب أو تليجرام أو البريد الإلكتروني.',
              en: 'Clear requirements let us respond with a grounded technical scope and honest quote — or reach out directly via WhatsApp, Telegram, or email.',
            })}
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="contact-layout">
            {/* GLASSMORPHIC 3D-FLIPPING PROJECT INQUIRY CARD */}
            <div className="inquiry-scene">
              {/* Ambient refraction orbs behind the glass card */}
              <div className="inquiry-orb inquiry-orb-purple" aria-hidden="true" />
              <div className="inquiry-orb inquiry-orb-blue" aria-hidden="true" />

              <div className={`inquiry-flip-card ${isFlipped ? 'is-flipped' : ''}`}>
                {/* ================= FRONT FACE: FORM ================= */}
                <div
                  className="inquiry-face inquiry-card-front"
                  aria-hidden={isFlipped}
                >
                  <div className="wizard-steps" role="list" aria-label={tr({ ar: 'خطوات النموذج', en: 'Form steps' })}>
                    {[
                      { n: 1 as const, label: { ar: 'بياناتك', en: 'Contact' } },
                      { n: 2 as const, label: { ar: 'النطاق', en: 'Scope' } },
                      { n: 3 as const, label: { ar: 'التفاصيل', en: 'Brief' } },
                    ].map((s) => (
                      <button
                        key={s.n}
                        type="button"
                        role="listitem"
                        className={`wizard-step ${step === s.n ? 'active' : ''} ${step > s.n || phase === 'success_tick' ? 'done' : ''}`}
                        onClick={() => {
                          if (isBusy) return;
                          if (s.n < step || validateStep(step)) {
                            setStep(s.n);
                          }
                        }}
                        aria-current={step === s.n ? 'step' : undefined}
                      >
                        <span className="wizard-step-num">
                          {step > s.n || phase === 'success_tick' ? <Check size={12} /> : s.n}
                        </span>
                        <span className="wizard-step-label">{tr(s.label)}</span>
                      </button>
                    ))}
                  </div>

                  {/* Live Brief Readiness Meter */}
                  <div className="brief-meter" aria-label={readinessLabel}>
                    <div className="brief-meter-head">
                      <span className="brief-meter-title">
                        <Sparkles size={13} aria-hidden="true" />
                        <span>{readinessLabel}</span>
                      </span>
                      <span className="mono brief-meter-pct">{completion}%</span>
                    </div>
                    <div className="brief-meter-track" role="progressbar" aria-valuenow={completion} aria-valuemin={0} aria-valuemax={100}>
                      <div
                        className={`brief-meter-fill tone-${readinessTone}`}
                        style={{ width: `${completion}%` }}
                      />
                    </div>
                  </div>

                  <form onSubmit={handleSubmit} noValidate>
                    {selectedEffectLabel && (
                      <div
                        className="ml-tier-banner"
                        style={{ marginBottom: '1rem', fontSize: '0.82rem' }}
                      >
                        <Sparkles size={14} color="#b79eff" aria-hidden="true" />
                        <span>
                          {tr({
                            ar: `تأثير الحركة المختار: ${selectedEffectLabel}`,
                            en: `Selected animation: ${selectedEffectLabel}`,
                          })}
                        </span>
                      </div>
                    )}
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
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          transition={{ duration: 0.22 }}
                          className="inquiry-step-body"
                        >
                          <div className="form-grid-2">
                            <div className="float-field" data-filled={form.name.length > 0 ? 'true' : 'false'}>
                              <input
                                id="f-name"
                                className={`float-input ${errors.name ? 'has-error' : ''}`}
                                value={form.name}
                                onChange={(e) => update('name', e.target.value)}
                                placeholder=" "
                                autoComplete="name"
                                aria-invalid={Boolean(errors.name)}
                                disabled={isBusy}
                              />
                              <label htmlFor="f-name" className="float-label">
                                {tr({ ar: 'الاسم الكامل *', en: 'Full name *' })}
                              </label>
                              {errors.name && <span className="field-error">{errors.name}</span>}
                            </div>

                            <div className="float-field" data-filled={form.email.length > 0 ? 'true' : 'false'}>
                              <input
                                id="f-email"
                                type="email"
                                dir="ltr"
                                className={`float-input ${errors.email ? 'has-error' : ''}`}
                                value={form.email}
                                onChange={(e) => update('email', e.target.value)}
                                placeholder=" "
                                autoComplete="email"
                                aria-invalid={Boolean(errors.email)}
                                disabled={isBusy}
                              />
                              <label htmlFor="f-email" className="float-label">
                                {tr({ ar: 'البريد الإلكتروني *', en: 'Email address *' })}
                              </label>
                              {errors.email && <span className="field-error">{errors.email}</span>}
                            </div>
                          </div>

                          <div className="form-grid-2">
                            <div className="float-field" data-filled={form.phone.length > 0 ? 'true' : 'false'}>
                              <input
                                id="f-phone"
                                type="tel"
                                dir="ltr"
                                className={`float-input ${errors.phone ? 'has-error' : ''}`}
                                value={form.phone}
                                onChange={(e) => update('phone', e.target.value)}
                                placeholder=" "
                                autoComplete="tel"
                                aria-invalid={Boolean(errors.phone)}
                                disabled={isBusy}
                              />
                              <label htmlFor="f-phone" className="float-label">
                                {tr({ ar: 'رقم الهاتف / واتساب *', en: 'Phone or WhatsApp *' })}
                              </label>
                              {errors.phone && <span className="field-error">{errors.phone}</span>}
                            </div>

                            <div className="float-field" data-filled="true">
                              <select
                                id="f-country"
                                className={`float-input float-select ${errors.country ? 'has-error' : ''}`}
                                value={form.country}
                                onChange={(e) => update('country', e.target.value)}
                                disabled={isBusy}
                              >
                                <option value="Egypt">{tr({ ar: 'مصر', en: 'Egypt' })}</option>
                                <option value="Saudi Arabia">{tr({ ar: 'المملكة العربية السعودية', en: 'Saudi Arabia' })}</option>
                                <option value="UAE">{tr({ ar: 'الإمارات', en: 'United Arab Emirates' })}</option>
                                <option value="Kuwait">{tr({ ar: 'الكويت', en: 'Kuwait' })}</option>
                                <option value="Qatar">{tr({ ar: 'قطر', en: 'Qatar' })}</option>
                                <option value="Other">{tr({ ar: 'دولة أخرى', en: 'Other / International' })}</option>
                              </select>
                              <label htmlFor="f-country" className="float-label">
                                {tr({ ar: 'الدولة *', en: 'Country *' })}
                              </label>
                              {errors.country && <span className="field-error">{errors.country}</span>}
                            </div>
                          </div>
                        </motion.div>
                      )}

                      {step === 2 && (
                        <motion.div
                          key="step-2"
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          transition={{ duration: 0.22 }}
                          className="inquiry-step-body"
                        >
                          <div className="form-grid-2">
                            <div className="float-field" data-filled="true">
                              <select
                                id="f-service"
                                className={`float-input float-select ${errors.service ? 'has-error' : ''}`}
                                value={form.service}
                                onChange={(e) => update('service', e.target.value)}
                                disabled={isBusy}
                              >
                                {servicesData.map((svc) => (
                                  <option key={svc.id} value={svc.id}>
                                    {tr(svc.name)}
                                  </option>
                                ))}
                              </select>
                              <label htmlFor="f-service" className="float-label">
                                {tr({ ar: 'الخدمة المطلوبة *', en: 'Required service *' })}
                              </label>
                            </div>

                            <div className="float-field" data-filled="true">
                              <select
                                id="f-type"
                                className={`float-input float-select ${errors.projectType ? 'has-error' : ''}`}
                                value={form.projectType}
                                onChange={(e) => update('projectType', e.target.value)}
                                disabled={isBusy}
                              >
                                <option value="starter">Starter Website</option>
                                <option value="business">Business Website</option>
                                <option value="professional">Professional Website</option>
                                <option value="ecommerce">E-commerce Solution</option>
                                <option value="custom-app">Custom Web Application</option>
                                <option value="optimization">{tr({ ar: 'تحسين أو صيانة موقع قائم', en: 'Upgrade / Optimization' })}</option>
                              </select>
                              <label htmlFor="f-type" className="float-label">
                                {tr({ ar: 'نوع المشروع / الباقة *', en: 'Project type / tier *' })}
                              </label>
                            </div>
                          </div>

                          <div className="form-grid-2">
                            <div className="float-field" data-filled={form.budget.length > 0 ? 'true' : 'false'}>
                              <input
                                id="f-budget"
                                className="float-input"
                                value={form.budget}
                                onChange={(e) => update('budget', e.target.value)}
                                placeholder=" "
                                disabled={isBusy}
                              />
                              <label htmlFor="f-budget" className="float-label">
                                {tr({ ar: 'الميزانية التقديرية (اختياري)', en: 'Estimated budget (optional)' })}
                              </label>
                            </div>

                            <div className="float-field" data-filled="true">
                              <select
                                id="f-currency"
                                className="float-input float-select"
                                value={form.currency}
                                onChange={(e) => update('currency', e.target.value as 'EGP' | 'SAR' | 'USD')}
                                disabled={isBusy}
                              >
                                <option value="EGP">{tr({ ar: 'جنيه مصري (EGP)', en: 'Egyptian Pound (EGP)' })}</option>
                                <option value="SAR">{tr({ ar: 'ريال سعودي (SAR)', en: 'Saudi Riyal (SAR)' })}</option>
                                <option value="USD">{tr({ ar: 'دولار أمريكي (USD)', en: 'US Dollar (USD)' })}</option>
                              </select>
                              <label htmlFor="f-currency" className="float-label">
                                {tr({ ar: 'العملة المفضلة لعرض السعر', en: 'Preferred currency' })}
                              </label>
                            </div>
                          </div>
                        </motion.div>
                      )}

                      {step === 3 && (
                        <motion.div
                          key="step-3"
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          transition={{ duration: 0.22 }}
                          className="inquiry-step-body"
                        >
                          <div className="float-field float-field-area" data-filled={form.description.length > 0 ? 'true' : 'false'}>
                            <textarea
                              id="f-desc"
                              className={`float-input float-textarea ${errors.description ? 'has-error' : ''}`}
                              value={form.description}
                              onChange={(e) => update('description', e.target.value)}
                              placeholder=" "
                              aria-invalid={Boolean(errors.description)}
                              disabled={isBusy}
                            />
                            <label htmlFor="f-desc" className="float-label">
                              {tr({ ar: 'وصف المشروع وأهدافه *', en: 'Project description & goals *' })}
                            </label>
                            {errors.description && <span className="field-error">{errors.description}</span>}
                          </div>

                          <div className="form-grid-2">
                            <div className="float-field" data-filled={form.deadline.length > 0 ? 'true' : 'false'}>
                              <input
                                id="f-deadline"
                                className="float-input"
                                value={form.deadline}
                                onChange={(e) => update('deadline', e.target.value)}
                                placeholder=" "
                                disabled={isBusy}
                              />
                              <label htmlFor="f-deadline" className="float-label">
                                {tr({ ar: 'الموعد المستهدف (اختياري)', en: 'Desired timeline (optional)' })}
                              </label>
                            </div>

                            <div className="float-field" data-filled={form.requirements.length > 0 ? 'true' : 'false'}>
                              <input
                                id="f-req"
                                className="float-input"
                                value={form.requirements}
                                onChange={(e) => update('requirements', e.target.value)}
                                placeholder=" "
                                disabled={isBusy}
                              />
                              <label htmlFor="f-req" className="float-label">
                                {tr({ ar: 'رابط مرجعي أو ملاحظات (اختياري)', en: 'Reference URL or notes (optional)' })}
                              </label>
                            </div>
                          </div>

                          {siteConfig.turnstileSiteKey && (
                            <div className="turnstile-wrap" ref={turnstileBoxRef} />
                          )}
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Honest warning / error banner — never fakes success */}
                    {(phase === 'not_configured' || phase === 'error') && statusMessage && (
                      <div
                        className={`status-banner ${phase === 'not_configured' ? 'warning' : 'error'}`}
                        style={{ marginTop: '1.25rem' }}
                        role="alert"
                      >
                        <AlertTriangle size={20} style={{ flexShrink: 0, marginTop: '0.12rem' }} aria-hidden="true" />
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem', minWidth: 0 }}>
                          <span>{statusMessage}</span>
                          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.55rem' }}>
                            <button
                              type="button"
                              className="btn btn-secondary btn-sm"
                              onClick={handleCopyBrief}
                            >
                              {copiedBrief ? <Check size={14} /> : <Copy size={14} />}
                              <span>
                                {copiedBrief
                                  ? tr({ ar: 'تم النسخ', en: 'Copied' })
                                  : tr({ ar: 'نسخ الملخص', en: 'Copy brief' })}
                              </span>
                            </button>
                            {waWithBriefUrl && (
                              <a
                                href={waWithBriefUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn btn-secondary btn-sm"
                              >
                                <MessageCircle size={14} color="var(--success)" />
                                <span>{tr({ ar: 'إرسال عبر واتساب', en: 'Send via WhatsApp' })}</span>
                              </a>
                            )}
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Action footer with Morphing Submit Button */}
                    <div className="inquiry-actions">
                      {step > 1 ? (
                        <button
                          type="button"
                          className="btn btn-secondary"
                          onClick={handleBack}
                          disabled={isBusy}
                        >
                          <ArrowLeft size={16} className="arrow-flip" aria-hidden="true" />
                          <span>{tr({ ar: 'السابق', en: 'Back' })}</span>
                        </button>
                      ) : (
                        <span className="inquiry-step-hint">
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
                          className={`morph-submit-btn state-${phase === 'submitting' || phase === 'success_tick' ? phase : 'idle'}`}
                          disabled={isBusy}
                          aria-live="polite"
                        >
                          <span className="morph-label">
                            <span>{tr({ ar: 'إرسال طلب المشروع', en: 'Submit Project Request' })}</span>
                            <ArrowRight size={16} className="arrow-flip" aria-hidden="true" />
                          </span>
                          <span className="morph-spinner" aria-hidden="true" />
                          <svg
                            className="morph-check"
                            viewBox="0 0 28 28"
                            fill="none"
                            aria-hidden="true"
                          >
                            <path
                              d="M7 14.5L12 19.5L21 9.5"
                              stroke="currentColor"
                              strokeWidth="3"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </button>
                      )}
                    </div>
                  </form>
                </div>

                {/* ================= BACK FACE: 3D CONFIRMATION CARD ================= */}
                <div
                  className="inquiry-face inquiry-card-back"
                  aria-hidden={!isFlipped}
                  role="status"
                  aria-live="polite"
                >
                  {receipt && (
                    <>
                      <div className="receipt-glow" aria-hidden="true" />
                      <div className="receipt-badge">
                        <svg viewBox="0 0 36 36" fill="none" aria-hidden="true">
                          <path
                            d="M9 18.5L15 24.5L27 12"
                            stroke="currentColor"
                            strokeWidth="3.2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </div>

                      <span className="receipt-eyebrow">
                        {tr({ ar: 'تم استلام طلبك بنجاح', en: 'Project Request Received' })}
                      </span>

                      <h2 className="receipt-title">
                        {tr({
                          ar: `شكرًا يا ${receipt.firstName}!`,
                          en: `You’re all set, ${receipt.firstName}!`,
                        })}
                      </h2>

                      <p className="receipt-subtitle">
                        {tr({
                          ar: 'وصلتنا تفاصيل مشروعك وهنراجعها بدقة ونرد عليك بتصور فني وعرض سعر واضح عبر البريد الإلكتروني أو واتساب.',
                          en: 'Your brief is in. We’ll review your scope carefully and follow up with a grounded plan and quote via email or WhatsApp.',
                        })}
                      </p>

                      <div className="receipt-ref-box">
                        <div>
                          <span className="receipt-ref-label">
                            {tr({ ar: 'رقم المرجع', en: 'Reference ID' })}
                          </span>
                          <span className="mono receipt-ref-code">{receipt.referenceId}</span>
                        </div>
                        <button
                          type="button"
                          className="btn btn-secondary btn-sm"
                          onClick={() => handleCopyRef(receipt.referenceId)}
                        >
                          {copiedRef ? <Check size={14} /> : <Copy size={14} />}
                          <span>{copiedRef ? tr({ ar: 'تم النسخ', en: 'Copied' }) : tr({ ar: 'نسخ', en: 'Copy' })}</span>
                        </button>
                      </div>

                      <div className="receipt-chips">
                        <span className="receipt-chip">{receipt.serviceLabel}</span>
                        <span className="receipt-chip">{packageLabels[receipt.projectType] || receipt.projectType}</span>
                        <span className="receipt-chip mono">{receipt.currency}</span>
                        <span className="receipt-chip">{receipt.country}</span>
                      </div>

                      <div className="receipt-actions">
                        {waUrl && (
                          <a
                            href={waUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn-primary"
                          >
                            <MessageCircle size={16} aria-hidden="true" />
                            <span>{tr({ ar: 'كمّل محادثة واتساب', en: 'Follow up on WhatsApp' })}</span>
                          </a>
                        )}
                        <button
                          type="button"
                          className="btn btn-secondary"
                          onClick={handleReset}
                        >
                          <RotateCcw size={15} aria-hidden="true" />
                          <span>{tr({ ar: 'إرسال طلب جديد', en: 'Send another brief' })}</span>
                        </button>
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>

            {/* DIRECT CONTACT CHANNELS (centralized real channels, zero raw env vars) */}
            <aside className="contact-aside">
              <div className="contact-channel-card">
                <h2 style={{ fontSize: '1.22rem' }}>
                  {tr({ ar: 'قنوات التواصل المباشر', en: 'Direct channels' })}
                </h2>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', lineHeight: 1.68 }}>
                  {tr({
                    ar: 'تحب تكلمنا فورًا؟ اختار القناة الأريح ليك وهنرد عليك بالعربي أو الإنجليزي.',
                    en: 'Prefer a direct conversation? Reach out on your favorite channel in Arabic or English.',
                  })}
                </p>

                <div className="contact-channel-list">
                  {waUrl && (
                    <a
                      href={waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="contact-channel-item"
                    >
                      <span className="channel-icon wa">
                        <MessageCircle size={18} aria-hidden="true" />
                      </span>
                      <span className="channel-meta">
                        <strong>WhatsApp</strong>
                        <span className="ltr-inline mono">{siteConfig.contact.whatsappNumber}</span>
                      </span>
                      <ExternalLink size={15} className="channel-arrow" aria-hidden="true" />
                    </a>
                  )}

                  {tgUrl && (
                    <a
                      href={tgUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="contact-channel-item"
                    >
                      <span className="channel-icon tg">
                        <Send size={18} aria-hidden="true" />
                      </span>
                      <span className="channel-meta">
                        <strong>Telegram</strong>
                        <span className="ltr-inline mono">{siteConfig.contact.telegramHandle}</span>
                      </span>
                      <ExternalLink size={15} className="channel-arrow" aria-hidden="true" />
                    </a>
                  )}

                  {mailUrl && (
                    <a href={mailUrl} className="contact-channel-item">
                      <span className="channel-icon mail">
                        <Mail size={18} aria-hidden="true" />
                      </span>
                      <span className="channel-meta">
                        <strong>{tr({ ar: 'البريد الإلكتروني', en: 'Email' })}</strong>
                        <span className="ltr-inline wrap-anywhere">{siteConfig.contact.email}</span>
                      </span>
                      <ExternalLink size={15} className="channel-arrow" aria-hidden="true" />
                    </a>
                  )}

                  {socialLinks.map((item) => (
                    <a
                      key={item.id}
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="contact-channel-item"
                    >
                      <span className={`channel-icon social-${item.id}`}>
                        <SocialIcon id={item.id} size={18} />
                      </span>
                      <span className="channel-meta">
                        <strong>{item.label}</strong>
                        <span className="ltr-inline wrap-anywhere">{formatSocialSubtitle(item.url)}</span>
                      </span>
                      <ExternalLink size={15} className="channel-arrow" aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </div>

              <div className="contact-markets-card">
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
    </>
  );
};
