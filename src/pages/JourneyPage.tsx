import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Award, Bookmark, CheckCircle2, Clock, Compass, RotateCcw, Target } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useLearningJourney } from '../context/LearningJourneyContext';
import { getSpecializationBySlug, specializations } from '../data/specializations';
import { CourseCard } from '../components/CourseCard';

export const JourneyPage: React.FC = () => {
  const { lang, isRTL } = useLanguage();
  const {
    completedCourses,
    favoriteCourses,
    completedStages,
    completedChallenges,
    weeklyGoalHours,
    weeklyCompletedHours,
    lastVisitedSlug,
    setWeeklyGoalHours,
    setWeeklyCompletedHours,
    resetProgress,
  } = useLearningJourney();

  useEffect(() => {
    document.title = lang === 'en' ? 'My Learning Journey | TECH PATH' : 'رحلتي التعليمية | TECH PATH';
  }, [lang]);

  const lastSpec = lastVisitedSlug ? getSpecializationBySlug(lastVisitedSlug) : undefined;

  const allCourses = specializations.flatMap((spec) =>
    spec.courses.map((course) => ({ course, specName: spec.name[lang] }))
  );

  const savedCourseItems = allCourses.filter((c) => favoriteCourses.includes(c.course.id));
  const completedCourseItems = allCourses.filter((c) => completedCourses.includes(c.course.id));

  const goalPct = Math.min(100, Math.round((weeklyCompletedHours / weeklyGoalHours) * 100));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-10">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-[#F8FAFC]">
            {lang === 'en' ? 'My Learning Journey' : 'رحلتي التعليمية'}
          </h1>
          <p className="mt-2 text-sm sm:text-base text-[#94A3B8]">
            {lang === 'en'
              ? 'Your progress, weekly goals, and saved resources—stored locally in your browser with no account required.'
              : 'تقدمك وأهدافك الأسبوعية ومصادرك المحفوظة تُحفظ محلياً في متصفحك بدون الحاجة لتسجيل حساب.'}
          </p>
        </div>

        <button
          onClick={resetProgress}
          className="self-start inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0D1B30] border border-slate-700 text-xs font-semibold text-[#94A3B8] hover:text-rose-400 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>{lang === 'en' ? 'Reset Progress' : 'إعادة ضبط التقدم'}</span>
        </button>
      </div>

      {/* Stats Summary */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="glass-card rounded-2xl p-5 space-y-1">
          <CheckCircle2 className="w-5 h-5 text-emerald-400" />
          <div className="font-display font-bold text-2xl text-[#F8FAFC]">{completedCourses.length}</div>
          <div className="text-xs text-[#94A3B8]">{lang === 'en' ? 'Completed Courses' : 'دورات مكتملة'}</div>
        </div>
        <div className="glass-card rounded-2xl p-5 space-y-1">
          <Award className="w-5 h-5 text-[#22D3EE]" />
          <div className="font-display font-bold text-2xl text-[#F8FAFC]">{completedStages.length}</div>
          <div className="text-xs text-[#94A3B8]">{lang === 'en' ? 'Roadmap Stages Done' : 'مراحل خارطة مكتملة'}</div>
        </div>
        <div className="glass-card rounded-2xl p-5 space-y-1">
          <Bookmark className="w-5 h-5 text-amber-400" />
          <div className="font-display font-bold text-2xl text-[#F8FAFC]">{favoriteCourses.length}</div>
          <div className="text-xs text-[#94A3B8]">{lang === 'en' ? 'Saved Courses' : 'دورات محفوظة'}</div>
        </div>
        <div className="glass-card rounded-2xl p-5 space-y-1">
          <Target className="w-5 h-5 text-blue-400" />
          <div className="font-display font-bold text-2xl text-[#F8FAFC]">{completedChallenges.length}</div>
          <div className="text-xs text-[#94A3B8]">{lang === 'en' ? 'Challenges Completed' : 'تحديات منجزة'}</div>
        </div>
      </div>

      {/* Resume + Weekly Goal */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glass-card rounded-2xl p-6 space-y-4">
          <h2 className="font-display font-bold text-xl text-[#F8FAFC] flex items-center gap-2">
            <Compass className="w-5 h-5 text-[#22D3EE]" />
            <span>{lang === 'en' ? 'Resume Learning' : 'استئناف التعلم'}</span>
          </h2>
          {lastSpec ? (
            <div className="space-y-3">
              <p className="text-sm text-[#94A3B8]">
                {lang === 'en' ? 'Last visited specialization:' : 'آخر تخصص قمت بزيارته:'}{' '}
                <span className="text-[#F8FAFC] font-semibold">{lastSpec.name[lang]}</span>
              </p>
              <Link
                to={`/${lastSpec.slug}`}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm font-semibold"
              >
                <span>{lang === 'en' ? 'Continue Track' : 'متابعة المسار'}</span>
                <ArrowRight className={`w-4 h-4 ${isRTL ? 'rotate-180' : ''}`} />
              </Link>
            </div>
          ) : (
            <div className="space-y-3">
              <p className="text-sm text-[#94A3B8]">
                {lang === 'en'
                  ? 'You have not visited a specialization yet. Explore our 10 fields or take the Career Quiz.'
                  : 'لم تزر أي تخصص بعد. استكشف التخصصات العشرة أو جرب اختبار المسار.'}
              </p>
              <Link
                to="/quiz"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#2563EB] text-white text-sm font-semibold"
              >
                <span>{lang === 'en' ? 'Take Career Quiz' : 'ابدأ اختبار المسار'}</span>
              </Link>
            </div>
          )}
        </div>

        <div className="glass-card rounded-2xl p-6 space-y-4">
          <h2 className="font-display font-bold text-xl text-[#F8FAFC] flex items-center gap-2">
            <Clock className="w-5 h-5 text-[#22D3EE]" />
            <span>{lang === 'en' ? 'Weekly Learning Goal' : 'الهدف التعليمي الأسبوعي'}</span>
          </h2>
          <div className="space-y-2">
            <div className="flex justify-between text-xs text-[#94A3B8]">
              <span>
                {weeklyCompletedHours} / {weeklyGoalHours} {lang === 'en' ? 'hours' : 'ساعات'}
              </span>
              <span>{goalPct}%</span>
            </div>
            <div className="w-full h-2.5 rounded-full bg-slate-800 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-[#2563EB] to-[#22D3EE] transition-all"
                style={{ width: `${goalPct}%` }}
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4 pt-2">
            <div>
              <label className="block text-xs text-[#94A3B8] mb-1">
                {lang === 'en' ? 'Target Hours / Week' : 'الهدف الأسبوعي (ساعات)'}
              </label>
              <input
                type="number"
                min={1}
                max={40}
                value={weeklyGoalHours}
                onChange={(e) => setWeeklyGoalHours(Number(e.target.value))}
                className="w-full px-3 py-2 rounded-xl bg-[#071426] border border-slate-700 text-sm text-[#F8FAFC]"
              />
            </div>
            <div>
              <label className="block text-xs text-[#94A3B8] mb-1">
                {lang === 'en' ? 'Completed Hours' : 'الساعات المنجزة'}
              </label>
              <input
                type="number"
                min={0}
                max={40}
                value={weeklyCompletedHours}
                onChange={(e) => setWeeklyCompletedHours(Number(e.target.value))}
                className="w-full px-3 py-2 rounded-xl bg-[#071426] border border-slate-700 text-sm text-[#F8FAFC]"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Saved Courses */}
      <section className="space-y-4">
        <h2 className="font-display font-bold text-2xl text-[#F8FAFC]">
          {lang === 'en' ? 'Saved Favorite Courses' : 'الدورات المحفوظة في المفضلة'}
        </h2>
        {savedCourseItems.length === 0 ? (
          <div className="glass-card rounded-2xl p-8 text-center text-sm text-[#94A3B8]">
            {lang === 'en'
              ? 'No saved courses yet. Click the bookmark icon on any course card to save it here.'
              : 'لا توجد دورات محفوظة بعد. اضغط على أيقونة الحفظ في أي دورة لإضافتها هنا.'}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {savedCourseItems.map((item) => (
              <CourseCard key={item.course.id} course={item.course} fieldLabel={item.specName} />
            ))}
          </div>
        )}
      </section>

      {/* Completed Courses */}
      {completedCourseItems.length > 0 && (
        <section className="space-y-4">
          <h2 className="font-display font-bold text-2xl text-[#F8FAFC]">
            {lang === 'en' ? 'Completed Courses' : 'الدورات المكتملة'}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {completedCourseItems.map((item) => (
              <CourseCard key={item.course.id} course={item.course} fieldLabel={item.specName} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
