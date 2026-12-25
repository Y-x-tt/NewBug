import type { BiText } from '../i18n/LanguageContext';

export type PortfolioCategory = 'restaurant' | 'fitness' | 'ecommerce' | 'clinic' | 'dashboard';

export interface CaseStudy {
  slug: string;
  index: string;
  category: PortfolioCategory;
  categoryLabel: BiText;
  isConcept: true;
  title: BiText;
  tagline: BiText;
  shortDesc: BiText;
  image: string;
  imageAlt: BiText;
  technologies: string[];
  featuredWide?: boolean;
  objective: BiText;
  challenge: BiText;
  solution: BiText;
  highlights: { ar: string[]; en: string[] };
  outcome: BiText;
  relatedServiceId: string;
}

export const portfolioCategories: { id: 'all' | PortfolioCategory; label: BiText }[] = [
  { id: 'all', label: { ar: 'كل المفاهيم', en: 'All Concepts' } },
  { id: 'restaurant', label: { ar: 'مطاعم', en: 'Restaurants' } },
  { id: 'ecommerce', label: { ar: 'متاجر إلكترونية', en: 'E-commerce' } },
  { id: 'clinic', label: { ar: 'عيادات', en: 'Clinics' } },
  { id: 'fitness', label: { ar: 'لياقة ونوادي', en: 'Fitness' } },
  { id: 'dashboard', label: { ar: 'لوحات تحكم', en: 'Dashboards' } },
];

export const caseStudies: CaseStudy[] = [
  {
    slug: 'saffron-ember-restaurant',
    index: '01',
    category: 'restaurant',
    categoryLabel: { ar: 'مطاعم وضيافة', en: 'Restaurant & Hospitality' },
    isConcept: true,
    featuredWide: true,
    title: {
      ar: 'Saffron & Ember — تجربة مطعم رقمية',
      en: 'Saffron & Ember — Fine Dining Experience',
    },
    tagline: {
      ar: 'مفهوم تصميمي وتفاعلي لموقع مطعم شرقي معاصر مع منيو رقمي وحجز طاولات',
      en: 'Interactive concept website for a contemporary Middle Eastern dining brand',
    },
    shortDesc: {
      ar: 'تصور عرض تجريبي يجمع بين تصوير الأطباق الداكن الفاخر، منيو رقمي سريع الاستجابة، وتدفق حجز طاولات مختصر من الهاتف.',
      en: 'A demonstration concept uniting moody culinary photography, a mobile-first digital menu, and a concise table booking panel.',
    },
    image: '/images/restaurant-concept.jpg',
    imageAlt: {
      ar: 'نموذج تصور تصميمي لموقع مطعم Saffron & Ember',
      en: 'Design concept mockup for Saffron & Ember restaurant website',
    },
    technologies: ['React', 'TypeScript', 'CSS Modules', 'Responsive Menu UX', 'Reservation UI'],
    objective: {
      ar: 'عرض كيف يمكن لمطعم راقٍ أن يعكس أجواءه الفعلية رقميًا، مع تمكين الضيف من تصفح المنيو وحجز طاولة في ثوانٍ بدون مشتتات.',
      en: 'Demonstrate how a hospitality brand can translate its in-person atmosphere online while letting guests scan dishes and reserve a table effortlessly.',
    },
    challenge: {
      ar: 'كثير من مواقع المطاعم إما تعتمد على ملفات PDF ثقيلة يصعب تصفحها على الهاتف، أو تخفي زر الحجز والفروع وسط تفاصيل بصرية مزدحمة.',
      en: 'Restaurant websites often rely on sluggish PDF menus or bury reservation controls and hours beneath cluttered layouts.',
    },
    solution: {
      ar: 'تصميم واجهة تحريرية داكنة تبرز الأطباق الرئيسية، مع لوحة حجز مدمجة فوق المشهد الافتتاحي، وتقسيم واضح لقائمة التذوق والأصناف والفروع.',
      en: 'An editorial dark interface framing signature dishes beside an anchored reservation module, structured tasting highlights, and scannable mobile navigation.',
    },
    highlights: {
      ar: [
        'لوحة حجز سريعة لاختيار عدد الضيوف والتاريخ والوقت',
        'شريط أبرز أطباق قائمة التذوق بتباين لوني مريح',
        'هيكلة جاهزة للتحول إلى منيو QR تفاعلي متعدد الفروع',
        'جاهزية كاملة لدعم العربية والإنجليزية',
      ],
      en: [
        'Inline reservation module for guests, date, and time selection',
        'High-contrast tasting menu strip',
        'Structure adaptable into a multi-branch QR digital menu',
        'Built with bilingual RTL/LTR layout readiness',
      ],
    },
    outcome: {
      ar: 'نموذج عرض داخلي (Concept Demo) يُظهر قدرة NewBug على الجمع بين الإخراج الفني والوضوح الوظيفي لقطاع المطاعم — دون تمثيل عميل فعلي أو بيانات تشغيلية مختلقة.',
      en: 'An internal concept demo showcasing how NewBug pairs art direction with practical hospitality usability — not a commissioned client site or fabricated result.',
    },
    relatedServiceId: 'restaurant-solutions',
  },
  {
    slug: 'madar-ecommerce',
    index: '02',
    category: 'ecommerce',
    categoryLabel: { ar: 'تجارة إلكترونية', en: 'E-commerce' },
    isConcept: true,
    title: {
      ar: 'MADAR — متجر منتجات تصميم صناعي',
      en: 'MADAR — Minimalist Flagship Store',
    },
    tagline: {
      ar: 'تصور متجر إلكتروني يوازن بين وضوح المنتج وسلاسة السلة',
      en: 'A flagship e-commerce concept emphasizing product clarity and crisp cart flow',
    },
    shortDesc: {
      ar: 'عرض تجريبي لمتجر منتجات مكتبية وإلكترونية بتباين بين خلفية داكنة وبطاقات منتجات فاتحة تبرز التفاصيل الدقيقة.',
      en: 'An internal concept storefront pairing a dark obsidian shell with crisp alabaster product cards and a quick-access cart drawer.',
    },
    image: '/images/ecommerce-concept.jpg',
    imageAlt: {
      ar: 'نموذج تصور تصميمي لمتجر MADAR الإلكتروني',
      en: 'Design concept mockup for MADAR e-commerce storefront',
    },
    technologies: ['React', 'TypeScript', 'Cart State UX', 'Product Grid', 'Performance Focus'],
    objective: {
      ar: 'بناء واجهة تسوق هادئة تجعل المنتج هو البطل الأول وتبقي خطوات الإضافة للسلة وإتمام الطلب واضحة وسريعة.',
      en: 'Craft a calm retail interface where product photography leads and adding to cart or proceeding to checkout stays effortless.',
    },
    challenge: {
      ar: 'إظهار منتجات داكنة اللون (سماعات وأدوات مكتبية سوداء) داخل متجر ذي مظهر داكن دون ضياع تفاصيل المنتج أو انخفاض التباين.',
      en: 'Showcasing matte-black industrial products inside a dark-themed storefront without losing silhouette clarity or contrast.',
    },
    solution: {
      ar: 'استخدام إطارات صور فاتحة داخل الهيكل الداكن لخلق تباين بصري راقٍ، مع درج سلة منبثق يختصر الانتقال لصفحة الدفع.',
      en: 'Pairing clean alabaster studio tiles against the obsidian shell for crisp product definition, alongside an instant peek cart drawer.',
    },
    highlights: {
      ar: [
        'تباين مدروس يبرز تفاصيل المنتجات الفردية',
        'درج سلة تفاعلي يوضح العناصر وزر إتمام الشراء مباشرة',
        'قابلية الربط مع بوابات الدفع وإدارة المخزون لاحقًا',
        'تصميم متجاوب مريح للتصفح بيد واحدة على الهاتف',
      ],
      en: [
        'Deliberate light-on-dark framing for matte product clarity',
        'Instant cart preview with direct checkout action',
        'Ready to connect with supported payment & inventory APIs',
        'Thumb-friendly responsive grid for mobile shoppers',
      ],
    },
    outcome: {
      ar: 'مشروع عرض مفاهيمي (Concept Demo) يوضح منهجية NewBug في تصميم المتاجر الإلكترونية بدون ادعاء مبيعات أو أرقام عملاء غير حقيقية.',
      en: 'A demonstration concept illustrating NewBug’s storefront architecture and art direction without invented sales figures or client claims.',
    },
    relatedServiceId: 'ecommerce-development',
  },
  {
    slug: 'aura-clinic',
    index: '03',
    category: 'clinic',
    categoryLabel: { ar: 'طب وعيادات', en: 'Healthcare & Clinics' },
    isConcept: true,
    title: {
      ar: 'Aura Clinic — منصة حجز عيادة طبية',
      en: 'Aura Clinic — Medical Booking Concept',
    },
    tagline: {
      ar: 'مفهوم منصة طبية نظيفة تبرز الأطباء وتسهّل حجز المواعيد',
      en: 'A serene healthcare platform concept built around specialist trust and easy booking',
    },
    shortDesc: {
      ar: 'نموذج عرض لواجهة عيادة طبية وأسنان مع محرك بحث للأطباء والتخصصات وتقويم حجز مواعيد واضح ومباشر.',
      en: 'A demonstration platform featuring specialist search, calm doctor profiles, and an intuitive appointment scheduling calendar.',
    },
    image: '/images/clinic-concept.jpg',
    imageAlt: {
      ar: 'نموذج تصور تصميمي لمنصة Aura Clinic الطبية',
      en: 'Design concept mockup for Aura Clinic medical platform',
    },
    technologies: ['React', 'TypeScript', 'Booking Calendar UI', 'Accessible Forms', 'RTL Ready'],
    objective: {
      ar: 'تصميم رحلة حجز مريحة ومطمئنة للمريض تقلّل الخطوات وتُظهر التخصصات ومواعيد التوفر بوضوح.',
      en: 'Design a reassuring, accessible booking flow that surfaces specialists, available dates, and consultation types clearly.',
    },
    challenge: {
      ar: 'واجهات الحجز الطبية كثيرًا ما تبدو معقدة أو مزدحمة بالمصطلحات والنوافذ، مما يربك المريض عند استخدام الهاتف.',
      en: 'Healthcare booking UIs frequently feel sterile, cluttered, or intimidating on mobile devices.',
    },
    solution: {
      ar: 'استخدام لوحة فاتحة هادئة بتسلسل بصري نظيف يضع بطاقات الأطباء بجوار تقويم مباشر لاختيار اليوم والوقت ونوع الكشف.',
      en: 'A bright alabaster-and-slate interface pairing digestible doctor cards directly with an interactive date/time slot selector.',
    },
    highlights: {
      ar: [
        'بحث مباشر عن الأطباء والتخصصات والأعراض',
        'بطاقات أطباء توضح التخصص وأقرب موعد متاح',
        'تقويم حجز فوري مع أوقات الكشف ونوع الزيارة',
        'تباين عالٍ وملاءمة كاملة لقواعد إمكانية الوصول',
      ],
      en: [
        'Direct search across specialists and treatments',
        'Structured doctor cards with clear availability',
        'Side-by-side calendar and time-slot picker',
        'High contrast and accessibility-conscious typography',
      ],
    },
    outcome: {
      ar: 'نموذج عرض مفاهيمي (Concept Demo) يعرض أسلوب NewBug في بناء واجهات العيادات الطبية. الأسماء الظاهرة في التصميم نموذجية للعرض فقط.',
      en: 'An internal concept demo demonstrating NewBug’s medical UX approach. All names and listings inside the visual mockup are illustrative placeholders only.',
    },
    relatedServiceId: 'clinic-websites',
  },
  {
    slug: 'ironpulse-fitness',
    index: '04',
    category: 'fitness',
    categoryLabel: { ar: 'رياضة ولياقة', en: 'Fitness & Athletic' },
    isConcept: true,
    title: {
      ar: 'IRONPULSE — نادي تدريب رياضي حديث',
      en: 'IRONPULSE — Athletic Club Platform',
    },
    tagline: {
      ar: 'مفهوم موقع نادي رياضي يجمع جدول الحصص والباقات بحضور بصري قوي',
      en: 'A bold boutique gym concept integrating class schedules, tiers, and mobile booking',
    },
    shortDesc: {
      ar: 'نموذج عرض لتجربة رقمية رياضية عالية التباين تعرض البرامج التدريبية، جدول الحصص الأسبوعي، ونسخة موبايل متكاملة.',
      en: 'A high-energy concept interface uniting training programs, weekly class schedules, membership options, and a companion mobile view.',
    },
    image: '/images/fitness-concept.jpg',
    imageAlt: {
      ar: 'نموذج تصور تصميمي لمنصة نادي IRONPULSE الرياضي',
      en: 'Design concept mockup for IRONPULSE athletic training club',
    },
    technologies: ['React', 'Motion', 'Responsive UI', 'Schedule Grid', 'Dark Art Direction'],
    objective: {
      ar: 'نقل طاقة النادي الرياضي عبر الإنترنت مع تسهيل تصفح الحصص المتاحة ومقارنة العضويات وحجز جلسة تجريبية.',
      en: 'Capture the energy of a modern training studio while giving prospective members quick access to class slots and memberships.',
    },
    challenge: {
      ar: 'دمج صور رياضية درامية مع جداول بيانات كثيفة (مواعيد، مدربين، عضويات) دون الإخلال بوضوح القراءة.',
      en: 'Balancing dramatic athletic photography alongside structured schedule lists and tier comparisons without visual clutter.',
    },
    solution: {
      ar: 'نظام ألوان غرافيتي مع لمسات أزرق كهربائي يوجّه العين مباشرة للأزرار الأساسية وحالة التوفر في كل حصة.',
      en: 'A disciplined graphite surface accented with electric cobalt directing focus cleanly to primary CTAs and slot availability.',
    },
    highlights: {
      ar: [
        'جدول حصص أسبوعي واضح مع حالة المقاعد',
        'مقارنة باقات العضوية بطريقة مباشرة',
        'تصميم موبايل متكامل لحجز الجلسات السريع',
        'طباعة هندسية جريئة تخدم الهوية الرياضية',
      ],
      en: [
        'Scannable weekly class schedule with live-style slot indicators',
        'Clear membership tier layout',
        'Cohesive mobile companion screen layout',
        'Bold geometric typography aligned with athletic branding',
      ],
    },
    outcome: {
      ar: 'مفهوم عرض داخلي (Concept Demo) يوضح جودة التصميم والتفاعل لقطاع اللياقة والنوادي دون الإشارة لعميل حقيقي أو أسعار فعلية.',
      en: 'An internal demonstration concept illustrating fitness UI/UX capability; no real club, metrics, or active membership prices are represented.',
    },
    relatedServiceId: 'ui-ux-design',
  },
  {
    slug: 'opsflow-dashboard',
    index: '05',
    category: 'dashboard',
    categoryLabel: { ar: 'لوحات تحكم وأنظمة', en: 'Dashboards & Systems' },
    isConcept: true,
    title: {
      ar: 'OpsFlow — لوحة إدارة عمليات ومخزون',
      en: 'OpsFlow — Operations Dashboard Concept',
    },
    tagline: {
      ar: 'تصور نظام داخلي لمتابعة المخزون والطلبات وتدفق العمليات',
      en: 'A dark-mode operational workspace concept for inventory and throughput visibility',
    },
    shortDesc: {
      ar: 'نموذج عرض للوحة تحكم عالية الدقة تعرض رسوم بيانية واضحة، قائمة تنقل جانبية منظمة، وجدول تتبع للمخزون.',
      en: 'A precision software UI concept showing structured KPI rows, crisp blue/violet trend charts, and a clean inventory ledger.',
    },
    image: '/images/dashboard-concept.jpg',
    imageAlt: {
      ar: 'نموذج تصور تصميمي للوحة تحكم OpsFlow',
      en: 'Design concept mockup for OpsFlow operations dashboard',
    },
    technologies: ['React', 'TypeScript', 'Data Visualization', 'REST API Ready', 'Design System'],
    objective: {
      ar: 'إظهار كيف تصمّم NewBug أنظمة ولوحات تحكم داخلية سهلة المسح البصري لفترات عمل طويلة دون إجهاد للعين.',
      en: 'Illustrate how NewBug structures internal software tools for rapid scanning and extended daily use without visual fatigue.',
    },
    challenge: {
      ar: 'لوحات التحكم غالبًا تتكدّس بالألوان والمخططات مما يصعّب على فريق التشغيل ملاحظة التنبيهات المهمة بسرعة.',
      en: 'Operational dashboards frequently drown critical stock alerts inside noisy colors and overcrowded charts.',
    },
    solution: {
      ar: 'استخدام لوحة كحلية هادئة وتخصيص البنفسجي والأزرق الكهربائي للمقارنات الأساسية فقط، مع حالات نصية واضحة في الجدول.',
      en: 'A quiet dark-navy surface reserving electric blue and muted violet strictly for comparative data series and concise status tags.',
    },
    highlights: {
      ar: [
        'تنقل جانبي واضح يغطي المخزون والطلبات والتقارير',
        'رسوم بيانية متناسقة مع الهوية البصرية لـ NewBug',
        'جدول سجلات منظم مع فلاتر وحالات واضحة',
        'معمارية واجهة جاهزة للربط بـ APIs حقيقية',
      ],
      en: [
        'Structured sidebar for inventory, orders, and analytics',
        'Harmonized blue/violet data visualization styling',
        'Scannable ledger table with distinct status badges',
        'Modular front-end structure ready for real API wiring',
      ],
    },
    outcome: {
      ar: 'نموذج عرض مفاهيمي (Concept Demo) فقط — جميع الأرقام والبيانات الظاهرة داخل صورة الموك أب هي بيانات توضيحية بصرية وليست نتائج عملاء.',
      en: 'An internal concept demo only — every metric and table row shown inside the mockup visual is illustrative sample UI data, not real operational results.',
    },
    relatedServiceId: 'dashboards',
  },
];
