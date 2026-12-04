export type Language = 'en' | 'ar';

export interface LocalizedText {
  en: string;
  ar: string;
}

export interface LocalizedList {
  en: string[];
  ar: string[];
}

export type DifficultyLevel = 'Beginner' | 'Intermediate' | 'Advanced';

export type CertificateType =
  | 'Free Certificate'
  | 'Digital Badge'
  | 'Free Learning (Paid Exam)'
  | 'Free Learning (No Certificate)';

export interface CourseResource {
  id: string;
  title: LocalizedText;
  provider: string;
  description: LocalizedText;
  level: DifficultyLevel;
  duration?: LocalizedText;
  language: LocalizedText;
  url: string;
  isFree: boolean;
  certificateType: CertificateType;
  certificateCondition: LocalizedText;
}

export interface RoadmapStage {
  stage: 'Beginner' | 'Intermediate' | 'Advanced' | 'Professional';
  title: LocalizedText;
  topics: LocalizedList;
  resources: LocalizedList;
  exercises: LocalizedList;
  outcomes: LocalizedList;
}

export interface CareerRole {
  title: LocalizedText;
  description: LocalizedText;
}

export interface SkillGroup {
  category: LocalizedText;
  importance: 'Core' | 'Important' | 'Bonus';
  items: LocalizedList;
}

export interface LanguageItem {
  name: string;
  usage: LocalizedText;
}

export interface ToolItem {
  name: string;
  category: LocalizedText;
  description: LocalizedText;
}

export interface ProjectIdea {
  level: DifficultyLevel;
  title: LocalizedText;
  description: LocalizedText;
  outcomes: LocalizedList;
}

export interface Specialization {
  id: string;
  slug: string; // e.g., 'iot', 'cybersecurity'
  iconName: string; // Lucide icon key
  accentColor: string; // hex or tailwind-friendly color
  accentGlow: string;
  name: LocalizedText;
  shortDescription: LocalizedText;
  keySkills: LocalizedList;
  relatedSlugs: string[];
  // Detailed page sections (A - K)
  introduction: {
    overview: LocalizedText;
    importance: LocalizedText;
    applications: LocalizedList;
  };
  careers: CareerRole[];
  skills: SkillGroup[];
  programmingLanguages: LanguageItem[];
  frameworksAndTools: ToolItem[];
  roadmap: RoadmapStage[];
  courses: CourseResource[];
  certificationsGuide: {
    summary: LocalizedText;
    freeCertificates: LocalizedList;
    digitalBadges: LocalizedList;
    paidExams: LocalizedList;
  };
  projects: ProjectIdea[];
  professionalDev: {
    github: LocalizedText;
    linkedin: LocalizedText;
    portfolio: LocalizedText;
    internshipPrep: LocalizedText;
  };
  futureTrends: LocalizedList;
}
