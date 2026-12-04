import React, { useState } from 'react';
import { Award, Bookmark, CheckCircle2, ChevronDown, ChevronUp, ExternalLink, GraduationCap } from 'lucide-react';
import type { CourseResource } from '../types/techpath';
import { useLanguage } from '../context/LanguageContext';
import { useLearningJourney } from '../context/LearningJourneyContext';
import { uiTranslations } from '../data/translations';

interface CourseCardProps {
  course: CourseResource;
  fieldLabel?: string;
}

export const CourseCard: React.FC<CourseCardProps> = ({ course, fieldLabel }) => {
  const { lang } = useLanguage();
  const { completedCourses, favoriteCourses, toggleCourseCompleted, toggleCourseFavorite } = useLearningJourney();
  const [expanded, setExpanded] = useState(false);

  const isCompleted = completedCourses.includes(course.id);
  const isFavorite = favoriteCourses.includes(course.id);

  const badgeStyles: Record<CourseResource['certificateType'], string> = {
    'Free Certificate': 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
    'Digital Badge': 'bg-cyan-500/15 text-cyan-300 border-cyan-500/30',
    'Free Learning (Paid Exam)': 'bg-amber-500/15 text-amber-300 border-amber-500/30',
    'Free Learning (No Certificate)': 'bg-slate-500/15 text-slate-300 border-slate-500/30',
  };

  return (
    <div className="glass-card rounded-2xl p-5 flex flex-col justify-between gap-4">
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#22D3EE]">
            {course.provider}
          </span>
          <span className={`text-[11px] font-medium px-2.5 py-0.5 rounded-full border ${badgeStyles[course.certificateType]}`}>
            {course.certificateType}
          </span>
        </div>

        <h3 className="font-display font-bold text-lg text-[#F8FAFC] leading-snug">
          {course.title[lang]}
        </h3>

        <p className="text-sm text-[#94A3B8] leading-relaxed">
          {course.description[lang]}
        </p>

        <div className="flex flex-wrap items-center gap-2 pt-1 text-xs text-[#94A3B8]">
          <span className="px-2.5 py-1 rounded-md bg-white/5 border border-white/10">
            {course.level}
          </span>
          {fieldLabel && (
            <span className="px-2.5 py-1 rounded-md bg-[#2563EB]/15 border border-[#2563EB]/30 text-blue-300">
              {fieldLabel}
            </span>
          )}
          {course.duration && (
            <span className="px-2.5 py-1 rounded-md bg-white/5 border border-white/10">
              {course.duration[lang]}
            </span>
          )}
        </div>

        {expanded && (
          <div className="mt-3 pt-3 border-t border-slate-800/80 space-y-2 text-xs text-[#94A3B8]">
            <div className="flex items-start gap-2">
              <Award className="w-4 h-4 text-[#22D3EE] shrink-0 mt-0.5" />
              <span>{course.certificateCondition[lang]}</span>
            </div>
            <div className="flex items-start gap-2">
              <GraduationCap className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" />
              <span>{course.language[lang]} • {course.isFree ? (lang === 'en' ? 'Free Access' : 'مجاني') : 'Paid'}</span>
            </div>
          </div>
        )}
      </div>

      <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-800/60">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setExpanded((prev) => !prev)}
            className="text-xs font-medium text-[#94A3B8] hover:text-[#F8FAFC] flex items-center gap-1 cursor-pointer"
          >
            {expanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            <span>{expanded ? uiTranslations.resourcesSection.hideDetails[lang] : uiTranslations.resourcesSection.showDetails[lang]}</span>
          </button>

          <button
            onClick={() => toggleCourseCompleted(course.id)}
            title={lang === 'en' ? 'Mark Completed' : 'تحديد كمكتمل'}
            aria-label={lang === 'en' ? 'Mark Completed' : 'تحديد كمكتمل'}
            className={`p-1.5 rounded-lg border transition-colors cursor-pointer ${
              isCompleted
                ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-300'
                : 'bg-white/5 border-white/10 text-[#94A3B8] hover:text-[#F8FAFC]'
            }`}
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
          </button>

          <button
            onClick={() => toggleCourseFavorite(course.id)}
            title={lang === 'en' ? 'Save Favorite' : 'حفظ في المفضلة'}
            aria-label={lang === 'en' ? 'Save Favorite' : 'حفظ في المفضلة'}
            className={`p-1.5 rounded-lg border transition-colors cursor-pointer ${
              isFavorite
                ? 'bg-amber-500/20 border-amber-500/40 text-amber-300'
                : 'bg-white/5 border-white/10 text-[#94A3B8] hover:text-[#F8FAFC]'
            }`}
          >
            <Bookmark className="w-3.5 h-3.5" />
          </button>
        </div>

        <a
          href={course.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-semibold transition-colors"
        >
          <span>{uiTranslations.resourcesSection.viewCourse[lang]}</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>
    </div>
  );
};
