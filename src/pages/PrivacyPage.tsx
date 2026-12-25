import React from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import { PageMeta } from '../components/PageMeta';

export const PrivacyPage: React.FC = () => {
  const { tr } = useLanguage();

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
                en: 'When you submit a project request, we collect your name, email, phone/WhatsApp, country, and project description solely to prepare a relevant technical response or quote.',
              },
            },
            {
              t: { ar: '2. كيفية استخدام البيانات', en: '2. How information is used' },
              b: {
                ar: 'تُستخدم البيانات حصريًا للتواصل معك بشأن مشروعك، ولا يتم بيعها أو مشاركتها مع أطراف تسويقية خارجية. يتم تمرير الطلب عبر خدمات الإرسال المُفعّلة من قِبَل مالك الموقع فقط (مثل Resend أو Telegram أو Cloudflare KV عند تهيئتها).',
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
                ar: 'تُقدَّم الصفحات عبر اتصال HTTPS مع رؤوس أمان HTTP قياسية وتحقق من المدخلات على الواجهة والخادم وحقل Honeypot لمكافحة الرسائل الآلية المزعجة.',
                en: 'Pages are served over HTTPS with standard HTTP security headers, client and server-side input validation, and honeypot spam protection.',
              },
            },
            {
              t: { ar: '5. حقوقك', en: '5. Your rights' },
              b: {
                ar: 'يمكنك طلب تحديث أو حذف بيانات استفسارك في أي وقت عبر قناة التواصل الرسمية المُعدّة للموقع بمجرد تفعيلها.',
                en: 'You may request correction or deletion of any submitted inquiry details at any time through the site owner’s configured contact channel.',
              },
            },
          ].map((sec, idx) => (
            <article key={idx} style={{ borderBottom: '1px solid var(--border)', paddingBottom: '1.6rem' }}>
              <h2 style={{ fontSize: '1.3rem', marginBottom: '0.65rem' }}>{tr(sec.t)}</h2>
              <p style={{ color: 'var(--text-muted)', lineHeight: 1.8 }}>{tr(sec.b)}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
};
