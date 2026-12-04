import type { LocalizedList, LocalizedText } from '../types/techpath';

export interface CareerGuideSection {
  id: string;
  title: LocalizedText;
  summary: LocalizedText;
  checklist: LocalizedList;
}

export const careerCenterSections: CareerGuideSection[] = [
  {
    id: 'cv',
    title: { en: 'Technical CV Preparation', ar: 'إعداد السيرة الذاتية التقنية (CV)' },
    summary: {
      en: 'Keep your CV to 1 page as a student, lead with projects and technical skills, and use action verbs.',
      ar: 'اجعل سيرتك الذاتية صفحة واحدة كطالب، وابدأ بالمشاريع والمهارات التقنية مع استخدام أفعال إنجاز واضحة.',
    },
    checklist: {
      en: [
        'Use a clean, ATS-friendly single-column layout (no heavy graphics).',
        'List 2–3 real projects with technologies used and measurable outcomes.',
        'Include clickable links to GitHub, LinkedIn, and live demos.',
      ],
      ar: [
        'استخدم تصميماً نظيفاً من عمود واحد متوافقاً مع أنظمة الفرز (ATS).',
        'اذكر 2–3 مشاريع حقيقية مع التقنيات المستخدمة والنتائج.',
        'أضف روابط قابلة للنقر لـ GitHub وLinkedIn والمعاينات الحية.',
      ],
    },
  },
  {
    id: 'github',
    title: { en: 'GitHub Portfolio Strategy', ar: 'استراتيجية معرض أعمال GitHub' },
    summary: {
      en: 'Your GitHub is your living engineering resume. Quality and documentation matter more than repository count.',
      ar: 'حساب GitHub هو سيرتك الهندسية الحية. الجودة والتوثيق أهم من عدد المستودعات.',
    },
    checklist: {
      en: [
        'Pin your top 4–6 repositories on your profile.',
        'Write a clear README.md with screenshots, tech stack, and setup steps.',
        'Never commit API keys, passwords, or node_modules.',
      ],
      ar: [
        'ثبّت أفضل 4–6 مستودعات في واجهة ملفك الشخصي.',
        'اكتب ملف README.md واضحاً يتضمن صوراً وخطوات التشغيل.',
        'لا ترفع مفاتيح API أو كلمات المرور أبداً.',
      ],
    },
  },
  {
    id: 'linkedin',
    title: { en: 'LinkedIn Profile Optimization', ar: 'تحسين ملف LinkedIn' },
    summary: {
      en: 'Make it easy for recruiters and alumni to understand your specialization and see your verified badges.',
      ar: 'سهّل على مسؤولي التوظيف فهم تخصصك ورؤية شاراتك الرقمية ومشاريعك.',
    },
    checklist: {
      en: [
        'Write a clear headline (e.g., "Computer Science Student | Web & Cloud Enthusiast").',
        'Add verified digital badges (Cisco, IBM, Microsoft) to Licenses & Certifications.',
        'Share short demos of your university and personal projects.',
      ],
      ar: [
        'اكتب عنواناً مهنياً واضحاً يبرز تخصصك واهتمامك.',
        'أضف الشارات الرقمية الموثوقة في قسم التراخيص والشهادات.',
        'شارك مقاطع قصيرة لمشاريعك الجامعية والشخصية.',
      ],
    },
  },
  {
    id: 'interviews',
    title: { en: 'Internship & Interview Preparation', ar: 'الاستعداد للمقابلات والتدريب الميداني' },
    summary: {
      en: 'Focus on fundamentals, clear communication, and explaining the projects you built.',
      ar: 'ركّز على الأساسيات والتواصل الواضح والقدرة على شرح المشاريع التي بنيتها.',
    },
    checklist: {
      en: [
        'Prepare a 2-minute walkthrough of your favorite project (problem, architecture, challenge).',
        'Review core fundamentals of your chosen track (e.g., HTTP, SQL JOINs, OOP, or OSI model).',
        'Ask thoughtful questions about the team’s workflow and mentorship.',
      ],
      ar: [
        'جهّز شرحاً من دقيقتين لأفضل مشروع لك (المشكلة، الحل، التحدي).',
        'راجع أساسيات مسارك (مثل HTTP أو SQL أو OOP أو نموذج OSI).',
        'اطرح أسئلة ذكية حول أسلوب عمل الفريق والتدريب.',
      ],
    },
  },
];

export interface HubCategory {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
  howToParticipate: LocalizedText;
}

export const universityHubCategories: HubCategory[] = [
  {
    id: 'workshops',
    title: { en: 'Technical Workshops', ar: 'ورش العمل التقنية' },
    description: {
      en: 'Hands-on campus sessions covering Git, Figma, React, Cybersecurity labs, and IoT hardware.',
      ar: 'جلسات عملية داخل الحرم الجامعي تغطي Git وFigma وReact ومختبرات الأمن السيبراني وإنترنت الأشياء.',
    },
    howToParticipate: {
      en: 'Follow your college announcement board and student tech clubs for weekly schedules.',
      ar: 'تابع لوحة إعلانات الكلية والأندية الطلابية التقنية لمعرفة المواعيد الأسبوعية.',
    },
  },
  {
    id: 'hackathons',
    title: { en: 'University Hackathons', ar: 'الهاكاثونات الجامعية' },
    description: {
      en: '24–48 hour team sprints where students collaborate to build working prototypes for real campus or community challenges.',
      ar: 'سباقات برمجية جماعية لبناء نماذج أولية عملية تحل تحديات جامعية ومجتمعية حقيقية.',
    },
    howToParticipate: {
      en: 'Form a team of 3–4 students combining design, frontend, backend, or hardware skills.',
      ar: 'شكّل فريقاً من 3–4 طلبة يجمع بين التصميم والبرمجة أو العتاد.',
    },
  },
  {
    id: 'competitions',
    title: { en: 'Coding & Cyber Competitions', ar: 'مسابقات البرمجة والأمن السيبراني' },
    description: {
      en: 'Competitive programming (ICPC-style) and Capture The Flag (CTF) cybersecurity challenges.',
      ar: 'مسابقات البرمجة التنافسية وتحديات الأمن السيبراني (CTF).',
    },
    howToParticipate: {
      en: 'Practice weekly challenges on TECH PATH and join your university’s competitive team.',
      ar: 'تدرّب على التحديات الأسبوعية في المنصة وانضم لفريق جامعتك.',
    },
  },
  {
    id: 'achievements',
    title: { en: 'Student Achievements & Showcases', ar: 'إنجازات الطلبة ومعارض المشاريع' },
    description: {
      en: 'End-of-semester graduation project expos and open-source student showcases.',
      ar: 'معارض مشاريع التخرج الفصلية وعروض المشاريع الطلابية مفتوحة المصدر.',
    },
    howToParticipate: {
      en: 'Document your project on GitHub and prepare a live demo for faculty and industry visitors.',
      ar: 'وثّق مشروعك على GitHub وجهّز عرضاً حياً للزوار وأعضاء هيئة التدريس.',
    },
  },
];
