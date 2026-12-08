(function () {
  'use strict';

  /* ================= الإعدادات (عدّل من هنا) ================= */
  var CONFIG = {
    whatsapp: '970598838873',
    // ضع true بعد أن تضع صورتك في images/profile.jpg
    hasProfile: true,
    profile: 'images/profile.jpg'
  };

  var SOCIALS = [
    { id: 'github', label: 'GitHub', url: 'https://github.com/AdhamAlbanna' },
    { id: 'linkedin', label: 'LinkedIn', url: 'https://www.linkedin.com/in/adhamalbanna' },
    { id: 'instagram', label: 'Instagram', url: 'https://www.instagram.com/adham.albanna' },
    { id: 'facebook', label: 'Facebook', url: 'https://www.facebook.com/adhambna' },
    { id: 'x', label: 'X / Twitter', url: 'https://x.com/adham_albanna' }
  ];

  /* ================= المشاريع =================
     لإضافة مشروع: انسخ كائناً وعدّله.
     images: أسماء ملفات داخل images/projects/<folder>/ مثل ['1.jpg','2.jpg'] (اتركها [] لعرض placeholder)
     cats: ios | flutter | stores | services */
  var PROJECTS = [
    {
      id: 'mapee', folder: 'mapee', cats: ['flutter', 'services'], colors: ['#7c5cff', '#22d3ee'],
      name: { ar: 'مابي', en: 'Mapee' }, nameLatin: 'Mapee',
      short: { ar: 'تطبيق لعشّاق السفر يربط المرشدين السياحيين بالمسافرين.', en: 'A travel app connecting tour guides with travelers.' },
      long: { ar: 'تطبيق لعشّاق السفر يربط المرشدين السياحيين بالمسافرين؛ تُخطَّط الرحلات ومساراتها على الخريطة ويمكن للآخرين الانضمام إليها. بُني بالكامل قبل عصر مساعدات الذكاء الاصطناعي.', en: 'A travel app that connects tour guides with travelers. Trips and their routes are planned on the map and others can join them. Built entirely before the era of AI coding assistants.' },
      tags: ['Flutter', 'Dart', 'GetX', 'Google Maps', 'REST API', 'Firebase', 'APNs', 'FCM', 'Payment'],
      year: '', images: ['1.jpg'], links: []
    },
    {
      id: 'mazayen', folder: 'mazayen-alqabail', cats: ['ios'], colors: ['#b45309', '#E5A544'],
      name: { ar: 'مزاين القبائل', en: 'Mazayen Al-Qabail' }, nameLatin: 'Mazayen',
      short: { ar: 'تطبيق لعرض وبيع الإبل في السعودية، مع منشورات وتعليقات.', en: 'An app for showing and selling camels in Saudi Arabia, with posts and comments.' },
      long: { ar: 'تطبيق لعرض وبيع الإبل في السعودية، فيه منشورات وتعليقات وصفحة لأخبار الإبل.', en: 'An app for showing and selling camels in Saudi Arabia, with posts, comments and a camel news page.' },
      tags: ['Swift', 'UIKit', 'Firebase', 'Upload Photo', 'Social Communication'],
      year: '', images: ['1.jpg'], links: []
    },
    {
      id: 'taami', folder: 'taami', cats: ['flutter', 'stores'], colors: ['#0f766e', '#14b8a6'],
      name: { ar: 'طعامي', en: 'Taami' }, nameLatin: 'Taami',
      short: { ar: 'يربط المتبرعين بفائض الطعام بالمستفيدين.', en: 'Connects food donors with those in need.' },
      long: { ar: 'يربط المتبرعين بفائض الطعام بالمستفيدين، مع خيارات إعادة التدوير والتوصيل.', en: 'Connects donors of surplus food with beneficiaries, with recycling and delivery options.' },
      tags: ['Flutter', 'Dart', 'GetX', 'Google Maps', 'OTP', 'REST API', 'QR Codes'],
      year: '2023', images: ['1.png'],
      links: [{ type: 'appstore', url: 'https://apps.apple.com/app/id6463826470' }]
    },
    {
      id: 'bast', folder: 'bast', cats: ['flutter', 'services'], colors: ['#8b5cf6', '#6d5bff'],
      name: { ar: 'بسط', en: 'Bast' }, nameLatin: 'Bast',
      short: { ar: 'عرض عقارات بفكرة مبتكرة: المستأجر يدفع شهرياً والمالك يستلم الإيجار السنوي.', en: 'Real-estate app with an innovative idea: tenants pay monthly while owners get the full annual rent.' },
      long: { ar: 'تطبيق عرض عقارات بفكرة مبتكرة؛ يدفع التطبيق للمالك الإيجار السنوي كاملاً، بينما يدفع المستأجر أقساطاً شهرية.', en: 'A real-estate listing app with an innovative idea: the app pays the owner the full annual rent upfront, while the tenant pays in monthly installments.' },
      tags: ['Flutter'],
      year: '', images: ['1.png'],
      links: [{ type: 'appstore', url: 'https://apps.apple.com/app/id6466999206' }]
    },
    {
      id: 'wakeel', folder: 'wakeel', cats: ['ios', 'services'], colors: ['#0f766e', '#14b8a6'],
      name: { ar: 'وكيل', en: 'Wakeel' }, nameLatin: 'Wakeel',
      short: { ar: 'تطبيق iOS أصلي لإدارة قضايا التركات والميراث.', en: 'Native iOS app for managing inheritance cases.' },
      long: { ar: 'تطبيق iOS أصلي (Swift / UIKit) لإدارة قضايا التركات والميراث، بأدوار الوكيل والوريث.', en: 'A native iOS app (Swift / UIKit) for managing estate and inheritance cases, with agent and heir roles.' },
      tags: ['Swift', 'UIKit', 'Multi-role'],
      year: '2022', images: ['1.png'], links: []
    },
    {
      id: 'nado', folder: 'nado-store', cats: ['stores'], colors: ['#e11d48', '#f43f5e'],
      name: { ar: 'نادو ستور', en: 'Nado Store' }, nameLatin: 'Nado Store',
      short: { ar: 'متجر إلكتروني بأسلوب AliExpress مع فلاتر وبحث وتقييمات.', en: 'An AliExpress-style e-commerce store with filters, search and ratings.' },
      long: { ar: 'متجر إلكتروني بأسلوب AliExpress، فيه أقسام وفلاتر وبحث وتقييمات وبوابات دفع.', en: 'An AliExpress-style online store with categories, filters, search, ratings and payment gateways.' },
      tags: ['E-commerce', 'Payments', 'Search', 'Filters'], /* TODO: أضف التقنيات */
      year: '', images: ['1.png'], links: []
    },
    {
      id: 'sabr', folder: 'sabr', cats: ['stores'], colors: ['#f97316', '#fb923c'],
      name: { ar: 'سبر', en: 'Sabr' }, nameLatin: 'Sabr',
      short: { ar: 'تطبيق متجر مع تطبيق سائق توصيل منفصل وتتبع حي للطلب.', en: 'A store app with a separate delivery-driver app and live order tracking.' },
      long: { ar: 'تطبيق متجر مع تطبيق سائق توصيل منفصل، وتتبع حي للطلب على الخريطة.', en: 'A store app with a separate delivery-driver app and live order tracking on the map.' },
      tags: ['Google Maps', 'Live Tracking', 'Driver App'], /* TODO: أضف التقنيات */
      year: '', images: ['1.png'], links: []
    },
    {
      id: 'maqtorah', folder: 'maqtorah', cats: ['stores', 'services'], colors: ['#0f4a5c', '#f59e0b'],
      name: { ar: 'مقطورة', en: 'Maqtorah' }, nameLatin: 'Maqtorah',
      short: { ar: 'شبيه بـ Uber للنقل الثقيل، بتطبيقين للناقل والعميل.', en: 'An Uber-like app for heavy transport, with separate carrier and customer apps.' },
      long: { ar: 'تطبيق شبيه بـ Uber للنقل الثقيل؛ تطبيقان منفصلان للناقل والعميل، مع موقع حي وخرائط Google ومحادثة وتقييمات.', en: 'An Uber-like app for heavy transport: two separate apps for the carrier and the customer, with live location, Google Maps, chat and ratings.' },
      tags: ['Google Maps', 'Live Location', 'Chat', 'Ratings'], /* TODO: أضف التقنيات */
      year: '', images: ['1.png'], links: [{ type: 'appstore', url: 'https://apps.apple.com/app/id6754511863' }]
    },
    {
      id: 'molance', folder: 'molance', cats: ['ios', 'flutter', 'services'], colors: ['#10b981', '#4f46e5'], wip: true,
      name: { ar: 'مولانس', en: 'Molance' }, nameLatin: 'Molance',
      short: { ar: 'مشروعي الشخصي: تطبيق لطب الأسنان بنموذج ثلاثي الأبعاد تفاعلي، قريباً.', en: 'My personal project: a dental app with an interactive 3D model, coming soon.' },
      long: { ar: 'تطبيق لطب الأسنان يربط الطبيب بالمريض، فيه نموذج ثلاثي الأبعاد تفاعلي للفكين والأسنان يعدّل فيه الطبيب حالة كل سن ويُحفظ في ملف المريض، إضافة إلى أدوات ذكاء اصطناعي وتقييم المريض للطبيب. بدأ كتطبيق iOS أصلي (Swift / UIKit / SceneKit / Firebase)، ويجري نقله إلى Flutter. مشروع شخصي لي، قيد التطوير وسيُنشر قريباً.', en: 'A dental app connecting doctor and patient, with an interactive 3D model of the jaws and teeth where the doctor edits each tooth\'s condition and it is saved to the patient file, plus AI tools and patient-to-doctor ratings. It started as a native iOS app (Swift / UIKit / SceneKit / Firebase) and is being migrated to Flutter. This is my own personal project, currently in development and launching soon.' },
      tags: ['Swift', 'UIKit', 'SceneKit', 'Firebase', 'Flutter', 'AI'],
      year: '', images: ['1.jpg'], links: []
    }
  ];

  var SERVICES = [
    { icon: 'apple', t: { ar: 'تطوير تطبيقات iOS أصلية ⁦(Swift / UIKit / SwiftUI)⁩', en: 'Native iOS app development (Swift / UIKit / SwiftUI)' } },
    { icon: 'layers', t: { ar: 'تطوير تطبيقات Flutter لأندرويد وiOS معاً بكود واحد', en: 'Flutter apps for Android and iOS from a single codebase' } },
    { icon: 'refresh', t: { ar: 'نقل التطبيقات القديمة ⁦(Swift/Native)⁩ إلى Flutter مع تحديث التصميم', en: 'Migrating legacy native apps to Flutter with a refreshed design' } },
    { icon: 'users', t: { ar: 'تطبيقات متعددة الأدوار (عميل / سائق / مدير / مزود خدمة)', en: 'Multi-role apps (customer / driver / admin / service provider)' } },
    { icon: 'pin', t: { ar: 'ربط الخرائط والتتبع الحي ⁦(Google Maps / Live Location)⁩', en: 'Maps and live tracking (Google Maps / Live Location)' } },
    { icon: 'cloud', t: { ar: 'ربط Firebase ⁦(Auth / Firestore / Notifications)⁩ وبوابات الدفع', en: 'Firebase (Auth / Firestore / Notifications) and payment gateways' } },
    { icon: 'plug', t: { ar: 'ربط التطبيقات بجميع الـ APIs: سيرفرات وخدمات وأدوات خارجية', en: 'Connecting apps to any API: servers, services and third-party tools' } },
    { icon: 'wrench', t: { ar: 'إعادة بناء التطبيقات القديمة وتطويرها', en: 'Rebuilding and modernizing old apps' } },
    { icon: 'rocket', t: { ar: 'صيانة وتطوير التطبيقات الموجودة ونشرها على App Store وGoogle Play', en: 'Maintaining existing apps and publishing to the App Store and Google Play' } }
  ];

  var ICONS = {
    apple: '<path d="M12 7.6C10.4 6.4 6.6 6 5.1 9.6c-1.3 3 .4 7.9 2.4 10 1.1 1.2 2.3 1 4.5.3 2.2.7 3.4.9 4.5-.3.9-1 1.9-2.6 2.3-4-2.6-1.2-3.2-4.7-.5-6.1C16.7 6.6 13.5 6.6 12 7.6z"/><path d="M12.3 6.4c0-2 1.4-3.5 3.4-3.7 0 2-1.4 3.5-3.4 3.7z"/>',
    layers: '<path d="M12 3l9 5-9 5-9-5 9-5z"/><path d="M3 13l9 5 9-5"/>',
    refresh: '<path d="M20 11a8 8 0 0 0-14-4M4 4v4h4"/><path d="M4 13a8 8 0 0 0 14 4M20 20v-4h-4"/>',
    users: '<circle cx="9" cy="8" r="3"/><path d="M3 20c0-3.500 2.500-6 6-6s6 2.500 6 6"/><circle cx="17" cy="9" r="2.500"/><path d="M17 14c2.500 0 4 2 4 5"/>',
    pin: '<path d="M12 21s7-6.500 7-12a7 7 0 0 0-14 0c0 5.500 7 12 7 12z"/><circle cx="12" cy="9" r="2.500"/>',
    cloud: '<path d="M7 18a4 4 0 0 1-.5-8 5.500 5.500 0 0 1 10.500 1A3.500 3.500 0 0 1 17 18H7z"/>',
    plug: '<path d="M9 2v5M15 2v5M6 7h12v4a6 6 0 0 1-12 0V7z"/><path d="M12 17v5"/>',
    wrench: '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>',
    rocket: '<rect x="6" y="2" width="12" height="20" rx="2.5"/><path d="M12 15V8"/><path d="M9 11l3-3 3 3"/><path d="M11 18.5h2"/>',
  };

  var SOCIAL_ICONS = {
    whatsapp: 'M12 2a10 10 0 0 0-8.600 15.100L2 22l5-1.300A10 10 0 1 0 12 2zm0 18.200c-1.500 0-3-.4-4.200-1.200l-.3-.2-3 .8.800-2.900-.2-.3A8.200 8.200 0 1 1 12 20.200zm4.500-6.100c-.2-.1-1.500-.7-1.700-.8-.2-.1-.4-.1-.6.100l-.8 1c-.1.200-.3.200-.5.100-1.500-.7-2.500-1.300-3.400-2.900-.3-.5.300-.5.800-1.500.1-.2 0-.3 0-.5l-.8-1.800c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.100-.7.300-.7.700-1 1.500-1 2.400.1 1.100.5 2.100 1.200 3 1.300 1.700 2.900 3 5 3.800 1.800.7 2.500.6 3.400.5.700-.1 1.700-.7 1.900-1.400.2-.6.200-1.200.1-1.300-.1-.1-.3-.2-.5-.3z',
    github: 'M12 2a10 10 0 0 0-3.200 19.500c.5.1.7-.2.7-.5v-1.700c-2.800.6-3.400-1.300-3.400-1.300-.5-1.200-1.100-1.500-1.100-1.500-.9-.6.100-.6.100-.6 1 .1 1.500 1 1.500 1 .9 1.500 2.300 1.100 2.900.8.1-.7.3-1.100.6-1.400-2.200-.3-4.600-1.100-4.600-5 0-1.100.4-2 1-2.700-.1-.3-.4-1.300.1-2.700 0 0 .8-.3 2.800 1a9.600 9.600 0 0 1 5 0c1.900-1.300 2.800-1 2.800-1 .5 1.400.2 2.400.1 2.700.6.700 1 1.600 1 2.700 0 3.900-2.400 4.700-4.600 5 .4.3.7.9.7 1.900v2.800c0 .3.2.6.7.5A10 10 0 0 0 12 2z',
    linkedin: 'M4.500 3a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM3 9h3.100v12H3V9zm6 0h3v1.700c.5-.9 1.700-1.900 3.500-1.900 3.500 0 4.100 2.300 4.100 5.300V21H16.500v-6c0-1.400 0-3.200-2-3.200s-2.300 1.500-2.300 3.100V21H9V9z',
    instagram: 'M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7zm5 3.500a4.500 4.500 0 1 1 0 9 4.500 4.500 0 0 1 0-9zm0 2a2.500 2.500 0 1 0 0 5 2.500 2.500 0 0 0 0-5zM17.500 5.800a1.100 1.100 0 1 1 0 2.200 1.100 1.100 0 0 1 0-2.200z',
    facebook: 'M13.500 22v-8.500H16.400l.5-3.400h-3.400V8c0-1 .3-1.700 1.700-1.700H17V3.300C16.700 3.300 15.700 3.200 14.500 3.200c-2.500 0-4.200 1.500-4.200 4.300v2.600H7.400v3.400h2.900V22h3.200z',
    x: 'M17.800 3h3.100l-6.800 7.700L22 21h-6.200l-4.900-6.400L5.300 21H2.200l7.300-8.300L2 3h6.400l4.400 5.800L17.800 3zm-1.100 16.200h1.700L7.400 4.700H5.600l11.100 14.500z',
    appstore: 'M17.500 12.500c0-2.300 1.900-3.400 2-3.500-1.100-1.600-2.800-1.800-3.400-1.800-1.400-.1-2.800.9-3.500.9s-1.800-.8-3-.8c-1.500 0-3 .9-3.800 2.300-1.600 2.800-.4 7 1.200 9.300.8 1.100 1.700 2.400 2.900 2.300 1.200 0 1.600-.7 3-.7s1.800.7 3 .7 2-1.100 2.800-2.200c.9-1.300 1.200-2.500 1.300-2.600-.1 0-2.500-1-2.500-3.900zM15.200 5.600c.6-.8 1.100-1.900.9-3-.9 0-2.100.6-2.700 1.400-.6.700-1.100 1.800-1 2.900 1.100.1 2.200-.5 2.800-1.300z'
  };

  /* ================= الترجمة ================= */
  var T = {
    ar: {
      skip: 'انتقل إلى المحتوى', logo: 'م. أدهم البنا',
      nav_about: 'نبذة', nav_services: 'الخدمات', nav_work: 'أعمالي', nav_contact: 'تواصل',
      wa_cta: 'تواصل عبر واتساب',
      hero_pill: 'متاح لمشاريع جديدة', hero_pill_job: 'متاح لوظيفة بدوام كامل · عن بُعد',
      hero_name: 'م. أدهم البنا |', hero_role: 'مطوّر تطبيقات الموبايل',
      hero_sub: 'أحوّل فكرتك إلى تطبيق iOS وAndroid احترافي، بخبرة هندسية تتجاوز 7 سنوات، وبسرعة أكبر بفضل أدوات الذكاء الاصطناعي.',
      hero_cta1: 'شاهد أعمالي', hero_cta2: 'اطلب تطبيقك',
      stat1: 'سنوات خبرة', stat2: 'تطبيقات منجزة', stat3: 'أصلي أو هجين',
      about_title: 'مهندس موبايل من غزة، أبني تطبيقات تعمل في العالم كله',
      about_p1: 'أدهم ياسر البنا (Adham Yasser Albanna)، مهندس تطبيقات موبايل أول (Senior Mobile Application Engineer)، متخصص في iOS (Swift/UIKit) وFlutter (Dart)، بخبرة تزيد عن 7 سنوات، من غزة – فلسطين.',
      about_p2: 'منذ يناير 2025 أعمل مديراً مالياً وتشغيلياً في Shark Kitchen، مع الاستمرار في تطوير التطبيقات.',
      about_ai: 'بعد سنوات طويلة من بناء التطبيقات وتطويرها، وكتابة الكود وفهمه سطراً سطراً قبل عصر الذكاء الاصطناعي، أوظّف اليوم أدوات الذكاء الاصطناعي (مثل ⁦Claude Code⁩) لبناء البرامج والتطبيقات بنتائج لافتة وفي وقت قياسي، مع أداء عالٍ وأمان موثوق.',
      cv_btn: 'تحميل السيرة الذاتية',
      tl1_t: 'بكالوريوس تكنولوجيا المعلومات', tl1_d: 'الجامعة الإسلامية بغزة',
      tl2_t: 'زمالة تطوير iOS/Swift', tl2_d: 'PITA',
      tl3_t: 'مطوّر موبايل أول', tl3_d: 'ProgSpaceSA (عن بُعد) · نوفمبر 2021 – يناير 2025',
      tl4_t: 'مدير مالي وتشغيلي', tl4_d: 'Shark Kitchen، مع الاستمرار في تطوير التطبيقات',
      tl5_time: 'اللغات', tl5_t: 'العربية (لغة أم) · الإنجليزية (متوسط)',
      services_title: 'ماذا أقدّم لك',
      work_title: 'تطبيقات أطلقتها وأخرى قيد البناء',
      f_all: 'الكل', f_ios: 'iOS Native', f_flutter: 'Flutter', f_stores: 'متاجر وتوصيل', f_services: 'خدمات',
      details: 'تفاصيل', wip: 'قيد التطوير', appstore: 'App Store', playstore: 'Google Play',
      why_eyebrow: 'لماذا أنا', why_title: 'لماذا تعمل معي؟',
      why: [
        ['+7', 'خبرة هندسية حقيقية في Native وFlutter'],
        ['AI', 'تسليم أسرع بفضل أدوات الذكاء الاصطناعي'],
        ['13', 'تجربة في تطبيقات متعددة الأدوار والخرائط والدفع'],
        ['24/7', 'تواصل واضح ومتابعة بعد التسليم']
      ],
      contact_title: 'لديك فكرة تطبيق؟ لنبدأ.',
      contact_sub: 'أرسل لي فكرتك على واتساب وسأردّ عليك بأقرب وقت.',
      footer: '© 2026 م. أدهم البنا — جميع الحقوق محفوظة',
      wa_msg: 'مرحباً م. أدهم، أريد الاستفسار عن تطوير تطبيق',
      title: 'م. أدهم البنا | مطوّر تطبيقات iOS وFlutter'
    },
    en: {
      skip: 'Skip to content', logo: 'Eng. Adham Albanna',
      nav_about: 'About', nav_services: 'Services', nav_work: 'Work', nav_contact: 'Contact',
      wa_cta: 'Chat on WhatsApp',
      hero_pill: 'Available for new projects', hero_pill_job: 'Open to full-time remote roles',
      hero_name: 'Eng. Adham Albanna |', hero_role: 'Mobile App Developer',
      hero_sub: 'I turn your idea into a professional iOS and Android app, with 7+ years of engineering experience, delivered faster thanks to AI-assisted development.',
      hero_cta1: 'View my work', hero_cta2: 'Request your app',
      stat1: 'years of experience', stat2: 'apps delivered', stat3: 'native or hybrid',
      about_title: 'A mobile engineer from Gaza building apps for the whole world',
      about_p1: 'Adham Yasser Albanna, Senior Mobile Application Engineer specialized in iOS (Swift/UIKit) and Flutter (Dart), with more than 7 years of experience, based in Gaza, Palestine.',
      about_p2: 'Since January 2025 I have been working as Financial & Operations Manager at Shark Kitchen, while continuing to develop apps.',
      about_ai: 'After years of building apps and writing code by hand, understanding every line long before the AI era, I now use AI tools such as Claude Code to deliver software and apps with outstanding results in record time, without compromising on performance or security.',
      cv_btn: 'Download CV',
      tl1_t: 'B.Sc. in Information Technology', tl1_d: 'The Islamic University of Gaza',
      tl2_t: 'iOS/Swift Development Fellowship', tl2_d: 'PITA',
      tl3_t: 'Senior Mobile Developer', tl3_d: 'ProgSpaceSA (remote) · Nov 2021 – Jan 2025',
      tl4_t: 'Financial & Operations Manager', tl4_d: 'Shark Kitchen, while still developing apps',
      tl5_time: 'Languages', tl5_t: 'Arabic (native) · English (intermediate)',
      services_title: 'What I offer',
      work_title: 'Apps I have shipped, and some still in the making',
      f_all: 'All', f_ios: 'iOS Native', f_flutter: 'Flutter', f_stores: 'Stores & Delivery', f_services: 'Services',
      details: 'Details', wip: 'In development', appstore: 'App Store', playstore: 'Google Play',
      why_eyebrow: 'Why me', why_title: 'Why work with me?',
      why: [
        ['7+', 'Real engineering experience in Native and Flutter'],
        ['AI', 'Faster delivery thanks to AI tools'],
        ['13', 'Experience with multi-role apps, maps and payments'],
        ['24/7', 'Clear communication and post-delivery follow-up']
      ],
      contact_title: 'Got an app idea? Let\'s start.',
      contact_sub: 'Send me your idea on WhatsApp and I will get back to you as soon as possible.',
      footer: '© 2026 Eng. Adham Albanna — All rights reserved',
      wa_msg: 'Hello Eng. Adham, I would like to ask about developing an app',
      title: 'Adham Albanna | iOS & Flutter Mobile App Developer'
    }
  };

  /* ================= المنطق ================= */
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var lang = 'ar', filter = 'all';
  try { var saved = localStorage.getItem('lang'); if (saved === 'en' || saved === 'ar') lang = saved; } catch (e) {}

  function svg(path, cls) { return '<svg viewBox="0 0 24 24" aria-hidden="true"' + (cls ? ' class="' + cls + '"' : '') + '><path d="' + path + '"/></svg>'; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  function renderSocials() {
    var html = SOCIALS.map(function (s) {
      return '<a href="' + s.url + '" target="_blank" rel="noopener" aria-label="' + s.label + '">' + svg(SOCIAL_ICONS[s.id]) + '</a>';
    }).join('');
    $$('[data-socials]').forEach(function (el) { el.innerHTML = html; });
    $$('[data-icon="whatsapp"]').forEach(function (el) { el.innerHTML = svg(SOCIAL_ICONS.whatsapp); });
  }

  function renderServices() {
    $('#servicesGrid').innerHTML = SERVICES.map(function (s, i) {
      return '<article class="card reveal" style="transition-delay:' + i * 60 + 'ms"><div class="ico"><svg viewBox="0 0 24 24" aria-hidden="true">' + ICONS[s.icon] + '</svg></div><h3 data-sv="' + i + '">' + esc(s.t[lang]) + '</h3></article>';
    }).join('');
  }

  function screenHTML(p, img, idx) {
    if (img) return '<img src="images/projects/' + p.folder + '/' + img + '" alt="' + esc(p.name[lang]) + ' – ' + (idx + 1) + '" loading="lazy">';
    return '<div class="ph">' + esc(p.name[lang]) + '<small>' + esc(p.nameLatin) + '</small></div>';
  }
  function phoneHTML(p, img, idx) {
    return '<div class="phone"><div class="phone-screen" style="--c1:' + p.colors[0] + ';--c2:' + p.colors[1] + '">' + screenHTML(p, img, idx) + '</div></div>';
  }

  function renderProjects() {
    var t = T[lang];
    $('#projectsGrid').innerHTML = PROJECTS.map(function (p, i) {
      var hidden = filter !== 'all' && p.cats.indexOf(filter) < 0;
      return '<article class="project reveal' + (hidden ? ' hide' : '') + '" data-id="' + p.id + '">' +
        '<div class="stage" style="--pc:' + p.colors[0] + '">' + (p.wip ? '<span class="badge">' + t.wip + '</span>' : '') + phoneHTML(p, p.images[0], 0) + '</div>' +
        '<div class="project-body"><h3>' + esc(p.name[lang]) + (p.year ? '<em>' + p.year + '</em>' : '') + '</h3>' +
        '<p>' + esc(p.short[lang]) + '</p>' +
        '<div class="tags">' + p.tags.map(function (g) { return '<span>' + esc(g) + '</span>'; }).join('') + '</div>' +
        '<button class="more" type="button" data-open="' + p.id + '">' + t.details + ' ←</button></div></article>';
    }).join('');
    if (lang === 'en') $$('.more').forEach(function (b) { b.textContent = t.details + ' →'; });
    observe();
  }

  function renderFilters() {
    var t = T[lang];
    $('#filters').innerHTML = ['all', 'ios', 'flutter', 'stores', 'services'].map(function (f) {
      return '<button type="button" role="tab" class="filter' + (f === filter ? ' on' : '') + '" data-f="' + f + '" aria-selected="' + (f === filter) + '">' + t['f_' + f] + '</button>';
    }).join('');
  }

  function renderWhy() {
    $('#whyGrid').innerHTML = T[lang].why.map(function (w, i) {
      return '<div class="why reveal" style="transition-delay:' + i * 70 + 'ms"><b>' + w[0] + '</b><p>' + w[1] + '</p></div>';
    }).join('');
  }

  function waUrl() { return 'https://wa.me/' + CONFIG.whatsapp + '?text=' + encodeURIComponent(T[lang].wa_msg); }

  function applyLang() {
    var t = T[lang], root = document.documentElement;
    root.lang = lang; root.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title = t.title;
    $$('[data-i18n]').forEach(function (el) { var v = t[el.getAttribute('data-i18n')]; if (v) el.textContent = v; });
    $$('[data-wa]').forEach(function (a) { a.href = waUrl(); });
    $('#langBtn').textContent = lang === 'ar' ? 'EN' : 'ع';
    var av = $('#avatar img'); if (av) av.alt = $('#avatar').getAttribute('data-alt-' + lang);
    $$('[data-sv]').forEach(function (h) { h.textContent = SERVICES[h.getAttribute('data-sv')].t[lang]; });
    renderFilters(); renderProjects(); renderWhy();
    if (!$('#modal').hidden) closeModal();
  }

  /* Modal */
  var lastFocus = null;
  function openModal(id) {
    var p = PROJECTS.filter(function (x) { return x.id === id; })[0]; if (!p) return;
    var t = T[lang];
    var imgs = p.images.length ? p.images : [null, null, null];
    var links = p.links.map(function (l) {
      return '<a class="btn btn-ghost btn-sm" href="' + l.url + '" target="_blank" rel="noopener">' + svg(SOCIAL_ICONS.appstore).replace('<svg', '<svg width="18" height="18" fill="currentColor"') + t[l.type] + '</a>';
    }).join('');
    $('#modalBody').innerHTML =
      '<div class="m-gallery" style="--pc:' + p.colors[0] + '">' + imgs.map(function (im, i) { return phoneHTML(p, im, i); }).join('') + '</div>' +
      '<div class="m-info"><h3 id="mTitle">' + esc(p.name[lang]) + (p.wip ? ' · ' + t.wip : '') + '</h3><p>' + esc(p.long[lang]) + '</p>' +
      '<div class="tags">' + p.tags.map(function (g) { return '<span>' + esc(g) + '</span>'; }).join('') + '</div>' +
      (links ? '<div class="m-links">' + links + '</div>' : '') + '</div>';
    lastFocus = document.activeElement;
    $('#modal').hidden = false; document.body.style.overflow = 'hidden';
    $('.modal-x').focus();
  }
  function closeModal() {
    $('#modal').hidden = true; document.body.style.overflow = '';
    if (lastFocus) lastFocus.focus();
  }

  /* Reveal */
  var io = null;
  function observe() {
    var els = $$('.reveal:not(.in)');
    if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) { els.forEach(function (e) { e.classList.add('in'); }); return; }
    io = io || new IntersectionObserver(function (en) {
      en.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } });
    }, { threshold: .12 });
    els.forEach(function (e) { io.observe(e); });
  }

  function init() {
    if (CONFIG.hasProfile) {
      var im = new Image(); im.src = CONFIG.profile; im.decoding = 'async';
      $('#avatar').insertBefore(im, $('#avatar').firstChild);
      $('.avatar-fallback').remove();
    }
    renderSocials(); renderServices();
    applyLang();
    observe();

    $('#langBtn').addEventListener('click', function () {
      lang = lang === 'ar' ? 'en' : 'ar';
      try { localStorage.setItem('lang', lang); } catch (e) {}
      applyLang();
    });
    $('#filters').addEventListener('click', function (e) {
      var b = e.target.closest('[data-f]'); if (!b) return;
      filter = b.getAttribute('data-f'); renderFilters(); renderProjects();
    });
    $('#projectsGrid').addEventListener('click', function (e) {
      var b = e.target.closest('[data-open]'); if (b) openModal(b.getAttribute('data-open'));
    });
    $('#modal').addEventListener('click', function (e) { if (e.target.closest('[data-close]')) closeModal(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !$('#modal').hidden) closeModal(); });

    var burger = $('#burger'), nav = $('#nav');
    burger.addEventListener('click', function () {
      var o = nav.classList.toggle('open'); burger.setAttribute('aria-expanded', o);
    });
    nav.addEventListener('click', function (e) { if (e.target.tagName === 'A') { nav.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); } });

    var header = $('#header');
    var onScroll = function () { header.classList.toggle('scrolled', window.scrollY > 20); };
    window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
  }
  init();
})();
