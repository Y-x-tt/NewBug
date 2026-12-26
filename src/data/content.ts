import type { BiText } from '../i18n/LanguageContext';

export type CurrencyCode = 'EGP' | 'SAR' | 'USD';

export interface ProcessStep {
  num: string;
  key: string;
  title: BiText;
  shortDesc: BiText;
  detail: BiText;
  deliverables: { ar: string[]; en: string[] };
}

export const processSteps: ProcessStep[] = [
  {
    num: '01',
    key: 'discovery',
    title: { ar: 'الاستكشاف وفهم النشاط', en: 'Discovery' },
    shortDesc: {
      ar: 'نسمع فكرتك ونفهم أهداف العمل والجمهور المستهدف والمشاكل الحالية بوضوح.',
      en: 'We listen to your goals, understand the audience, and pinpoint the real business problem.',
    },
    detail: {
      ar: 'بدل القفز مباشرة للتصميم أو الكود، بنبدأ بجلسة تحليل سريعة نحدد فيها أولويات المشروع، رحلة العميل المطلوبة، والأسواق المستهدفة (مصر، السعودية، أو عالميًا) وأي تكاملات تقنية ضرورية.',
      en: 'Before writing a line of code, we map out priorities, user journeys, target markets (Egypt, Saudi Arabia, or international), and any external integrations required.',
    },
    deliverables: {
      ar: ['ملخص أهداف المشروع والنطاق', 'تحليل المتطلبات والتكاملات', 'تحديد اللغات واتجاه العرض (RTL/LTR)'],
      en: ['Scope & objective brief', 'Requirements & integration list', 'Language & market direction plan'],
    },
  },
  {
    num: '02',
    key: 'planning',
    title: { ar: 'التخطيط والهيكلة', en: 'Planning' },
    shortDesc: {
      ar: 'رسم خريطة الصفحات، تدفق المستخدم، اختيار التقنيات، وتقسيم المراحل.',
      en: 'Information architecture, user flows, technical stack selection, and milestone planning.',
    },
    detail: {
      ar: 'بنبني خريطة موقع واضحة (Sitemap)، ونحدد معمارية البيانات والواجهات وخطوات التسليم، عشان كل قرار تقني وتصميمي يكون له سبب واضح قبل البدء.',
      en: 'We define the sitemap, data structure, component architecture, and delivery checkpoints so every design and technical decision stays aligned.',
    },
    deliverables: {
      ar: ['خريطة الصفحات (Sitemap)', 'اختيار المعمارية والتقنيات', 'جدول مراجعة وتسليم واضح'],
      en: ['Page & navigation architecture', 'Technical stack specification', 'Clear review milestone plan'],
    },
  },
  {
    num: '03',
    key: 'design',
    title: { ar: 'التصميم والتجربة البصرية', en: 'Design' },
    shortDesc: {
      ar: 'بناء هوية الواجهة، الخطوط، الألوان، والتصميم المتجاوب لكل الشاشات.',
      en: 'Crafting the visual direction, typography, color system, and responsive layouts.',
    },
    detail: {
      ar: 'بنصمم واجهات لها شخصية مميزة — مش قوالب جاهزة — مع مراعاة قراءة العربية والإنجليزية على الموبايل والديسكتوب، وتباين الألوان، ووضوح أزرار اتخاذ القرار.',
      en: 'Every screen is art-directed to match your brand rather than a reused template, checking Arabic RTL and English LTR balance across mobile and desktop.',
    },
    deliverables: {
      ar: ['نظام التصميم (Design Tokens)', 'تصميم الواجهات المتجاوبة', 'مراجعة النماذج التفاعلية معك'],
      en: ['Color & typography system', 'Responsive UI screens', 'Interactive review checkpoints'],
    },
  },
  {
    num: '04',
    key: 'development',
    title: { ar: 'التطوير والبرمجة', en: 'Development' },
    shortDesc: {
      ar: 'تحويل التصميم لكود نظيف وسريع، وبناء النماذج والتكاملات والباك إند.',
      en: 'Engineering clean, maintainable code, interactive states, forms, and backend integrations.',
    },
    detail: {
      ar: 'بنطوّر بمكونات قابلة لإعادة الاستخدام وTypeScript/React وهيكلة حديثة متوافقة مع الاستضافة السحابية، مع حماية النماذج وتهيئة الـ SEO التقني أثناء البناء مش بعده.',
      en: 'We build modular components with modern web standards, wire real validation and backend endpoints, and embed technical SEO and security hygiene from the start.',
    },
    deliverables: {
      ar: ['واجهة أمامية متجاوبة بالكامل', 'ربط النماذج وواجهات الـ API', 'تهيئة الميتا داتا والأداء'],
      en: ['Production-ready frontend build', 'Form & API integration wiring', 'Embedded metadata & speed setup'],
    },
  },
  {
    num: '05',
    key: 'testing',
    title: { ar: 'الاختبار ومراجعة الجودة', en: 'Testing' },
    shortDesc: {
      ar: 'فحص كل صفحة ورابط ونموذج وتبديل لغة وعلى مقاسات الموبايل المختلفة.',
      en: 'Thorough QA across routes, forms, language switching, mobile viewports, and console checks.',
    },
    detail: {
      ar: 'بنراجع المشروع عمليًا: التجاوب، اتجاه RTL/LTR، الأخطاء في المتصفح، سرعة التحميل، سهولة الاستخدام بالكيبورد، وحالات الخطأ والنجاح في كل نموذج.',
      en: 'We verify navigation, RTL/LTR fidelity, form validation and error states, mobile overflow, keyboard focus, broken assets, and console cleanliness.',
    },
    deliverables: {
      ar: ['قائمة اختبار شاملة (QA Pass)', 'فحص التجاوب وسهولة الوصول', 'معالجة الأخطاء قبل النشر'],
      en: ['Functional QA verification', 'Responsive & accessibility pass', 'Pre-launch bug resolution'],
    },
  },
  {
    num: '06',
    key: 'launch',
    title: { ar: 'الإطلاق والدعم المستمر', en: 'Launch & Support' },
    shortDesc: {
      ar: 'رفع المشروع على الدومين مع HTTPS وتسليم واضح وإمكانية الدعم المستمر.',
      en: 'Deploying live over HTTPS, clean handover documentation, and optional ongoing care.',
    },
    detail: {
      ar: 'بعد اعتمادك، بننشر الموقع على الاستضافة السحابية مع ربط الدومين ورؤوس الأمان، ونسلمك توثيق واضح لأي متغيرات بيئة أو خطوات تحديث مستقبلية.',
      en: 'Once approved, we deploy cleanly with HTTPS and security headers, verify the live build, and hand over clear documentation for ongoing updates and integrations.',
    },
    deliverables: {
      ar: ['نشر سحابي آمن (HTTPS)', 'توثيق الإعدادات والمتغيرات', 'خيارات صيانة وتطوير مستقبلي'],
      en: ['Secure cloud deployment', 'Configuration handover notes', 'Optional maintenance roadmap'],
    },
  },
];

export interface WhyItem {
  num: string;
  title: BiText;
  desc: BiText;
}

export const whyNewBug: WhyItem[] = [
  {
    num: '01',
    title: { ar: 'حلول مبنية خصيصًا لشغلك', en: 'Custom-Built Solutions' },
    desc: {
      ar: 'بنبدأ من مشكلة مشروعك الفعلية ونبني لك هيكلًا مناسبًا له، مش قالب جاهز بنغيّر فيه الألوان والاسم.',
      en: 'We architect around your real business goals and workflow instead of reskinning a generic template.',
    },
  },
  {
    num: '02',
    title: { ar: 'تصميم يبدأ من الموبايل', en: 'Mobile-First Development' },
    desc: {
      ar: 'أغلب زوارك بيتصفحوا من الهاتف — عشان كده بنصمم تجربة الموبايل بعناية حقيقية من أول خطوة.',
      en: 'Most visitors arrive on phones, so touch targets, typography, and RTL readability are designed mobile-first.',
    },
  },
  {
    num: '03',
    title: { ar: 'هندسة مركّزة على الأداء', en: 'Performance-Focused Engineering' },
    desc: {
      ar: 'كود خفيف، تحميل كسول للصور، اعتماديات مدروسة، وتهيئة عملية لتحسين سرعة التحميل واستقرار الصفحة.',
      en: 'Lean bundles, lazy-loaded assets, sensible dependencies, and disciplined rendering built for fast loads.',
    },
  },
  {
    num: '04',
    title: { ar: 'تواصل واضح وشفاف', en: 'Transparent Communication' },
    desc: {
      ar: 'بتعرف بالضبط اللي خلص، واللي لسه بيتبني، وأي إعدادات أو حسابات مطلوبة قبل الإطلاق بدون غموض.',
      en: 'Straightforward updates covering what is built, what is verified, and any credentials needed before launch.',
    },
  },
  {
    num: '05',
    title: { ar: 'معمارية قابلة للتوسع', en: 'Scalable Architecture' },
    desc: {
      ar: 'تقسيم نظيف للمكونات والبيانات والترجمة يسمحلك تضيف خدمات أو صفحات أو تكاملات جديدة لاحقًا بسهولة.',
      en: 'Clean component, data, and localization boundaries so adding features or integrations later stays simple.',
    },
  },
  {
    num: '06',
    title: { ar: 'دعم تقني مستمر بعد الإطلاق', en: 'Ongoing Technical Support' },
    desc: {
      ar: 'علاقتنا مش بتنتهي عند الرفع — نقدر نستمر في التحديثات، تحسين الأداء، الصيانة، وحماية الموقع.',
      en: 'Launch is a milestone, not the end — we remain available for updates, security hygiene, and improvements.',
    },
  },
];

export interface PricingPackage {
  id: string;
  name: BiText;
  audience: BiText;
  highlighted?: boolean;
  pricingModeLabel: BiText;
  scopeNote: BiText;
  deliverables: { ar: string[]; en: string[] };
  addOns: { ar: string[]; en: string[] };
  relatedService: string;
}

export const pricingPackages: PricingPackage[] = [
  {
    id: 'starter',
    name: { ar: 'Starter Website', en: 'Starter Website' },
    audience: {
      ar: 'للأفراد، المشاريع الجديدة، أو صفحة هبوط تعريفية مركّزة.',
      en: 'For individuals, new launches, or a focused single-page presence.',
    },
    pricingModeLabel: { ar: 'عرض سعر حسب النطاق', en: 'Scope-based Quote' },
    scopeNote: {
      ar: 'يُحدَّد السعر النهائي بعد مراجعة المحتوى وعدد اللغات والتكاملات المطلوبة.',
      en: 'Final pricing is confirmed after reviewing content volume, languages, and integrations.',
    },
    deliverables: {
      ar: [
        'تصميم متجاوب لصفحة رئيسية قوية أو موقع تعريفي مصغّر',
        'دعم العربية (RTL) أو الإنجليزية حسب اختيارك',
        'نموذج تواصل وتوجيه واضح للإجراء المطلوب',
        'تهيئة SEO تقني أساسي ورفع على HTTPS',
      ],
      en: [
        'Custom responsive landing page or compact site',
        'Arabic (RTL) or English layout setup',
        'Validated contact inquiry section & clear CTAs',
        'Foundational technical SEO & HTTPS deployment',
      ],
    },
    addOns: {
      ar: ['إضافة لغة ثانية كاملة', 'هوية بصرية مبدئية', 'إشعارات تليجرام أو بريد'],
      en: ['Full second language', 'Starter visual branding', 'Telegram or email alerts'],
    },
    relatedService: 'website-development',
  },
  {
    id: 'business',
    name: { ar: 'Business Website', en: 'Business Website' },
    audience: {
      ar: 'للشركات الصغيرة والمتوسطة، العيادات، والمطاعم اللي عايزة حضور احترافي متكامل.',
      en: 'For growing businesses, clinics, and restaurants needing a complete multi-page site.',
    },
    highlighted: true,
    pricingModeLabel: { ar: 'عرض سعر حسب النطاق', en: 'Scope-based Quote' },
    scopeNote: {
      ar: 'الباقة الأنسب لمعظم الشركات — يتم تسعيرها بدقة بعملتك المفضلة بعد فهم متطلباتك.',
      en: 'Our most balanced package — quoted accurately in your preferred currency after scoping.',
    },
    deliverables: {
      ar: [
        'موقع متعدد الصفحات بتصميم فريد متكامل',
        'دعم كامل للعربية (RTL) والإنجليزية (LTR)',
        'عرض منظم للخدمات أو المنيو أو الأطباء',
        'نظام استلام طلبات متكامل وحماية ضد السبام',
        'Sitemap، البيانات المنظمة، وتحسين سرعة التحميل',
      ],
      en: [
        'Multi-page bespoke website design & build',
        'Complete Arabic (RTL) & English (LTR) support',
        'Structured services, menu, or doctor directory',
        'Validated inquiry workflow with spam protection',
        'Sitemap, structured data & speed optimization',
      ],
    },
    addOns: {
      ar: ['QR Menu تفاعلي للمطاعم', 'نظام حجز مواعيد', 'ربط CRM وأتمتة متقدمة'],
      en: ['Interactive QR menu', 'Appointment booking flow', 'CRM & workflow automation'],
    },
    relatedService: 'website-development',
  },
  {
    id: 'professional',
    name: { ar: 'Professional Website', en: 'Professional Website' },
    audience: {
      ar: 'للعلامات التجارية الطموحة اللي تحتاج معارض أعمال، حالات دراسة، وتجارب تفاعلية متقدمة.',
      en: 'For ambitious brands needing editorial storytelling, case studies, and custom motion.',
    },
    pricingModeLabel: { ar: 'عرض سعر حسب النطاق', en: 'Scope-based Quote' },
    scopeNote: {
      ar: 'يعتمد التسعير على عدد الصفحات، حجم الحركات التفاعلية، ومتطلبات المحتوى.',
      en: 'Pricing reflects page count, custom interaction depth, and content architecture.',
    },
    deliverables: {
      ar: [
        'إخراج فني مخصص وتجربة تفاعلية راقية',
        'صفحات دراسات حالة أو معرض أعمال بفلترة',
        'دعم ثنائي اللغة كامل لجميع الصفحات والرسائل',
        'تدقيق أداء وإمكانية وصول (Accessibility)',
        'دليل استخدام وتوثيق للنشر والتحديثات',
      ],
      en: [
        'Art-directed design system & curated motion',
        'Filterable portfolio & detailed case study pages',
        'Full bilingual parity across routes & validation',
        'Performance & accessibility verification pass',
        'Handover documentation for future updates',
      ],
    },
    addOns: {
      ar: ['تصميم هوية بصرية كاملة', 'تحويل إلى PWA', 'خطة صيانة شهرية'],
      en: ['Full brand identity package', 'PWA installability', 'Ongoing maintenance plan'],
    },
    relatedService: 'website-development',
  },
  {
    id: 'ecommerce',
    name: { ar: 'E-commerce Solution', en: 'E-commerce Solution' },
    audience: {
      ar: 'للمتاجر الإلكترونية والعلامات اللي تبيع منتجات أونلاين داخل مصر أو السعودية أو دوليًا.',
      en: 'For retail brands selling physical or digital products across Egypt, Saudi Arabia, or globally.',
    },
    pricingModeLabel: { ar: 'عرض سعر حسب النطاق', en: 'Scope-based Quote' },
    scopeNote: {
      ar: 'التسعير يعتمد على عدد المنتجات، بوابات الدفع، وتكاملات الشحن والمخزون.',
      en: 'Quoted based on catalog complexity, payment gateways, and shipping/inventory needs.',
    },
    deliverables: {
      ar: [
        'واجهة متجر مخصصة وسريعة على الموبايل',
        'تصنيف منتجات، بحث وفلاتر، وسلة تسوق',
        'إدارة الطلبات وحالات التنفيذ',
        'ربط بوابات الدفع المتاحة والمناسبة لسوقك',
        'تهيئة أمان النماذج وتجربة إتمام شراء سلسة',
      ],
      en: [
        'Custom mobile-first storefront interface',
        'Categories, filtering, search & cart drawer',
        'Order tracking & management workflows',
        'Integration with supported payment gateways',
        'Secure validation & streamlined checkout UX',
      ],
    },
    addOns: {
      ar: ['تكامل أنظمة المخزون وERP', 'إشعارات طلبات فورية', 'تحسين سرعة متقدم'],
      en: ['Inventory/ERP integrations', 'Instant order alerts', 'Advanced speed tuning'],
    },
    relatedService: 'ecommerce-development',
  },
  {
    id: 'custom-app',
    name: { ar: 'Custom Web Application', en: 'Custom Web Application' },
    audience: {
      ar: 'للشركات والـ Startups اللي تحتاج لوحة تحكم، بوابة عملاء، أو نظام إدارة مخصص.',
      en: 'For startups and teams requiring custom dashboards, portals, or operational software.',
    },
    pricingModeLabel: { ar: 'عرض سعر بعد التحليل', en: 'Custom Discovery Quote' },
    scopeNote: {
      ar: 'الأنظمة المخصصة تُقدَّر بعد جلسة استكشاف وتحديد معمارية قاعدة البيانات والصلاحيات.',
      en: 'Custom software is scoped after mapping database models, user roles, and API workflows.',
    },
    deliverables: {
      ar: [
        'تحليل تقني ومعمارية قاعدة البيانات والـ APIs',
        'لوحات تحكم وتقارير تفاعلية مخصصة',
        'مصادقة مستخدمين وصلاحيات متعددة الأدوار',
        'ربط مع الأنظمة والخدمات الخارجية',
        'اختبار شامل وتوثيق كامل للنظام',
      ],
      en: [
        'Technical discovery, DB & API architecture',
        'Custom admin dashboards & reporting views',
        'Authentication & role-based access control',
        'Third-party API & automation wiring',
        'QA pass & technical handover docs',
      ],
    },
    addOns: {
      ar: ['واجهة PWA قابلة للتثبيت', 'خطط نسخ احتياطي ومراقبة', 'تطوير مزايا مرحلي'],
      en: ['Installable PWA experience', 'Backup & reliability planning', 'Phased feature sprints'],
    },
    relatedService: 'custom-web-apps',
  },
];

export interface SolutionVertical {
  id: string;
  label: BiText;
  title: BiText;
  pain: BiText;
  approach: BiText;
  modules: { ar: string[]; en: string[] };
  serviceId: string;
}

export const solutionVerticals: SolutionVertical[] = [
  {
    id: 'startups',
    label: { ar: 'الشركات الناشئة', en: 'Startups' },
    title: { ar: 'إطلاق حضور رقمي ومنتجات MVP بسرعة وانضباط', en: 'Sharp launches & dependable MVP builds' },
    pain: {
      ar: 'المنتج الناشئ يحتاج يظهر بشكل واثق أمام المستثمرين والعملاء بدون قوالب مكررة أو تعقيد يعطّل الإطلاق.',
      en: 'Early-stage teams need to look credible to users and partners without template fatigue or bloated engineering.',
    },
    approach: {
      ar: 'نبني لك واجهة تعريفية مقنعة أو نسخة أولى عملية قابلة للتوسع، مع قياس واضح وتطوير تدريجي حسب احتياج السوق.',
      en: 'We ship crisp product sites and modular MVPs ready to iterate smoothly as you learn from real customers.',
    },
    modules: {
      ar: ['صفحة منتج وهوية رقمية', 'نظام تصميم قابل للتوسع', 'تطبيق ويب أو لوحة إدارة MVP', 'تهيئة قياس وتحليلات أساسية'],
      en: ['Product launch site & identity', 'Scalable design system', 'Modular MVP web app', 'Lean deployment & analytics setup'],
    },
    serviceId: 'custom-web-apps',
  },
  {
    id: 'restaurants',
    label: { ar: 'المطاعم والكافيهات', en: 'Restaurants & F&B' },
    title: { ar: 'تجربة ضيافة رقمية من المنيو لحد الحجز', en: 'Digital hospitality from menu to table' },
    pain: {
      ar: 'المنيو الـ PDF البطيء وتضارب بيانات الفروع ومواعيد العمل بيضيعوا زوار جاهزين يطلبوا أو يحجزوا فورًا.',
      en: 'Slow PDF menus and buried branch details lose hungry guests who want instant answers on mobile.',
    },
    approach: {
      ar: 'نصمم لك موقع مطعم يعكس جودة مطبخك، مع منيو رقمي وQR سريع وتدفق حجز أو طلب مباشر ومريح من الموبايل.',
      en: 'We build mobile-first dining sites with fast QR menus, vivid dish presentation, and clear reservation paths.',
    },
    modules: {
      ar: ['منيو رقمي تفاعلي + QR', 'واجهات حجز طاولات', 'صفحات فروع وساعات عمل', 'تحسين سرعة الصور على الموبايل'],
      en: ['Interactive digital & QR menu', 'Table reservation UI', 'Branch & hours pages', 'Mobile image optimization'],
    },
    serviceId: 'restaurant-solutions',
  },
  {
    id: 'clinics',
    label: { ar: 'العيادات الطبية', en: 'Clinics & Medical' },
    title: { ar: 'بناء الثقة وتسهيل حجز المواعيد للمرضى', en: 'Patient clarity & streamlined appointments' },
    pain: {
      ar: 'المريض يبحث عن معلومات دقيقة عن الطبيب والتخصص والمكان، وعايز يحجز بسهولة بدون انتظار طويل على الهاتف.',
      en: 'Patients want clear specialist profiles, treatment info, and a simple path to schedule a visit.',
    },
    approach: {
      ar: 'واجهات طبية هادئة عالية التباين تبرز خبرات الأطباء والتخصصات مع نموذج حجز سهل وربط بالخرائط ووسائل التواصل.',
      en: 'Accessible, reassuring interfaces pairing specialist directories with straightforward booking and contact tools.',
    },
    modules: {
      ar: ['ملفات الأطباء والتخصصات', 'نماذج حجز مواعيد واضحة', 'فهرسة الخدمات الطبية للبحث', 'روابط تواصل وخرائط الفروع'],
      en: ['Doctor & specialty profiles', 'Clear appointment booking flows', 'Search-friendly treatment pages', 'Map & direct contact actions'],
    },
    serviceId: 'clinic-websites',
  },
  {
    id: 'ecommerce',
    label: { ar: 'المتاجر والعلامات التجارية', en: 'Retail & E-commerce' },
    title: { ar: 'متجر إلكتروني سريع يسهّل اكتشاف المنتج والشراء', en: 'Focused storefronts built for smooth buying' },
    pain: {
      ar: 'البطء وكثرة الخطوات والواجهات المزدحمة تدفع المشتري يغادر السلة قبل إتمام الطلب.',
      en: 'Slow loads, cluttered product cards, and clunky checkouts cause shoppers to abandon carts.',
    },
    approach: {
      ar: 'تجربة عرض منتجات نظيفة بتباين مدروس وسلة واضحة، مع قابلية التكامل مع بوابات الدفع وإدارة المخزون المناسبة لسوقك.',
      en: 'Clean visual merchandising, intuitive cart drawers, and scalable wiring for supported payment and stock providers.',
    },
    modules: {
      ar: ['كتالوج وفلاتر منظمة', 'سلة تسوق سلسة وإتمام طلب', 'إدارة طلبات ومخزون', 'تحضير SEO لصفحات المنتجات'],
      en: ['Filterable product catalogs', 'Streamlined cart & checkout', 'Order & inventory workflows', 'Product-level technical SEO'],
    },
    serviceId: 'ecommerce-development',
  },
  {
    id: 'companies',
    label: { ar: 'الشركات والمؤسسات', en: 'Companies' },
    title: { ar: 'أنظمة تشغيل داخلية ومواقع شركات تعكس احترافك', en: 'Credible web presence & internal operations tools' },
    pain: {
      ar: 'تشتت العمليات بين ملفات إكسل ومحادثات منفصلة وموقع قديم لا يعكس حجم العمل الفعلي.',
      en: 'Outdated websites and scattered spreadsheets slow down teams and obscure real operational status.',
    },
    approach: {
      ar: 'نعيد بناء حضور شركتك الرقمي بلغتين ونطور لك لوحات إدارة وأتمتة تربط النماذج والبيانات والتنبيهات في مكان واحد.',
      en: 'We modernize bilingual corporate sites and craft focused dashboards and automations to unify daily workflows.',
    },
    modules: {
      ar: ['موقع شركة ثنائي اللغة', 'لوحات تحكم وتقارير', 'أتمتة إشعارات البريد وتليجرام', 'أمان وتحديثات وصيانة مستمرة'],
      en: ['Bilingual corporate website', 'Custom admin dashboards', 'Email/Telegram automation', 'Security & ongoing maintenance'],
    },
    serviceId: 'dashboards',
  },
];

export interface FaqItem {
  q: BiText;
  a: BiText;
}

export const faqItems: FaqItem[] = [
  {
    q: {
      ar: 'هل المشاريع المعروضة في الـ Portfolio هي لعملاء حقيقيين؟',
      en: 'Are the projects in the portfolio real client commissions?',
    },
    a: {
      ar: 'بنلتزم بالشفافية الكاملة: المشاريع المعروضة حاليًا هي نماذج عرض مفاهيمية داخلية (Concept Demos) صممناها لإظهار جودة الإخراج البصري والهندسي اللي بنقدّمه في قطاعات المطاعم، التجارة الإلكترونية، العيادات، اللياقة، ولوحات التحكم. مش بنختلق أسماء عملاء أو إحصائيات أو تقييمات وهمية.',
      en: 'We keep full transparency: the featured items are internal Concept Demos built to illustrate our design and engineering standards across restaurants, e-commerce, clinics, fitness, and dashboards. We do not invent clients, reviews, or metrics.',
    },
  },
  {
    q: {
      ar: 'إزاي بيتم تحديد سعر المشروع؟ وهل الأسعار متاحة بالجنيه والريال والدولار؟',
      en: 'How is project pricing calculated, and which currencies do you support?',
    },
    a: {
      ar: 'السعر بيتحدد حسب نطاق المشروع الفعلي (عدد الصفحات، اللغات، لوحة التحكم، التكاملات، وبوابات الدفع) مش برقم ثابت عشوائي. تقدر تطلب عرض سعر مخصص بعملتك المفضلة: الجنيه المصري (EGP) أو الريال السعودي (SAR) أو الدولار (USD) بدون الاعتماد على أسعار صرف تلقائية وهمية.',
      en: 'Pricing is scoped to your actual deliverables — pages, languages, dashboards, automations, and integrations. You can request a quote in EGP, SAR, or USD; we do not display invented fixed prices or fake live FX conversions.',
    },
  },
  {
    q: {
      ar: 'هل كل المواقع بتدعم العربي والإنجليزي بشكل صحيح (RTL / LTR)؟',
      en: 'Do your websites fully support Arabic (RTL) and English (LTR)?',
    },
    a: {
      ar: 'أيوه. بنبني الاتجاه باستخدام خصائص CSS المنطقية مع اختيار خطوط عربية ولاتينية متناغمة زي IBM Plex Sans Arabic و Space Grotesk، وبنترجم كل الأزرار والنماذج ورسائل التحقق والـ Metadata مش الصفحة الرئيسية فقط.',
      en: 'Yes. We engineer layouts with logical CSS properties, pair proper Arabic and Latin typefaces, and translate navigation, forms, validation messages, SEO metadata, and footers across every page.',
    },
  },
  {
    q: {
      ar: 'هل بتضمنوا تصدّر نتائج بحث جوجل؟',
      en: 'Do you guarantee #1 rankings on Google?',
    },
    a: {
      ar: 'لأ، وأي جهة بتوعدك بده مش بتكون دقيقة. اللي بنقدّمه فعليًا هو SEO تقني سليم: بنية عناوين صحيحة، ميتا داتا لكل صفحة، خريطة موقع sitemap.xml، ملف robots.txt، بيانات منظمة مناسبة، وسرعة تحميل قوية — ودي الأسس الصح اللي بتساعد محركات البحث تفهم موقعك وتأرشفه بكفاءة.',
      en: 'No — honest engineering never promises guaranteed rankings. We deliver solid technical SEO foundations: semantic headings, unique page metadata, sitemap.xml, robots.txt, structured data, and fast performance so search engines can crawl your site cleanly.',
    },
  },
  {
    q: {
      ar: 'هل نموذج طلب المشروع بيوصل فعليًا ولا مجرد رسالة شكلية؟',
      en: 'Does the project inquiry form actually submit to a backend?',
    },
    a: {
      ar: 'الموقع بيتضمن دالة خلفية حقيقية لـ Cloudflare Pages Functions (/api/inquiry) مع تحقق صارم من البيانات وحماية من السبام، وتدعم الإرسال عبر Resend أو Telegram أو الحفظ في KV بمجرد ضبط متغيرات البيئة. ولو متغيرات البيئة لسه مش متضبطة على الاستضافة، النموذج بيوضح لك ده بصراحة بدل عرض رسالة نجاح وهمية.',
      en: 'Yes — it includes a real Cloudflare Pages Function (/api/inquiry) with validation, honeypot spam protection, and optional Resend, Telegram, Turnstile, or KV integration. If those server credentials are not configured yet, it honestly reports HTTP 503 instead of faking a success message.',
    },
  },
  {
    q: {
      ar: 'بتستلموا مشاريع من مصر والسعودية وبرا؟',
      en: 'Do you work with clients in Egypt, Saudi Arabia, and internationally?',
    },
    a: {
      ar: 'أيوه، خدماتنا مصممة للأفراد والشركات في مصر والسعودية والأسواق العالمية، مع مرونة في اللغة (عربي/إنجليزي) والعملة (EGP / SAR / USD) والتواصل عن بُعد.',
      en: 'Yes. NewBug serves individuals, startups, and businesses across Egypt, Saudi Arabia, and international markets with bilingual communication and flexible currency quoting.',
    },
  },
];
