import React, { useEffect, useMemo, useState } from 'react';
import { CheckCircle2, Flame } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useLearningJourney } from '../context/LearningJourneyContext';
import { weeklyChallenges } from '../data/challengesData';
import { specializations } from '../data/specializations';

export const ChallengesPage: React.FC = () => {
  const { lang } = useLanguage();
  const { completedChallenges, toggleChallengeCompleted } = useLearningJourney();
  const [levelFilter, setLevelFilter] = useState('all');

  useEffect(() => {
    document.title = lang === 'en' ? 'Weekly Tech Challenges | TECH PATH' : 'التحديات التقنية الأسبوعية | TECH PATH';
  }, [lang]);

  const filtered = useMemo(() => {
    return weeklyChallenges.filter((c) => levelFilter === 'all' || c.level === levelFilter);
  }, [levelFilter]);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#22D3EE]/10 border border-[#22D3EE]/30 text-xs font-medium text-[#22D3EE]">
            <Flame className="w-4 h-4" />
            <span>{lang === 'en' ? 'Hands-On Practice' : 'تطبيق عملي'}</span>
          </div>
          <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-[#F8FAFC]">
            {lang === 'en' ? 'Weekly Tech Challenges' : 'التحديات التقنية الأسبوعية'}
          </h1>
          <p className="text-sm sm:text-base text-[#94A3B8]">
            {lang === 'en'
              ? 'Practical mini-challenges to build real skills and track your progress.'
              : 'تحديات عملية مصغرة لبناء مهارات حقيقية ومتابعة تقدمك.'}
          </p>
        </div>

        <select
          value={levelFilter}
          onChange={(e) => setLevelFilter(e.target.value)}
          aria-label="Filter challenges by difficulty"
          className="px-4 py-2.5 rounded-xl bg-[#0D1B30] border border-slate-700 text-sm text-[#F8FAFC]"
        >
          <option value="all">{lang === 'en' ? 'All Levels' : 'جميع المستويات'}</option>
          <option value="Beginner">Beginner</option>
          <option value="Intermediate">Intermediate</option>
          <option value="Advanced">Advanced</option>
        </select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filtered.map((ch) => {
          const spec = specializations.find((s) => s.slug === ch.specSlug);
          const done = completedChallenges.includes(ch.id);
          return (
            <div key={ch.id} className="glass-card rounded-2xl p-6 flex flex-col justify-between gap-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-[#22D3EE]">
                    {spec ? spec.name[lang] : ch.specSlug}
                  </span>
                  <span className="text-[11px] px-2.5 py-0.5 rounded-md bg-white/5 border border-white/10 text-slate-300">
                    {ch.level}
                  </span>
                </div>
                <h2 className="font-display font-bold text-xl text-[#F8FAFC]">{ch.title[lang]}</h2>
                <p className="text-sm text-[#94A3B8] leading-relaxed">{ch.instructions[lang]}</p>
                <div className="flex flex-wrap gap-1.5">
                  {ch.outcomes[lang].map((o, i) => (
                    <span key={i} className="text-[11px] px-2 py-0.5 rounded bg-[#2563EB]/15 text-blue-300">
                      {o}
                    </span>
                  ))}
                </div>
              </div>

              <button
                onClick={() => toggleChallengeCompleted(ch.id)}
                className={`w-full py-2.5 px-4 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 border transition-all cursor-pointer ${
                  done
                    ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-300'
                    : 'bg-[#0D1B30] border-slate-700 text-[#F8FAFC] hover:border-[#22D3EE]'
                }`}
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>
                  {done
                    ? (lang === 'en' ? 'Completed' : 'تم الإنجاز')
                    : (lang === 'en' ? 'Mark as Completed' : 'تحديد كمكتمل')}
                </span>
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};
