import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Bookmark, FolderGit2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useLearningJourney } from '../context/LearningJourneyContext';
import { specializations } from '../data/specializations';

export const ProjectsPage: React.FC = () => {
  const { lang } = useLanguage();
  const { favoriteProjects, toggleProjectFavorite } = useLearningJourney();
  const [fieldFilter, setFieldFilter] = useState('all');
  const [levelFilter, setLevelFilter] = useState('all');

  useEffect(() => {
    document.title = lang === 'en' ? 'Student Project Gallery | TECH PATH' : 'معرض مشاريع الطلبة | TECH PATH';
  }, [lang]);

  const allProjects = useMemo(() => {
    return specializations.flatMap((spec) =>
      spec.projects.map((proj, idx) => ({
        key: `${spec.slug}-${idx}`,
        specSlug: spec.slug,
        specName: spec.name[lang],
        proj,
      }))
    );
  }, [lang]);

  const filtered = useMemo(() => {
    return allProjects.filter((item) => {
      if (fieldFilter !== 'all' && item.specSlug !== fieldFilter) return false;
      if (levelFilter !== 'all' && item.proj.level !== levelFilter) return false;
      return true;
    });
  }, [allProjects, fieldFilter, levelFilter]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-8">
      <div className="space-y-2 max-w-2xl">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#22D3EE]/10 border border-[#22D3EE]/30 text-xs font-medium text-[#22D3EE]">
          <FolderGit2 className="w-4 h-4" />
          <span>{lang === 'en' ? 'Portfolio-Ready Ideas' : 'أفكار مشاريع لمعرض الأعمال'}</span>
        </div>
        <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-[#F8FAFC]">
          {lang === 'en' ? 'Student Project Gallery' : 'معرض مشاريع الطلبة'}
        </h1>
        <p className="text-sm sm:text-base text-[#94A3B8]">
          {lang === 'en'
            ? 'Explore 30 practical project ideas across all 10 technology fields—categorized by difficulty with clear learning outcomes.'
            : 'استكشف 30 فكرة مشروع عملية عبر جميع التخصصات العشرة، مصنفة حسب المستوى مع المخرجات التعليمية.'}
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl">
        <select
          value={fieldFilter}
          onChange={(e) => setFieldFilter(e.target.value)}
          aria-label="Filter projects by field"
          className="px-4 py-2.5 rounded-xl bg-[#0D1B30] border border-slate-700 text-sm text-[#F8FAFC]"
        >
          <option value="all">{lang === 'en' ? 'All Specializations' : 'جميع التخصصات'}</option>
          {specializations.map((s) => (
            <option key={s.slug} value={s.slug}>
              {s.name[lang]}
            </option>
          ))}
        </select>

        <select
          value={levelFilter}
          onChange={(e) => setLevelFilter(e.target.value)}
          aria-label="Filter projects by level"
          className="px-4 py-2.5 rounded-xl bg-[#0D1B30] border border-slate-700 text-sm text-[#F8FAFC]"
        >
          <option value="all">{lang === 'en' ? 'All Levels' : 'جميع المستويات'}</option>
          <option value="Beginner">Beginner</option>
          <option value="Intermediate">Intermediate</option>
          <option value="Advanced">Advanced</option>
        </select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((item) => {
          const saved = favoriteProjects.includes(item.key);
          return (
            <div key={item.key} className="glass-card rounded-2xl p-6 flex flex-col justify-between gap-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <Link to={`/${item.specSlug}`} className="text-xs font-semibold text-[#22D3EE] hover:underline">
                    {item.specName}
                  </Link>
                  <span className="text-[11px] px-2.5 py-0.5 rounded-md bg-[#2563EB]/20 text-blue-300">
                    {item.proj.level}
                  </span>
                </div>
                <h2 className="font-display font-bold text-lg text-[#F8FAFC]">{item.proj.title[lang]}</h2>
                <p className="text-sm text-[#94A3B8]">{item.proj.description[lang]}</p>
                <div className="flex flex-wrap gap-1.5">
                  {item.proj.outcomes[lang].map((o, i) => (
                    <span key={i} className="text-[11px] px-2 py-0.5 rounded bg-white/5 text-slate-300">
                      {o}
                    </span>
                  ))}
                </div>
              </div>

              <button
                onClick={() => toggleProjectFavorite(item.key)}
                className={`w-full py-2 px-3 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 border transition-colors cursor-pointer ${
                  saved
                    ? 'bg-amber-500/15 border-amber-500/40 text-amber-300'
                    : 'bg-[#0D1B30] border-slate-700 text-[#94A3B8] hover:text-[#F8FAFC]'
                }`}
              >
                <Bookmark className="w-3.5 h-3.5" />
                <span>{saved ? (lang === 'en' ? 'Saved' : 'محفوظ') : (lang === 'en' ? 'Save Project Idea' : 'حفظ فكرة المشروع')}</span>
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};
