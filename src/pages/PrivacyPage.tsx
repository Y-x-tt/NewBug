import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../i18n/LanguageContext';
import { siteConfig, getMailtoUrl } from '../config/site';
import { PageMeta } from '../components/PageMeta';

export const PrivacyPage: React.FC = () => {
  const { tr } = useLanguage();
  const mailUrl = getMailtoUrl(tr({ ar: 'طلب بخصوص بيانات الخصوصية — NewBug', en: 'Privacy Data Request — NewBug' }));

  return (
    <>
      <PageMeta
        title={{ ar: 'سياسة الخصوصية — NewBug', en: 'Privacy Policy — NewBug' }}
        description={{
          ar: 'كيف تتعامل NewBug مع بيانات نماذج الاستفسار والتواصل وحماية الخصوصية.',
          en: 'How NewBug handles inquiry data, minimizes personal collection, and protects user privacy.',
        }}
      />

      <section className="page-hero">
        <div className="container">
          <div className="section-eyebrow">
            {tr({ ar: 'الخصوصية والشفافية', en: 'Privacy & Transparency' })}
          </div>
          <h1 className="page-hero-title">
            {tr({ ar: 'سياسة الخصوصية', en: 'Privacy Policy' })}
          </h1>
          <p className="section-subtitle">
            {tr({
              ar: 'نجمع فقط الحد الأدنى من البيانات اللازمة لفهم طلب مشروعك والتواصل معك بخصوصه.',
              en: 'We collect only the minimum information required to understand and respond to your project inquiry.',
            })}
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: '820px', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          {[
            {
              t: { ar: '1. البيانات التي يتم جمعها', en: '1. Information we collect' },
              b: {
                ar: 'عند إرسال نموذج طلب مشروع، نطلب الاسم، البريد الإلكتروني، رقم التواصل، الدولة، ووصف المشروع فقط بهدف مراجعة الطلب والرد بعرض فني أو سعر مناسب. لا نطلب أرقام بطاقات بنكية أو كلمات مرور.',
                en: 'When you submit a project request, we collect your name, email, phone/WhatsApp, country, and project description solely to prepare a relevant technical response or quote. We never ask for card numbers or passwords.',
              },
            },
            {
              t: { ar: '2. كيفية استخدام البيانات', en: '2. How information is used' },
              b: {
                ar: 'تُستخدم البيانات حصريًا للتواصل معك بشأن مشروعك، ولا يتم بيعها أو مشاركتها مع أطراف تسويقية خارجية. يتم تمرير الطلب عبر خدمات الإرسال المُفعّلة من قِبَل مالك الموقع فقط (مثل Resend أو Telegram أو Cloudflare KV عند تهيئتها على الاستضافة).',
                en: 'Inquiry data is used solely to reply to your project request and is never sold to marketing brokers. Messages are forwarded strictly to the delivery channels configured by the site owner (such as Resend, Telegram, or Cloudflare KV).',
              },
            },
            {
              t: { ar: '3. التخزين المحلي (Local Storage)', en: '3. Local browser storage' },
              b: {
                ar: 'يستخدم الموقع مفتاحًا بسيطًا في localStorage لحفظ اختيار اللغة المفضل لديك (ar أو en) حتى تظل الصفحات باللغة نفسها أثناء التنقل. لا يعتمد الموقع على ملفات تتبع إعلانية افتراضيًا.',
                en: 'This site stores a single preference key in localStorage to remember your chosen display language (ar or en). No advertising trackers are enabled by default.',
              },
            },
            {
              t: { ar: '4. الأمان والحماية من السبام', en: '4. Security & spam protection' },
              b: {
                ar: 'تُقدَّم الصفحات عبر اتصال HTTPS مع رؤوس أمان HTTP قياسية وسياسة أمان محتوى (CSP)، وتحقق من المدخلات على الواجهة والخادم، وحماية ضد الحمولات الكبيرة وحقل Honeypot لمكافحة الرسائل الآلية المزعجة.',
                en: 'Pages are served over HTTPS with strict HTTP security headers and Content Security Policy (CSP), client and server-side input validation, payload size limits, and honeypot spam protection.',
              },
            },
          ].map((sec, idx) => (
            <article key={idx} style={{ borderBottom: '1px solid var(--border)', paddingBottom: '1.6rem' }}>
              <h2 style={{ fontSize: '1.3rem', marginBottom: '0.65rem' }}>{tr(sec.t)}</h2>
              <p style={{ color: 'var(--text-muted)', lineHeight: 1.8 }}>{tr(sec.b)}</p>
            </article>
          ))}

          <article style={{ borderBottom: '1px solid var(--border)', paddingBottom: '1.6rem' }}>
            <h2 style={{ fontSize: '1.3rem', marginBottom: '0.65rem' }}>
              {tr({ ar: '5. حقوقك والتواصل بخصوص بياناتك', en: '5. Your rights & privacy contact' })}
            </h2>
            <p style={{ color: 'var(--text-muted)', lineHeight: 1.8 }}>
              {tr({
                ar: 'يمكنك طلب الاطلاع على بيانات استفسارك أو تصحيحها أو حذفها في أي وقت عبر مراسلتنا مباشرة على البريد الإلكتروني ',
                en: 'You may request access, correction, or deletion of any submitted inquiry details at any time by emailing us at ',
              })}
              {mailUrl ? (
                <a
                  href={mailUrl}
                  className="ltr-inline"
                  style={{ color: 'var(--blue)', textDecoration: 'underline', overflowWrap: 'anywhere' }}
                >
                  {siteConfig.contact.email}
                </a>
              ) : null}
              {tr({ ar: ' أو من خلال ', en: ' or via our ' })}
              <Link to="/contact" style={{ color: 'var(--blue)', textDecoration: 'underline' }}>
                {tr({ ar: 'صفحة التواصل', en: 'Contact page' })}
              </Link>
              .
            </p>
          </article>
        </div>
      </section>
    </>
  );
};
