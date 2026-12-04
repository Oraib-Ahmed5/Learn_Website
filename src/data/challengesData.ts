import type { DifficultyLevel, LocalizedList, LocalizedText } from '../types/techpath';

export interface TechChallenge {
  id: string;
  specSlug: string;
  level: DifficultyLevel;
  title: LocalizedText;
  instructions: LocalizedText;
  outcomes: LocalizedList;
}

export const weeklyChallenges: TechChallenge[] = [
  {
    id: 'ch-web-1',
    specSlug: 'web-development',
    level: 'Beginner',
    title: { en: 'Build a Responsive Campus Event Card', ar: 'بناء بطاقة فعالية جامعية متجاوبة' },
    instructions: {
      en: 'Using semantic HTML and CSS Flexbox/Grid, create a clean event card that adapts smoothly from 320px mobile screens to desktop.',
      ar: 'باستخدام HTML الدلالية وCSS Flexbox/Grid، صمم بطاقة فعالية تتكيف بسلاسة من شاشات الهواتف إلى الحاسوب.',
    },
    outcomes: {
      en: ['Semantic HTML', 'Responsive CSS', 'Accessible contrast'],
      ar: ['HTML الدلالية', 'CSS متجاوب', 'تباين ألوان مريح'],
    },
  },
  {
    id: 'ch-cyber-1',
    specSlug: 'cybersecurity',
    level: 'Beginner',
    title: { en: 'Inspect HTTP vs HTTPS Traffic', ar: 'فحص حركة HTTP مقابل HTTPS' },
    instructions: {
      en: 'Open Wireshark on a local test capture and identify why plain HTTP credentials are readable while HTTPS traffic is encrypted.',
      ar: 'افتح Wireshark على ملف التقاط تجريبي وحدد لماذا تظهر بيانات HTTP بوضوح بينما تكون حركة HTTPS مشفرة.',
    },
    outcomes: {
      en: ['Packet inspection', 'TLS awareness'],
      ar: ['تحليل الحزم', 'فهم تشفير TLS'],
    },
  },
  {
    id: 'ch-iot-1',
    specSlug: 'iot',
    level: 'Intermediate',
    title: { en: 'Simulate an MQTT Temperature Alert', ar: 'محاكاة تنبيه حرارة عبر MQTT' },
    instructions: {
      en: 'Connect a simulated sensor script to a public test MQTT broker and trigger an alert whenever temperature exceeds 30°C.',
      ar: 'اربط سكربت حساس محاكى بوسيط MQTT وأطلق تنبيهاً عندما تتجاوز الحرارة 30 درجة مئوية.',
    },
    outcomes: {
      en: ['MQTT pub/sub', 'Threshold logic'],
      ar: ['نموذج النشر والاشتراك', 'منطق التنبيهات'],
    },
  },
  {
    id: 'ch-uiux-1',
    specSlug: 'ui-ux',
    level: 'Beginner',
    title: { en: 'Redesign a Cluttered Login Screen', ar: 'إعادة تصميم شاشة تسجيل دخول مزدحمة' },
    instructions: {
      en: 'In Figma, redesign a login form with clear hierarchy, 8px spacing grid, visible error states, and WCAG AA contrast.',
      ar: 'في Figma، أعد تصميم نموذج دخول بتسلسل بصري واضح وشبكة مسافات 8px وتباين ألوان مريح.',
    },
    outcomes: {
      en: ['Visual hierarchy', 'Form UX', 'Auto-layout'],
      ar: ['التسلسل البصري', 'تجربة النماذج', 'التخطيط التلقائي'],
    },
  },
  {
    id: 'ch-db-1',
    specSlug: 'databases',
    level: 'Intermediate',
    title: { en: 'Optimize a Slow Student Grades Query', ar: 'تحسين استعلام بطيء لدرجات الطلبة' },
    instructions: {
      en: 'Write a SQL JOIN query across Students, Courses, and Enrollments tables, then add an index and compare execution.',
      ar: 'اكتب استعلام SQL JOIN بين جداول الطلبة والمواد والتسجيل، ثم أضف فهرساً وقارن الأداء.',
    },
    outcomes: {
      en: ['SQL JOINs', 'Indexing'],
      ar: ['ربط الجداول', 'الفهرسة'],
    },
  },
  {
    id: 'ch-ai-1',
    specSlug: 'ai-development',
    level: 'Intermediate',
    title: { en: 'Verify & Refactor AI-Generated Code', ar: 'مراجعة وتحسين شيفرة مولّدة بالذكاء الاصطناعي' },
    instructions: {
      en: 'Ask an AI assistant to generate a Python CSV parser, then manually add input validation, error handling, and 3 unit tests.',
      ar: 'اطلب من أداة ذكاء اصطناعي توليد محلل CSV ببايثون، ثم أضف يدوياً التحقق من المدخلات و3 اختبارات.',
    },
    outcomes: {
      en: ['Code verification', 'Unit testing'],
      ar: ['التحقق من الشيفرة', 'اختبار الوحدات'],
    },
  },
];
