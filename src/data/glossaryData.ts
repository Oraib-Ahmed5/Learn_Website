import type { LocalizedText } from '../types/techpath';

export interface GlossaryTerm {
  id: string;
  term: string;
  arabicTerm: string;
  category: LocalizedText;
  definition: LocalizedText;
  example: LocalizedText;
}

export const glossaryTerms: GlossaryTerm[] = [
  {
    id: 'api',
    term: 'API (Application Programming Interface)',
    arabicTerm: 'واجهة برمجة التطبيقات',
    category: { en: 'Web & Software', ar: 'الويب والبرمجيات' },
    definition: {
      en: 'A set of rules and endpoints that allows two software applications to communicate and exchange data.',
      ar: 'مجموعة من القواعد ونقاط الاتصال التي تسمح لتطبيقين برمجيين بالتواصل وتبادل البيانات.',
    },
    example: {
      en: 'A weather mobile app calls a weather API to fetch today’s temperature in JSON format.',
      ar: 'تطبيق الطقس يتصل بواجهة API لجلب درجة الحرارة اليوم بصيغة JSON.',
    },
  },
  {
    id: 'git',
    term: 'Git & Version Control',
    arabicTerm: 'نظام التحكم بالإصدارات Git',
    category: { en: 'Software Engineering', ar: 'هندسة البرمجيات' },
    definition: {
      en: 'A system that tracks changes to source code over time so developers can collaborate safely and revert mistakes.',
      ar: 'نظام يتتبع التغييرات في الشيفرة البرمجية عبر الزمن لتمكين المطورين من التعاون بأمان والتراجع عن الأخطاء.',
    },
    example: {
      en: 'Using `git commit` to save a snapshot of your project before adding a new feature.',
      ar: 'استخدام أمر `git commit` لحفظ نسخة من مشروعك قبل إضافة ميزة جديدة.',
    },
  },
  {
    id: 'mqtt',
    term: 'MQTT',
    arabicTerm: 'بروتوكول MQTT',
    category: { en: 'IoT & Networking', ar: 'إنترنت الأشياء والشبكات' },
    definition: {
      en: 'A lightweight publish/subscribe messaging protocol designed for constrained IoT devices and low-bandwidth networks.',
      ar: 'بروتوكول مراسلة خفيف يعتمد على النشر والاشتراك، مصمم لأجهزة إنترنت الأشياء والشبكات محدودة النطاق.',
    },
    example: {
      en: 'An ESP32 temperature sensor publishes readings to an MQTT topic every 10 seconds.',
      ar: 'حساس حرارة ESP32 ينشر القراءات إلى موضوع MQTT كل 10 ثوانٍ.',
    },
  },
  {
    id: 'owasp',
    term: 'OWASP Top 10',
    arabicTerm: 'قائمة OWASP لأخطر 10 ثغرات',
    category: { en: 'Cybersecurity', ar: 'الأمن السيبراني' },
    definition: {
      en: 'A globally recognized awareness document listing the 10 most critical security risks to web applications.',
      ar: 'وثيقة عالمية معتمدة تصنف أخطر 10 مخاطر أمنية تهدد تطبيقات الويب.',
    },
    example: {
      en: 'Checking your login form against Broken Access Control and Injection flaws.',
      ar: 'فحص نموذج تسجيل الدخول ضد ثغرات كسر التحكم بالوصول وحقن البيانات.',
    },
  },
  {
    id: 'sql-nosql',
    term: 'SQL vs NoSQL',
    arabicTerm: 'قواعد البيانات العلائقية مقابل غير العلائقية',
    category: { en: 'Databases', ar: 'قواعد البيانات' },
    definition: {
      en: 'SQL databases store structured data in tables with fixed schemas; NoSQL databases store flexible documents, key-values, or graphs.',
      ar: 'تخزن قواعد SQL البيانات في جداول منظمة بمخطط ثابت، بينما تخزن NoSQL مستندات مرنة أو أزواج مفتاح-قيمة.',
    },
    example: {
      en: 'PostgreSQL (SQL) for university grade records; MongoDB (NoSQL) for varied product catalogs.',
      ar: 'PostgreSQL لسجلات الدرجات الجامعية؛ وMongoDB لكتالوجات المنتجات المتنوعة.',
    },
  },
  {
    id: 'responsive',
    term: 'Responsive Design',
    arabicTerm: 'التصميم المتجاوب',
    category: { en: 'UI/UX & Web', ar: 'تصميم الواجهات والويب' },
    definition: {
      en: 'An approach where web pages automatically adapt their layout and typography to fit phones, tablets, and desktops.',
      ar: 'منهجية تجعل صفحات الويب تتكيف تلقائياً مع أحجام شاشات الهواتف والأجهزة اللوحية والحواسيب.',
    },
    example: {
      en: 'A 3-column desktop card grid stacking into 1 column on a smartphone.',
      ar: 'شبكة من 3 أعمدة على الحاسوب تتحول إلى عمود واحد على الهاتف.',
    },
  },
  {
    id: 'rag',
    term: 'RAG (Retrieval-Augmented Generation)',
    arabicTerm: 'التوليد المعزز بالاسترجاع',
    category: { en: 'Artificial Intelligence', ar: 'الذكاء الاصطناعي' },
    definition: {
      en: 'A technique that retrieves relevant facts from your own documents and feeds them to an LLM so it answers accurately.',
      ar: 'تقنية تسترجع الحقائق ذات الصلة من مستنداتك الخاصة وتزود بها النموذج اللغوي ليجيب بدقة.',
    },
    example: {
      en: 'A campus assistant that answers student questions strictly from the official university handbook.',
      ar: 'مساعد جامعي يجيب عن أسئلة الطلبة حصرياً من دليل الطالب الرسمي.',
    },
  },
  {
    id: 'docker',
    term: 'Docker Container',
    arabicTerm: 'حاوية Docker',
    category: { en: 'Software Engineering', ar: 'هندسة البرمجيات' },
    definition: {
      en: 'A lightweight, standalone package that includes an application and all its dependencies so it runs identically everywhere.',
      ar: 'حزمة خفيفة ومستقلة تضم التطبيق وجميع اعتمادياته لضمان تشغيله بنفس الطريقة في كل بيئة.',
    },
    example: {
      en: 'Running a PostgreSQL database locally in 10 seconds using a Docker container.',
      ar: 'تشغيل قاعدة بيانات PostgreSQL محلياً في 10 ثوانٍ عبر حاوية Docker.',
    },
  },
  {
    id: 'vlan',
    term: 'VLAN (Virtual LAN)',
    arabicTerm: 'الشبكة المحلية الافتراضية',
    category: { en: 'Networking', ar: 'الشبكات' },
    definition: {
      en: 'A logical subdivision of a physical network that isolates traffic between departments for better security and performance.',
      ar: 'تقسيم منطقي للشبكة الفيزيائية لعزل حركة البيانات بين الأقسام وتحسين الأمان والأداء.',
    },
    example: {
      en: 'Separating university student Wi-Fi from faculty and administrative servers.',
      ar: 'فصل شبكة واي فاي الطلبة عن خوادم الإدارة وأعضاء هيئة التدريس.',
    },
  },
  {
    id: 'wcag',
    term: 'WCAG Accessibility',
    arabicTerm: 'معايير إمكانية الوصول WCAG',
    category: { en: 'UI/UX Design', ar: 'تصميم UI/UX' },
    definition: {
      en: 'International guidelines ensuring websites and apps are usable by people with visual, auditory, or motor disabilities.',
      ar: 'معايير دولية تضمن قابلية استخدام المواقع والتطبيقات من قبل الجميع بمن فيهم ذوو الإعاقة.',
    },
    example: {
      en: 'Ensuring high color contrast between text and background and adding keyboard navigation.',
      ar: 'ضمان تباين ألوان واضح بين النص والخلفية ودعم التنقل بلوحة المفاتيح.',
    },
  },
];
