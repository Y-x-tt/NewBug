import React, { useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  BarChart3,
  Check,
  Eye,
  EyeOff,
  Home,
  Layers,
  Lock,
  RefreshCw,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Unlock,
  Wand2,
  Zap,
  Delete,
  TrendingUp,
} from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';
import { useMotionTier } from '../../hooks/useMotionTier';
import { TiltCard } from './TiltCard';
import { MagneticButton } from './MagneticButton';

export type MotionDemoId =
  | 'vault-otp'
  | 'glass-flip'
  | 'glass-tabs'
  | 'living-charts'
  | 'bento-tilt'
  | 'kinetic-lab';

interface MotionLabProps {
  compact?: boolean;
}

/* ============================================================================
   DEMO 1: BANK VAULT OTP DIAL (Inspired by @starloom.in — DhE7-RePFW0)
   ============================================================================ */
const VAULT_CODE = '482916';

const VaultOtpDemo: React.FC = () => {
  const { tr } = useLanguage();
  const [digits, setDigits] = useState<string>('');
  const [status, setStatus] = useState<'idle' | 'wrong' | 'granted'>('idle');
  const [dialAngle, setDialAngle] = useState<number>(0);

  const applyCode = (next: string) => {
    const clean = next.replace(/\D/g, '').slice(0, 6);
    setDigits(clean);
    setDialAngle(clean.length * 60 + (clean.length > 0 ? Number(clean[clean.length - 1]) * 18 : 0));

    if (clean.length < 6) {
      setStatus('idle');
      return;
    }
    if (clean === VAULT_CODE) {
      setStatus('granted');
    } else {
      setStatus('wrong');
    }
  };

  const handleDigit = (d: string) => {
    if (status === 'granted') return;
    if (status === 'wrong') {
      applyCode(d);
      return;
    }
    applyCode(digits + d);
  };

  const handleBackspace = () => {
    if (status === 'granted') return;
    applyCode(digits.slice(0, -1));
  };

  const handleReset = () => {
    setDigits('');
    setStatus('idle');
    setDialAngle(0);
  };

  const segments = [0, 1, 2, 3, 4, 5];
  const radius = 58;
  const circumference = 2 * Math.PI * radius;
  const segLen = circumference / 6 - 7;

  return (
    <div className="ml-demo-panel ml-vault-panel">
      <div className="ml-vault-stage" data-status={status}>
        {/* Revealed secret chamber behind doors */}
        <div
          className={`ml-vault-chamber ${status === 'granted' ? 'is-open' : ''}`}
          aria-hidden={status !== 'granted'}
          style={{ visibility: status === 'granted' ? 'visible' : 'hidden' }}
        >
          <motion.div
            className="ml-vault-granted"
            initial={false}
            animate={
              status === 'granted'
                ? { opacity: 1, y: 0, scale: 1 }
                : { opacity: 0, y: 20, scale: 0.92 }
            }
            transition={{ duration: 0.48, delay: status === 'granted' ? 0.34 : 0, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="ml-vault-granted-icon">
              <Unlock size={24} />
            </div>
            <div className="ml-vault-granted-title">
              {tr({ ar: 'تم فتح الخزنة', en: 'Access Granted' })}
            </div>
            <div className="ml-vault-granted-sub mono" dir="ltr">VAULT // VERIFIED</div>
            <button type="button" className="btn btn-secondary btn-sm" onClick={handleReset}>
              <RotateCcw size={14} />
              <span>{tr({ ar: 'إغلاق وتجربة تاني', en: 'Lock & replay' })}</span>
            </button>
          </motion.div>
        </div>

        {/* Armored double doors */}
        <div className={`ml-vault-door ml-vault-door-left ${status === 'granted' ? 'is-open' : ''}`} aria-hidden="true">
          <span className="ml-bolt" style={{ top: '26%' }} />
          <span className="ml-bolt" style={{ top: '74%' }} />
        </div>
        <div className={`ml-vault-door ml-vault-door-right ${status === 'granted' ? 'is-open' : ''}`} aria-hidden="true">
          <span className="ml-bolt" style={{ top: '26%' }} />
          <span className="ml-bolt" style={{ top: '74%' }} />
        </div>

        {/* Central rotating dial & 6-segment ring */}
        <motion.div
          className={`ml-vault-dial-wrap ${status === 'granted' ? 'is-open' : ''}`}
          animate={
            status === 'wrong'
              ? { x: [0, -10, 10, -7, 7, -3, 3, 0] }
              : { x: 0 }
          }
          transition={{ duration: 0.45 }}
        >
          <svg className="ml-vault-ring" viewBox="0 0 140 140" aria-hidden="true">
            {segments.map((idx) => {
              const lit = idx < digits.length;
              const color =
                status === 'wrong'
                  ? '#f87171'
                  : status === 'granted'
                    ? '#34d399'
                    : lit
                      ? '#388bff'
                      : 'rgba(245, 246, 252, 0.14)';
              return (
                <circle
                  key={idx}
                  cx="70"
                  cy="70"
                  r={radius}
                  fill="none"
                  stroke={color}
                  strokeWidth="6"
                  strokeLinecap="round"
                  strokeDasharray={`${segLen} ${circumference - segLen}`}
                  strokeDashoffset={-(idx * (circumference / 6))}
                  transform="rotate(-90 70 70)"
                  style={{
                    transition: 'stroke 0.25s ease, filter 0.25s ease',
                    filter: lit || status !== 'idle' ? `drop-shadow(0 0 6px ${color})` : 'none',
                  }}
                />
              );
            })}
          </svg>

          <motion.div
            className="ml-vault-wheel"
            animate={{ rotate: dialAngle }}
            transition={{ type: 'spring', stiffness: 190, damping: 18 }}
          >
            <span className="ml-wheel-spoke" />
            <span className="ml-wheel-spoke" style={{ transform: 'rotate(60deg)' }} />
            <span className="ml-wheel-spoke" style={{ transform: 'rotate(120deg)' }} />
            <div className="ml-wheel-core">
              {status === 'wrong' ? (
                <Lock size={20} color="#f87171" />
              ) : status === 'granted' ? (
                <Unlock size={20} color="#34d399" />
              ) : (
                <span className="mono">{digits.length}/6</span>
              )}
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Controls */}
      <div className="ml-vault-controls">
        <div className="ml-vault-slots" dir="ltr" aria-label={tr({ ar: 'خانات رمز التحقق', en: 'OTP digits' })}>
          {segments.map((idx) => (
            <span
              key={idx}
              className={`ml-vault-slot ${digits[idx] ? 'filled' : ''} ${status === 'wrong' ? 'is-wrong' : ''} ${status === 'granted' ? 'is-granted' : ''}`}
            >
              {digits[idx] ?? '•'}
            </span>
          ))}
        </div>

        <div className="ml-vault-hint-row">
          <span className="ml-vault-status-text" data-status={status}>
            {status === 'wrong'
              ? tr({ ar: 'كود غلط — العجلة اتقفلت!', en: 'Wrong code — bolts jammed!' })
              : status === 'granted'
                ? tr({ ar: 'الخزنة اتفتحت بنجاح!', en: 'Vault unlocked!' })
                : tr({ ar: `الكود التجريبي: ${VAULT_CODE}`, en: `Demo code: ${VAULT_CODE}` })}
          </span>
          <div className="ml-vault-quick-btns">
            <button type="button" className="ml-chip-btn is-ok" onClick={() => applyCode(VAULT_CODE)}>
              {tr({ ar: 'جرّب الصح', en: 'Try right' })}
            </button>
            <button type="button" className="ml-chip-btn is-bad" onClick={() => applyCode('135790')}>
              {tr({ ar: 'جرّب الغلط', en: 'Try wrong' })}
            </button>
          </div>
        </div>

        <div className="ml-keypad" dir="ltr">
          {['1', '2', '3', '4', '5', '6', '7', '8', '9', 'C', '0', '⌫'].map((key) => (
            <button
              key={key}
              type="button"
              className="ml-key-btn"
              onClick={() => {
                if (key === 'C') handleReset();
                else if (key === '⌫') handleBackspace();
                else handleDigit(key);
              }}
              aria-label={key === '⌫' ? 'Backspace' : key === 'C' ? 'Clear' : `Digit ${key}`}
            >
              {key === '⌫' ? <Delete size={16} /> : key}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
   DEMO 2: GLASSMORPHIC LOGIN & 3D FLIP (Inspired by @gtmedia.intl — DgxGtVgqlCK)
   ============================================================================ */
const GlassFlipLoginDemo: React.FC = () => {
  const { tr } = useLanguage();
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [phase, setPhase] = useState<'idle' | 'loading' | 'tick' | 'flipped'>('idle');
  const timers = useRef<number[]>([]);

  const strength = useMemo(() => {
    let score = 0;
    if (password.length >= 4) score += 25;
    if (password.length >= 8) score += 25;
    if (/[A-Z0-9]/.test(password)) score += 25;
    if (/[^A-Za-z0-9]/.test(password)) score += 25;
    return score;
  }, [password]);

  const strengthLabel =
    strength === 0
      ? tr({ ar: 'اكتب كلمة سر', en: 'Type a password' })
      : strength <= 25
        ? tr({ ar: 'ضعيفة', en: 'Weak' })
        : strength <= 50
          ? tr({ ar: 'متوسطة', en: 'Fair' })
          : strength <= 75
            ? tr({ ar: 'قوية', en: 'Strong' })
            : tr({ ar: 'ممتازة', en: 'Bulletproof' });

  const strengthColor =
    strength <= 25 ? '#f87171' : strength <= 50 ? '#fbbf24' : strength <= 75 ? '#388bff' : '#34d399';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (phase !== 'idle') return;
    timers.current.forEach((id) => window.clearTimeout(id));
    timers.current = [];
    setPhase('loading');
    timers.current.push(
      window.setTimeout(() => {
        setPhase('tick');
        timers.current.push(window.setTimeout(() => setPhase('flipped'), 650));
      }, 850)
    );
  };

  const handleReplay = () => {
    timers.current.forEach((id) => window.clearTimeout(id));
    timers.current = [];
    setPhase('idle');
  };

  const displayName = name.trim() || tr({ ar: 'صديقنا', en: 'Friend' });

  return (
    <div className="ml-demo-panel ml-glass-login-panel">
      <div className="ml-flip-scene">
        <div className={`ml-flip-inner ${phase === 'flipped' ? 'is-flipped' : ''}`}>
          {/* FRONT */}
          <form className="ml-flip-face ml-flip-front" onSubmit={handleSubmit} aria-hidden={phase === 'flipped'}>
            <div className="ml-orb ml-orb-a" aria-hidden="true" />
            <div className="ml-orb ml-orb-b" aria-hidden="true" />
            <div className="ml-mini-title">
              <Sparkles size={15} color="#b79eff" />
              <span>{tr({ ar: 'تجربة دخول زجاجية (ديمو)', en: 'Glass Login Demo' })}</span>
            </div>

            <div className="float-field">
              <input
                id="ml-demo-name"
                type="text"
                className="field-control float-control"
                placeholder=" "
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
              <label htmlFor="ml-demo-name" className="float-label">
                {tr({ ar: 'اكتب اسمك', en: 'Your name' })}
              </label>
            </div>

            <div className="float-field ml-pw-wrap">
              <input
                id="ml-demo-pw"
                type={showPw ? 'text' : 'password'}
                className="field-control float-control"
                placeholder=" "
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <label htmlFor="ml-demo-pw" className="float-label">
                {tr({ ar: 'كلمة السر التجريبية', en: 'Demo password' })}
              </label>
              <button
                type="button"
                className="ml-eye-btn"
                onClick={() => setShowPw((v) => !v)}
                aria-label={showPw ? tr({ ar: 'إخفاء', en: 'Hide' }) : tr({ ar: 'إظهار', en: 'Show' })}
              >
                {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>

            <div className="ml-strength">
              <div className="ml-strength-head">
                <span>{strengthLabel}</span>
                <span className="mono">{strength}%</span>
              </div>
              <div className="ml-strength-track">
                <motion.div
                  className="ml-strength-fill"
                  animate={{ width: `${strength}%`, backgroundColor: strengthColor }}
                  transition={{ duration: 0.25 }}
                />
              </div>
            </div>

            <button
              type="submit"
              className={`morph-submit-btn ml-morph-btn ${phase === 'loading' ? 'state-submitting' : ''} ${phase === 'tick' ? 'state-success_tick' : ''}`}
              disabled={phase !== 'idle'}
            >
              {phase === 'idle' && <span>{tr({ ar: 'جرّب الـ Flip', en: 'Try the Flip' })}</span>}
              {phase === 'loading' && <span className="morph-spinner" aria-hidden="true" />}
              {phase === 'tick' && (
                <svg className="morph-check" viewBox="0 0 28 28" fill="none" aria-hidden="true">
                  <path d="M6.5 14.5L11.5 19.5L21.5 8.5" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              )}
            </button>
          </form>

          {/* BACK */}
          <div className="ml-flip-face ml-flip-back" aria-hidden={phase !== 'flipped'}>
            <div className="receipt-badge" style={{ width: 62, height: 62 }}>
              <Check size={28} />
            </div>
            <h4 className="ml-flip-back-title">
              {tr({ ar: `أهلًا يا ${displayName}!`, en: `Welcome, ${displayName}!` })}
            </h4>
            <p className="ml-flip-back-desc">
              {tr({
                ar: 'نفس الفكرة متطبقة فعليًا في نموذج طلب المشاريع بتاعنا — وبنقدر نركبها في موقعك أو لوحة عملائك.',
                en: 'This exact morph + 3D card flip powers our real inquiry form — ready to customize for your site.',
              })}
            </p>
            <button type="button" className="btn btn-secondary btn-sm" onClick={handleReplay}>
              <RotateCcw size={14} />
              <span>{tr({ ar: 'اقلب الكارت تاني', en: 'Flip back' })}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
   DEMO 3: GLASSY NAVIGATION TABS V5 (Inspired by @code.xr — DfUifHOTTjE)
   ============================================================================ */
const glassTabs = [
  {
    id: 'home',
    icon: Home,
    label: { ar: 'الرئيسية', en: 'Home' },
    title: { ar: 'انتقال سائل بإضاءة زرقاء', en: 'Liquid Glow Transition' },
    desc: {
      ar: 'مؤشر زجاجي متحرك ينساب بين التبويبات بفيزياء Spring وإضاءة Cobalt خافتة.',
      en: 'A frosted sliding pill powered by spring physics and a subtle cobalt halo.',
    },
    metric: '60 fps',
  },
  {
    id: 'layers',
    icon: Layers,
    label: { ar: 'المكونات', en: 'Systems' },
    title: { ar: 'طبقات UI قابلة للتخصيص', en: 'Modular UI Layers' },
    desc: {
      ar: 'كل أيقونة وتبويب بيتكيف مع هوية البراند واتجاه اللغة عربي RTL أو إنجليزي LTR.',
      en: 'Every tab, glow, and icon adapts seamlessly to brand colors and RTL/LTR.',
    },
    metric: 'RTL + LTR',
  },
  {
    id: 'stats',
    icon: BarChart3,
    label: { ar: 'البيانات', en: 'Metrics' },
    title: { ar: 'مناسب للوحات التحكم', en: 'Dashboard Ready' },
    desc: {
      ar: 'مثالي لتطبيقات الويب، الـ SaaS، والمنصات الداخلية عشان التنقل يبقى سريع وواضح.',
      en: 'Built for SaaS workspaces, customer portals, and interactive analytics suites.',
    },
    metric: '< 12 ms',
  },
  {
    id: 'shield',
    icon: ShieldCheck,
    label: { ar: 'الأمان', en: 'Secure' },
    title: { ar: 'متجاوب ومُختبر على الموبايل', en: 'Accessible & Responsive' },
    desc: {
      ar: 'دعم كامل للوحة المفاتيح وقارئات الشاشة ومقاسات الشاشات الصغيرة بدون أي قص.',
      en: 'Full keyboard focus states, aria-selected roles, and clean mobile wrapping.',
    },
    metric: 'WCAG AA',
  },
];

const GlassyTabsDemo: React.FC = () => {
  const { tr } = useLanguage();
  const [active, setActive] = useState(glassTabs[0].id);
  const current = glassTabs.find((t) => t.id === active) ?? glassTabs[0];

  return (
    <div className="ml-demo-panel ml-tabs-panel">
      <div className="ml-glass-dock" role="tablist" aria-label={tr({ ar: 'تبويبات زجاجية', en: 'Glassy tabs' })}>
        {glassTabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = tab.id === active;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              className={`ml-glass-tab ${isActive ? 'active' : ''}`}
              onClick={() => setActive(tab.id)}
            >
              {isActive && (
                <motion.span
                  layoutId="ml-glass-tab-pill"
                  className="ml-glass-tab-pill"
                  transition={{ type: 'spring', stiffness: 420, damping: 30 }}
                />
              )}
              <Icon size={16} className="ml-glass-tab-icon" />
              <span>{tr(tab.label)}</span>
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={current.id}
          className="ml-tabs-preview"
          initial={{ opacity: 0, y: 10, scale: 0.985 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -8, scale: 0.985 }}
          transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="ml-tabs-metric mono" dir="ltr">{current.metric}</span>
          <h4>{tr(current.title)}</h4>
          <p>{tr(current.desc)}</p>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

/* ============================================================================
   DEMO 4: LIVING ANIMATED CHARTS (Inspired by @uiximran — DhXmjpEADmv)
   ============================================================================ */
const CHART_SETS = [
  {
    bars: [62, 84, 48, 92, 71, 56, 79],
    rings: [45, 72, 88],
    candles: [
      { l: 18, h: 72, o: 32, c: 58 },
      { l: 26, h: 86, o: 54, c: 76 },
      { l: 38, h: 74, o: 68, c: 46 },
      { l: 34, h: 90, o: 48, c: 82 },
      { l: 50, h: 94, o: 78, c: 62 },
    ],
    bubbles: [
      { x: 24, y: 40, r: 16 },
      { x: 52, y: 28, r: 22 },
      { x: 78, y: 54, r: 14 },
      { x: 40, y: 72, r: 12 },
    ],
  },
  {
    bars: [42, 66, 94, 58, 88, 76, 61],
    rings: [68, 52, 95],
    candles: [
      { l: 20, h: 64, o: 48, c: 30 },
      { l: 24, h: 80, o: 34, c: 66 },
      { l: 42, h: 88, o: 60, c: 78 },
      { l: 48, h: 96, o: 74, c: 90 },
      { l: 36, h: 84, o: 78, c: 52 },
    ],
    bubbles: [
      { x: 30, y: 60, r: 20 },
      { x: 64, y: 34, r: 15 },
      { x: 80, y: 68, r: 18 },
      { x: 44, y: 26, r: 11 },
    ],
  },
  {
    bars: [78, 52, 70, 64, 96, 82, 90],
    rings: [82, 64, 45],
    candles: [
      { l: 30, h: 82, o: 42, c: 70 },
      { l: 40, h: 92, o: 66, c: 54 },
      { l: 28, h: 74, o: 52, c: 68 },
      { l: 48, h: 95, o: 66, c: 88 },
      { l: 58, h: 98, o: 84, c: 72 },
    ],
    bubbles: [
      { x: 20, y: 28, r: 13 },
      { x: 48, y: 56, r: 24 },
      { x: 76, y: 30, r: 17 },
      { x: 72, y: 74, r: 12 },
    ],
  },
];

const CHART_PALETTES = [
  { id: 'violet', label: { ar: 'بنفسجي', en: 'Violet' }, primary: '#8055ff', secondary: '#388bff', tertiary: '#34d399' },
  { id: 'cobalt', label: { ar: 'أزرق', en: 'Cobalt' }, primary: '#388bff', secondary: '#34d399', tertiary: '#fbbf24' },
  { id: 'emerald', label: { ar: 'أخضر', en: 'Emerald' }, primary: '#34d399', secondary: '#388bff', tertiary: '#8055ff' },
];

const LivingChartsDemo: React.FC = () => {
  const { tr } = useLanguage();
  const [setIdx, setSetIdx] = useState(0);
  const [palIdx, setPalIdx] = useState(0);
  const data = CHART_SETS[setIdx];
  const palette = CHART_PALETTES[palIdx];
  const ringColors = [palette.primary, palette.secondary, palette.tertiary];

  return (
    <div className="ml-demo-panel ml-charts-panel">
      <div className="ml-charts-toolbar">
        <button
          type="button"
          className="btn btn-secondary btn-sm"
          onClick={() => setSetIdx((i) => (i + 1) % CHART_SETS.length)}
        >
          <RefreshCw size={14} />
          <span>{tr({ ar: 'تحديث الأرقام', en: 'Morph data' })}</span>
        </button>

        <div className="ml-palette-dots" role="group" aria-label={tr({ ar: 'موجة الألوان', en: 'Color wave' })}>
          {CHART_PALETTES.map((p, idx) => (
            <button
              key={p.id}
              type="button"
              className={`ml-palette-btn ${palIdx === idx ? 'active' : ''}`}
              onClick={() => setPalIdx(idx)}
              style={{ background: p.primary }}
              aria-label={tr(p.label)}
              title={tr(p.label)}
            />
          ))}
        </div>
      </div>

      <div className="ml-charts-grid">
        {/* 1. Animated Equalizer Bars */}
        <div className="ml-chart-card">
          <div className="ml-chart-label">
            <span>{tr({ ar: 'أعمدة ديناميكية', en: 'Live Bars' })}</span>
            <span className="mono">{Math.max(...data.bars)}%</span>
          </div>
          <div className="ml-bars-wrap">
            {data.bars.map((val, idx) => (
              <motion.div
                key={idx}
                className="ml-bar"
                animate={{
                  height: `${val}%`,
                  backgroundColor: idx % 2 === 0 ? palette.primary : palette.secondary,
                }}
                transition={{ type: 'spring', stiffness: 180, damping: 18, delay: idx * 0.03 }}
                title={`${val}%`}
              />
            ))}
          </div>
        </div>

        {/* 2. Exact-Ratio Concentric Rings */}
        <div className="ml-chart-card">
          <div className="ml-chart-label">
            <span>{tr({ ar: 'حلقات دقيقة النسبة', en: 'Exact Rings' })}</span>
            <span className="mono" dir="ltr">{data.rings.join(' / ')}%</span>
          </div>
          <svg viewBox="0 0 120 120" className="ml-rings-svg" aria-hidden="true">
            {data.rings.map((pct, idx) => {
              const r = 46 - idx * 11;
              const c = 2 * Math.PI * r;
              const target = c - (c * pct) / 100;
              return (
                <g key={idx}>
                  <circle cx="60" cy="60" r={r} fill="none" stroke="rgba(245,246,252,0.08)" strokeWidth="6" />
                  <motion.circle
                    cx="60"
                    cy="60"
                    r={r}
                    fill="none"
                    stroke={ringColors[idx]}
                    strokeWidth="6"
                    strokeLinecap="round"
                    strokeDasharray={c}
                    initial={false}
                    animate={{ strokeDashoffset: target }}
                    transition={{ type: 'spring', stiffness: 120, damping: 20 }}
                    transform="rotate(-90 60 60)"
                  />
                </g>
              );
            })}
            <text x="60" y="64" textAnchor="middle" fill="#f5f6fc" fontSize="14" fontWeight="700" className="mono">
              {data.rings[0]}%
            </text>
          </svg>
        </div>

        {/* 3. Animated Candlestick Pulse */}
        <div className="ml-chart-card">
          <div className="ml-chart-label">
            <span>{tr({ ar: 'شموع تحليلية', en: 'Candlesticks' })}</span>
            <TrendingUp size={14} color={palette.tertiary} />
          </div>
          <svg viewBox="0 0 160 100" className="ml-candles-svg" aria-hidden="true">
            {data.candles.map((cd, idx) => {
              const x = 20 + idx * 30;
              const bull = cd.c >= cd.o;
              const yTop = 100 - Math.max(cd.o, cd.c);
              const bodyH = Math.max(6, Math.abs(cd.c - cd.o));
              const fill = bull ? palette.tertiary : palette.primary;
              return (
                <g key={idx}>
                  <motion.line
                    x1={x}
                    x2={x}
                    animate={{ y1: 100 - cd.h, y2: 100 - cd.l, stroke: fill }}
                    transition={{ type: 'spring', stiffness: 150, damping: 18 }}
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                  <motion.rect
                    x={x - 7}
                    width="14"
                    rx="3"
                    animate={{ y: yTop, height: bodyH, fill }}
                    transition={{ type: 'spring', stiffness: 150, damping: 18 }}
                  />
                </g>
              );
            })}
          </svg>
        </div>

        {/* 4. Regrouping Bubble Cluster */}
        <div className="ml-chart-card">
          <div className="ml-chart-label">
            <span>{tr({ ar: 'تجمع فقاعات حي', en: 'Bubble Cluster' })}</span>
            <span className="mono" dir="ltr">4 nodes</span>
          </div>
          <svg viewBox="0 0 100 100" className="ml-bubbles-svg" aria-hidden="true">
            {data.bubbles.map((b, idx) => (
              <motion.circle
                key={idx}
                animate={{
                  cx: b.x,
                  cy: b.y,
                  r: b.r,
                  fill: ringColors[idx % ringColors.length],
                }}
                fillOpacity="0.82"
                transition={{ type: 'spring', stiffness: 130, damping: 16 }}
              />
            ))}
          </svg>
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
   DEMO 5: 3D SPOTLIGHT BENTO CARDS (Linear / Aceternity UI / Stripe style)
   ============================================================================ */
const bentoItems = [
  {
    icon: Zap,
    title: { ar: 'إضاءة تتبع الماوس', en: 'Pointer Spotlight' },
    desc: { ar: 'توهّج ناعم يمشي مع المؤشر على الديسكتوب ويخفّف نفسه على الموبايل.', en: 'Smooth glow follows desktop cursor while staying lean on mobile.' },
    tag: 'Desktop Rich',
  },
  {
    icon: Layers,
    title: { ar: 'ميل ثلاثي الأبعاد', en: '3D Perspective Tilt' },
    desc: { ar: 'كروت بتميل بفيزياء Spring حقيقية مع لمعة ضوء على السطح.', en: 'Cards tilt with spring inertia and subtle surface glare.' },
    tag: 'Spring Physics',
  },
  {
    icon: ShieldCheck,
    title: { ar: 'أداء بدون بطء', en: 'Zero Layout Shift' },
    desc: { ar: 'مبنية على transform وopacity فقط لتظل 60fps في كل الشاشات.', en: 'Pure GPU-composited transforms for crisp 60fps playback.' },
    tag: 'GPU Only',
  },
  {
    icon: Sparkles,
    title: { ar: 'RTL و LTR متكامل', en: 'Native RTL / LTR' },
    desc: { ar: 'متوافقة مع المواقع العربية والإنجليزية بنفس السلاسة.', en: 'Balanced geometry across Arabic and English interfaces.' },
    tag: 'Bilingual',
  },
];

const BentoTiltDemo: React.FC = () => {
  const { tr } = useLanguage();
  return (
    <div className="ml-demo-panel">
      <div className="ml-bento-grid">
        {bentoItems.map((item) => {
          const Icon = item.icon;
          return (
            <TiltCard key={item.tag} className="ml-bento-card" maxTilt={8}>
              <div className="ml-bento-top">
                <span className="ml-bento-icon"><Icon size={17} /></span>
                <span className="tech-tag">{item.tag}</span>
              </div>
              <h4>{tr(item.title)}</h4>
              <p>{tr(item.desc)}</p>
            </TiltCard>
          );
        })}
      </div>
    </div>
  );
};

/* ============================================================================
   DEMO 6: KINETIC CIPHER TEXT & MAGNETIC DOCK (GSAP / Magic UI style)
   ============================================================================ */
const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%';
const TARGET_PHRASES = [
  { ar: 'نبني تجربة رقمية تلفت النظر', en: 'CRAFTED FOR MOTION' },
  { ar: 'أداء سريع وحركة سلسة', en: 'SPEED MEETS POLISH' },
  { ar: 'مصمم مخصوص لبراندك', en: 'BUILT FOR YOUR BRAND' },
];

const KineticLabDemo: React.FC = () => {
  const { lang, tr } = useLanguage();
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [display, setDisplay] = useState(TARGET_PHRASES[0][lang]);
  const [scrambling, setScrambling] = useState(false);

  const runScramble = () => {
    const nextIdx = (phraseIdx + 1) % TARGET_PHRASES.length;
    setPhraseIdx(nextIdx);
    const target = TARGET_PHRASES[nextIdx][lang];
    setScrambling(true);
    let tick = 0;
    const total = Math.max(12, target.length);
    const timer = window.setInterval(() => {
      tick += 1;
      const out = target
        .split('')
        .map((ch, idx) => {
          if (ch === ' ') return ' ';
          if (idx < (tick / total) * target.length) return ch;
          return lang === 'ar'
            ? ['✦', '◈', '◆', '•', '✧'][Math.floor(Math.random() * 5)]
            : GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        })
        .join('');
      setDisplay(out);
      if (tick >= total) {
        window.clearInterval(timer);
        setDisplay(target);
        setScrambling(false);
      }
    }, 34);
  };

  return (
    <div className="ml-demo-panel ml-kinetic-panel">
      <div className="ml-shimmer-card">
        <div className="ml-kinetic-output" aria-live="polite">
          {display === TARGET_PHRASES[phraseIdx][lang] || scrambling ? display : TARGET_PHRASES[phraseIdx][lang]}
        </div>
        <button type="button" className="btn btn-primary btn-sm" onClick={runScramble} disabled={scrambling}>
          <Wand2 size={15} />
          <span>{tr({ ar: 'شغّل تأثير فك التشفير', en: 'Trigger Cipher Reveal' })}</span>
        </button>
      </div>

      <div className="ml-magnetic-dock" aria-label={tr({ ar: 'أزرار مغناطيسية', en: 'Magnetic buttons' })}>
        <MagneticButton strength={0.32}>
          <button type="button" className="ml-dock-btn"><Zap size={18} /><span>Speed</span></button>
        </MagneticButton>
        <MagneticButton strength={0.32}>
          <button type="button" className="ml-dock-btn"><Sparkles size={18} /><span>Motion</span></button>
        </MagneticButton>
        <MagneticButton strength={0.32}>
          <button type="button" className="ml-dock-btn"><ShieldCheck size={18} /><span>Secure</span></button>
        </MagneticButton>
      </div>
    </div>
  );
};

/* ============================================================================
   MAIN MOTION LAB SHOWCASE
   ============================================================================ */
interface DemoMeta {
  id: MotionDemoId;
  badge: { ar: string; en: string };
  title: { ar: string; en: string };
  desc: { ar: string; en: string };
  sourceTag: string;
  render: () => React.ReactNode;
}

const DEMO_LIST: DemoMeta[] = [
  {
    id: 'vault-otp',
    badge: { ar: 'الأكثر طلبًا', en: 'Featured' },
    title: { ar: 'خزنة OTP بعجلة دوّارة وأقفال', en: 'Bank Vault OTP Dial' },
    desc: {
      ar: 'كل رقم يلف العجلة وينوّر سدس الحلقة — الكود الغلط يقفلها بالأحمر والصح يفتح الأبواب.',
      en: 'Every digit spins the dial and lights 1/6 of the ring — wrong jams red, right retracts bolts and splits doors open.',
    },
    sourceTag: 'Vault Interaction',
    render: () => <VaultOtpDemo />,
  },
  {
    id: 'glass-flip',
    badge: { ar: 'نموذج 3D', en: '3D Flip' },
    title: { ar: 'كارت زجاجي + زر يتحول لصح + Flip', en: 'Glassmorphic Card Flip' },
    desc: {
      ar: 'حقول بـ floating labels ومؤشر قوة، وزر ينطوي لدائرة تحميل ثم علامة صح ويقلب الكارت ثلاثي الأبعاد.',
      en: 'Floating labels, live strength bar, morphing submit button, emerald tick, and full 3D flip greeting.',
    },
    sourceTag: 'Glassmorphism',
    render: () => <GlassFlipLoginDemo />,
  },
  {
    id: 'living-charts',
    badge: { ar: 'بيانات حية', en: 'Data Viz' },
    title: { ar: 'رسوم بيانية تتحرك بدقة أرقامها', en: 'Living Animated Charts' },
    desc: {
      ar: 'أعمدة، حلقات بنسب مطابقة 100%، شموع تحليلية، وفقاعات تعيد ترتيب نفسها مع تغيير الألوان.',
      en: 'Bars, exact-ratio rings, candlesticks, and regrouping bubble clusters with a rolling color palette.',
    },
    sourceTag: 'Dashboard Motion',
    render: () => <LivingChartsDemo />,
  },
  {
    id: 'glass-tabs',
    badge: { ar: 'تنقل V5', en: 'Nav V5' },
    title: { ar: 'تبويبات زجاجية بتوهج أزرق سائل', en: 'Glassy Navigation Tabs V5' },
    desc: {
      ar: 'مؤشر زجاجي متحرك ينساب بين الأقسام بإحساس Spring ناعم — مطبق فعليًا أيضًا في شريط التنقل فوق.',
      en: 'Frosted sliding pill with spring physics and glowing cobalt accent — also live inside our site Navbar.',
    },
    sourceTag: 'Glass UI',
    render: () => <GlassyTabsDemo />,
  },
  {
    id: 'bento-tilt',
    badge: { ar: 'ديسكتوب 3D', en: '3D Tilt' },
    title: { ar: 'شبكة Bento بإضاءة وميل ثلاثي الأبعاد', en: 'Spotlight & 3D Tilt Bento' },
    desc: {
      ar: 'كروت بتتفاعل مع المؤشر وتميل على الديسكتوب، مع نسخة خفيفة وسريعة جدًا على الموبايل.',
      en: 'Pointer-tracking spotlight border and spring 3D tilt on desktop; automatically simplified on mobile.',
    },
    sourceTag: 'Linear / Aceternity',
    render: () => <BentoTiltDemo />,
  },
  {
    id: 'kinetic-lab',
    badge: { ar: 'تفاعل', en: 'Kinetic' },
    title: { ar: 'فك تشفير النصوص + أزرار مغناطيسية', en: 'Cipher Text & Magnetic Dock' },
    desc: {
      ar: 'نصوص حركية + كارت بحدود لامعة متحركة + أزرار تنجذب لمؤشر الماوس على الكمبيوتر.',
      en: 'Scramble headline decoder, animated shimmer border card, and spring-powered magnetic buttons.',
    },
    sourceTag: 'GSAP / Magic UI',
    render: () => <KineticLabDemo />,
  },
];

export const MotionLab: React.FC<MotionLabProps> = ({ compact = false }) => {
  const { tr } = useLanguage();
  const { tier } = useMotionTier();
  const [selectedId, setSelectedId] = useState<MotionDemoId>('vault-otp');

  const compactIds: MotionDemoId[] = ['vault-otp', 'glass-flip', 'living-charts'];
  const shown = compact ? DEMO_LIST.filter((d) => compactIds.includes(d.id)) : DEMO_LIST;
  const activeDemo = shown.find((d) => d.id === selectedId) ?? shown[0];

  return (
    <div className="motion-lab-wrap" id="motion-lab">
      <div className="ml-tier-banner">
        <span className="ml-tier-dot" data-tier={tier} aria-hidden="true" />
        <span>
          {tier === 'desktop'
            ? tr({
                ar: 'وضع الديسكتوب مفعّل: بتشوف الآن كل الأنيميشن الكامل (إضاءة ماوس + ميل 3D + جزيئات خلفية + فيزياء Spring)',
                en: 'Desktop rich motion active: full cursor spotlights, 3D tilt, neural canvas & spring physics',
              })
            : tier === 'reduced'
              ? tr({
                  ar: 'وضع تقليل الحركة مفعّل احترامًا لإعدادات جهازك',
                  en: 'Reduced motion mode active per your device preference',
                })
              : tr({
                  ar: 'نسخة الموبايل الخفيفة مفعّلة لسرعة الأداء — افتح من كمبيوتر عشان تشوف كل مؤثرات الماوس والـ 3D الكاملة!',
                  en: 'Light mobile motion active for smooth speed — open on desktop to enjoy full cursor & 3D effects',
                })}
        </span>
      </div>

      {compact ? (
        <div className="ml-compact-shell">
          <div className="ml-compact-tabs" role="tablist" aria-label={tr({ ar: 'اختيار ديمو الحركة', en: 'Select motion demo' })}>
            {shown.map((demo) => (
              <button
                key={demo.id}
                type="button"
                role="tab"
                aria-selected={activeDemo.id === demo.id}
                className={`ml-compact-tab ${activeDemo.id === demo.id ? 'active' : ''}`}
                onClick={() => setSelectedId(demo.id)}
              >
                {activeDemo.id === demo.id && (
                  <motion.span
                    layoutId="ml-compact-tab-bg"
                    className="ml-compact-tab-bg"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  />
                )}
                <span>{tr(demo.title)}</span>
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeDemo.id}
              className="ml-compact-stage"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            >
              {activeDemo.render()}
              <div className="ml-card-footer">
                <p>{tr(activeDemo.desc)}</p>
                <div className="ml-card-actions">
                  <Link
                    to={`/contact?service=ui-ux-design&effect=${encodeURIComponent(activeDemo.id)}`}
                    className="btn btn-primary btn-sm"
                  >
                    <span>{tr({ ar: 'اطلب الحركة دي لموقعك', en: 'Request this effect' })}</span>
                    <ArrowRight size={15} className="arrow-flip" aria-hidden="true" />
                  </Link>
                  <Link to="/portfolio#motion-lab" className="btn btn-secondary btn-sm">
                    <span>{tr({ ar: 'شاهد كل الـ 6 تجارب', en: 'View all 6 demos' })}</span>
                  </Link>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      ) : (
        <div className="ml-full-grid">
          {shown.map((demo) => (
            <article key={demo.id} className="ml-showcase-card" id={`demo-${demo.id}`}>
              <header className="ml-card-head">
                <div className="ml-card-badges">
                  <span className="concept-tag">
                    <span className="concept-tag-dot" />
                    {tr(demo.badge)}
                  </span>
                  <span className="tech-tag">{demo.sourceTag}</span>
                </div>
                <h3>{tr(demo.title)}</h3>
                <p>{tr(demo.desc)}</p>
              </header>

              {demo.render()}

              <div className="ml-card-cta-row">
                <span className="ml-card-note">
                  {tr({
                    ar: 'نقدر ننفذ الحركة دي مخصصة بنفس ألوان موقعك.',
                    en: 'Ready to customize for your brand and website.',
                  })}
                </span>
                <Link
                  to={`/contact?service=ui-ux-design&effect=${encodeURIComponent(demo.id)}`}
                  className="btn btn-primary btn-sm"
                >
                  <span>{tr({ ar: 'اطلبها في موقعك', en: 'Build this for me' })}</span>
                  <ArrowRight size={14} className="arrow-flip" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
};
