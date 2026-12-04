import type { LocalizedText } from '../types/techpath';

export interface QuizOption {
  id: string;
  label: LocalizedText;
  weights: Record<string, number>;
}

export interface QuizQuestion {
  id: string;
  question: LocalizedText;
  options: QuizOption[];
}

export const quizQuestions: QuizQuestion[] = [
  {
    id: 'q1',
    question: {
      en: 'Which type of university project sounds most exciting to you?',
      ar: 'أي نوع من المشاريع الجامعية يبدو أكثر إثارة لاهتمامك؟',
    },
    options: [
      {
        id: 'q1-a',
        label: { en: 'Building a website or mobile app people use daily', ar: 'بناء موقع ويب أو تطبيق هاتف يستخدمه الناس يومياً' },
        weights: { 'web-development': 3, 'mobile-development': 3, 'ui-ux': 1 },
      },
      {
        id: 'q1-b',
        label: { en: 'Connecting sensors, microcontrollers, and smart devices', ar: 'ربط الحساسات والمتحكمات الدقيقة والأجهزة الذكية' },
        weights: { iot: 3, networking: 2 },
      },
      {
        id: 'q1-c',
        label: { en: 'Protecting systems, finding vulnerabilities, and analyzing traffic', ar: 'حماية الأنظمة واكتشاف الثغرات وتحليل حركة الشبكة' },
        weights: { cybersecurity: 3, networking: 2 },
      },
      {
        id: 'q1-d',
        label: { en: 'Training AI models or building intelligent assistants', ar: 'تدريب نماذج الذكاء الاصطناعي أو بناء مساعدات ذكية' },
        weights: { 'ai-development': 3, databases: 1, 'software-engineering': 1 },
      },
    ],
  },
  {
    id: 'q2',
    question: {
      en: 'What part of a digital product do you naturally notice first?',
      ar: 'ما أول شيء تلاحظه عادةً في أي منتج رقمي؟',
    },
    options: [
      {
        id: 'q2-a',
        label: { en: 'The visual layout, colors, typography, and ease of use', ar: 'التصميم البصري والألوان والخطوط وسهولة الاستخدام' },
        weights: { 'ui-ux': 3, 'web-development': 2, 'mobile-development': 1 },
      },
      {
        id: 'q2-b',
        label: { en: 'How fast and reliably data is stored, searched, and loaded', ar: 'سرعة وموثوقية تخزين البيانات والبحث فيها' },
        weights: { databases: 3, 'software-engineering': 2 },
      },
      {
        id: 'q2-c',
        label: { en: 'Interactive 3D graphics, animations, and physics', ar: 'الرسوميات التفاعلية ثلاثية الأبعاد والفيزياء والحركة' },
        weights: { 'game-development': 3, 'ui-ux': 1 },
      },
      {
        id: 'q2-d',
        label: { en: 'Security, privacy, and how data travels over the network', ar: 'الأمان والخصوصية وكيفية انتقال البيانات عبر الشبكة' },
        weights: { cybersecurity: 2, networking: 3 },
      },
    ],
  },
  {
    id: 'q3',
    question: {
      en: 'Which work style appeals to you most?',
      ar: 'أي أسلوب عمل يناسبك أكثر؟',
    },
    options: [
      {
        id: 'q3-a',
        label: { en: 'Designing clean system architecture, writing tests, and collaborating in teams', ar: 'تصميم معمارية الأنظمة وكتابة الاختبارات والعمل الجماعي' },
        weights: { 'software-engineering': 3, databases: 1, 'web-development': 1 },
      },
      {
        id: 'q3-b',
        label: { en: 'Experimenting with AI prompts, data, and rapid prototyping', ar: 'تجربة أوامر الذكاء الاصطناعي والبيانات وبناء النماذج السريعة' },
        weights: { 'ai-development': 3, 'web-development': 1 },
      },
      {
        id: 'q3-c',
        label: { en: 'Configuring routers, switches, and troubleshooting connectivity', ar: 'إعداد الموجهات والمبدلات واستكشاف أخطاء الاتصال' },
        weights: { networking: 3, cybersecurity: 1, iot: 1 },
      },
      {
        id: 'q3-d',
        label: { en: 'Creating interactive worlds, levels, and gameplay mechanics', ar: 'إنشاء عوالم تفاعلية ومراحل وميكانيكيات لعب' },
        weights: { 'game-development': 3, 'ui-ux': 1 },
      },
    ],
  },
  {
    id: 'q4',
    question: {
      en: 'Which tool or language would you enjoy learning first?',
      ar: 'أي أداة أو لغة برمجة تستمتع بتعلمها أولاً؟',
    },
    options: [
      {
        id: 'q4-a',
        label: { en: 'Figma & Design Systems', ar: 'Figma وأنظمة التصميم' },
        weights: { 'ui-ux': 3, 'web-development': 1 },
      },
      {
        id: 'q4-b',
        label: { en: 'JavaScript / TypeScript & React', ar: 'JavaScript / TypeScript وReact' },
        weights: { 'web-development': 3, 'software-engineering': 1 },
      },
      {
        id: 'q4-c',
        label: { en: 'Flutter / Dart or Kotlin for smartphones', ar: 'Flutter / Dart أو Kotlin للهواتف الذكية' },
        weights: { 'mobile-development': 3 },
      },
      {
        id: 'q4-d',
        label: { en: 'SQL & PostgreSQL / MongoDB', ar: 'SQL وPostgreSQL / MongoDB' },
        weights: { databases: 3, 'software-engineering': 1 },
      },
    ],
  },
  {
    id: 'q5',
    question: {
      en: 'What kind of real-world impact motivates you?',
      ar: 'ما نوع الأثر الواقعي الذي يحفزك أكثر؟',
    },
    options: [
      {
        id: 'q5-a',
        label: { en: 'Smart campuses, automated agriculture, and energy-saving hardware', ar: 'الجامعات الذكية والزراعة الآلية وتوفير الطاقة' },
        weights: { iot: 3 },
      },
      {
        id: 'q5-b',
        label: { en: 'Defending organizations from cyberattacks and securing user data', ar: 'الدفاع عن المؤسسات ضد الهجمات السيبرانية وحماية البيانات' },
        weights: { cybersecurity: 3 },
      },
      {
        id: 'q5-c',
        label: { en: 'Making software accessible, intuitive, and enjoyable for everyone', ar: 'جعل البرمجيات سهلة الوصول وبديهية وممتعة للجميع' },
        weights: { 'ui-ux': 2, 'mobile-development': 2, 'web-development': 1 },
      },
      {
        id: 'q5-d',
        label: { en: 'Automating workflows and building next-generation AI applications', ar: 'أتمتة سير العمل وبناء تطبيقات الجيل القادم بالذكاء الاصطناعي' },
        weights: { 'ai-development': 3, 'software-engineering': 2 },
      },
    ],
  },
];
