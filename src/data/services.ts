import type { BiText } from '../i18n/LanguageContext';

export type ServiceCategory = 'core' | 'commerce' | 'systems' | 'growth' | 'infrastructure';

export interface ServiceItem {
  id: string;
  index: string;
  tier: 'core' | 'additional';
  category: ServiceCategory;
  icon: string;
  name: BiText;
  summary: BiText;
  businessValue: BiText;
  deliverables: { ar: string[]; en: string[] };
  relatedIds: string[];
}

export const serviceCategories: { id: 'all' | ServiceCategory; label: BiText }[] = [
  { id: 'all', label: { ar: 'كل الخدمات', en: 'All Services' } },
  { id: 'core', label: { ar: 'المواقع والواجهات', en: 'Web & UI/UX' } },
  { id: 'commerce', label: { ar: 'المتاجر والقطاعات', en: 'Commerce & Verticals' } },
  { id: 'systems', label: { ar: 'الأنظمة والتطبيقات', en: 'Apps & Dashboards' } },
  { id: 'growth', label: { ar: 'الهوية والـ SEO', en: 'Brand & SEO' } },
  { id: 'infrastructure', label: { ar: 'الأداء والأمان والدعم', en: 'Performance & Security' } },
];

export const servicesData: ServiceItem[] = [
  {
    id: 'website-development',
    index: '01',
    tier: 'core',
    category: 'core',
    icon: 'globe',
    name: {
      ar: 'تصميم وتطوير المواقع',
      en: 'Website Design & Development',
    },
    summary: {
      ar: 'مواقع شركات، ملفات أعمال، صفحات هبوط، ومواقع متعددة الصفحات مبنية بهندسة نظيفة وأداء سريع.',
      en: 'Corporate sites, portfolios, landing pages, and custom multi-page web builds engineered for clarity and speed.',
    },
    businessValue: {
      ar: 'واجهة رقمية واضحة وموثوقة تشرح قيمة شغلك بسرعة وتحوّل الزائر لاستفسار أو عميل فعلي.',
      en: 'Gives your business a credible, fast digital flagship designed to explain value clearly and convert visitors into inquiries.',
    },
    deliverables: {
      ar: [
        'مواقع أعمال وشركات ومؤسسات',
        'صفحات هبوط مخصصة للحملات',
        'ملفات أعمال شخصية واحترافية',
        'مواقع متعددة الصفحات مع دعم عربي/إنجليزي',
        'تطبيقات ويب مخصصة متجاوبة مع كل الشاشات',
      ],
      en: [
        'Business & corporate websites',
        'Conversion-focused landing pages',
        'Personal portfolios',
        'Multi-page bilingual websites',
        'Custom responsive web applications',
      ],
    },
    relatedIds: ['ui-ux-design', 'seo-optimization', 'speed-optimization'],
  },
  {
    id: 'ecommerce-development',
    index: '02',
    tier: 'core',
    category: 'commerce',
    icon: 'shopping-bag',
    name: {
      ar: 'تطوير المتاجر الإلكترونية',
      en: 'E-commerce Development',
    },
    summary: {
      ar: 'متاجر إلكترونية متكاملة مع كتالوج منتجات، سلة تسوق، تجربة دفع سلسة، وإدارة طلبات ومخزون.',
      en: 'Online stores with structured product catalogs, cart drawers, streamlined checkout, and order/inventory workflows.',
    },
    businessValue: {
      ar: 'تقليل خطوات الشراء ورفع سهولة التصفح على الموبايل لتقديم تجربة تسوق مريحة تزيد إتمام الطلبات.',
      en: 'Removes friction on mobile browsing and checkout so shoppers can find products and place orders confidently.',
    },
    deliverables: {
      ar: [
        'كتالوجات منتجات وفلاتر ذكية',
        'سلة تسوق وتجربة إتمام طلب سلسة',
        'لوحة إدارة الطلبات والعملاء',
        'ربط بوابات الدفع المتاحة في سوقك',
        'تكامل إدارة المخزون والشحن',
      ],
      en: [
        'Product catalogs & structured filtering',
        'Cart & streamlined checkout experiences',
        'Order & customer management',
        'Supported payment gateway integrations',
        'Inventory & fulfillment integrations',
      ],
    },
    relatedIds: ['dashboards', 'automation-integrations', 'website-security'],
  },
  {
    id: 'restaurant-solutions',
    index: '03',
    tier: 'core',
    category: 'commerce',
    icon: 'utensils',
    name: {
      ar: 'حلول المطاعم والكافيهات',
      en: 'Restaurant & Food Business Solutions',
    },
    summary: {
      ar: 'مواقع مطاعم فاخرة، منيو رقمي تفاعلي وQR Menu، واجهات طلب أونلاين، حجز طاولات وصفحات الفروع.',
      en: 'Restaurant websites, interactive digital and QR menus, online ordering flows, table reservations, and branch locators.',
    },
    businessValue: {
      ar: 'تقديم تجربة طلب وحجز سهلة ومباشرة من الموبايل بدون تعقيد، مع إبراز هوية المطعم وصور الأطباق بأفضل صورة.',
      en: 'Turns hungry mobile visitors into reservations and direct orders with instant menu access and clear branch details.',
    },
    deliverables: {
      ar: [
        'موقع مطعم بهوية بصرية مميزة',
        'منيو رقمي سريع مع QR Code',
        'واجهة طلبات أونلاين منظمة',
        'نظام حجز طاولات وإدارة مواعيد',
        'صفحات الفروع والمواقع وساعات العمل',
      ],
      en: [
        'Distinctive restaurant brand website',
        'Fast digital & QR menus',
        'Online ordering interfaces',
        'Table reservation workflows',
        'Branch & location pages',
      ],
    },
    relatedIds: ['pwa', 'brand-identity', 'seo-optimization'],
  },
  {
    id: 'clinic-websites',
    index: '04',
    tier: 'core',
    category: 'commerce',
    icon: 'stethoscope',
    name: {
      ar: 'مواقع العيادات والمراكز الطبية',
      en: 'Medical & Clinic Websites',
    },
    summary: {
      ar: 'مواقع طبية موثوقة تضم ملفات الأطباء، التخصصات والخدمات، حجز المواعيد، والتكامل مع الخرائط والتواصل.',
      en: 'Trustworthy clinic platforms featuring doctor profiles, treatment directories, appointment booking, and location tools.',
    },
    businessValue: {
      ar: 'يبني طمأنينة فورية لدى المريض ويسهّل حجز الموعد من الهاتف دون الحاجة لمكالمات متكررة.',
      en: 'Builds patient confidence immediately and makes booking appointments effortless from any mobile device.',
    },
    deliverables: {
      ar: [
        'تصميم طبي هادئ وواضح يبعث على الثقة',
        'صفحات وملفات الأطباء والتخصصات',
        'نظام حجز مواعيد وتنبيهات مبدئية',
        'دليل الخدمات الطبية والإرشادات',
        'خرائط الفروع ووسائل التواصل السريع',
      ],
      en: [
        'Calm, accessible medical interface design',
        'Doctor & specialist profile pages',
        'Appointment booking flows',
        'Structured service listings',
        'Contact, WhatsApp & map integrations',
      ],
    },
    relatedIds: ['automation-integrations', 'website-security', 'seo-optimization'],
  },
  {
    id: 'ui-ux-design',
    index: '05',
    tier: 'core',
    category: 'core',
    icon: 'layers',
    name: {
      ar: 'تصميم واجهات وتجربة المستخدم (UI/UX)',
      en: 'UI/UX Design',
    },
    summary: {
      ar: 'تصميم واجهات مواقع وتطبيقات، رحلة المستخدم، Wireframes، نماذج تفاعلية، وأنظمة تصميم كاملة.',
      en: 'Interface design for web and mobile, user journeys, wireframes, interactive prototypes, and scalable design systems.',
    },
    businessValue: {
      ar: 'تصحيح مسار المستخدم ووضوح التجربة قبل كتابة الكود بيوفر وقت التطوير ويرفع رضا المستخدمين.',
      en: 'Validating hierarchy and flows before engineering saves rework and produces cohesive, effortless products.',
    },
    deliverables: {
      ar: [
        'تخطيط رحلة المستخدم (User Flows)',
        'هياكل مبدئية (Wireframes)',
        'واجهات عالية الدقة للمواقع والتطبيقات',
        'نماذج تفاعلية قابلة للاختبار',
        'نظام تصميم متكامل (Design System)',
      ],
      en: [
        'User journey mapping',
        'Structured wireframes',
        'Web & mobile interface design',
        'Interactive prototypes',
        'Reusable design systems & tokens',
      ],
    },
    relatedIds: ['website-development', 'brand-identity', 'custom-web-apps'],
  },
  {
    id: 'custom-web-apps',
    index: '06',
    tier: 'core',
    category: 'systems',
    icon: 'cpu',
    name: {
      ar: 'تطبيقات الويب المخصصة',
      en: 'Custom Web Applications',
    },
    summary: {
      ar: 'لوحات إدارة، بوابات عملاء، أنظمة حجوزات، وأدوات تشغيل داخلية مصممة خصيصًا لسير عمل شركتك.',
      en: 'Admin platforms, customer portals, booking engines, and internal tools shaped around how your business actually operates.',
    },
    businessValue: {
      ar: 'تحويل المهام اليدوية المتكررة لنظام مركزي منظم يقلل الأخطاء ويسمح بتوسّع شغلك بسهولة.',
      en: 'Replaces scattered spreadsheets and manual handoffs with a single dependable workflow built to scale.',
    },
    deliverables: {
      ar: [
        'بوابات عملاء وتسجيل دخول آمن',
        'أنظمة حجز وإدارة مواعيد مخصصة',
        'أدوات تشغيل داخلية للشركات والفرق',
        'تصميم قواعد البيانات وواجهات API',
        'معمارية قابلة للتوسع والصيانة',
      ],
      en: [
        'Customer portals & access roles',
        'Custom booking systems',
        'Internal business tools & workflows',
        'Database & API architecture',
        'Maintainable, scalable codebases',
      ],
    },
    relatedIds: ['dashboards', 'automation-integrations', 'website-security'],
  },
  {
    id: 'brand-identity',
    index: '07',
    tier: 'additional',
    category: 'growth',
    icon: 'sparkles',
    name: {
      ar: 'الهوية البصرية والـ Digital Branding',
      en: 'Brand Identity & Digital Branding',
    },
    summary: {
      ar: 'تصميم شعارات، أنظمة ألوان وخطوط، دليل هوية، وهوية سوشيال ميديا متناغمة مع حضورك الرقمي.',
      en: 'Logo marks, color and typography systems, brand guidelines, and cohesive digital/social visual language.',
    },
    businessValue: {
      ar: 'يخلي علامتك التجارية متميزة وسهلة التذكّر عبر الموقع والسوشيال ميديا وكل نقطة تواصل مع العميل.',
      en: 'Creates unmistakable visual consistency across your website, product UI, and social channels.',
    },
    deliverables: {
      ar: [
        'تصميم شعار (Logo Mark & Wordmark)',
        'نظام الألوان والتباين',
        'اختيار وتنسيق الخطوط العربية واللاتينية',
        'دليل استخدام الهوية (Brand Guidelines)',
        'هوية مرئية لمنصات التواصل والموقع',
      ],
      en: [
        'Logo design & responsive marks',
        'Color systems with contrast guidelines',
        'Arabic & Latin typography pairing',
        'Brand guidelines documentation',
        'Social media & web branding assets',
      ],
    },
    relatedIds: ['ui-ux-design', 'website-development'],
  },
  {
    id: 'maintenance-support',
    index: '08',
    tier: 'additional',
    category: 'infrastructure',
    icon: 'wrench',
    name: {
      ar: 'الصيانة والدعم الفني',
      en: 'Website Maintenance & Technical Support',
    },
    summary: {
      ar: 'إصلاح الأعطال، تحديثات الأمان، تحسين الأداء المستمر، تحديثات المحتوى، وتخطيط النسخ الاحتياطي.',
      en: 'Bug fixes, security patching, continuous performance tuning, content updates, and backup planning.',
    },
    businessValue: {
      ar: 'يحافظ على استقرار موقعك بعد الإطلاق ويجنّبك توقف الخدمة أو تراكم المشاكل التقنية.',
      en: 'Keeps your digital products healthy, updated, and dependable well after launch day.',
    },
    deliverables: {
      ar: [
        'إصلاح الأعطال والمشاكل التقنية',
        'تحديثات الحزم والأمان الدورية',
        'تحسين الأداء ومراقبة الأخطاء',
        'تحديثات المحتوى والصفحات',
        'تخطيط النسخ الاحتياطي واستعادة البيانات',
      ],
      en: [
        'Bug fixing & issue resolution',
        'Dependency & security updates',
        'Ongoing performance improvements',
        'Content & section updates',
        'Backup planning & recovery readiness',
      ],
    },
    relatedIds: ['website-security', 'speed-optimization', 'migration-deployment'],
  },
  {
    id: 'seo-optimization',
    index: '09',
    tier: 'additional',
    category: 'growth',
    icon: 'search',
    name: {
      ar: 'الـ SEO التقني وتحسين الظهور',
      en: 'SEO & Website Optimization',
    },
    summary: {
      ar: 'إعداد فهرسة محركات البحث، الميتا داتا، خريطة الموقع، البيانات المنظمة، وتحسين مؤشرات Core Web Vitals.',
      en: 'Technical SEO setup, indexing readiness, metadata, sitemaps, structured data, and Core Web Vitals optimization.',
    },
    businessValue: {
      ar: 'يجهّز موقعك تقنيًا لتفهمه محركات البحث وتعرضه بشكل سليم — بدون وعود وهمية أو ضمانات تصدّر غير واقعية.',
      en: 'Builds strong technical foundations so search engines crawl and understand your pages properly — without unrealistic ranking guarantees.',
    },
    deliverables: {
      ar: [
        'تحسين الـ Technical SEO وهيكلة العناوين',
        'إعداد Metadata وOpen Graph لكل صفحة',
        'ملفات Sitemap.xml وRobots.txt',
        'البيانات المنظمة (Structured Data) المناسبة',
        'تحسين مؤشرات Core Web Vitals',
      ],
      en: [
        'Technical SEO & semantic heading audit',
        'Page metadata & Open Graph setup',
        'Sitemap.xml & robots.txt configuration',
        'Relevant JSON-LD structured data',
        'Core Web Vitals improvements',
      ],
    },
    relatedIds: ['speed-optimization', 'website-development'],
  },
  {
    id: 'automation-integrations',
    index: '10',
    tier: 'additional',
    category: 'systems',
    icon: 'workflow',
    name: {
      ar: 'أتمتة الأعمال والربط البرمجي',
      en: 'Business Automation & Integrations',
    },
    summary: {
      ar: 'أتمتة نماذج التواصل، ربط CRM، إشعارات البريد وتليجرام، وتكامل الـ API مع خدمات الطرف الثالث.',
      en: 'Contact form automation, CRM links, email and Telegram alerts, API integrations, and operational workflows.',
    },
    businessValue: {
      ar: 'يوفّر ساعات من الشغل اليدوي ويضمن وصول استفسارات العملاء وطلباتهم لفريقك فورًا بدون فقدان بيانات.',
      en: 'Saves manual hours and routes every inquiry, order, or alert straight to the right tool immediately.',
    },
    deliverables: {
      ar: [
        'أتمتة نماذج التواصل واستلام الطلبات',
        'ربط أنظمة CRM وجداول البيانات',
        'إشعارات بريد إلكتروني وTelegram فورية',
        'ربط API مع الأنظمة الخارجية',
        'أتمتة خطوات العمل المتكررة',
      ],
      en: [
        'Form & lead capture automation',
        'CRM & spreadsheet integrations',
        'Email & Telegram instant notifications',
        'Custom API integrations',
        'Automated workflow triggers',
      ],
    },
    relatedIds: ['custom-web-apps', 'dashboards', 'ecommerce-development'],
  },
  {
    id: 'speed-optimization',
    index: '11',
    tier: 'additional',
    category: 'infrastructure',
    icon: 'zap',
    name: {
      ar: 'تسريع المواقع وتحسين الأداء',
      en: 'Website Speed & Performance Optimization',
    },
    summary: {
      ar: 'ضغط وتحسين الصور، تقسيم الكود، استراتيجيات الكاشينج، وتحسين سرعة التحميل واستقرار العناصر.',
      en: 'Image optimization, asset minification, code splitting, caching strategies, and Core Web Vitals tuning.',
    },
    businessValue: {
      ar: 'موقع أسرع يعني تجربة أريح على شبكات الموبايل وفرصة أقل لخروج الزائر قبل ما يشوف خدمتك.',
      en: 'Faster loading keeps mobile visitors engaged and improves overall responsiveness across slower connections.',
    },
    deliverables: {
      ar: [
        'تحسين وضغط الصور والوسائط',
        'تقسيم الكود (Code Splitting) وتقليل الحزم',
        'إعداد سياسات الكاشينج (Caching)',
        'تحسين تحميل الخطوط والأصول',
        'مراجعة وتحسين Core Web Vitals',
      ],
      en: [
        'Image & media optimization',
        'Bundle trimming & code splitting',
        'Browser & CDN caching strategies',
        'Font & asset loading strategy',
        'Core Web Vitals tuning',
      ],
    },
    relatedIds: ['seo-optimization', 'maintenance-support'],
  },
  {
    id: 'migration-deployment',
    index: '12',
    tier: 'additional',
    category: 'infrastructure',
    icon: 'cloud',
    name: {
      ar: 'النقل والرفع السحابي (Migration & Deployment)',
      en: 'Website Migration & Deployment',
    },
    summary: {
      ar: 'نقل المواقع، ربط الدومينات، مساعدة في إعدادات DNS، الرفع على الاستضافات السحابية، وإطلاق الإنتاج.',
      en: 'Website migrations, domain connection, DNS setup guidance, cloud deployment, and production launch.',
    },
    businessValue: {
      ar: 'يضمن انتقال موقعك وإطلاقه بسلاسة بأقل توقف ممكن وبإعدادات نظيفة قابلة للتحديث السريع.',
      en: 'Moves your website live smoothly with clean DNS, HTTPS, and repeatable deployment workflows.',
    },
    deliverables: {
      ar: [
        'نقل المواقع وقواعد البيانات بحرص',
        'ربط الدومين وتجهيز SSL/HTTPS',
        'المساعدة في إعدادات DNS',
        'إعداد النشر على Cloudflare Pages أو السحابة',
        'التحقق بعد الإطلاق (Smoke Testing)',
      ],
      en: [
        'Careful site & asset migration',
        'Custom domain & HTTPS connection',
        'DNS configuration assistance',
        'Cloud hosting & CI/CD setup',
        'Post-launch verification checks',
      ],
    },
    relatedIds: ['maintenance-support', 'website-security'],
  },
  {
    id: 'dashboards',
    index: '13',
    tier: 'additional',
    category: 'systems',
    icon: 'bar-chart',
    name: {
      ar: 'لوحات التحكم وأنظمة الإدارة',
      en: 'Custom Dashboards & Management Systems',
    },
    summary: {
      ar: 'لوحات إدارة وتحليلات، إدارة الموظفين، متابعة المخزون، تتبع المبيعات، وإدارة بيانات العملاء.',
      en: 'Admin dashboards, analytics views, staff tracking, inventory management, sales overviews, and CRM interfaces.',
    },
    businessValue: {
      ar: 'يجمع بيانات شغلك المهمة في مكان واحد واضح يساعدك تاخد قرارات يومية أسرع وأدق.',
      en: 'Consolidates operational metrics and daily actions in one crisp interface built for clarity.',
    },
    deliverables: {
      ar: [
        'لوحات تحكم (Admin Dashboards) سريعة',
        'واجهات تقارير ورسوم بيانية واضحة',
        'أنظمة إدارة الموظفين والمهام',
        'متابعة المخزون والمبيعات',
        'إدارة سجلات العملاء والصلاحيات',
      ],
      en: [
        'Responsive admin dashboards',
        'Clean reporting & analytics UIs',
        'Staff & role management views',
        'Inventory & sales tracking',
        'Customer record management',
      ],
    },
    relatedIds: ['custom-web-apps', 'ecommerce-development'],
  },
  {
    id: 'pwa',
    index: '14',
    tier: 'additional',
    category: 'systems',
    icon: 'smartphone',
    name: {
      ar: 'تطبيقات الويب التقدمية (PWA)',
      en: 'Progressive Web Apps (PWA)',
    },
    summary: {
      ar: 'تجارب ويب قابلة للتثبيت على الموبايل بتنقّل شبيه بالتطبيقات، وعمل جزئي بدون إنترنت وإشعارات عند الدعم.',
      en: 'Installable web apps with app-like navigation, offline fallbacks where appropriate, and supported push notifications.',
    },
    businessValue: {
      ar: 'يمنح عملاءك تجربة قريبة من التطبيق على الهاتف من رابط ويب واحد دون تكلفة بناء تطبيقين منفصلين من البداية.',
      en: 'Delivers an installable mobile experience from a single web codebase without duplicate native builds.',
    },
    deliverables: {
      ar: [
        'إعداد Web App Manifest وأيقونات التثبيت',
        'Service Worker للتخزين المؤقت المناسب',
        'تجربة تنقل مريحة وشبيهة بالتطبيقات',
        'صفحات ووظائف أساسية عند ضعف الاتصال',
        'دعم إشعارات الويب حيث يكون متاحًا',
      ],
      en: [
        'Web app manifest & install prompts',
        'Service worker caching strategy',
        'App-like mobile navigation',
        'Offline fallbacks where suitable',
        'Push notifications where supported',
      ],
    },
    relatedIds: ['restaurant-solutions', 'website-development'],
  },
  {
    id: 'website-security',
    index: '15',
    tier: 'additional',
    category: 'infrastructure',
    icon: 'shield',
    name: {
      ar: 'أمان المواقع والموثوقية',
      en: 'Website Security & Reliability',
    },
    summary: {
      ar: 'تطبيق ممارسات برمجية آمنة، التحقق من المدخلات، المصادقة والصلاحيات، الحماية من السبام، وتخطيط النسخ الاحتياطي.',
      en: 'Secure coding practices, input validation, authentication integration, access control, spam protection, and backup strategy.',
    },
    businessValue: {
      ar: 'تقليل المخاطر الشائعة وحماية نماذج التواصل وبيانات النظام بإعدادات عملية شفافة — بدون ادّعاء شهادات أو ضمانات غير موجودة.',
      en: 'Reduces common attack surfaces with practical, transparent hardening — without claiming nonexistent certifications or guarantees.',
    },
    deliverables: {
      ar: [
        'التحقق من المدخلات وتنظيف البيانات',
        'تكامل المصادقة وإدارة الصلاحيات',
        'رؤوس أمان HTTP (Security Headers)',
        'حماية النماذج العامة من الرسائل المزعجة',
        'إرشادات وتخطيط النسخ الاحتياطي',
      ],
      en: [
        'Input validation & sanitization',
        'Authentication & access control setup',
        'HTTP security headers configuration',
        'Public form spam protection',
        'Backup planning & secret hygiene',
      ],
    },
    relatedIds: ['maintenance-support', 'custom-web-apps', 'migration-deployment'],
  },
];
