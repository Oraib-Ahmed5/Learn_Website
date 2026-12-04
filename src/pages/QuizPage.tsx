import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Compass, RotateCcw, Sparkles } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { quizQuestions } from '../data/quizData';
import { specializations } from '../data/specializations';
import { IconMapper } from '../components/IconMapper';

export const QuizPage: React.FC = () => {
  const { lang, isRTL } = useLanguage();
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [showResults, setShowResults] = useState(false);

  useEffect(() => {
    document.title = lang === 'en' ? 'Career Discovery Quiz | TECH PATH' : 'اختبار اكتشاف المسار | TECH PATH';
  }, [lang]);

  const currentQ = quizQuestions[currentIdx];

  const handleSelect = (optionId: string) => {
    const next = { ...answers, [currentQ.id]: optionId };
    setAnswers(next);
    if (currentIdx < quizQuestions.length - 1) {
      setCurrentIdx((i) => i + 1);
    } else {
      setShowResults(true);
    }
  };

  const resetQuiz = () => {
    setAnswers({});
    setCurrentIdx(0);
    setShowResults(false);
  };

  const rankedSpecs = React.useMemo(() => {
    const scores: Record<string, number> = {};
    specializations.forEach((s) => (scores[s.slug] = 0));

    quizQuestions.forEach((q) => {
      const selectedId = answers[q.id];
      const opt = q.options.find((o) => o.id === selectedId);
      if (opt) {
        Object.entries(opt.weights).forEach(([slug, weight]) => {
          scores[slug] = (scores[slug] || 0) + weight;
        });
      }
    });

    return [...specializations]
      .sort((a, b) => (scores[b.slug] || 0) - (scores[a.slug] || 0))
      .slice(0, 3);
  }, [answers]);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-8">
      <div className="space-y-3 text-center">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#22D3EE]/10 border border-[#22D3EE]/30 text-xs font-medium text-[#22D3EE]">
          <Compass className="w-4 h-4" />
          <span>{lang === 'en' ? 'Interactive Explorer' : 'مستكشف المسارات التفاعلي'}</span>
        </div>
        <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-[#F8FAFC]">
          {lang === 'en' ? 'Career Discovery Quiz' : 'اختبار اكتشاف المسار التقني'}
        </h1>
        <p className="text-sm sm:text-base text-[#94A3B8] max-w-2xl mx-auto">
          {lang === 'en'
            ? 'Answer 5 quick questions about your interests and preferred activities to discover which technology fields fit you best.'
            : 'أجب عن 5 أسئلة سريعة حول اهتماماتك لاكتشاف التخصصات التقنية الأنسب لك.'}
        </p>
      </div>

      {!showResults ? (
        <div className="glass-card rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="flex items-center justify-between text-xs text-[#94A3B8]">
            <span>
              {lang === 'en'
                ? `Question ${currentIdx + 1} of ${quizQuestions.length}`
                : `السؤال ${currentIdx + 1} من ${quizQuestions.length}`}
            </span>
            <span>{Math.round(((currentIdx + 1) / quizQuestions.length) * 100)}%</span>
          </div>

          <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-[#2563EB] to-[#22D3EE] transition-all duration-300"
              style={{ width: `${((currentIdx + 1) / quizQuestions.length) * 100}%` }}
            />
          </div>

          <h2 className="font-display font-bold text-xl sm:text-2xl text-[#F8FAFC]">
            {currentQ.question[lang]}
          </h2>

          <div className="grid grid-cols-1 gap-3">
            {currentQ.options.map((opt) => (
              <button
                key={opt.id}
                onClick={() => handleSelect(opt.id)}
                className="w-full text-start p-4 rounded-xl bg-[#0D1B30] hover:bg-[#2563EB]/20 border border-slate-700/80 hover:border-[#22D3EE] text-sm sm:text-base text-[#F8FAFC] transition-all cursor-pointer"
              >
                {opt.label[lang]}
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="glass-card rounded-2xl p-6 sm:p-8 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2.5">
                <Sparkles className="w-6 h-6 text-[#22D3EE]" />
                <h2 className="font-display font-bold text-2xl text-[#F8FAFC]">
                  {lang === 'en' ? 'Your Top Recommended Fields' : 'أفضل التخصصات المقترحة لك'}
                </h2>
              </div>
              <button
                onClick={resetQuiz}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0D1B30] border border-slate-700 text-xs font-semibold text-[#94A3B8] hover:text-[#F8FAFC] cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{lang === 'en' ? 'Retake Quiz' : 'إعادة الاختبار'}</span>
              </button>
            </div>

            <div className="grid grid-cols-1 gap-4">
              {rankedSpecs.map((spec, idx) => (
                <Link
                  key={spec.id}
                  to={`/${spec.slug}`}
                  className="p-5 rounded-2xl bg-[#0D1B30]/80 border border-slate-700/80 hover:border-[#22D3EE] flex items-start gap-4 group transition-all"
                >
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
                    style={{ backgroundColor: spec.accentGlow }}
                  >
                    <IconMapper name={spec.iconName} className="w-6 h-6" style={{ color: spec.accentColor }} />
                  </div>
                  <div className="flex-1 space-y-1">
                    <div className="text-xs font-semibold text-[#22D3EE]">
                      {lang === 'en' ? `Match #${idx + 1}` : `التوافق #${idx + 1}`}
                    </div>
                    <h3 className="font-display font-bold text-lg text-[#F8FAFC] group-hover:text-[#22D3EE]">
                      {spec.name[lang]}
                    </h3>
                    <p className="text-sm text-[#94A3B8]">{spec.shortDescription[lang]}</p>
                  </div>
                  <ArrowRight className={`w-5 h-5 text-[#94A3B8] group-hover:text-[#22D3EE] shrink-0 mt-2 ${isRTL ? 'rotate-180' : ''}`} />
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
