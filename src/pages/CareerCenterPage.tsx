import React, { useEffect } from 'react';
import { Briefcase, Building2, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { careerCenterSections, universityHubCategories } from '../data/hubData';

export const CareerCenterPage: React.FC = () => {
  const { lang } = useLanguage();

  useEffect(() => {
    document.title = lang === 'en' ? 'Career Center & University Hub | TECH PATH' : 'مركز التطوير المهني والمركز الجامعي | TECH PATH';
  }, [lang]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-16">
      {/* Career Development Center */}
      <section className="space-y-8">
        <div className="space-y-2 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#22D3EE]/10 border border-[#22D3EE]/30 text-xs font-medium text-[#22D3EE]">
            <Briefcase className="w-4 h-4" />
            <span>{lang === 'en' ? 'Career Readiness' : 'الجاهزية لسوق العمل'}</span>
          </div>
          <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-[#F8FAFC]">
            {lang === 'en' ? 'Career Development Center' : 'مركز التطوير المهني'}
          </h1>
          <p className="text-sm sm:text-base text-[#94A3B8]">
            {lang === 'en'
              ? 'Practical checklists for your CV, GitHub portfolio, LinkedIn profile, and internship interviews.'
              : 'قوائم تحقق عملية للسيرة الذاتية ومعرض أعمال GitHub وملف LinkedIn ومقابلات التدريب.'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {careerCenterSections.map((sec) => (
            <div key={sec.id} className="glass-card rounded-2xl p-6 space-y-4">
              <h2 className="font-display font-bold text-xl text-[#F8FAFC]">{sec.title[lang]}</h2>
              <p className="text-sm text-[#94A3B8]">{sec.summary[lang]}</p>
              <ul className="space-y-2 pt-1">
                {sec.checklist[lang].map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-[#22D3EE] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* University Technology Hub */}
      <section className="space-y-8">
        <div className="space-y-2 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#2563EB]/20 border border-[#2563EB]/40 text-xs font-medium text-blue-300">
            <Building2 className="w-4 h-4" />
            <span>{lang === 'en' ? 'Campus Ecosystem' : 'البيئة الجامعية'}</span>
          </div>
          <h2 className="font-display font-extrabold text-3xl text-[#F8FAFC]">
            {lang === 'en' ? 'University Technology Hub' : 'المركز التقني الجامعي'}
          </h2>
          <p className="text-sm sm:text-base text-[#94A3B8]">
            {lang === 'en'
              ? 'How to engage with workshops, hackathons, competitions, and student showcases on campus.'
              : 'كيف تشارك في ورش العمل والهاكاثونات والمسابقات ومعارض المشاريع داخل الجامعة.'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {universityHubCategories.map((cat) => (
            <div key={cat.id} className="glass-card rounded-2xl p-6 space-y-3">
              <h3 className="font-display font-bold text-lg text-[#F8FAFC]">{cat.title[lang]}</h3>
              <p className="text-sm text-[#94A3B8]">{cat.description[lang]}</p>
              <div className="p-3 rounded-xl bg-[#071426]/80 border border-slate-800 text-xs text-slate-300">
                <span className="font-semibold text-[#22D3EE]">
                  {lang === 'en' ? 'How to join: ' : 'كيفية المشاركة: '}
                </span>
                {cat.howToParticipate[lang]}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
